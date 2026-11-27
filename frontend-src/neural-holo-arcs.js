import {
  BufferAttribute,
  BufferGeometry,
  Color,
  DoubleSide,
  Group,
  LineSegments,
  MathUtils,
  Matrix3,
  Matrix4,
  Mesh,
  NormalBlending,
  ShaderMaterial,
  Vector4
} from 'three';

const DEG = Math.PI / 180;

// Approved Multi-Arc Hologram Preset (from multi-arc-studio.html)
const HOLO_STYLE = {
  recessDepth: 0.48,
  centerSpan: 0.26,
  endSpan: 0.20,
  bevelSize: 0.0,
  faceOpacity: 0.17,
  wallFresnel: 0.80,
  fresnelPower: 2.6,
  edgeOpacity: 0.04,
  scanlines: 0.32
};

const ARC_PRESETS = {
  sun: {
    radius: 3.95, arcDeg: 105, radialWidth: 0.18, depth: 0.10,
    planeTiltX: 1, planeTiltY: 1, nightDim: 0.8, opacity: 2.0, maxAlpha: 1.0,
    color: '#ffaa38', colorMix: 0.75
  },
  moon: {
    radius: 3.75, minArcDeg: 0, maxArcDeg: 99, radialWidth: 0.14, depth: 0.09,
    planeTiltX: 0, planeTiltY: 3, silverTint: 0.30, nightDim: 0.8, opacity: 2.0, maxAlpha: 1.0,
    color: '#c8ddff'
  },
  presence: {
    baseRadius: 1.55, radiusStep: 0.10, arcDeg: 58, radialWidth: 0.13, depth: 0.06,
    angleSpreadDeg: 20, baseTiltX: -80, tiltStepX: 90, tiltStepY: -90,
    orbitSpeed: 0.54, axisRotSpeed: 0, axisWobbleDeg: 0, opacity: 2.5, maxAlpha: 0.96,
    color: '#7dffcf', colorMix: 0.0
  },
  aiGyro: {
    count: 3, orbitSpeed: 1.9, axisRotSpeed: 0, radialWidth: 0.11, depth: 0.04,
    cyanTint: 0.0, opacity: 2.5, maxAlpha: 0.95, color: '#2ee6ff',
    bars: [
      { radius: 1.4, arcDeg: 143, tiltX: 1,   tiltY: 0,   dir: 1 },
      { radius: 1.4, arcDeg: 107, tiltX: -85, tiltY: 180, dir: -1 },
      { radius: 1.4, arcDeg: 137, tiltX: 1,   tiltY: 0,   dir: 1 }
    ]
  },
  weather: {
    radius: 3.90, minArcDeg: 10, maxArcDeg: 124, radialWidth: 0.13, depth: 0.08,
    positionDeg: 180, orbitSpeed: (Math.PI * 2 * 2) / 60, planeTiltX: -75, planeTiltY: 0, thermalTint: 0.30,
    opacity: 1.2, maxAlpha: 0.96, colorCold: '#38b6ff', colorHot: '#ff4818'
  },
  energy: {
    radius: 3.95, minArcDeg: 24, maxArcDeg: 155, radialWidth: 0.15, depth: 0.09,
    planeTiltX: 90, planeTiltY: 15, baseSpeed: 0.04, loadSpeedBoost: 1.3,
    axisRotSpeed: 0.04, opacity: 1.6, maxAlpha: 0.96, color: '#ffaa38', colorMix: 0.0
  }
};

// User-approved per-layout 3D hologram arc radii (v6.0.0)
export const ARC_LAYOUT_RADII = {
  compact: {
    sun: 3.65,
    moon: 3.45,
    weather: 3.55,
    energy: 3.80,
    presence: 1.55,
    presenceStep: 0.10,
    aiGyro: 0.85
  },
  expanded: {
    sun: 4.25,
    moon: 4.05,
    weather: 4.20,
    energy: 4.35,
    presence: 1.65,
    presenceStep: 0.12,
    aiGyro: 1.45
  }
};

function evalInnerProfile(u, rOuter, w, recess, cSpan, eSpan) {
  const bevel = 0.045;
  const rThick = rOuter - w;
  const rThin = rOuter - w * (1.0 - recess);
  const bayStart = Math.min(0.45, cSpan);
  const bayEnd = Math.max(bayStart + bevel * 2.2, 1.0 - eSpan);
  const uAbs = Math.abs(u);
  const sgn = u >= 0 ? 1 : -1;

  if (uAbs <= bayStart) return { r: rThick, slope: 0 };
  if (uAbs < bayStart + bevel) {
    const slopeMag = (rThin - rThick) / bevel;
    return { r: rThick + (rThin - rThick) * ((uAbs - bayStart) / bevel), slope: slopeMag * sgn };
  }
  if (uAbs <= bayEnd - bevel) return { r: rThin, slope: 0 };
  if (uAbs < bayEnd) {
    const slopeMag = (rThick - rThin) / bevel;
    return { r: rThin + (rThick - rThin) * ((uAbs - (bayEnd - bevel)) / bevel), slope: slopeMag * sgn };
  }
  return { r: rThick, slope: 0 };
}

// Parametric Zero-Rebuild 3D Holo-Arc Geometry:
// Stores (u, r, z) in position and polar normal metadata in normal so arcDeg changes
// via a single GPU uniform uHalfArc with ZERO CPU ExtrudeGeometry/EdgesGeometry rebuilds!
const _GEO_CACHE = new Map();

