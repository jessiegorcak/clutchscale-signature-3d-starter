import * as THREE from "three";

/**
 * 1. Holographic Fresnel + Scanline Material (Custom GLSL)
 */
export const HOLOGRAPHIC_VERT = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPosition.xyz;
    vNormal = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

export const HOLOGRAPHIC_FRAG = /* glsl */ `
  uniform float uTime;
  uniform vec3 uColorPrimary;
  uniform vec3 uColorSecondary;
  uniform float uOpacity;

  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying vec2 vUv;

  void main() {
    vec3 viewDir = normalize(cameraPosition - vWorldPos);
    float fresnel = pow(1.0 - max(dot(normalize(vNormal), viewDir), 0.0), 2.4);

    float scanline = sin(vWorldPos.y * 18.0 - uTime * 2.2) * 0.5 + 0.5;
    scanline = smoothstep(0.35, 0.95, scanline) * 0.22;

    vec3 baseCol = mix(uColorSecondary * 0.22, uColorPrimary * 0.9, clamp(fresnel + scanline, 0.0, 1.0));
    float alpha = clamp(uOpacity * (0.28 + fresnel * 0.72 + scanline * 0.25), 0.0, 0.88);

    gl_FragColor = vec4(baseCol, alpha);
  }
`;

/**
 * 2. Volumetric Light-Stream Ribbon Shader (Textura / Relay style)
 * Uses NormalBlending with clamped luminance to stay razor-sharp with zero white-out.
 */
export const LIGHT_STREAM_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const LIGHT_STREAM_FRAG = /* glsl */ `
  uniform float uTime;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform float uSpeed;
  uniform float uPhase;

  varying vec2 vUv;

  void main() {
    float flow1 = sin((vUv.x * 10.0 - uTime * uSpeed) + uPhase) * 0.5 + 0.5;
    float flow2 = sin((vUv.x * 22.0 - uTime * (uSpeed * 1.6)) + uPhase * 2.0) * 0.5 + 0.5;
    float pulse = pow(flow1, 2.2) * 0.65 + pow(flow2, 3.0) * 0.35;

    float edge = 1.0 - abs(vUv.y * 2.0 - 1.0);
    float core = pow(clamp(edge, 0.0, 1.0), 1.8);

    float endFade = smoothstep(0.0, 0.14, vUv.x) * smoothstep(1.0, 0.86, vUv.x);

    vec3 col = mix(uColorB, uColorA, clamp(pulse * 0.85 + core * 0.25, 0.0, 1.0));
    col = min(col * (0.45 + pulse * 0.65), vec3(1.15));

    float alpha = clamp(core * endFade * (0.28 + pulse * 0.58), 0.0, 0.84);
    if (alpha < 0.01) discard;

    gl_FragColor = vec4(col, alpha);
  }
`;

/**
 * 3. Safe Clamped Particle Morph Shader
 * - Clamps gl_PointSize strictly to [1.5, 11.0]
 * - Smoothly fades out & discards particles near the camera near-plane
 * - NormalBlending-friendly soft disc with crisp core
 */
export const PARTICLE_MORPH_VERT = /* glsl */ `
  attribute vec3 aTargetA;
  attribute vec3 aTargetB;
  attribute float aScale;
  attribute float aSeed;

  uniform float uTime;
  uniform float uMorph;
  uniform float uPixelRatio;
  uniform vec2 uPointer;

  varying float vAlpha;
  varying float vMix;

  void main() {
    float m1 = smoothstep(0.0, 0.5, uMorph);
    float m2 = smoothstep(0.5, 1.0, uMorph);
    vec3 pos = mix(position, aTargetA, m1);
    pos = mix(pos, aTargetB, m2);

    pos.x += sin(uTime * 0.7 + aSeed * 6.2831) * 0.08;
    pos.y += cos(uTime * 0.6 + aSeed * 6.2831) * 0.08;
    pos.z += sin(uTime * 0.5 + aSeed * 3.1415) * 0.06;

    pos.x += uPointer.x * 0.28 * (0.4 + aSeed * 0.6);
    pos.y += uPointer.y * 0.22 * (0.4 + aSeed * 0.6);

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    float dist = max(0.1, -mvPosition.z);

    float nearFade = smoothstep(2.6, 5.2, dist);
    float farFade = 1.0 - smoothstep(14.0, 22.0, dist);
    vAlpha = nearFade * farFade;
    vMix = aSeed;

    float rawSize = (28.0 * aScale * uPixelRatio) / dist;
    gl_PointSize = clamp(rawSize, 1.5, 11.0);

    gl_Position = projectionMatrix * mvPosition;
  }
`;

export const PARTICLE_MORPH_FRAG = /* glsl */ `
  uniform vec3 uColorA;
  uniform vec3 uColorB;

  varying float vAlpha;
  varying float vMix;

  void main() {
    if (vAlpha < 0.02) discard;

    vec2 c = gl_PointCoord - vec2(0.5);
    float r = length(c);
    if (r > 0.5) discard;

    float softDisc = smoothstep(0.5, 0.12, r);
    vec3 col = mix(uColorA, uColorB, vMix);
    float alpha = clamp(softDisc * vAlpha * 0.72, 0.0, 0.75);

    gl_FragColor = vec4(col, alpha);
  }
`;

/**
 * 4. Case Study Card WebGL Hover Distortion Shader
 */
export const CARD_DISTORT_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

export const CARD_DISTORT_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uHover;
  uniform vec2 uPointer;
  uniform vec3 uColor1;
  uniform vec3 uColor2;
  uniform vec3 uColorBg;

  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), f.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
      f.y
    );
  }

  void main() {
    vec2 uv = vUv;
    float d = distance(uv, uPointer);
    float ripple = sin(d * 18.0 - uTime * 4.2) * exp(-d * 3.2) * uHover * 0.045;
    vec2 warped = uv + normalize(uv - uPointer + 0.0001) * ripple;

    float n1 = noise(warped * 4.2 + vec2(uTime * 0.18, -uTime * 0.12));
    float n2 = noise(warped * 8.5 - vec2(uTime * 0.24, uTime * 0.16));

    vec2 gridUv = fract(warped * vec2(10.0, 6.0));
    float grid = smoothstep(0.04, 0.0, min(gridUv.x, gridUv.y)) * (0.14 + uHover * 0.18);

    float band = smoothstep(0.2, 0.85, n1 * 0.65 + n2 * 0.35);
    vec3 col = mix(uColorBg, uColor2 * 0.52, band * 0.72);
    col = mix(col, uColor1 * 0.85, smoothstep(0.55, 0.92, n2) * (0.35 + uHover * 0.4));

    float chroma = exp(-d * 4.0) * uHover * 0.24;
    col.r += chroma * uColor1.r;
    col.b += chroma * uColor2.b;
    col += vec3(grid) * mix(uColor2, uColor1, 0.5);

    col = min(col, vec3(0.78));
    gl_FragColor = vec4(col, 1.0);
  }
`;

export function makeColor(hex: string): THREE.Color {
  return new THREE.Color(hex);
}
