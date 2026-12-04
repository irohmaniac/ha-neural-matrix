import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  Color,
  DoubleSide,
  Group,
  MathUtils,
  Mesh,
  Points,
  ShaderMaterial,
  SphereGeometry
} from 'three';

/**
 * Natural Core — Optional 3D Fluid Silk-Membrane Core + Floating Sparks
 * Adapted from the Holographic AI Matrix Visualizer for 60 FPS HA Lovelace rendering:
 * - No multi-pass EffectComposer / UnrealBloomPass (uses AdditiveBlending + gradeColor)
 * - Quality-tier tessellation & shader LOD (low / medium / high)
 * - ~15% larger spatial extent than the classic iris core
 * - Supports theme color blending, Assist states (idle/listening/wakeword/thinking/speaking),
 *   music beat reactivity, CPU heartbeat, and speaking nerve-lightning arms (uArm0..2).
 */

const NATURAL_MODES = {
  idle: {
    amplitude: 0.86, waveFreq: 0.84, flowSpeed: 0.60,
    spikeAmount: 0.0, spikeSharpness: 2.2, highFreqAmount: 0.0, highFreqSpeed: 1.0,
    pulseDepth: 0.08, pulseSpeed: 0.6, reactivity: 0.05,
    opacityScale: 1.0, brightness: 1.40, sparkBrightness: 1.0
  },
  listening: {
    amplitude: 1.0, waveFreq: 0.93, flowSpeed: 2.25,
    spikeAmount: 0.0, spikeSharpness: 1.8, highFreqAmount: 0.0, highFreqSpeed: 1.0,
    pulseDepth: 0.08, pulseSpeed: 2.5, reactivity: 0.14,
    micScaleBoost: 0.12, micGlowBoost: 0.18,
    opacityScale: 1.10, brightness: 1.35, sparkBrightness: 0.55
  },
  wakeword: {
    amplitude: 0.74, waveFreq: 0.85, flowSpeed: 1.60,
    spikeAmount: 0.0, spikeSharpness: 2.0, highFreqAmount: 0.0, highFreqSpeed: 1.5,
    wakePeakAmp: 0.62, wakeScaleBoost: 0.39, wakeRipple: 0.34,
    wakeAttack: 0.14, wakeDecay: 1.0, wakeSettleDuration: 0.90,
    opacityScale: 0.90, brightness: 1.35, sparkBrightness: 1.45
  },
  thinking: {
    amplitude: 0.96, waveFreq: 1.18, flowSpeed: 2.65,
    spikeAmount: 0.08, spikeSharpness: 2.1, highFreqAmount: 0.02, highFreqSpeed: 1.8,
    pulseDepth: 0.09, pulseSpeed: 2.2, reactivity: 0.12,
    opacityScale: 1.05, brightness: 1.50, sparkBrightness: 1.25
  },
  speaking: {
    amplitude: 1.26, waveFreq: 0.52, flowSpeed: 2.85,
    spikeAmount: 0.0, spikeSharpness: 1.0, highFreqAmount: 0.0, highFreqSpeed: 0.5,
    speechDynamic: 0.58, pulseDepth: 0.11,
    opacityScale: 0.88, brightness: 1.80, sparkBrightness: 1.35
  },
  music: {
    amplitude: 0.54, waveFreq: 1.40, flowSpeed: 3.50,
    spikeAmount: 0.0, spikeSharpness: 2.6, highFreqAmount: 0.0, highFreqSpeed: 4.2,
    bassPunch: 0.12, trebleDance: 0.35,
    opacityScale: 1.0, brightness: 1.40, sparkBrightness: 1.60
  }
};