function getParametricHoloArcGeometries(radius, radialWidth, depth) {
  const key = `${radius.toFixed(3)}|${radialWidth.toFixed(3)}|${depth.toFixed(3)}`;
  const cached = _GEO_CACHE.get(key);
  if (cached) return cached;

  const rOuter = radius + radialWidth * 0.5;
  const hz = Math.max(0.015, depth) * 0.5;
  const bevel = 0.045;
  const bayStart = Math.min(0.45, HOLO_STYLE.centerSpan);
  const bayEnd = Math.max(bayStart + bevel * 2.2, 1.0 - HOLO_STYLE.endSpan);
  const keyAbsU = [0, bayStart, bayStart + bevel, bayEnd - bevel, bayEnd, 1.0];

  const baseSteps = 64;
  const uSet = new Set();
  for (let i = 0; i <= baseSteps; i++) {
    uSet.add(Math.round((-1 + (2 * i) / baseSteps) * 1e5) / 1e5);
  }
  for (const ku of keyAbsU) {
    uSet.add(Math.round(ku * 1e5) / 1e5);
    uSet.add(Math.round(-ku * 1e5) / 1e5);
  }
  const uArr = Array.from(uSet).sort((a, b) => a - b);
  const n = uArr.length;
  const prof = uArr.map((u) => evalInnerProfile(u, rOuter, radialWidth, HOLO_STYLE.recessDepth, HOLO_STYLE.centerSpan, HOLO_STYLE.endSpan));

  const pos = [];
  const norm = [];
  const indices = [];

  const pushVert = (u, r, z, nx, ny, nz) => {
    const idx = pos.length / 3;
    pos.push(u, r, z);
    norm.push(nx, ny, nz);
    return idx;
  };
  const pushQuad = (a, b, c, d) => {
    indices.push(a, b, c, a, c, d);
  };

  // 1. Front face (+hz, normal: 0, 0, +1)
  for (let i = 0; i < n; i++) {
    pushVert(uArr[i], prof[i].r, hz, 0, 0, 1);
    pushVert(uArr[i], rOuter, hz, 0, 0, 1);
  }
  for (let i = 0; i < n - 1; i++) {
    const b = i * 2;
    pushQuad(b, b + 1, b + 3, b + 2);
  }

  // 2. Back face (-hz, normal: 0, 0, -1)
  const backBase = pos.length / 3;
  for (let i = 0; i < n; i++) {
    pushVert(uArr[i], prof[i].r, -hz, 0, 0, -1);
    pushVert(uArr[i], rOuter, -hz, 0, 0, -1);
  }
  for (let i = 0; i < n - 1; i++) {
    const b = backBase + i * 2;
    pushQuad(b, b + 2, b + 3, b + 1);
  }

  // 3. Outer curved wall (rOuter, outward radial normal: +1, 0, 0)
  const outBase = pos.length / 3;
  for (let i = 0; i < n; i++) {
    pushVert(uArr[i], rOuter, -hz, 1, 0, 0);
    pushVert(uArr[i], rOuter, hz, 1, 0, 0);
  }
  for (let i = 0; i < n - 1; i++) {
    const b = outBase + i * 2;
    pushQuad(b, b + 2, b + 3, b + 1);
  }

  // 4. Inner recessed wall (rIn(u), per-segment faceted bevel/arc normal encoded as nx=slope, ny=-2, nz=0)
  for (let i = 0; i < n - 1; i++) {
    const u0 = uArr[i], u1 = uArr[i + 1];
    const r0 = prof[i].r, r1 = prof[i + 1].r;
    const du = Math.max(1e-5, u1 - u0);
    const segSlope = (r1 - r0) / du;
    const v0 = pushVert(u0, r0, -hz, segSlope, -2, 0);
    const v1 = pushVert(u0, r0, hz, segSlope, -2, 0);
    const v2 = pushVert(u1, r1, hz, segSlope, -2, 0);
    const v3 = pushVert(u1, r1, -hz, segSlope, -2, 0);
    pushQuad(v0, v1, v2, v3);
  }

  // 5. Start cap (u = -1, tangent normal: 0, -1, 0) & End cap (u = +1, tangent normal: 0, +1, 0)
  {
    const rIn0 = prof[0].r;
    const s0 = pushVert(-1, rIn0, -hz, 0, -1, 0);
    const s1 = pushVert(-1, rOuter, -hz, 0, -1, 0);
    const s2 = pushVert(-1, rOuter, hz, 0, -1, 0);
    const s3 = pushVert(-1, rIn0, hz, 0, -1, 0);
    pushQuad(s0, s1, s2, s3);

    const rIn1 = prof[n - 1].r;
    const e0 = pushVert(1, rIn1, -hz, 0, 1, 0);
    const e1 = pushVert(1, rIn1, hz, 0, 1, 0);
    const e2 = pushVert(1, rOuter, hz, 0, 1, 0);
    const e3 = pushVert(1, rOuter, -hz, 0, 1, 0);
    pushQuad(e0, e1, e2, e3);
  }

  const meshGeo = new BufferGeometry();
  meshGeo.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3));
  meshGeo.setAttribute('normal', new BufferAttribute(new Float32Array(norm), 3));
  meshGeo.setIndex(indices);

  // Build clean perimeter wireframe LineSegments (replaces expensive EdgesGeometry)
  const ePos = [];
  const pushEdge = (u0, r0, z0, u1, r1, z1) => {
    ePos.push(u0, r0, z0, u1, r1, z1);
  };
  for (const z of [-hz, hz]) {
    for (let i = 0; i < n - 1; i++) {
      pushEdge(uArr[i], rOuter, z, uArr[i + 1], rOuter, z);
      pushEdge(uArr[i], prof[i].r, z, uArr[i + 1], prof[i + 1].r, z);
    }
    pushEdge(-1, prof[0].r, z, -1, rOuter, z);
    pushEdge(1, prof[n - 1].r, z, 1, rOuter, z);
  }
  // Vertical depth posts at ends and bevel corners
  const cornerSet = new Set([-1, 1]);
  for (const ku of keyAbsU) {
    if (ku > 0.001 && ku < 0.999) {
      cornerSet.add(Math.round(ku * 1e5) / 1e5);
      cornerSet.add(Math.round(-ku * 1e5) / 1e5);
    }
  }
  for (const cu of cornerSet) {
    const cp = evalInnerProfile(cu, rOuter, radialWidth, HOLO_STYLE.recessDepth, HOLO_STYLE.centerSpan, HOLO_STYLE.endSpan);
    pushEdge(cu, cp.r, -hz, cu, cp.r, hz);
    if (Math.abs(cu) > 0.999) pushEdge(cu, rOuter, -hz, cu, rOuter, hz);
  }

  const edgeGeo = new BufferGeometry();
  edgeGeo.setAttribute('position', new BufferAttribute(new Float32Array(ePos), 3));

  const pair = { meshGeo, edgeGeo };
  _GEO_CACHE.set(key, pair);
  return pair;
}

