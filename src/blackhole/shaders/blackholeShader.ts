// @ts-nocheck
// TSL shader math is ported verbatim; the community @types/three TSL
// definitions are stricter than the three@0.187 runtime API, so this
// node-graph module is intentionally not type-checked.
/**
 * Gargantua black-hole raymarching shader, ported verbatim (shader math
 * and behavior preserved) from the owner's final standalone model:
 * reference/blackhole-standalone/blackhole.html
 *
 * The reference uses Three.js WebGPU + TSL (not raw GLSL strings), so
 * this port keeps the same TSL node graph rather than rewriting it as
 * WGSL. Do not alter shader math without explicit approval.
 */
import * as THREE from "three/webgpu";
import {
  Break,
  Fn,
  If,
  Loop,
  asin,
  atan,
  clamp,
  cos,
  cross,
  dot,
  float,
  floor,
  fract,
  length,
  mix,
  normalize,
  pow,
  screenUV,
  sign,
  sin,
  smoothstep,
  sqrt,
  step,
  uniform,
  vec2,
  vec3,
  vec4,
} from "three/tsl";

import { blackHoleConfig, blackHoleFraming } from "../blackHoleConfig";

// ============================================================================
// UNIFORMS
// ============================================================================

const isDesktop = (width: number) =>
  width > blackHoleFraming.desktopBreakpoint;

export function createBlackHoleUniforms(width: number, height: number) {
  const desktop = isDesktop(width);
  const offset = desktop
    ? blackHoleFraming.screenOffsetDesktop
    : blackHoleFraming.screenOffsetMobile;

  return {
    blackHoleMass: uniform(blackHoleConfig.blackHoleMass),
    diskInnerRadius: uniform(blackHoleConfig.diskInnerRadius),
    diskOuterRadius: uniform(blackHoleConfig.diskOuterRadius),
    diskTemperature: uniform(blackHoleConfig.diskTemperature),
    temperatureFalloff: uniform(blackHoleConfig.temperatureFalloff),
    diskBrightness: uniform(blackHoleConfig.diskBrightness),
    diskRotationSpeed: uniform(blackHoleConfig.diskRotationSpeed),
    turbulenceScale: uniform(blackHoleConfig.turbulenceScale),
    turbulenceStretch: uniform(blackHoleConfig.turbulenceStretch),
    turbulenceSharpness: uniform(blackHoleConfig.turbulenceSharpness),
    turbulenceCycleTime: uniform(blackHoleConfig.turbulenceCycleTime),
    turbulenceLacunarity: uniform(blackHoleConfig.turbulenceLacunarity),
    turbulencePersistence: uniform(blackHoleConfig.turbulencePersistence),
    diskEdgeSoftnessInner: uniform(blackHoleConfig.diskEdgeSoftnessInner),
    diskEdgeSoftnessOuter: uniform(blackHoleConfig.diskEdgeSoftnessOuter),
    gravitationalLensing: uniform(blackHoleConfig.gravitationalLensing),
    dopplerStrength: uniform(blackHoleConfig.dopplerStrength),
    stepSize: uniform(blackHoleConfig.stepSize),
    starsEnabled: uniform(blackHoleConfig.starsEnabled ? 1.0 : 0.0),
    starBackgroundColor: uniform(
      new THREE.Color(blackHoleConfig.starBackgroundColor),
    ),
    starDensity: uniform(blackHoleConfig.starDensity),
    starSize: uniform(blackHoleConfig.starSize),
    starBrightness: uniform(blackHoleConfig.starBrightness),
    time: uniform(0),
    resolution: uniform(new THREE.Vector2(width, height)),
    // Right-side framing on desktop, centered on mobile
    screenOffset: uniform(new THREE.Vector2(offset.x, offset.y)),
    // Zoom out the composition slightly to prevent edge clipping
    frameScale: uniform(
      desktop
        ? blackHoleFraming.frameScaleDesktop
        : blackHoleFraming.frameScaleMobile,
    ),
    // Dramatic diagonal tilt
    diskRoll: uniform(blackHoleFraming.diskRoll),
    // Subtle mouse parallax
    mouseOffset: uniform(new THREE.Vector2(0, 0)),
  };
}

export type BlackHoleUniforms = ReturnType<typeof createBlackHoleUniforms>;

// ============================================================================
// SHADER UTILITIES
// ============================================================================

const hash21 = Fn(([p]) => {
  const n = sin(dot(p, vec2(127.1, 311.7))).mul(43758.5453);
  return fract(n);
});

const hash31 = Fn(([p]) => {
  const n = sin(dot(p, vec3(127.1, 311.7, 74.7))).mul(43758.5453);
  return fract(n);
});