const CLOTH_DISPLACEMENT_GLSL = `
  vec4 permute(vec4 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }
  vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

  float snoise(vec3 v) {
    const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);

    vec3 i  = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);

    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);

    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;

    i = mod(i, 289.0);
    vec4 p = permute(permute(permute(
                i.z + vec4(0.0, i1.z, i2.z, 1.0))
              + i.y + vec4(0.0, i1.y, i2.y, 1.0))
              + i.x + vec4(0.0, i1.x, i2.x, 1.0));

    float n_ = 0.142857142857;
    vec3 ns = n_ * D.wyz - D.xzx;

    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);

    vec4 x = x_ * ns.x + ns.yyyy;
    vec4 y = y_ * ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);

    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);

    vec4 s0 = floor(b0) * 2.0 + 1.0;
    vec4 s1 = floor(b1) * 2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));

    vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;

    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);

    vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
    p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;

    vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
  }

  vec3 computeSilkPosition(vec3 basePos, float time, float highTime, float amplitude, float detailScale) {
    vec3 dir = normalize(basePos);
    float radius = length(basePos);
    // Scale displacements proportionally from prototype sphere (2.05) to Natural Core (~0.86 base * uScale/1.9)
    float dispScale = radius / 2.05;

    vec3 flow = vec3(time * 0.075, -time * 0.06, time * 0.05);
    float primaryWave = snoise(dir * uWaveFreq + flow);
    float totalWave = primaryWave;
    if (detailScale > 0.5) {
      float secondaryWave = snoise(dir * (uWaveFreq * 1.5) - flow * 0.85 + vec3(4.2, 8.7, 2.1));
      totalWave = (primaryWave * 0.72) + (secondaryWave * 0.28);
    }

    float spikeWave = 0.0;
    if (detailScale > 0.5 && uSpikeAmount > 0.0005) {
      vec3 spikeFlow = vec3(highTime * 0.35, -highTime * 0.28, highTime * 0.22);
      float nSpike1 = snoise(dir * (uWaveFreq * 2.35) + spikeFlow);
      float ridge1 = 1.0 - abs(nSpike1);
      float combinedRidge = pow(clamp(ridge1, 0.0, 1.0), uSpikeSharpness);
      spikeWave = (combinedRidge - 0.32) * uSpikeAmount;
    }

    float hfWave = 0.0;
    if (uHighFreqAmount > 0.0005) {
      float hf1 = snoise(dir * 5.2 + vec3(0.0, highTime * 1.5, highTime * 1.1));
      float hf2 = sin(dir.y * 13.0 + highTime * 5.5) * 0.35;
      hfWave = (hf1 * 0.7 + hf2 * 0.3) * uHighFreqAmount;
    }

    float wakeWave = 0.0;
    if (uWakeRipple > 0.0005) {
      float distToRing = abs(dir.y - uWakeProgress);
      float ringProfile = exp(-distToRing * distToRing * 10.0);
      wakeWave = ringProfile * uWakeRipple;
    }

    vec3 stretch = vec3(1.08, 0.96, 1.04);
    float finalRadius = (radius * (1.0 + uScalePulse)) + ((totalWave * amplitude) + spikeWave + hfWave + wakeWave) * dispScale;
    return (dir * stretch) * finalRadius;
  }

  vec3 _evalBubbleLightningArm(vec3 dir, float r, vec4 arm, inout float glowAcc) {
    if (arm.w < -0.5) return vec3(0.0);
    float dCos = dot(dir, arm.xyz);
    float coneMask = smoothstep(0.55, 0.84, dCos);
    if (coneMask < 0.001) return vec3(0.0);
    float distToHead = r - arm.w;
    float env = exp(-(distToHead * distToHead) / 0.26);
    float mask = coneMask * env * smoothstep(0.20, 0.65, r);
    if (mask < 0.001) return vec3(0.0);

    vec3 refUp = abs(arm.y) < 0.9 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
    vec3 tangA = normalize(cross(arm.xyz, refUp));
    vec3 tangB = cross(arm.xyz, tangA);

    float phase = distToHead * 18.0 - uArmTime * 6.0;
    float j1 = sin(phase * 1.8 + dir.x * 14.0);
    float j2 = sin(phase * 3.7 - dir.y * 21.0 + uArmTime * 11.0) * 0.65;
    float j3 = sin(phase * 6.1 + dir.z * 29.0) * 0.4;
    float jolt = (j1 + j2 + j3) * 0.55;
    glowAcc = max(glowAcc, mask * (0.65 + 1.15 * min(1.2, abs(jolt))));
    return (tangA * jolt + tangB * (j2 - j3) * 0.7 + dir * abs(jolt) * 0.45) * (0.11 * mask);
  }
`;