// Lightweight astronomical Moon Phase (0..1 illumination) + Altitude/Rising calculation
function computeMoonAstro(dateMs, latDeg = 51.16, lonDeg = 10.45) {
  const synodicMs = 29.530588853 * 86400000;
  const refNewMoon = Date.UTC(2000, 0, 6, 18, 14, 0);
  const phaseCycle = (((dateMs - refNewMoon) % synodicMs) + synodicMs) % synodicMs;
  const phaseFrac = phaseCycle / synodicMs; // 0=new, 0.5=full, 1=new
  const illumination = 0.5 * (1.0 - Math.cos(phaseFrac * Math.PI * 2));

  const calcAlt = (ms) => {
    const d = (ms / 86400000) - 10957.5; // days since J2000
    const L = (218.316 + 13.176396 * d) * DEG;
    const M = (134.963 + 13.064993 * d) * DEG;
    const F = (93.272 + 13.229350 * d) * DEG;
    const lon = L + 6.289 * DEG * Math.sin(M);
    const lat = 5.128 * DEG * Math.sin(F);
    const e = 23.4397 * DEG;

    const sinL = Math.sin(lon), cosL = Math.cos(lon);
    const sinB = Math.sin(lat), cosB = Math.cos(lat);
    const ra = Math.atan2(sinL * Math.cos(e) - Math.tan(lat) * Math.sin(e), cosL);
    const dec = Math.asin(Math.max(-1, Math.min(1, sinB * Math.cos(e) + cosB * Math.sin(e) * sinL)));

    const lw = -lonDeg * DEG;
    const phi = latDeg * DEG;
    const sidereal = (280.16 + 360.9856235 * d) * DEG - lw;
    const H = sidereal - ra;
    const sinAlt = Math.sin(phi) * Math.sin(dec) + Math.cos(phi) * Math.cos(dec) * Math.cos(H);
    return Math.asin(Math.max(-1, Math.min(1, sinAlt))) / DEG; // degrees -90..+90
  };

  const altNow = calcAlt(dateMs);
  const altNext = calcAlt(dateMs + 600000); // +10 min
  return { illumination, elevation: altNow, rising: altNext >= altNow };
}

const GLSL_HOLO_ARM_WAVE = `
  uniform vec4 uArm0;
  uniform vec4 uArm1;
  uniform vec4 uArm2;
  uniform float uArmTime;
  uniform float uAnyArmActive;
  uniform mat3 uRootMat;
  uniform mat3 uRootInvMat;

  vec3 _evalHoloLightningArm(vec3 dir, float r, vec4 arm, inout float glowAcc) {
    if (arm.w < -0.5) return vec3(0.0);
    float dCos = dot(dir, arm.xyz);
    float coneMask = smoothstep(0.5898, 0.8298, dCos);
    if (coneMask < 0.001) return vec3(0.0);
    float distToHead = r - arm.w;
    float env = exp(-(distToHead * distToHead) / 0.2116);
    float mask = coneMask * env * smoothstep(0.35, 0.95, r);
    if (mask < 0.001) return vec3(0.0);

    vec3 refUp = abs(arm.y) < 0.9 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
    vec3 tangA = normalize(cross(arm.xyz, refUp));
    vec3 tangB = cross(arm.xyz, tangA);

    float phase = distToHead * 18.0 - uArmTime * 6.0;
    float j1 = sin(phase * 1.8 + dir.x * 14.0);
    float j2 = sin(phase * 3.7 - dir.y * 21.0 + uArmTime * 11.0) * 0.65;
    float j3 = sin(phase * 6.1 + dir.z * 29.0) * 0.4;
    float jolt = (j1 + j2 + j3) * 0.55;
    glowAcc = max(glowAcc, mask * (0.6 + 1.1 * min(1.2, abs(jolt))));
    return (tangA * jolt + tangB * (j2 - j3) * 0.7 + dir * abs(jolt) * 0.45) * (0.14 * mask);
  }

  vec3 applyHoloArmWaveWorld(vec3 worldPos, out float armGlow) {
    armGlow = 0.0;
    if (uAnyArmActive < 0.5) return worldPos;
    vec3 rp = uRootInvMat * worldPos;
    float r = length(rp);
    vec3 dir = rp / max(0.0001, r);
    vec3 dispRoot = _evalHoloLightningArm(dir, r, uArm0, armGlow)
                  + _evalHoloLightningArm(dir, r, uArm1, armGlow)
                  + _evalHoloLightningArm(dir, r, uArm2, armGlow);
    return worldPos + uRootMat * dispRoot;
  }
`;

