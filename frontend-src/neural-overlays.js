import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  Color,
  LineSegments,
  Mesh,
  PlaneGeometry,
  Points,
  ShaderMaterial
} from 'three';

const PRESENCE_ACTIVE_STATES = new Set(['home', 'on', 'detected', 'active', 'present', 'open']);

// =========================================================================
// 1. WOBBLE EQUALIZER TIMER RING (User's exact 106-bar wobble formula in 1 WebGL Draw Call!)
// =========================================================================
export class TimerWobbleRing {
  constructor(rootGroup, brightnessUniform = null) {
    this.count = 106;
    this.baseRadius = 4.65;
    this.amplitude = 0.62;
    this.frequency = 2.0;
    this.speed = 1.85; // calibrated for dt seconds (~0.03 per 60fps frame)
    this.barLength = 0.44;

    this.time = 0;
    this.visible = false;
    this.progress = 1.0; // 1.0 = full timer, 0.0 = elapsed
    this.finishFlash = 0;
    this.fade = 0;

    // Precompute static bar angles & unit circle sin/cos once
    this._angles = new Float32Array(this.count);
    this._cosAngles = new Float32Array(this.count);
    this._sinAngles = new Float32Array(this.count);
    for (let i = 0; i < this.count; i++) {
      const a = Math.PI * 0.5 - (i / this.count) * Math.PI * 2;
      this._angles[i] = a;
      this._cosAngles[i] = Math.cos(a);
      this._sinAngles[i] = Math.sin(a);
    }

    const vertCount = this.count * 2;
    this.positions = new Float32Array(vertCount * 3);
    this.alphas = new Float32Array(vertCount);

    const geo = new BufferGeometry();
    geo.setAttribute('position', new BufferAttribute(this.positions, 3));
    geo.setAttribute('aAlpha', new BufferAttribute(this.alphas, 1));
    this.geo = geo;

    this.mat = new ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: AdditiveBlending,
      uniforms: {
        uColor: { value: new Color('#ffaa38') },
        uBrightColor: { value: new Color('#fff5cc') },
        uFade: { value: 0.0 },
        uFlash: { value: 0.0 },
        uMasterBrightness: brightnessUniform || { value: 1.0 }
      },
      vertexShader: `
        attribute float aAlpha;
        varying float vAlpha;
        void main() {
          vAlpha = aAlpha;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying float vAlpha;
        uniform vec3 uColor;
        uniform vec3 uBrightColor;
        uniform float uFade;
        uniform float uFlash;
        uniform float uMasterBrightness;
        void main() {
          float a = vAlpha * uFade * uMasterBrightness;
          if (a < 0.01) discard;
          vec3 col = mix(uColor, uBrightColor, clamp(uFlash + vAlpha * 0.35, 0.0, 1.0));
          gl_FragColor = vec4(col * (1.25 + uFlash * 1.4) * uMasterBrightness, clamp(a, 0.0, 1.0));
        }
      `
    });

    this.mesh = new LineSegments(geo, this.mat);
    this.mesh.visible = false;
    this.mesh.frustumCulled = false;
    rootGroup.add(this.mesh);
  }

  setColor(primaryHex, brightHex) {
    this.mat.uniforms.uColor.value.set(primaryHex);
    this.mat.uniforms.uBrightColor.value.set(brightHex);
  }

  triggerFinishFlash() {
    this.finishFlash = 1.0;
    this.fade = Math.max(this.fade, 1.0);
    this.mesh.visible = true;
  }

  update(dt, active, progress, cameraQuat, rootQuat, invQ) {
    const targetFade = (active || this.finishFlash > 0.02) ? 1.0 : 0.0;
    this.fade += (targetFade - this.fade) * (1.0 - Math.exp(-dt * 6.0));
    if (this.finishFlash > 0) {
      this.finishFlash = Math.max(0, this.finishFlash - dt * 0.9);
    }

    if (this.fade < 0.01) {
      this.mesh.visible = false;
      return;
    }

    this.mesh.visible = true;
    this.time += dt * this.speed;
    this.progress = Math.max(0, Math.min(1, progress));

    // Billboard cleanly toward camera inside rotated rootGroup
    invQ.copy(rootQuat).invert();
    this.mesh.quaternion.copy(invQ).multiply(cameraQuat);

    const pos = this.positions;
    const alp = this.alphas;
    const angles = this._angles;
    const cosArr = this._cosAngles;
    const sinArr = this._sinAngles;
    const n = this.count;
    const freq = this.frequency;
    const t = this.time;
    const activeBars = this.finishFlash > 0.05 ? n : Math.ceil(this.progress * n);
    const halfAmp = this.amplitude * 0.5;

    for (let i = 0; i < n; i++) {
      const angle = angles[i];
      const wave1 = Math.sin(angle * freq + t);
      const wave2 = Math.cos(angle * (freq - 1) - t * 0.8);
      const wobble = (wave1 + wave2) * halfAmp;

      const isRemaining = i < activeBars;
      const r = this.baseRadius + wobble;
      const len = this.barLength + wobble * 0.15;
      const r1 = r - len * 0.5;
      const r2 = r + len * 0.5;

      const ca = cosArr[i];
      const sa = sinArr[i];
      const v0 = i * 2;
      const v1 = v0 + 1;

      pos[v0 * 3] = ca * r1;
      pos[v0 * 3 + 1] = sa * r1;
      pos[v0 * 3 + 2] = 0;

      pos[v1 * 3] = ca * r2;
      pos[v1 * 3 + 1] = sa * r2;
      pos[v1 * 3 + 2] = 0;

      const barAlpha = isRemaining ? 0.92 : 0.0;
      alp[v0] = barAlpha * 0.72;
      alp[v1] = barAlpha;
    }

    this.geo.attributes.position.needsUpdate = true;
    this.geo.attributes.aAlpha.needsUpdate = true;
    this.mat.uniforms.uFade.value = this.fade;
    this.mat.uniforms.uFlash.value = this.finishFlash;
  }

  dispose() {
    this.geo.dispose();
    this.mat.dispose();
    this.mesh.parent?.remove(this.mesh);
  }
}

