/**
 * Black-hole scene owner.
 *
 * Owns the Three.js WebGPU renderer, scene graph, shader material,
 * uniforms, animation loop, resize + pointer handling, bloom
 * post-processing, rendering quality, cleanup, and reduced-motion
 * behavior. Rendering is isolated from React; no per-frame React state.
 *
 * Ported from reference/blackhole-standalone/blackhole.html.
 */
import * as THREE from "three/webgpu";
import { pass } from "three/tsl";
import { bloom } from "three/addons/tsl/display/BloomNode.js";

import { blackHoleConfig, blackHoleFraming } from "./blackHoleConfig";
import {
  createBlackHoleShader,
  createBlackHoleUniforms,
  type BlackHoleUniforms,
} from "./shaders/blackholeShader";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
/** smooth mouse interpolation factor (per frame, verbatim from reference) */
const MOUSE_LERP = 0.05;
/** dt clamp (seconds, verbatim from reference) */
const MAX_DT = 0.033;

function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

// ============================================================================
// Active-scene registry (lets the animation layer drive the SAME scene
// without reinitializing it; no per-frame React state).
// ============================================================================

let activeScene: BlackHoleScene | null = null;

/** The currently mounted black-hole scene, if any. */
export function getActiveBlackHoleScene(): BlackHoleScene | null {
  return activeScene;
}

function setActiveBlackHoleScene(scene: BlackHoleScene | null): void {
  activeScene = scene;
}

export class BlackHoleScene {
  private readonly container: HTMLElement;

  private renderer: THREE.WebGPURenderer | null = null;
  private readonly scene = new THREE.Scene();
  private camera: THREE.OrthographicCamera | null = null;
  private geometry: THREE.PlaneGeometry | null = null;
  private material: THREE.MeshBasicNodeMaterial | null = null;
  private mesh: THREE.Mesh | null = null;
  private postProcessing: THREE.PostProcessing | null = null;
  private uniforms: BlackHoleUniforms | null = null;

  private rafId: number | null = null;
  private lastFrameTime = 0;
  private disposed = false;
  private reducedMotion = false;
  private mediaQuery: MediaQueryList | null = null;

  // Subtle damped mouse parallax
  private readonly targetMouse = { x: 0, y: 0 };
  private readonly currentMouse = { x: 0, y: 0 };

  // ---- Home -> interior event-horizon transition (scroll-driven) ----
  /** baseline framing captured at init; restored when transition=0 */
  private baseFrameScale = 0;
  /** current transition progress 0..1 (not exposed to React) */
  private transitionProgress = 0;

  constructor(container: HTMLElement) {
    this.container = container;
  }

  /** Create renderer, build scene graph, start the loop. */
  async init(): Promise<void> {
    const width = window.innerWidth;
    const height = window.innerHeight;

    this.uniforms = createBlackHoleUniforms(width, height);

    // Scene & renderer setup (zero OrbitControls / zero wheel hijack)
    this.scene.background = new THREE.Color(0x000000);

    this.camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 10);
    this.camera.position.set(0, 0, 1);