const HOLO_MESH_VERT = `
  uniform float uHalfArc;
  varying vec3 vNormalView;
  varying vec3 vViewDir;
  varying vec3 vLocalPos;
  varying float vArmGlow;
  varying float vDepth;
  ${GLSL_HOLO_ARM_WAVE}
  void main() {
    float ang = 1.57079632679 + position.x * uHalfArc;
    float ca = cos(ang);
    float sa = sin(ang);
    float r = position.y;
    vec3 localPos = vec3(ca * r, sa * r, position.z);

    vec3 localN;
    if (abs(normal.z) > 0.5) {
      localN = vec3(0.0, 0.0, normal.z);
    } else if (normal.y < -1.5) {
      float k = normal.x / max(0.05, r * uHalfArc);
      localN = normalize(vec3(-ca - k * sa, -sa + k * ca, 0.0));
    } else {
      localN = vec3(normal.x * ca - normal.y * sa, normal.x * sa + normal.y * ca, 0.0);
    }

    vec3 worldPos = (modelMatrix * vec4(localPos, 1.0)).xyz;
    float ag = 0.0;
    vec3 displacedWorld = applyHoloArmWaveWorld(worldPos, ag);
    vec4 mvPos = viewMatrix * vec4(displacedWorld, 1.0);
    float centerZ = (viewMatrix * vec4(0.0, 0.0, 0.0, 1.0)).z;
    float relZ = mvPos.z - centerZ;
    vDepth = clamp(0.68 + relZ * 0.11, 0.26, 1.0);
    vNormalView = normalize(normalMatrix * localN);
    vViewDir = normalize(-mvPos.xyz);
    vLocalPos = localPos;
    vArmGlow = ag;
    gl_Position = projectionMatrix * mvPos;
  }
`;

const HOLO_MESH_FRAG = `
  uniform vec3 uColor;
  uniform vec3 uBrightColor;
  uniform float uFaceOpacity;
  uniform float uWallFresnel;
  uniform float uFresnelPower;
  uniform float uScanlines;
  uniform float uDimFactor;
  uniform float uMaxAlpha;
  uniform float uTime;
  uniform float uMasterBrightness;
  varying vec3 vNormalView;
  varying vec3 vViewDir;
  varying vec3 vLocalPos;
  varying float vArmGlow;
  varying float vDepth;
  void main() {
    vec3 N = normalize(vNormalView);
    if (!gl_FrontFacing) N = -N;
    vec3 V = normalize(vViewDir);
    float ndotv = clamp(abs(dot(N, V)), 0.0, 1.0);
    float fresnel = pow(1.0 - ndotv, uFresnelPower);
    float scan = 0.5 + 0.5 * sin(vLocalPos.y * 28.0 + vLocalPos.z * 22.0 - uTime * 2.4);
    float scanFactor = mix(1.0, 0.72 + 0.42 * scan, uScanlines);
    float glow = vArmGlow * 0.1;
    vec3 col = mix(uColor, uBrightColor, clamp(fresnel * 0.78 + glow * 0.5, 0.0, 1.0));
    col *= (0.95 + fresnel * 0.85 + glow) * scanFactor * uDimFactor * (0.45 + 0.55 * vDepth) * uMasterBrightness;
    float alpha = ((uFaceOpacity + fresnel * uWallFresnel) * scanFactor + glow * 0.35) * uDimFactor * vDepth * uMasterBrightness;
    gl_FragColor = vec4(col, clamp(alpha, 0.0, uMaxAlpha));
  }
`;

const HOLO_EDGE_VERT = `
  uniform float uHalfArc;
  varying float vArmGlow;
  varying float vDepth;
  ${GLSL_HOLO_ARM_WAVE}
  void main() {
    float ang = 1.57079632679 + position.x * uHalfArc;
    vec3 localPos = vec3(cos(ang) * position.y, sin(ang) * position.y, position.z);
    vec3 worldPos = (modelMatrix * vec4(localPos, 1.0)).xyz;
    float ag = 0.0;
    vec3 displacedWorld = applyHoloArmWaveWorld(worldPos, ag);
    vec4 mvPos = viewMatrix * vec4(displacedWorld, 1.0);
    float centerZ = (viewMatrix * vec4(0.0, 0.0, 0.0, 1.0)).z;
    vDepth = clamp(0.68 + (mvPos.z - centerZ) * 0.11, 0.26, 1.0);
    vArmGlow = ag;
    gl_Position = projectionMatrix * mvPos;
  }
`;

const HOLO_EDGE_FRAG = `
  uniform vec3 uColor;
  uniform float uOpacity;
  uniform float uMasterBrightness;
  varying float vArmGlow;
  varying float vDepth;
  void main() {
    float glow = vArmGlow * 0.1;
    gl_FragColor = vec4(uColor * (1.0 + glow) * uMasterBrightness, clamp((uOpacity + glow * 0.25) * vDepth * uMasterBrightness, 0.0, 0.95));
  }
`;