export class NaturalCoreSystem {
  constructor(glslColorGrade, sharedUniforms) {
    this.group = new Group();
    this.group.visible = false;
    this._glslColorGrade = glslColorGrade;
    this._sharedUniforms = sharedUniforms;

    this._builtTier = null; // 'low' | 'medium' | 'high'
    this._mesh = null;
    this._sparks = null;

    this._lastMode = 'idle';
    this._prevAiState = 'idle';
    this._wakeActive = false;
    this._wakeElapsed = 0;
    this._wakeEnergy = 0;
    this._settleProgress = 1.0;
    this._wakeProgress = -1.3;
    this._accumFlowTime = 0;
    this._accumHighTime = 0;

    this._cur = {
      amplitude: NATURAL_MODES.idle.amplitude,
      waveFreq: NATURAL_MODES.idle.waveFreq,
      spikeAmount: 0,
      spikeSharpness: 2.2,
      highFreqAmount: 0,
      opacityScale: 1.0,
      brightness: NATURAL_MODES.idle.brightness,
      sparkBrightness: NATURAL_MODES.idle.sparkBrightness
    };

    this._mat = null;
    this._sparkMat = null;
  }

  _getTierConfig(quality) {
    if (quality === 'low') return { tier: 'low', segW: 48, segH: 36, sparks: 40, detail: 0.0 };
    if (quality === 'high') return { tier: 'high', segW: 112, segH: 84, sparks: 140, detail: 1.0 };
    return { tier: 'medium', segW: 80, segH: 60, sparks: 90, detail: 1.0 };
  }