    const renderer = new THREE.WebGPURenderer({ antialias: true });
    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio || 1, blackHoleFraming.pixelRatioCap),
    );
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = blackHoleFraming.toneMappingExposure;
    this.renderer = renderer;

    this.geometry = new THREE.PlaneGeometry(2, 2);
    this.material = new THREE.MeshBasicNodeMaterial();
    this.material.colorNode = createBlackHoleShader(this.uniforms);
    this.mesh = new THREE.Mesh(this.geometry, this.material);
    this.mesh.frustumCulled = false;
    this.scene.add(this.mesh);

    // WebGPU when available; WebGPURenderer transparently falls back to
    // a WebGL2 backend. If init still rejects, propagate to the caller.
    try {
      await renderer.init();
    } catch (err) {
      if (this.disposed) return;
      throw err;
    }
    if (this.disposed) {
      renderer.dispose();
      return;
    }

    // Canvas presentation (matches standalone reference)
    const canvas = renderer.domElement;
    canvas.style.display = "block";
    canvas.style.pointerEvents = "none";
    this.container.appendChild(canvas);

    // Bloom post-processing
    const postProcessing = new THREE.PostProcessing(renderer);
    const scenePass = pass(this.scene, this.camera);
    const scenePassColor = scenePass.getTextureNode();
    const bloomPass = bloom(scenePassColor);
    bloomPass.threshold.value = blackHoleConfig.bloomThreshold;
    bloomPass.strength.value = blackHoleConfig.bloomStrength;
    bloomPass.radius.value = blackHoleConfig.bloomRadius;
    postProcessing.outputNode = scenePassColor.add(bloomPass);
    this.postProcessing = postProcessing;

    // Capture baseline framing BEFORE any scroll-driven transition.
    this.baseFrameScale = this.uniforms.frameScale.value;
    this.transitionProgress = 0;

    // Reduced motion
    this.mediaQuery = window.matchMedia(REDUCED_MOTION_QUERY);
    this.reducedMotion = this.mediaQuery.matches;
    this.mediaQuery.addEventListener("change", this.handleMotionChange);

    // Pointer + resize
    window.addEventListener("mousemove", this.handleMouseMove, {
      passive: true,
    });
    window.addEventListener("mouseleave", this.handleMouseLeave, {
      passive: true,
    });
    window.addEventListener("resize", this.handleResize);

    setActiveBlackHoleScene(this);

    this.start();
  }

  /** Stop loop, remove listeners, dispose all GPU resources. */
  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;

    if (activeScene === this) setActiveBlackHoleScene(null);

    this.stop();

    window.removeEventListener("mousemove", this.handleMouseMove);
    window.removeEventListener("mouseleave", this.handleMouseLeave);
    window.removeEventListener("resize", this.handleResize);
    this.mediaQuery?.removeEventListener("change", this.handleMotionChange);
    this.mediaQuery = null;

    if (this.mesh) {
      this.scene.remove(this.mesh);
      this.mesh = null;
    }
    this.geometry?.dispose();
    this.geometry = null;
    this.material?.dispose();
    this.material = null;
    this.postProcessing?.dispose();
    this.postProcessing = null;

    const canvas = this.renderer?.domElement;
    this.renderer?.dispose();
    this.renderer = null;
    canvas?.remove();
    this.uniforms = null;
  }

  // ------------------------------------------------------------------
  // Home -> interior event-horizon transition
  // ------------------------------------------------------------------

  /**
   * Drive the event-horizon engulfing transition WITHOUT reinitializing
   * the scene. `progress` is clamped 0..1 (scroll-synchronized,
   * reversible).
   *
   * Mechanism (smallest safe control): scale the EXISTING `frameScale`
   * uniform toward 0, so the actual black-hole composition — event
   * horizon + photon ring + accretion disk — progressively expands and
   * fills the viewport, ending in the shadow region covering it. This
   * is event-horizon *framing*, not a generic screen-opacity overlay.
   *
   * Preserves everything else verbatim: base framing restored at
   * progress=0; `screenOffset`, `diskRoll`, `blackHoleMass`, camera,
   * `diskBrightness`, tilt, slow rotation/Keplerian `time`, Doppler,
   * `mouseOffset`, bloom, pixelRatio, renderer — untouched. No
   * re-init, no re-render-scheduling changes, no shader rewrite.
   * No-op under prefers-reduced-motion (handled by caller + restore).
   */
  setTransition(progress: number): void {
    if (this.disposed || !this.uniforms) return;
    this.transitionProgress = this.reducedMotion ? 0 : clamp01(progress);
    this.applyTransitionFraming();
  }

  /** Current transition progress 0..1 (not React state). */
  getTransition(): number {
    return this.transitionProgress;
  }

  private applyTransitionFraming(): void {
    if (!this.uniforms) return;
    // zoom toward center: base at p=0, ->0 at p=1 (event horizon fills)
    const p = this.reducedMotion ? 0 : this.transitionProgress;
    this.uniforms.frameScale.value = this.baseFrameScale * (1 - p);
  }

  // ------------------------------------------------------------------
  // Animation loop
  // ------------------------------------------------------------------

  private start(): void {
    if (this.disposed || !this.renderer) return;
    this.stop();

    if (this.reducedMotion) {
      // Static frame; no motion, no parallax.
      this.render();
      return;
    }

    this.lastFrameTime = performance.now();
    this.rafId = requestAnimationFrame(this.animate);
  }

  private stop(): void {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  private readonly animate = (now: number): void => {
    if (this.disposed) return;
    const uniforms = this.uniforms;
    if (!uniforms) return;

    const dt = Math.min((now - this.lastFrameTime) / 1000, MAX_DT);
    this.lastFrameTime = now;

    // Smooth mouse interpolation
    this.currentMouse.x += (this.targetMouse.x - this.currentMouse.x) * MOUSE_LERP;
    this.currentMouse.y += (this.targetMouse.y - this.currentMouse.y) * MOUSE_LERP;
    uniforms.mouseOffset.value.set(this.currentMouse.x, this.currentMouse.y);

    uniforms.time.value += dt;

    this.render();

    this.rafId = requestAnimationFrame(this.animate);
  };

  private render(): void {
    if (this.disposed || !this.renderer || !this.camera) return;
    if (this.postProcessing) {
      this.postProcessing.render();
    } else {
      this.renderer.render(this.scene, this.camera);
    }
  }

  // ------------------------------------------------------------------
  // Event handlers
  // ------------------------------------------------------------------

  private readonly handleMouseMove = (e: MouseEvent): void => {
    if (this.reducedMotion) return;
    this.targetMouse.x = (e.clientX / window.innerWidth - 0.5) * 2.0;
    this.targetMouse.y = (e.clientY / window.innerHeight - 0.5) * 2.0;
  };

  private readonly handleMouseLeave = (): void => {
    this.targetMouse.x = 0;
    this.targetMouse.y = 0;
  };

  private readonly handleResize = (): void => {
    const renderer = this.renderer;
    const uniforms = this.uniforms;
    if (!renderer || !uniforms) return;

    const width = window.innerWidth;
    const height = window.innerHeight;

    renderer.setSize(width, height);
    uniforms.resolution.value.set(width, height);
    // re-apply scroll-driven framing on top of base after resize
    this.applyTransitionFraming();

    if (this.reducedMotion) {
      this.render();
    }
  };

  private readonly handleMotionChange = (e: MediaQueryListEvent): void => {
    this.reducedMotion = e.matches;
    if (this.reducedMotion) {
      // Reset parallax to center for a clean static frame.
      this.targetMouse.x = 0;
      this.targetMouse.y = 0;
      this.currentMouse.x = 0;
      this.currentMouse.y = 0;
      this.uniforms?.mouseOffset.value.set(0, 0);
      // Restore baseline framing; no scroll-driven growth when reduced.
      this.transitionProgress = 0;
      this.applyTransitionFraming();
    }
    this.start();
  };
}