class HoloArcUnit {
  constructor(parent, sharedArmUniforms, showEdges = true) {
    this.gimbal = new Group();
    this.pivot = new Group();
    this.gimbal.add(this.pivot);
    this.gimbal.visible = false;
    parent.add(this.gimbal);

    this.uniforms = {
      uHalfArc: { value: 0.9 },
      uColor: { value: new Color('#ff8c1a') },
      uBrightColor: { value: new Color('#fff0bd') },
      uFaceOpacity: { value: HOLO_STYLE.faceOpacity },
      uWallFresnel: { value: HOLO_STYLE.wallFresnel },
      uFresnelPower: { value: HOLO_STYLE.fresnelPower },
      uScanlines: { value: HOLO_STYLE.scanlines },
      uDimFactor: { value: 1.0 },
      uMaxAlpha: { value: 0.96 },
      uTime: { value: 0.0 },
      ...sharedArmUniforms
    };
    this.mat = new ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: DoubleSide,
      blending: NormalBlending,
      uniforms: this.uniforms,
      vertexShader: HOLO_MESH_VERT,
      fragmentShader: HOLO_MESH_FRAG
    });
    this.edgeUniforms = {
      uHalfArc: { value: 0.9 },
      uColor: { value: new Color('#fff0bd') },
      uOpacity: { value: HOLO_STYLE.edgeOpacity },
      ...sharedArmUniforms
    };
    this.edgeMat = new ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: NormalBlending,
      uniforms: this.edgeUniforms,
      vertexShader: HOLO_EDGE_VERT,
      fragmentShader: HOLO_EDGE_FRAG
    });
    this.mesh = null;
    this.edges = null;
    this._geoKey = '';
    this._showEdges = showEdges;
  }

  setShowEdges(show) {
    this._showEdges = Boolean(show);
    if (this.edges) this.edges.visible = this._showEdges;
  }

  ensureGeometry(radius, arcDeg, radialWidth, depth) {
    if (arcDeg < 3.5) {
      this.gimbal.visible = false;
      return false;
    }
    const safeArc = Math.max(4, Math.min(340, arcDeg));
    const halfArc = (safeArc * DEG) * 0.5;
    this.uniforms.uHalfArc.value = halfArc;
    this.edgeUniforms.uHalfArc.value = halfArc;

    const key = `${radius.toFixed(3)}|${radialWidth.toFixed(3)}|${depth.toFixed(3)}`;
    if (key === this._geoKey && this.mesh) return true;
    this._geoKey = key;

    if (this.mesh) this.pivot.remove(this.mesh);
    if (this.edges) this.pivot.remove(this.edges);

    const { meshGeo, edgeGeo } = getParametricHoloArcGeometries(radius, radialWidth, depth);
    this.mesh = new Mesh(meshGeo, this.mat);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = -2;
    this.pivot.add(this.mesh);

    this.edges = new LineSegments(edgeGeo, this.edgeMat);
    this.edges.frustumCulled = false;
    this.edges.renderOrder = -1;
    this.edges.visible = this._showEdges;
    this.pivot.add(this.edges);
    return true;
  }

  setStyle(baseCol, brightCol, dim = 1.0, opacity = 1.0, maxAlpha = 0.96) {
    const op = Math.max(0.05, opacity);
    this.uniforms.uColor.value.copy(baseCol);
    this.uniforms.uBrightColor.value.copy(brightCol);
    this.uniforms.uFaceOpacity.value = HOLO_STYLE.faceOpacity * op;
    this.uniforms.uWallFresnel.value = HOLO_STYLE.wallFresnel * op;
    this.uniforms.uDimFactor.value = dim;
    this.uniforms.uMaxAlpha.value = maxAlpha;
    this.edgeUniforms.uColor.value.copy(brightCol);
    this.edgeUniforms.uOpacity.value = Math.min(maxAlpha, HOLO_STYLE.edgeOpacity * op * dim);
  }

  dispose() {
    this.mat.dispose();
    this.edgeMat.dispose();
    this.gimbal.parent?.remove(this.gimbal);
  }
}

export class HoloArcSystem {
  constructor(scene, armUniforms = null, brightnessUniform = null) {
    this.root = new Group();
    scene.add(this.root);

    this._rootMat3 = new Matrix3();
    this._rootInvMat3 = new Matrix3();
    this._tmpMat4 = new Matrix4();
    this._showEdges = true;
    this._sharedArmUniforms = {
      uArm0: armUniforms?.uArm0 || { value: new Vector4(1, 0, 0, -10) },
      uArm1: armUniforms?.uArm1 || { value: new Vector4(0, 1, 0, -10) },
      uArm2: armUniforms?.uArm2 || { value: new Vector4(0, 0, 1, -10) },
      uArmTime: armUniforms?.uArmTime || { value: 0 },
      uAnyArmActive: armUniforms?.uAnyArmActive || { value: 0 },
      uMasterBrightness: brightnessUniform || { value: 1.0 },
      uRootMat: { value: this._rootMat3 },
      uRootInvMat: { value: this._rootInvMat3 }
    };

    this.sunUnit = null;
    this.moonUnit = null;
    this.presenceUnits = [];
    this.aiUnits = [];
    this.weatherUnit = null;
    this.energyUnit = null;

    // Live data state (updated from hass)
    this.sunElev = 35;
    this.sunRising = true;
    this.hasSunEntity = false;

    this.moonAstro = { illumination: 0.5, elevation: 0, rising: true };
    this._lastMoonCalcMs = 0;

    this.presenceCount = 0;
    this.weatherTempC = null;
    this.energyLoadNorm = 0;
    this._smoothEnergyLoad = 0;
    this._energyAngle = 0;
    this._aiBlend = 0;
    this._autoWeatherEid = '';
    this._autoEnergyEid = '';
    this._presenceRawRef = null;
    this._presenceParsed = [];

    this._colSun = new Color(ARC_PRESETS.sun.color);
    this._colSilver = new Color(ARC_PRESETS.moon.color);
    this._colCold = new Color(ARC_PRESETS.weather.colorCold);
    this._colHot = new Color(ARC_PRESETS.weather.colorHot);
    this._tmpA = new Color();
    this._tmpB = new Color();
    this._radiusOverrides = { ...ARC_LAYOUT_RADII.compact };
  }