  ensureBuilt(quality) {
    const tc = this._getTierConfig(quality);
    if (this._mesh && this._builtTier === tc.tier) {
      if (this._mat) this._mat.uniforms.uDetail.value = tc.detail;
      return;
    }

    this.dispose();
    this._builtTier = tc.tier;

    // Base radius 0.774 at core_size=1.9 (90% of initial 0.86 Natural Core)
    const geo = new SphereGeometry(0.774, tc.segW, tc.segH);

    this._mat = new ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: AdditiveBlending,
      side: DoubleSide,
      uniforms: {
        uTime: { value: 0 },
        uHighTime: { value: 0 },
        uScale: { value: 1.9 },
        uDetail: { value: tc.detail },
        uAmplitude: { value: NATURAL_MODES.idle.amplitude },
        uWaveFreq: { value: NATURAL_MODES.idle.waveFreq },
        uSpikeAmount: { value: 0 },
        uSpikeSharpness: { value: 2.2 },
        uHighFreqAmount: { value: 0 },
        uScalePulse: { value: 0 },
        uWakeRipple: { value: 0 },
        uWakeProgress: { value: -1.3 },
        uColorDeep: { value: new Color('#c44208') },
        uColorMid: { value: new Color('#ff8c1a') },
        uColorEdge: { value: new Color('#fff0bd') },
        uOpacityScale: { value: 1.0 },
        uBrightness: { value: NATURAL_MODES.idle.brightness },
        uCoreAlpha: this._sharedUniforms.coreAlpha,
        uSaturation: this._sharedUniforms.saturation,
        uColorBoost: this._sharedUniforms.colorBoost,
        uMasterBrightness: this._sharedUniforms.masterBrightness,
        uArm0: this._sharedUniforms.arm0,
        uArm1: this._sharedUniforms.arm1,
        uArm2: this._sharedUniforms.arm2,
        uArmTime: this._sharedUniforms.armTime,
        uAnyArmActive: this._sharedUniforms.anyArmActive
      },
      vertexShader: `
        uniform float uTime;
        uniform float uHighTime;
        uniform float uScale;
        uniform float uDetail;
        uniform float uAmplitude;
        uniform float uWaveFreq;
        uniform float uSpikeAmount;
        uniform float uSpikeSharpness;
        uniform float uHighFreqAmount;
        uniform float uScalePulse;
        uniform float uWakeRipple;
        uniform float uWakeProgress;
        uniform vec4 uArm0;
        uniform vec4 uArm1;
        uniform vec4 uArm2;
        uniform float uArmTime;
        uniform float uAnyArmActive;

        varying vec3 vNormal;
        varying vec3 vViewPosition;
        varying float vFoldCompression;
        varying float vArmGlow;

        ${CLOTH_DISPLACEMENT_GLSL}

        void main() {
          float scaleRatio = max(0.25, uScale / 1.9);
          vec3 scaledBase = position * scaleRatio;

          vec3 p0 = computeSilkPosition(scaledBase, uTime, uHighTime, uAmplitude, uDetail);

          vec3 radial = normalize(scaledBase);
          vec3 refUp = abs(radial.y) < 0.99 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
          vec3 tangent = normalize(cross(refUp, radial));
          vec3 bitangent = cross(radial, tangent);

          float eps = 0.015;
          float r = length(scaledBase);
          float normalDetail = uDetail > 0.5 ? 1.0 : 0.0;
          vec3 p1 = computeSilkPosition(normalize(scaledBase + tangent * eps) * r, uTime, uHighTime, uAmplitude, normalDetail);
          vec3 p2 = computeSilkPosition(normalize(scaledBase + bitangent * eps) * r, uTime, uHighTime, uAmplitude, normalDetail);

          vec3 d1 = p1 - p0;
          vec3 d2 = p2 - p0;
          vec3 crossVec = cross(d1, d2);
          float deformedArea = length(crossVec);
          vec3 deformedNormal = deformedArea > 1e-6 ? (crossVec / deformedArea) : radial;
          if (dot(deformedNormal, radial) < 0.0) deformedNormal = -deformedNormal;

          float baseArea = eps * eps * r * r;
          vFoldCompression = clamp((baseArea / max(deformedArea, 1e-6)) - 0.8, 0.0, 1.5);

          float armGlow = 0.0;
          if (uAnyArmActive > 0.5) {
            float pr = length(p0);
            vec3 pDir = p0 / max(0.0001, pr);
            vec3 armDisp = _evalBubbleLightningArm(pDir, pr, uArm0, armGlow)
                         + _evalBubbleLightningArm(pDir, pr, uArm1, armGlow)
                         + _evalBubbleLightningArm(pDir, pr, uArm2, armGlow);
            p0 += armDisp;
          }
          vArmGlow = armGlow;

          vec4 mvPosition = modelViewMatrix * vec4(p0, 1.0);
          vViewPosition = -mvPosition.xyz;
          vNormal = normalize(normalMatrix * deformedNormal);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        uniform vec3 uColorDeep;
        uniform vec3 uColorMid;
        uniform vec3 uColorEdge;
        uniform float uOpacityScale;
        uniform float uBrightness;
        uniform float uCoreAlpha;

        varying vec3 vNormal;
        varying vec3 vViewPosition;
        varying float vFoldCompression;
        varying float vArmGlow;

        ${this._glslColorGrade}

        void main() {
          vec3 normal = normalize(vNormal);
          vec3 viewDir = normalize(vViewPosition);

          float ndotv = abs(dot(normal, viewDir));
          float fresnel = 1.0 - ndotv;

          float sheerBody = pow(fresnel, 1.55);
          float silkFold  = pow(fresnel, 3.3);
          float crispRim  = pow(fresnel, 6.2);
          float densityBoost = clamp(vFoldCompression, 0.0, 1.4);

          vec3 color = mix(uColorDeep, uColorMid, sheerBody * 0.85 + densityBoost * 0.15);
          color = mix(color, uColorEdge, clamp(silkFold * 0.85 + crispRim * 0.5, 0.0, 1.0));
          color += uColorEdge * (crispRim * 0.92 + silkFold * densityBoost * 0.42);

          // Nerve-lightning surge passing through the bubble during speaking/music (subtle accent)
          if (vArmGlow > 0.001) {
            color += uColorEdge * (vArmGlow * 0.42);
          }

          float alpha = clamp(
            (0.066 + sheerBody * 0.224 + silkFold * 0.448 + crispRim * 0.512 + densityBoost * 0.088 + vArmGlow * 0.112) * uOpacityScale,
            0.0,
            1.0
          );

          vec3 graded = gradeColor(color * (0.45 + alpha * 0.55) * uBrightness);
          gl_FragColor = vec4(graded, clamp(alpha * uCoreAlpha * uMasterBrightness, 0.0, 0.98));
        }
      `
    });

    this._mesh = new Mesh(geo, this._mat);
    this.group.add(this._mesh);

    // Lightweight floating sparks around the bubble
    const sparkCount = tc.sparks;
    const sparkGeo = new BufferGeometry();
    const sparkPos = new Float32Array(sparkCount * 3);
    const sparkPhase = new Float32Array(sparkCount);
    for (let i = 0; i < sparkCount; i++) {
      const r = 0.72 + Math.random() * 0.92;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      sparkPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      sparkPos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.88;
      sparkPos[i * 3 + 2] = r * Math.cos(phi);
      sparkPhase[i] = Math.random() * Math.PI * 2;
    }
    sparkGeo.setAttribute('position', new BufferAttribute(sparkPos, 3));
    sparkGeo.setAttribute('aPhase', new BufferAttribute(sparkPhase, 1));

    this._sparkMat = new ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uScale: { value: 1.9 },
        uColor: { value: new Color('#fff0bd') },
        uBrightness: { value: NATURAL_MODES.idle.sparkBrightness },
        uCoreAlpha: this._sharedUniforms.coreAlpha,
        uSaturation: this._sharedUniforms.saturation,
        uColorBoost: this._sharedUniforms.colorBoost,
        uMasterBrightness: this._sharedUniforms.masterBrightness
      },
      vertexShader: `
        uniform float uTime;
        uniform float uScale;
        attribute float aPhase;
        varying float vAlpha;
        void main() {
          float scaleRatio = max(0.25, uScale / 1.9);
          vec3 pos = position * scaleRatio;
          pos.y += sin(uTime * 0.45 + aPhase) * 0.07 * scaleRatio;
          vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
          float twinkle = 0.5 + 0.5 * sin(uTime * 2.2 + aPhase * 3.0);
          gl_PointSize = (18.0 / max(0.5, -mvPosition.z)) * (0.45 + twinkle * 0.65);
          vAlpha = 0.16 + twinkle * 0.56;
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        uniform vec3 uColor;
        uniform float uBrightness;
        uniform float uCoreAlpha;
        varying float vAlpha;
        ${this._glslColorGrade}
        void main() {
          float dist = length(gl_PointCoord - vec2(0.5));
          if (dist > 0.5) discard;
          float falloff = pow(1.0 - dist * 2.0, 2.0);
          vec3 col = gradeColor(uColor * falloff * uBrightness);
          gl_FragColor = vec4(col, clamp(vAlpha * falloff * uBrightness * uCoreAlpha, 0.0, 1.0));
        }
      `
    });

    this._sparks = new Points(sparkGeo, this._sparkMat);
    this.group.add(this._sparks);
  }

  triggerWakeWord() {
    this._wakeActive = true;
    this._wakeElapsed = 0;
    this._wakeEnergy = 0;
    this._settleProgress = 0;
    this._wakeProgress = -1.25;
  }

  setColors(deepCol, midCol, edgeCol) {
    if (!this._mat) return;
    this._mat.uniforms.uColorDeep.value.copy(deepCol);
    this._mat.uniforms.uColorMid.value.copy(midCol);
    this._mat.uniforms.uColorEdge.value.copy(edgeCol);
    if (this._sparkMat) {
      this._sparkMat.uniforms.uColor.value.copy(edgeCol);
    }
  }

  setScale(coreSize) {
    if (this._mat) this._mat.uniforms.uScale.value = coreSize;
    if (this._sparkMat) this._sparkMat.uniforms.uScale.value = coreSize;
  }

  update(dt, elapsed, params) {
    if (!this.group.visible || !this._mat) return;

    const {
      aiState = 'idle',
      audioLevel = 0,
      cpuPulse = 0,
      musicBeat = 0,
      hasRippleEffect = false,
      idleBreathing = true,
      coreQuality = 1.0
    } = params;

    // Trigger wake-word shockwave automatically when transitioning from idle -> listening/wakeword
    if ((aiState === 'listening' || aiState === 'wakeword') && this._prevAiState === 'idle') {
      this.triggerWakeWord();
    }
    this._prevAiState = aiState;

    // Determine effective Natural Core mode from HA state
    let modeKey = 'idle';
    if (aiState === 'responding' || aiState === 'speaking') modeKey = 'speaking';
    else if (aiState === 'thinking' || aiState === 'processing') modeKey = 'thinking';
    else if (aiState === 'listening') modeKey = this._wakeActive ? 'wakeword' : 'listening';
    else if (aiState === 'wakeword') modeKey = 'wakeword';
    else if (musicBeat > 0.004) modeKey = 'music';

    const cfg = NATURAL_MODES[modeKey] || NATURAL_MODES.idle;

    let ampAdd = 0;
    let scaleAdd = 0;
    let spikeAdd = 0;
    let hfAdd = 0;
    let brightAdd = 0;
    let speedMult = 1.0;
    let hfSpeedMult = 1.0;
    let wakeRipple = 0;
    let wakeProgress = -1.3;

    if (modeKey === 'idle') {
      const breath = idleBreathing ? Math.sin(elapsed * cfg.pulseSpeed * Math.PI) : 0;
      scaleAdd = breath * cfg.pulseDepth * 0.35 + cpuPulse * 0.85;
      ampAdd = breath * cfg.reactivity * 0.25 + cpuPulse * 0.65;
      brightAdd = cpuPulse * 1.4;
    } else if (modeKey === 'listening') {
      const micEnv = MathUtils.clamp(audioLevel, 0, 1);
      const pulseWave = Math.sin(elapsed * cfg.pulseSpeed * Math.PI);
      scaleAdd = (pulseWave * cfg.pulseDepth * 0.5) + (micEnv * (cfg.micScaleBoost ?? 0.12));
      ampAdd = micEnv * cfg.reactivity;
      brightAdd = micEnv * (cfg.micGlowBoost ?? 0.18);
      speedMult = 1.0 + micEnv * 0.45;
    } else if (modeKey === 'wakeword') {
      const attack = Math.max(0.02, cfg.wakeAttack);
      const decay = Math.max(0.10, cfg.wakeDecay);
      const settleDur = Math.max(0.15, cfg.wakeSettleDuration ?? 0.85);
      if (this._wakeActive) {
        this._wakeElapsed += dt;
        if (this._wakeElapsed <= attack) {
          const t = this._wakeElapsed / attack;
          this._wakeEnergy = 1.0 - Math.pow(1.0 - t, 3.0);
          this._settleProgress = 0.0;
        } else {
          const afterPeak = this._wakeElapsed - attack;
          const tDecay = Math.min(1.0, afterPeak / decay);
          this._wakeEnergy = Math.pow(1.0 - tDecay, 2.2);
          const tSettle = Math.min(1.0, afterPeak / settleDur);
          this._settleProgress = tSettle * tSettle * (3.0 - 2.0 * tSettle);
          if (tDecay >= 1.0 && tSettle >= 1.0) {
            this._wakeEnergy = 0.0;
            this._settleProgress = 1.0;
            this._wakeActive = false;
          }
        }
        this._wakeProgress += dt * (2.6 / (attack + decay * 0.65));
      }
      const e = this._wakeEnergy;
      ampAdd = e * cfg.wakePeakAmp;
      scaleAdd = e * cfg.wakeScaleBoost;
      brightAdd = e * 0.55;
      speedMult = 1.0 + e * 2.0;
      hfSpeedMult = 1.0 + e * 1.5;
      wakeRipple = e * cfg.wakeRipple;
      wakeProgress = this._wakeProgress;
    } else if (modeKey === 'thinking') {
      const pulse = 0.5 + 0.5 * Math.sin(elapsed * cfg.pulseSpeed * Math.PI);
      scaleAdd = pulse * cfg.pulseDepth * 0.65;
      ampAdd = pulse * cfg.reactivity;
      brightAdd = pulse * 0.22;
      speedMult = 1.15 + pulse * 0.35;
    } else if (modeKey === 'speaking') {
      const syl = MathUtils.clamp(audioLevel, 0, 1);
      const dyn = cfg.speechDynamic;
      ampAdd = syl * dyn * 0.45;
      scaleAdd = syl * cfg.pulseDepth;
      spikeAdd = syl * dyn * 0.42;
      hfAdd = syl * dyn * 0.08;
      brightAdd = syl * 0.42;
      speedMult = 1.0 + syl * 1.4;
      hfSpeedMult = 1.0 + syl * 1.8;
    } else if (modeKey === 'music') {
      const kick = MathUtils.clamp(musicBeat * 5.0, 0, 1.3);
      scaleAdd = kick * cfg.bassPunch;
      ampAdd = kick * cfg.trebleDance * 0.55;
      spikeAdd = kick * cfg.trebleDance * 0.7;
      hfAdd = kick * cfg.trebleDance * 0.14;
      brightAdd = kick * 0.48;
      speedMult = 1.0 + kick * 1.5;
      hfSpeedMult = 1.0 + kick * 2.0;
    }

    if (hasRippleEffect) {
      ampAdd = Math.max(ampAdd, 0.26);
      brightAdd = Math.max(brightAdd, 0.32);
      scaleAdd = Math.max(scaleAdd, 0.08);
    }

    const lerpRate = 1.0 - Math.exp(-dt * 8.0);
    this._cur.amplitude = MathUtils.lerp(this._cur.amplitude, cfg.amplitude, lerpRate);
    this._cur.waveFreq = MathUtils.lerp(this._cur.waveFreq, cfg.waveFreq, lerpRate);
    this._cur.spikeAmount = MathUtils.lerp(this._cur.spikeAmount, cfg.spikeAmount, lerpRate);
    this._cur.spikeSharpness = MathUtils.lerp(this._cur.spikeSharpness, cfg.spikeSharpness, lerpRate);
    this._cur.highFreqAmount = MathUtils.lerp(this._cur.highFreqAmount, cfg.highFreqAmount, lerpRate);
    this._cur.opacityScale = MathUtils.lerp(this._cur.opacityScale, cfg.opacityScale, lerpRate);
    this._cur.brightness = MathUtils.lerp(this._cur.brightness, cfg.brightness, lerpRate);
    this._cur.sparkBrightness = MathUtils.lerp(this._cur.sparkBrightness, cfg.sparkBrightness, lerpRate);

    this._accumFlowTime += dt * cfg.flowSpeed * speedMult;
    this._accumHighTime += dt * (cfg.highFreqSpeed || 1.0) * hfSpeedMult;

    const u = this._mat.uniforms;
    u.uTime.value = this._accumFlowTime;
    u.uHighTime.value = this._accumHighTime;
    u.uDetail.value = coreQuality > 0.5 ? 1.0 : 0.0;
    u.uAmplitude.value = this._cur.amplitude + ampAdd;
    u.uWaveFreq.value = this._cur.waveFreq;
    u.uSpikeAmount.value = this._cur.spikeAmount + spikeAdd;
    u.uSpikeSharpness.value = this._cur.spikeSharpness;
    u.uHighFreqAmount.value = this._cur.highFreqAmount + hfAdd;
    u.uScalePulse.value = scaleAdd;
    u.uWakeRipple.value = wakeRipple;
    u.uWakeProgress.value = wakeProgress;
    u.uOpacityScale.value = this._cur.opacityScale;
    u.uBrightness.value = this._cur.brightness + brightAdd;

    if (this._sparkMat) {
      this._sparkMat.uniforms.uTime.value = elapsed;
      this._sparkMat.uniforms.uBrightness.value = this._cur.sparkBrightness + brightAdd * 0.4;
      this._sparks.rotation.y = elapsed * 0.03;
    }

    this._mesh.rotation.set(
      0,
      Math.sin(elapsed * 0.14) * 0.25,
      Math.cos(elapsed * 0.11) * 0.12
    );
  }

  dispose() {
    if (this._mesh) {
      this.group.remove(this._mesh);
      this._mesh.geometry.dispose();
      this._mesh.material.dispose();
      this._mesh = null;
      this._mat = null;
    }
    if (this._sparks) {
      this.group.remove(this._sparks);
      this._sparks.geometry.dispose();
      this._sparks.material.dispose();
      this._sparks = null;
      this._sparkMat = null;
    }
    this._builtTier = null;
  }
}
