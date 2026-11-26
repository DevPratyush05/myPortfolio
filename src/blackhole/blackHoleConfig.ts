/**
 * Black-hole configuration.
 *
 * Values are copied verbatim from the owner's final standalone model
 * (reference/blackhole-standalone/blackhole.html). Do not redesign,
 * recolor, or simplify without explicit approval.
 */
export const blackHoleConfig = {
  blackHoleMass: 0.44,
  diskInnerRadius: 3.9,
  diskOuterRadius: 15.2,
  diskTemperature: 54.0,
  temperatureFalloff: 4.8,
  diskBrightness: 3.4,
  diskRotationSpeed: -5.2,
  turbulenceScale: 2.1,
  turbulenceStretch: 0.65,
  turbulenceSharpness: 6.2,
  turbulenceCycleTime: 6.0,
  turbulenceLacunarity: 2.4,
  turbulencePersistence: 0.78,
  diskEdgeSoftnessInner: 0.14,
  diskEdgeSoftnessOuter: 0.55,
  gravitationalLensing: 2.75,
  dopplerStrength: 0.85,
  stepSize: 1.0,
  starsEnabled: true,
  starBackgroundColor: "#000000",
  starDensity: 0.08,
  starSize: 1.1,
  starBrightness: 0.09,
  bloomStrength: 0.38,
  bloomRadius: 0.15,
  bloomThreshold: 0.5,
} as const;

/** Framing constants (verbatim from the reference). */
export const blackHoleFraming = {
  /** viewport width breakpoint for desktop framing */
  desktopBreakpoint: 860,
  /** right-side framing on desktop, centered on mobile */
  screenOffsetDesktop: { x: 0.28, y: 0.03 },
  screenOffsetMobile: { x: 0.0, y: 0.03 },
  /** zoom out slightly to prevent edge clipping */
  frameScaleDesktop: 1.2,
  frameScaleMobile: 1.0,
  /** dramatic diagonal tilt (radians) */
  diskRoll: 0.45,
  /** field of view */
  fov: 1.05,
  /** camera */
  cameraY: -2.35,
  cameraZ: -17.5,
  /** raymarching */
  maxSteps: 32,
  captureRadiusScale: 1.02,
  escapeRadius: 95.0,
  /** renderer */
  pixelRatioCap: 1.5,
  toneMappingExposure: 1.05,
} as const;