  setLayout(layoutKey) {
    const preset = ARC_LAYOUT_RADII[layoutKey] || ARC_LAYOUT_RADII.compact;
    this._radiusOverrides = { ...preset };
  }

  setRadiusOverrides(overrides) {
    this._radiusOverrides = overrides && typeof overrides === 'object' ? { ...overrides } : null;
  }

  setShowEdges(show) {
    const next = Boolean(show);
    if (this._showEdges === next) return;
    this._showEdges = next;
    this._forEachUnit((u) => u.setShowEdges(next));
  }

  _forEachUnit(fn) {
    if (this.sunUnit) fn(this.sunUnit);
    if (this.moonUnit) fn(this.moonUnit);
    for (const u of this.presenceUnits) fn(u);
    for (const u of this.aiUnits) fn(u);
    if (this.weatherUnit) fn(this.weatherUnit);
    if (this.energyUnit) fn(this.energyUnit);
  }

  // Pre-instantiate AI Gyro units & one warm-up unit so zero shaders/VBOs allocate mid-animation
  prewarm(cfg) {
    const aiCfg = ARC_PRESETS.aiGyro;
    if (cfg?.enable_arc_ai_gyro) {
      while (this.aiUnits.length < aiCfg.count) {
        this.aiUnits.push(new HoloArcUnit(this.root, this._sharedArmUniforms, this._showEdges));
      }
      for (let i = 0; i < aiCfg.count; i++) {
        const b = aiCfg.bars[i];
        this.aiUnits[i].ensureGeometry(this._radiusOverrides?.aiGyro ?? b.radius, b.arcDeg, aiCfg.radialWidth, aiCfg.depth);
        this.aiUnits[i].gimbal.visible = false;
      }
    } else if (!this.sunUnit && !this.moonUnit && !this.aiUnits.length) {
      this.aiUnits.push(new HoloArcUnit(this.root, this._sharedArmUniforms, this._showEdges));
      const b = aiCfg.bars[0];
      this.aiUnits[0].ensureGeometry(this._radiusOverrides?.aiGyro ?? b.radius, b.arcDeg, aiCfg.radialWidth, aiCfg.depth);
      this.aiUnits[0].gimbal.visible = false;
    }
    const units = [];
    this._forEachUnit((u) => units.push(u));
    return units;
  }

  syncFromHass(hass, cfg) {
    if (!hass || !hass.states) return;

    // 1. Sun state (sun.sun)
    if (cfg.enable_arc_sun) {
      const sunSt = hass.states['sun.sun'];
      if (sunSt && sunSt.attributes && typeof sunSt.attributes.elevation === 'number') {
        this.sunElev = sunSt.attributes.elevation;
        this.sunRising = sunSt.attributes.rising !== false;
        this.hasSunEntity = true;
      } else {
        this.hasSunEntity = false;
      }
    }

    // 2. Moon astronomical calculation (every 30s)
    if (cfg.enable_arc_moon) {
      const nowMs = Date.now();
      if (nowMs - this._lastMoonCalcMs > 30000) {
        const lat = Number(hass.config?.latitude) || 51.16;
        const lon = Number(hass.config?.longitude) || 10.45;
        this.moonAstro = computeMoonAstro(nowMs, lat, lon);
        this._lastMoonCalcMs = nowMs;
      }
    }

    // 3. Presence count (from cfg.presence_entities)
    if (cfg.enable_arc_presence) {
      if (cfg.presence_entities !== this._presenceRawRef) {
        this._presenceRawRef = cfg.presence_entities;
        this._presenceParsed = Array.isArray(cfg.presence_entities)
          ? cfg.presence_entities
          : (typeof cfg.presence_entities === 'string' ? cfg.presence_entities.split(',').map((s) => s.trim()).filter(Boolean) : []);
      }
      let homeCount = 0;
      for (const eid of this._presenceParsed) {
        const st = hass.states[eid];
        if (!st) continue;
        const v = String(st.state || '').toLowerCase();
        if (v === 'home' || v === 'on' || v === 'true' || v === 'detected' || v === 'occupied') {
          homeCount++;
        }
      }
      this.presenceCount = Math.min(6, homeCount);
    } else {
      this.presenceCount = 0;
    }

    // 4. Weather / Outdoor Temperature (cache auto-detected entity id for O(1) lookup)
    if (cfg.enable_arc_weather) {
      let temp = null;
      const customEid = (cfg.arc_weather_entity || '').trim();
      let targetEid = customEid || this._autoWeatherEid;
      if (!targetEid || !hass.states[targetEid]) {
        targetEid = '';
        if (!customEid) {
          for (const eid in hass.states) {
            if (eid.startsWith('weather.') && typeof hass.states[eid]?.attributes?.temperature === 'number') {
              targetEid = eid;
              this._autoWeatherEid = eid;
              break;
            }
          }
        }
      }
      if (targetEid && hass.states[targetEid]) {
        const st = hass.states[targetEid];
        if (typeof st.attributes?.temperature === 'number') temp = st.attributes.temperature;
        else {
          const parsed = parseFloat(st.state);
          if (Number.isFinite(parsed)) temp = parsed;
        }
      }
      this.weatherTempC = temp;
    }

    // 5. Energy / Power / Load sensor (cache auto-detected entity id for O(1) lookup)
    if (cfg.enable_arc_energy) {
      let val = null;
      let unit = '';
      const customEid = (cfg.arc_energy_entity || '').trim();
      let targetEid = customEid || this._autoEnergyEid;
      if (!targetEid || !hass.states[targetEid]) {
        targetEid = '';
        if (!customEid) {
          for (const eid in hass.states) {
            if (!eid.startsWith('sensor.')) continue;
            const st = hass.states[eid];
            if (st?.attributes?.device_class === 'power' && Number.isFinite(parseFloat(st.state))) {
              targetEid = eid;
              this._autoEnergyEid = eid;
              break;
            }
          }
        }
      }
      if (targetEid && hass.states[targetEid]) {
        const st = hass.states[targetEid];
        const parsed = parseFloat(st.state);
        if (Number.isFinite(parsed)) {
          val = Math.abs(parsed);
          unit = String(st.attributes?.unit_of_measurement || '').trim();
        }
      }
      if (val !== null) {
        if (unit === 'kW') val *= 1000;
        const maxVal = unit === '%' ? 100 : Math.max(10, Number(cfg.arc_energy_max) || 3500);
        this.energyLoadNorm = Math.max(0, Math.min(1, val / maxVal));
      } else {
        this.energyLoadNorm = 0;
      }
    }
  }