const hash22 = Fn(([p]) => {
  const px = fract(sin(dot(p, vec2(127.1, 311.7))).mul(43758.5453));
  const py = fract(sin(dot(p, vec2(269.5, 183.3))).mul(43758.5453));
  return vec2(px, py);
});

const noise3D = Fn(([p]) => {
  const i = floor(p);
  const f = fract(p);
  const u = f.mul(f).mul(float(3.0).sub(f.mul(2.0)));
  const a = hash31(i);
  const b = hash31(i.add(vec3(1, 0, 0)));
  const c = hash31(i.add(vec3(0, 1, 0)));
  const d = hash31(i.add(vec3(1, 1, 0)));
  const e = hash31(i.add(vec3(0, 0, 1)));
  const f2 = hash31(i.add(vec3(1, 0, 1)));
  const g = hash31(i.add(vec3(0, 1, 1)));
  const h = hash31(i.add(vec3(1, 1, 1)));
  return mix(
    mix(mix(a, b, u.x), mix(c, d, u.x), u.y),
    mix(mix(e, f2, u.x), mix(g, h, u.x), u.y),
    u.z,
  );
});

const fbm = Fn(([p, lacunarity, persistence]) => {
  const value = float(0.0).toVar();
  const amplitude = float(0.5).toVar();
  const pos = p.toVar();
  value.addAssign(noise3D(pos).mul(amplitude));
  pos.mulAssign(lacunarity);
  amplitude.mulAssign(persistence);
  value.addAssign(noise3D(pos).mul(amplitude));
  pos.mulAssign(lacunarity);
  amplitude.mulAssign(persistence);
  value.addAssign(noise3D(pos).mul(amplitude));
  pos.mulAssign(lacunarity);
  amplitude.mulAssign(persistence);
  value.addAssign(noise3D(pos).mul(amplitude));
  return value;
});

// Gargantua Cinematic Color Grading:
// Outer deep burnt orange -> warm amber -> white-gold core
const gargantuaColor = Fn(([tempK]) => {
  const t = clamp(tempK.sub(1500.0).div(11000.0), float(0.0), float(1.0));
  const deepCrimson = vec3(0.42, 0.08, 0.01);
  const fieryOrange = vec3(1.0, 0.34, 0.04);
  const warmGold = vec3(1.0, 0.76, 0.32);
  const whiteHot = vec3(1.0, 0.96, 0.88);

  const c1 = mix(deepCrimson, fieryOrange, smoothstep(float(0.0), float(0.32), t));
  const c2 = mix(c1, warmGold, smoothstep(float(0.32), float(0.72), t));
  const c3 = mix(c2, whiteHot, smoothstep(float(0.72), float(1.0), t));
  return c3;
});

// ============================================================================
// STAR FIELD
// ============================================================================

const makeStarField = (uniforms: BlackHoleUniforms) =>
  Fn(([rayDir]) => {
    const theta = atan(rayDir.z, rayDir.x);
    const phi = asin(clamp(rayDir.y, float(-1.0), float(1.0)));
    const gridScale = float(65.0).div(uniforms.starSize);
    const scaledCoord = vec2(theta, phi).mul(gridScale);
    const cell = floor(scaledCoord);
    const cellUV = fract(scaledCoord);
    const cellHash = hash21(cell);
    const starProb = step(float(1.0).sub(uniforms.starDensity), cellHash);
    const starPos = hash22(cell.add(42.0)).mul(0.8).add(0.1);
    const distToStar = length(cellUV.sub(starPos));
    const baseSizeVar = hash21(cell.add(100.0)).mul(0.025).add(0.008);
    const finalStarSize = baseSizeVar.mul(uniforms.starSize);
    const starCore = smoothstep(finalStarSize, float(0.0), distToStar);
    const starGlow = smoothstep(
      finalStarSize.mul(2.8),
      float(0.0),
      distToStar,
    ).mul(0.25);
    const starIntensity = starCore.add(starGlow).mul(starProb);
    const colorTemp = hash21(cell.add(200.0));
    const starColor = mix(
      vec3(0.85, 0.9, 1.0),
      vec3(1.0, 0.92, 0.78),
      colorTemp,
    );
    return starColor.mul(starIntensity).mul(uniforms.starBrightness);
  });

// ============================================================================
// ACCRETION DISK
// ============================================================================