// =========================================================================
// 2. 3D HOLOGRAPHIC SHOCKWAVE & ALARM OVERLAY (for neural_matrix.trigger_effect)
// =========================================================================
export class ShockwaveOverlay {
  constructor(rootGroup, brightnessUniform = null) {
    this._lastColor = '#ffaa38';
    const geo = new PlaneGeometry(11.6, 11.6);
    this.mat = new ShaderMaterial({
      transparent: true,
      depthWrite: false,
      depthTest: false,
      blending: AdditiveBlending,
      uniforms: {
        uProgress: { value: 0 },
        uOpacity: { value: 0 },
        uMode: { value: 0 }, // 0 = shockwave ring, 1 = alarm pulse, 2 = core burst
        uColor: { value: new Color('#ffaa38') },
        uMasterBrightness: brightnessUniform || { value: 1.0 }
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec2 vUv;
        uniform float uProgress;
        uniform float uOpacity;
        uniform float uMode;
        uniform vec3 uColor;
        uniform float uMasterBrightness;
        void main() {
          if (uOpacity < 0.01) discard;
          vec2 c = (vUv - 0.5) * 2.0;
          float d2 = dot(c, c);
          if (d2 > 1.0) discard;
          float d = sqrt(d2);

          float val = 0.0;
          if (uMode < 0.5) {
            float ring = exp(-abs(d - uProgress) * 24.0);
            float trail = smoothstep(uProgress - 0.24, uProgress, d) * step(d, uProgress) * 0.35;
            val = (ring + trail) * (1.0 - smoothstep(0.72, 1.0, uProgress));
          } else if (uMode < 1.5) {
            float r = 0.72 + 0.08 * sin(uProgress * 6.28318);
            float outer = exp(-abs(d - r) * 14.0) * 0.85;
            float hm = max(0.0, 1.0 - abs(d - 0.76));
            float hm2 = hm * hm;
            float halo = hm2 * hm2 * hm * 0.35;
            val = (outer + halo) * (0.55 + 0.45 * sin(uProgress * 6.28318));
          } else {
            float burst = exp(-d * (3.2 + uProgress * 4.0)) * (1.0 - uProgress);
            float ring = exp(-abs(d - uProgress * 0.75) * 18.0) * (1.0 - uProgress) * 0.9;
            val = burst * 1.4 + ring;
          }

          vec3 col = mix(uColor, vec3(1.0, 0.98, 0.92), clamp(val * 0.55, 0.0, 0.7));
          gl_FragColor = vec4(col * 1.4 * uMasterBrightness, clamp(val * uOpacity * uMasterBrightness, 0.0, 0.95));
        }
      `
    });
    this.mesh = new Mesh(geo, this.mat);
    this.mesh.visible = false;
    this.mesh.renderOrder = 995;
    rootGroup.add(this.mesh);
  }

  update(activeEffects, elapsed, cameraQuat, rootQuat, invQ) {
    // Pick highest-priority overlay effect (alarm > shockwave > core_burst)
    let chosen = null;
    for (const eff of activeEffects) {
      if (eff.effect === 'alarm' || eff.effect === 'shockwave' || eff.effect === 'core_burst') {
        if (!chosen || eff.effect === 'alarm') chosen = eff;
      }
    }
    if (!chosen) {
      this.mesh.visible = false;
      this.mat.uniforms.uOpacity.value = 0;
      return;
    }

    this.mesh.visible = true;
    invQ.copy(rootQuat).invert();
    this.mesh.quaternion.copy(invQ).multiply(cameraQuat);
    const colHex = chosen.color || '#ffaa38';
    if (colHex !== this._lastColor) {
      this._lastColor = colHex;
      this.mat.uniforms.uColor.value.set(colHex);
    }

    const age = Math.max(0, elapsed - chosen.startTime);
    const fadeIn = Math.min(1.0, age / 0.28);
    let fadeOut = 1.0;
    if (chosen.fadeOutStart !== undefined && chosen.fadeOutStart !== null) {
      fadeOut = Math.max(0.0, 1.0 - (elapsed - chosen.fadeOutStart) / 0.75);
    } else if (!chosen.persistent && chosen.duration > 0) {
      const rem = chosen.duration - age;
      if (rem < 0.85) fadeOut = Math.max(0.0, rem / 0.85);
    }
    const env = fadeIn * fadeOut * fadeOut; // smooth quadratic fade-out

    if (chosen.effect === 'alarm') {
      this.mat.uniforms.uMode.value = 1.0;
      this.mat.uniforms.uProgress.value = (age * 0.95) % 1.0;
      this.mat.uniforms.uOpacity.value = 0.85 * env;
    } else if (chosen.effect === 'core_burst') {
      this.mat.uniforms.uMode.value = 2.0;
      const cycle = chosen.persistent ? (age % 1.8) / 1.8 : Math.min(1, age / Math.max(0.8, chosen.duration));
      this.mat.uniforms.uProgress.value = cycle;
      this.mat.uniforms.uOpacity.value = 1.0 * env;
    } else {
      // shockwave: let the final ring finish expanding cleanly to the outer edge while fading smoothly
      this.mat.uniforms.uMode.value = 0.0;
      const cycleDur = 1.75;
      const cycle = (chosen.persistent || chosen.duration > 2.2)
        ? (age % cycleDur) / cycleDur
        : Math.min(1, age / Math.max(0.6, chosen.duration));
      this.mat.uniforms.uProgress.value = cycle;
      this.mat.uniforms.uOpacity.value = 0.95 * env;
    }
  }

  dispose() {
    this.mesh.geometry.dispose();
    this.mat.dispose();
    this.mesh.parent?.remove(this.mesh);
  }
}

// =========================================================================
// 3. PRESENCE ORBIT SYSTEM (User-selected residents / beacons orbiting the Core)
// =========================================================================
export class PresenceOrbitSystem {
  constructor(rootGroup, brightnessUniform = null) {
    this.maxItems = 16;
    this.items = []; // [{ entityId, active, angle, curR }]
    this._colHome = new Color('#7dffcf');
    this._colAway = new Color('#556070');
    this._homeHex = '#7dffcf';
    this._awayHex = '#556070';

    this.positions = new Float32Array(this.maxItems * 3);
    this.colors = new Float32Array(this.maxItems * 3);
    this.sizes = new Float32Array(this.maxItems);

    const geo = new BufferGeometry();
    geo.setAttribute('position', new BufferAttribute(this.positions, 3));
    geo.setAttribute('aColor', new BufferAttribute(this.colors, 3));
    geo.setAttribute('aSize', new BufferAttribute(this.sizes, 1));
    this.geo = geo;

    this.mat = new ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: AdditiveBlending,
      uniforms: {
        uPixelRatio: { value: 1 },
        uMasterBrightness: brightnessUniform || { value: 1.0 }
      },
      vertexShader: `
        attribute vec3 aColor;
        attribute float aSize;
        varying vec3 vColor;
        uniform float uPixelRatio;
        void main() {
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          float dist = max(1.5, -mvPos.z);
          gl_PointSize = clamp(aSize * uPixelRatio * (10.5 / dist), 3.0, 56.0);
          vColor = aColor;
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: `
        varying vec3 vColor;
        uniform float uMasterBrightness;
        void main() {
          vec2 c = (gl_PointCoord - 0.5) * 2.0;
          float d2 = dot(c, c);
          if (d2 > 1.0) discard;
          float d = sqrt(d2);
          float core = exp(-d2 * 14.0);
          float ring = exp(-abs(d - 0.62) * 14.0) * 0.85;
          vec3 col = mix(vColor, vec3(1.0), core * 0.7);
          gl_FragColor = vec4(col * 1.35 * uMasterBrightness, clamp((core + ring) * uMasterBrightness, 0.0, 1.0));
        }
      `
    });

    this.points = new Points(geo, this.mat);
    this.points.visible = false;
    this.points.frustumCulled = false;
    rootGroup.add(this.points);
  }

  setPixelRatio(dpr) {
    this.mat.uniforms.uPixelRatio.value = dpr;
  }

  syncEntities(entityIds, hassStates) {
    const clean = (entityIds || []).filter(Boolean).slice(0, this.maxItems);
    const prevById = new Map(this.items.map((it) => [it.entityId, it]));

    this.items = clean.map((eid, idx) => {
      const st = hassStates?.[eid];
      const val = String(st?.state || '').toLowerCase();
      const isPersonZone = val !== '' && val !== 'not_home' && val !== 'off' && val !== 'away' && val !== 'unavailable' && val !== 'unknown' && eid.startsWith('person.');
      const isHome = PRESENCE_ACTIVE_STATES.has(val) || isPersonZone;
      const prev = prevById.get(eid);
      return {
        entityId: eid,
        active: isHome,
        angle: prev ? prev.angle : (idx / Math.max(1, clean.length)) * Math.PI * 2,
        tilt: (idx % 3 - 1) * 0.36,
        curR: prev ? prev.curR : (isHome ? 1.02 : 1.92)
      };
    });

    this.points.visible = this.items.length > 0;
    this.geo.setDrawRange(0, this.items.length);
  }

  update(dt, homeColorHex = '#7dffcf', awayColorHex = '#556070') {
    if (!this.items.length) return;
    if (homeColorHex !== this._homeHex) {
      this._homeHex = homeColorHex;
      this._colHome.set(homeColorHex);
    }
    if (awayColorHex !== this._awayHex) {
      this._awayHex = awayColorHex;
      this._colAway.set(awayColorHex);
    }
    const cHome = this._colHome;
    const cAway = this._colAway;
    const alpha = 1.0 - Math.exp(-dt * 3.0);

    for (let i = 0; i < this.items.length; i++) {
      const it = this.items[i];
      it.angle += dt * (it.active ? 0.28 : 0.08);
      const targetR = it.active ? 1.02 : 1.92;
      it.curR += (targetR - it.curR) * alpha;

      const x = Math.cos(it.angle) * it.curR;
      const z = Math.sin(it.angle) * it.curR;
      const y = Math.sin(it.angle + i) * it.curR * Math.sin(it.tilt + 0.25);

      this.positions[i * 3] = x;
      this.positions[i * 3 + 1] = y;
      this.positions[i * 3 + 2] = z;

      const col = it.active ? cHome : cAway;
      this.colors[i * 3] = col.r;
      this.colors[i * 3 + 1] = col.g;
      this.colors[i * 3 + 2] = col.b;
      this.sizes[i] = it.active ? 26.0 : 14.0;
    }

    this.geo.attributes.position.needsUpdate = true;
    this.geo.attributes.aColor.needsUpdate = true;
    this.geo.attributes.aSize.needsUpdate = true;
  }

  dispose() {
    this.geo.dispose();
    this.mat.dispose();
    this.points.parent?.remove(this.points);
  }
}