  update(dt, elapsed, cfg, aiState, baseColor, brightColor, rootQuat = null) {
    if (rootQuat && this._sharedArmUniforms.uAnyArmActive.value > 0.5) {
      this._tmpMat4.makeRotationFromQuaternion(rootQuat);
      this._rootMat3.setFromMatrix4(this._tmpMat4);
      this._rootInvMat3.copy(this._rootMat3).transpose();
    }

    // 1. SUN ARC
    if (cfg.enable_arc_sun) {
      if (!this.sunUnit) this.sunUnit = new HoloArcUnit(this.root, this._sharedArmUniforms, this._showEdges);
      const p = ARC_PRESETS.sun;
      this.sunUnit.ensureGeometry(this._radiusOverrides?.sun ?? p.radius, p.arcDeg, p.radialWidth, p.depth);
      this.sunUnit.gimbal.visible = true;

      let angle;
      if (this.hasSunEntity) {
        const elevNorm = Math.max(-1, Math.min(1, this.sunElev / 90));
        angle = Math.acos(elevNorm) * (this.sunRising ? 1 : -1);
      } else {
        const now = new Date();
        const hour = now.getHours() + now.getMinutes() / 60;
        angle = ((12.0 - hour) / 24.0) * Math.PI * 2;
      }
      this.sunUnit.gimbal.rotation.set(p.planeTiltX * DEG, p.planeTiltY * DEG, 0);
      this.sunUnit.pivot.rotation.z = angle;
      const dayF = MathUtils.smoothstep(Math.cos(angle), -0.25, 0.15);
      const dim = p.nightDim + (1.0 - p.nightDim) * dayF;
      const sunMix = cfg.arc_sun_tint !== false ? p.colorMix : 0.0;
      this._tmpA.copy(baseColor).lerp(this._colSun, sunMix);
      this._tmpB.copy(brightColor).lerp(this._colSun, sunMix * 0.55);
      this.sunUnit.setStyle(this._tmpA, this._tmpB, dim, p.opacity, p.maxAlpha);
      this.sunUnit.uniforms.uTime.value = elapsed;
    } else if (this.sunUnit) {
      this.sunUnit.gimbal.visible = false;
    }

    // 2. MOON ARC
    if (cfg.enable_arc_moon) {
      if (!this.moonUnit) this.moonUnit = new HoloArcUnit(this.root, this._sharedArmUniforms, this._showEdges);
      const p = ARC_PRESETS.moon;
      const moonArcDeg = p.minArcDeg + (p.maxArcDeg - p.minArcDeg) * this.moonAstro.illumination;
      if (this.moonUnit.ensureGeometry(this._radiusOverrides?.moon ?? p.radius, moonArcDeg, p.radialWidth, p.depth)) {
        this.moonUnit.gimbal.visible = true;
        const elevNorm = Math.max(-1, Math.min(1, this.moonAstro.elevation / 90));
        const angle = Math.acos(elevNorm) * (this.moonAstro.rising ? 1 : -1);
        this.moonUnit.gimbal.rotation.set(p.planeTiltX * DEG, p.planeTiltY * DEG, 0);
        this.moonUnit.pivot.rotation.z = angle;
        const upF = MathUtils.smoothstep(Math.cos(angle), -0.25, 0.15);
        const dim = p.nightDim + (1.0 - p.nightDim) * upF;
        const moonMix = cfg.arc_moon_tint !== false ? p.silverTint : 0.0;
        this._tmpA.copy(baseColor).lerp(this._colSilver, moonMix);
        this._tmpB.copy(brightColor).lerp(this._colSilver, moonMix * 0.7);
        this.moonUnit.setStyle(this._tmpA, this._tmpB, dim, p.opacity, p.maxAlpha);
        this.moonUnit.uniforms.uTime.value = elapsed;
      }
    } else if (this.moonUnit) {
      this.moonUnit.gimbal.visible = false;
    }

    // 3. PRESENCE ARCS
    const pCount = cfg.enable_arc_presence ? this.presenceCount : 0;
    while (this.presenceUnits.length < pCount) {
      this.presenceUnits.push(new HoloArcUnit(this.root, this._sharedArmUniforms, this._showEdges));
    }
    const pr = ARC_PRESETS.presence;
    const prBase = this._radiusOverrides?.presence ?? pr.baseRadius;
    const prStep = this._radiusOverrides?.presenceStep ?? pr.radiusStep;
    for (let i = 0; i < this.presenceUnits.length; i++) {
      const u = this.presenceUnits[i];
      if (i < pCount) {
        const r = prBase + i * prStep;
        u.ensureGeometry(r, pr.arcDeg, pr.radialWidth, pr.depth);
        u.gimbal.visible = true;
        const dir = i % 2 === 0 ? 1 : -1;
        const tx = (pr.baseTiltX + i * pr.tiltStepX) * DEG;
        const ty = (i * pr.tiltStepY) * DEG + elapsed * pr.axisRotSpeed * dir;
        u.gimbal.rotation.set(tx, ty, 0);
        u.pivot.rotation.z = i * pr.angleSpreadDeg * DEG + elapsed * pr.orbitSpeed * dir;
        u.setStyle(baseColor, brightColor, 0.92, pr.opacity, pr.maxAlpha);
        u.uniforms.uTime.value = elapsed + i * 1.3;
      } else {
        u.gimbal.visible = false;
      }
    }

    // 4. AI GYRO ARCS (active ONLY while thinking/processing, smooth fade out once speaking or idle)
    const aiActive = cfg.enable_arc_ai_gyro && (aiState === 'thinking' || aiState === 'processing');
    const targetAi = aiActive ? 1.0 : 0.0;
    this._aiBlend += (targetAi - this._aiBlend) * (1.0 - Math.exp(-5.5 * dt));
    const aiCfg = ARC_PRESETS.aiGyro;
    if (this._aiBlend > 0.015) {
      while (this.aiUnits.length < aiCfg.count) {
        this.aiUnits.push(new HoloArcUnit(this.root, this._sharedArmUniforms, this._showEdges));
      }
      const sc = 0.86 + 0.14 * this._aiBlend;
      for (let i = 0; i < aiCfg.count; i++) {
        const u = this.aiUnits[i];
        const b = aiCfg.bars[i];
        u.ensureGeometry(this._radiusOverrides?.aiGyro ?? b.radius, b.arcDeg, aiCfg.radialWidth, aiCfg.depth);
        u.gimbal.visible = true;
        u.gimbal.scale.setScalar(sc);
        u.gimbal.rotation.set(
          b.tiltX * DEG + Math.sin(elapsed * 0.7 + i) * 0.12,
          b.tiltY * DEG + elapsed * aiCfg.axisRotSpeed * b.dir,
          0
        );
        u.pivot.rotation.z = elapsed * aiCfg.orbitSpeed * b.dir + i * 1.4;
        u.setStyle(baseColor, brightColor, this._aiBlend, aiCfg.opacity, aiCfg.maxAlpha);
        u.uniforms.uTime.value = elapsed * 1.8 + i;
      }
    } else if (this.aiUnits.length) {
      for (const u of this.aiUnits) u.gimbal.visible = false;
    }

    // 5. WEATHER / TEMPERATURE ARC
    if (cfg.enable_arc_weather && this.weatherTempC !== null) {
      if (!this.weatherUnit) this.weatherUnit = new HoloArcUnit(this.root, this._sharedArmUniforms, this._showEdges);
      const w = ARC_PRESETS.weather;
      const tempNorm = Math.max(0, Math.min(1, (this.weatherTempC - (-10)) / 50));
      const wArc = w.minArcDeg + (w.maxArcDeg - w.minArcDeg) * tempNorm;
      if (this.weatherUnit.ensureGeometry(this._radiusOverrides?.weather ?? w.radius, wArc, w.radialWidth, w.depth)) {
        this.weatherUnit.gimbal.visible = true;
        this.weatherUnit.gimbal.rotation.set(w.planeTiltX * DEG, w.planeTiltY * DEG, 0);
        this.weatherUnit.pivot.rotation.z = -w.positionDeg * DEG + elapsed * w.orbitSpeed;
        this._tmpA.copy(this._colCold).lerp(this._colHot, tempNorm);
        this._tmpB.copy(baseColor).lerp(this._tmpA, w.thermalTint);
        this.weatherUnit.setStyle(this._tmpB, brightColor, 0.90, w.opacity, w.maxAlpha);
        this.weatherUnit.uniforms.uTime.value = elapsed;
      }
    } else if (this.weatherUnit) {
      this.weatherUnit.gimbal.visible = false;
    }

    // 6. ENERGY / LOAD ARC
    if (cfg.enable_arc_energy) {
      if (!this.energyUnit) this.energyUnit = new HoloArcUnit(this.root, this._sharedArmUniforms, this._showEdges);
      const e = ARC_PRESETS.energy;
      this._smoothEnergyLoad += (this.energyLoadNorm - this._smoothEnergyLoad) * (1.0 - Math.exp(-3.0 * dt));
      const eArc = e.minArcDeg + (e.maxArcDeg - e.minArcDeg) * this._smoothEnergyLoad;
      if (this.energyUnit.ensureGeometry(this._radiusOverrides?.energy ?? e.radius, eArc, e.radialWidth, e.depth)) {
        this.energyUnit.gimbal.visible = true;
        this._energyAngle += dt * (e.baseSpeed + this._smoothEnergyLoad * e.loadSpeedBoost);
        this.energyUnit.gimbal.rotation.set(
          e.planeTiltX * DEG,
          e.planeTiltY * DEG + elapsed * e.axisRotSpeed,
          0
        );
        this.energyUnit.pivot.rotation.z = this._energyAngle;
        this.energyUnit.setStyle(baseColor, brightColor, 0.75 + 0.25 * this._smoothEnergyLoad, e.opacity, e.maxAlpha);
        this.energyUnit.uniforms.uTime.value = elapsed * (1.0 + this._smoothEnergyLoad * 1.5);
      }
    } else if (this.energyUnit) {
      this.energyUnit.gimbal.visible = false;
    }
  }

  dispose() {
    this.sunUnit?.dispose();
    this.moonUnit?.dispose();
    this.presenceUnits.forEach((u) => u.dispose());
    this.aiUnits.forEach((u) => u.dispose());
    this.weatherUnit?.dispose();
    this.energyUnit?.dispose();
    this.root.parent?.remove(this.root);
  }
}