const makeAccretionDiskColor = (uniforms: BlackHoleUniforms) =>
  Fn(([hitR, hitAngle, time, rayDir]) => {
    const innerR = uniforms.diskInnerRadius;
    const outerR = uniforms.diskOuterRadius;
    const normR = clamp(
      hitR.sub(innerR).div(outerR.sub(innerR)),
      float(0.0),
      float(1.0),
    );

    // Temperature & Gargantua color curve
    const peakTempK = uniforms.diskTemperature.mul(1000.0);
    const outerTempK = float(1500.0);
    const tempFalloff = pow(innerR.div(hitR), uniforms.temperatureFalloff);
    const tempK = mix(outerTempK, peakTempK, tempFalloff);
    const diskColor = gargantuaColor(tempK).toVar("diskColor");

    // Relativistic Doppler beaming (brighter approaching left side)
    const rotationSign = sign(uniforms.diskRotationSpeed);
    const velocityDir = vec3(
      sin(hitAngle).negate().mul(rotationSign),
      float(0.0),
      cos(hitAngle).mul(rotationSign),
    );
    const velocityMagnitude = float(1.0).div(sqrt(hitR.div(innerR)));
    const beta = velocityMagnitude.mul(0.26);
    const cosTheta = dot(velocityDir, rayDir);
    const dopplerFactor = float(1.0).div(float(1.0).sub(beta.mul(cosTheta)));
    const dopplerBoost = pow(
      dopplerFactor,
      float(2.4).mul(uniforms.dopplerStrength),
    );
    diskColor.mulAssign(clamp(dopplerBoost, float(0.35), float(3.2)));

    // Smooth inner & outer edge falloff
    const edgeFalloff = smoothstep(
      float(0.0),
      uniforms.diskEdgeSoftnessInner,
      normR,
    ).mul(
      smoothstep(
        float(1.0),
        float(1.0).sub(uniforms.diskEdgeSoftnessOuter),
        normR,
      ),
    );

    // Swirling plasma rings & turbulence
    const cycleLength = uniforms.turbulenceCycleTime;
    const cyclicTime = time.mod(cycleLength);
    const blendFactor = cyclicTime.div(cycleLength);
    const keplerianPhase1 = cyclicTime
      .mul(uniforms.diskRotationSpeed)
      .div(pow(hitR, float(1.45)));
    const keplerianPhase2 = cyclicTime
      .add(cycleLength)
      .mul(uniforms.diskRotationSpeed)
      .div(pow(hitR, float(1.45)));
    const rotatedAngle1 = hitAngle.add(keplerianPhase1);
    const rotatedAngle2 = hitAngle.add(keplerianPhase2);

    const noiseCoord1 = vec3(
      hitR.mul(uniforms.turbulenceScale),
      cos(rotatedAngle1).div(uniforms.turbulenceStretch.max(0.1)),
      sin(rotatedAngle1).div(uniforms.turbulenceStretch.max(0.1)),
    );
    const noiseCoord2 = vec3(
      hitR.mul(uniforms.turbulenceScale),
      cos(rotatedAngle2).div(uniforms.turbulenceStretch.max(0.1)),
      sin(rotatedAngle2).div(uniforms.turbulenceStretch.max(0.1)),
    );

    const turbulence1 = fbm(
      noiseCoord1,
      uniforms.turbulenceLacunarity,
      uniforms.turbulencePersistence,
    );
    const turbulence2 = fbm(
      noiseCoord2,
      uniforms.turbulenceLacunarity,
      uniforms.turbulencePersistence,
    );
    const turbulence = mix(turbulence2, turbulence1, blendFactor);

    const ringStreaks = pow(
      clamp(turbulence, float(0.0), float(1.0)),
      uniforms.turbulenceSharpness,
    );
    // Keep a continuous glowing inner ring so the photon halo stays crisp
    const innerRingCore = smoothstep(float(0.28), float(0.0), normR).mul(0.65);
    const ringOpacity = clamp(
      ringStreaks.add(innerRingCore),
      float(0.0),
      float(1.0),
    );

    const finalOpacity = ringOpacity.mul(edgeFalloff);
    const finalColor = diskColor.mul(uniforms.diskBrightness);
    return vec4(finalColor, finalOpacity);
  });

// ============================================================================
// MAIN RAYMARCHING SHADER (Fixed Camera + Screen Offset + Roll + Mouse Parallax)
// ============================================================================

export function createBlackHoleShader(uniforms: BlackHoleUniforms) {
  const starField = makeStarField(uniforms);
  const accretionDiskColor = makeAccretionDiskColor(uniforms);

  return Fn(() => {
    const rs = uniforms.blackHoleMass.mul(2.0);
    const aspect = uniforms.resolution.x.div(uniforms.resolution.y);

    // Shift black hole toward the right side of the viewport
    const uv = screenUV.sub(0.5).mul(2.0).sub(uniforms.screenOffset);

    const rawScreen = vec2(uv.x.mul(aspect), uv.y).mul(uniforms.frameScale);

    // Apply dramatic diagonal roll to the accretion plane
    const c = cos(uniforms.diskRoll);
    const s = sin(uniforms.diskRoll);
    const screenPos = vec2(
      rawScreen.x.mul(c).sub(rawScreen.y.mul(s)),
      rawScreen.x.mul(s).add(rawScreen.y.mul(c)),
    );

    // Fixed grazing camera angle + subtle mouse interaction
    const camPos = vec3(
      uniforms.mouseOffset.x.mul(1.8),
      float(blackHoleFraming.cameraY).add(uniforms.mouseOffset.y.mul(1.4)),
      float(blackHoleFraming.cameraZ),
    );
    const camTarget = vec3(
      uniforms.mouseOffset.x.mul(0.45),
      uniforms.mouseOffset.y.mul(0.35),
      0.0,
    );

    const camForward = normalize(camTarget.sub(camPos));
    const worldUp = vec3(0.0, 1.0, 0.0);
    const camRight = normalize(cross(worldUp, camForward));
    const camUp = cross(camForward, camRight);

    const fov = float(blackHoleFraming.fov);
    const rayDir = normalize(
      camForward
        .mul(fov)
        .add(camRight.mul(screenPos.x))
        .add(camUp.mul(screenPos.y)),
    ).toVar("rayDir");

    const rayPos = camPos.toVar("rayPos");
    const prevPos = camPos.toVar("prevPos");
    const color = vec3(0.0, 0.0, 0.0).toVar("color");
    const alpha = float(0.0).toVar("alpha");
    const escaped = float(0.0).toVar("escaped");
    const captured = float(0.0).toVar("captured");
    const minDist = float(100.0).toVar("minDist");

    const innerR = uniforms.diskInnerRadius;
    const outerR = uniforms.diskOuterRadius;

    Loop(blackHoleFraming.maxSteps, () => {
      If(
        escaped
          .greaterThan(0.5)
          .or(captured.greaterThan(0.5))
          .or(alpha.greaterThan(0.99)),
        () => {
          Break();
        },
      );

      const r = length(rayPos);
      If(r.lessThan(minDist), () => {
        minDist.assign(r);
      });

      If(r.lessThan(rs.mul(blackHoleFraming.captureRadiusScale)), () => {
        captured.assign(1.0);
        Break();
      });

      If(r.greaterThan(blackHoleFraming.escapeRadius), () => {
        escaped.assign(1.0);
        Break();
      });

      const toCenter = rayPos.negate().div(r);
      const bendStrength = rs
        .div(r.mul(r))
        .mul(uniforms.stepSize)
        .mul(uniforms.gravitationalLensing);
      rayDir.addAssign(toCenter.mul(bendStrength));
      rayDir.assign(normalize(rayDir));

      prevPos.assign(rayPos);
      rayPos.addAssign(rayDir.mul(uniforms.stepSize));

      const crossedPlane = prevPos.y.mul(rayPos.y).lessThan(0.0);
      If(crossedPlane.and(alpha.lessThan(0.99)), () => {
        const t = prevPos.y.negate().div(rayPos.y.sub(prevPos.y));
        const hitPos = mix(prevPos, rayPos, t);
        const hitR = sqrt(
          hitPos.x.mul(hitPos.x).add(hitPos.z.mul(hitPos.z)),
        );
        const inDisk = hitR.greaterThan(innerR).and(hitR.lessThan(outerR));
        If(inDisk, () => {
          const hitAngle = atan(hitPos.z, hitPos.x);
          const diskResult = accretionDiskColor(
            hitR,
            hitAngle,
            uniforms.time,
            rayDir,
          );
          const remainingAlpha = float(1.0).sub(alpha);
          color.addAssign(diskResult.xyz.mul(diskResult.w).mul(remainingAlpha));
          alpha.addAssign(remainingAlpha.mul(diskResult.w));
        });
      });
    });

    If(captured.lessThan(0.5), () => {
      escaped.assign(1.0);
      // Subtle razor-thin photon ring glow hugging the shadow boundary
      const photonEdge = smoothstep(rs.mul(2.35), rs.mul(1.05), minDist);
      const photonGlow = pow(photonEdge, float(3.2))
        .mul(vec3(1.0, 0.78, 0.42))
        .mul(0.85);
      color.addAssign(photonGlow.mul(float(1.0).sub(alpha)));
    });

    If(escaped.greaterThan(0.5).and(alpha.lessThan(0.99)), () => {
      const bgColor = uniforms.starBackgroundColor.toVar("bgColor");
      If(uniforms.starsEnabled.greaterThan(0.5), () => {
        bgColor.addAssign(starField(rayDir));
      });
      color.addAssign(bgColor.mul(float(1.0).sub(alpha)));
    });

    const finalColor = pow(color, vec3(1.0 / 2.2));
    return vec4(finalColor, 1.0);
  })();
}
