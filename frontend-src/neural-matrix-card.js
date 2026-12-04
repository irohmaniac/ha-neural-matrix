import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  Color,
  Euler,
  Float32BufferAttribute,
  Group,
  LineSegments,
  Mesh,
  MeshBasicMaterial,
  NoToneMapping,
  PerspectiveCamera,
  PlaneGeometry,
  Points,
  Quaternion,
  Scene,
  ShaderMaterial,
  TorusGeometry,
  Vector2,
  Vector3,
  Vector4,
  WebGLRenderer
} from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { TimerWobbleRing, ShockwaveOverlay, PresenceOrbitSystem } from './neural-overlays.js';
import { HoloArcSystem } from './neural-holo-arcs.js';
import { NaturalCoreSystem } from './neural-natural-core.js';
import { createCardEditorClass } from './neural-card-editor.js';
import { getLocale, resolveLanguage, t } from './neural-matrix-i18n.js';

const THREE = {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  Color,
  Euler,
  Float32BufferAttribute,
  Group,
  LineSegments,
  Mesh,
  MeshBasicMaterial,
  NoToneMapping,
  PerspectiveCamera,
  PlaneGeometry,
  Points,
  Quaternion,
  Scene,
  ShaderMaterial,
  TorusGeometry,
  Vector2,
  Vector3,
  Vector4,
  WebGLRenderer
};


// Default 3D Neural Matrix Card Configuration (v6.0.3)
const DEFAULT_CARD_CONFIG = {
  sphere_layout: 'compact',        // 'compact' (Default) | 'expanded'
  language: 'auto',                // 'auto' (Home Assistant) | 'de' | 'en' | 'es' | 'fr' | 'pt' | 'ja'
  quality: 'medium',               // 'auto' | 'low' | 'medium' | 'high'
  fps_limit: 0,                    // 0 = automatic from quality preset | 30 | 45 | 60 | 90 | 120 | 144
  color_mode: 'neural',            // 'neural' | 'areas' | 'shells' | 'types'
  color_theme: 'neural_gold',      // 'neural_gold' | 'copper_ember' | 'butler_blue' | 'crimson_core' | 'white_gold'
  node_style: 'glow',              // 'glow' | 'star' | 'ring' | 'crisp'
  outer_rail_style: 'double_rungs',// 'double_rungs' | 'single' | 'none'
  edge_opacity: 1.10,
  node_size: 1.50,
  core_size: 1.9,
  rotation_speed: 1.5,
  pulse_speed: 3.0,
  height: '520px',
  fullscreen: false,
  transparent_background: false,
  show_micro_dust: false,
  show_core_rings: true,
  show_hub_trunks: true,           // Bundled conical integration/hub trunks emerging from core ring
  show_room_rails: true,           // Connect devices/sensors of same room (off = pure logic only)
  core_style: 'classic',           // 'classic' (Iris/Standard Core) | 'natural' (3D Silk Membrane Core)
  natural_core_scale: 1.0,         // Size multiplier for Natural Core bubble (0.5 .. 1.8)
  enable_living_core: true,        // Hollow golden iris core with caustic rings
  enable_synapse_cascades: false,  // Optional 1-hop real-neighbor cascades while AI thinks (default off)
  enable_real_light_colors: true,  // Blend real RGB / Kelvin colors of lit lamps on Shell 3
  enable_music_rhythm: true,       // Subtle beat pulse when a media_player is playing (overrides CPU heartbeat)
  music_rhythm_mode: 'waves',      // 'waves' (Standard) | 'core' | 'both'
  ignored_media_players: [],       // Media players to exclude (e.g. TVs)
  enable_open_windows: true,       // Highlight open window/door areas (ice-blue or white on blue/multi-color)
  enable_cpu_heartbeat: false,     // Core heartbeat rate from HA CPU load (paused while music plays)
  cpu_entity: '',                  // Optional CPU sensor (empty = auto-detect)
  enable_air_quality_dust: true,   // Drive particle density & color from AQI / pollen sensor (disables decorative dust)
  air_quality_entity: '',          // Optional AQI / pollen / PM2.5 sensor
  enable_low_battery: true,        // Fast crisp white pulse on low-battery sensor nodes
  low_battery_threshold: 15,       // Battery warning threshold (%)
  ignored_battery_entities: [],    // Battery sensors to exclude from low-battery alerts
  enable_idle_breathing: true,
  enable_speech_waves: true,
  enable_arm_waves: true,
  enable_node_inspection: false,
  assist_pipeline: '',             // '' = disabled | 'preferred' | '<pipeline_id>'
  assist_context_timeout: 180,     // Seconds to keep conversation_id context (0 = always new chat)
  assist_auto_continue: 'ha_only', // 'off' | 'ha_only' | 'question'
  assist_tts_volume: 100,          // TTS playback volume / boost in % (20..250, 100 = original)
  enable_satellite_origin: true,   // Multi-satellite room origin pulse
  satellite_speech_delay: 0.0,     // Optional delay (s) before satellite 'responding' animation starts (for AI-TTS latency)
  enable_ai_theme: false,          // Switch color_mode / color_theme while AI is active
  ai_color_mode: 'neural',
  ai_color_theme: 'butler_blue',
  show_subtitles: false,           // Minimal bottom subtitle bar during Assist
  subtitle_ai_name: 'Neural Matrix', // Custom assistant name prefix in subtitle bar
  subtitle_font_size: 13,          // Subtitle font size in px (10..36)
  subtitle_duration: 6,            // Subtitle display duration in seconds (2..30)
  enable_edge_glow: false,         // Far-distance rim glow while listening/working
  enable_timers: false,            // Wobble-Equalizer Timer Ring for active HA timers (opt-in)
  ignored_timers: [],              // Timer entity_ids to exclude from Wobble Ring
  enable_service_effects: true,    // Allow neural_matrix.trigger_effect / clear_effect
  effect_default_duration: 5,      // Default duration in seconds for service effects
  show_unavailable_red: false,     // Highlight unavailable devices in red
  enable_power_flow: false,        // Continuous power/solar energy stream
  presence_entities: [],           // Entities (array or CSV) for resident orbit around core
  hidden_areas: [],                // Area names (array or CSV) to hide in this card
  hidden_categories: [],           // ['automations','scripts','lights','sensors','trackers','media']
  exclude_label: [],               // HA label(s) (array or CSV) to hide in this card
  show_config_diagnostic: true,    // Show config/diagnostic entities on inner ring with inward spikes
  hide_orphan_unavailable: true,   // Hide unavailable entities that have zero real connections
  enable_schedule_dimming: false,  // Time-based dimming (e.g. night mode)
  dim_start: '23:00',
  dim_end: '07:00',
  dim_brightness: 30,              // % brightness during dim schedule
  dim_wake_full_brightness: true,  // Restore 100% brightness while AI is active
  presence_entity: '',             // Optional presence sensor for power-saving mode
  presence_idle_mode: 'dim',       // 'dim' (15% + 10 FPS) | 'off' (hide & pause GPU)
  presence_wake_from_dim: false,   // Interrupt time-based night dimming (100% brightness) while presence is detected
  enable_arc_sun: true,            // 3D Hologram Sun-Path Arc (sun.sun)
  arc_sun_tint: true,              // Gold tint for Sun arc (false = pure active color theme)
  enable_arc_moon: true,           // 3D Hologram Moon-Path & Phase Arc (auto-calculated)
  arc_moon_tint: true,             // Silver tint for Moon arc (false = pure active color theme)
  enable_arc_presence: true,       // 3D Hologram Presence Gyro Arcs (from presence_entities)
  enable_arc_ai_gyro: true,        // 3D Hologram AI Thinking/Speaking Gyro Arcs
  enable_arc_weather: false,       // 3D Hologram Outdoor Temperature Arc
  arc_weather_entity: '',          // Optional weather.* or temperature sensor (empty = auto)
  enable_arc_energy: false,        // 3D Hologram Power/Load Arc
  arc_energy_entity: '',           // Optional power/load sensor (empty = auto)
  arc_energy_max: 3500             // Reference max watts for 100% energy arc load
};

const NAMED_COLORS = {
  gold: '#ffaa38', amber: '#ff8c1a', red: '#ff2b1c', cyan: '#2ee6ff',
  blue: '#18a8ff', green: '#34e89e', white: '#ffffff', purple: '#c084fc', pink: '#ff4d79'
};
function resolveEffectColor(col, fallback = '#ffaa38') {
  if (!col) return fallback;
  const low = String(col).trim().toLowerCase();
  return NAMED_COLORS[low] || col;
}

function parseHmsToSec(hms) {
  if (!hms) return 0;
  const parts = String(hms).split(':').map(Number);
  if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
  if (parts.length === 2) return parts[0] * 60 + parts[1];
  return Number(hms) || 0;
}

function toStringList(val) {
  if (Array.isArray(val)) return val.map((v) => String(v).trim()).filter(Boolean);
  if (typeof val === 'string') return val.split(',').map((s) => s.trim()).filter(Boolean);
  return [];
}

const PRESETS = {
  low: { fpsCap: 30, maxDpr: 0.9, showCrescentRungs: false, dustCount: 120, nodeSizeScale: 0.94, maxPointSize: 34.0, assistPulses: 10, coreQuality: 0.0, arcEdges: false },
  medium: { fpsCap: 60, maxDpr: 1.15, showCrescentRungs: true, dustCount: 360, nodeSizeScale: 1.0, maxPointSize: 54.0, assistPulses: 16, coreQuality: 1.0, arcEdges: true },
  high: { fpsCap: 60, maxDpr: 2.0, showCrescentRungs: true, dustCount: 900, nodeSizeScale: 1.06, maxPointSize: 84.0, assistPulses: 24, coreQuality: 1.0, arcEdges: true },
  auto: { fpsCap: 60, maxDpr: 1.15, showCrescentRungs: true, dustCount: 360, nodeSizeScale: 1.0, maxPointSize: 54.0, assistPulses: 16, coreQuality: 1.0, arcEdges: true }
};

const AUTO_TIERS = [
  { name: 'ultra-low', fpsCap: 60, maxDpr: 0.75, showCrescentRungs: false, dustCount: 60, nodeSizeScale: 0.94, maxPointSize: 32.0, assistPulses: 8, coreQuality: 0.0, arcEdges: false },
  { name: 'low-med', fpsCap: 60, maxDpr: 0.92, showCrescentRungs: false, dustCount: 160, nodeSizeScale: 0.98, maxPointSize: 42.0, assistPulses: 12, coreQuality: 1.0, arcEdges: true },
  { name: 'medium', fpsCap: 60, maxDpr: 1.15, showCrescentRungs: true, dustCount: 360, nodeSizeScale: 1.0, maxPointSize: 54.0, assistPulses: 16, coreQuality: 1.0, arcEdges: true },
  { name: 'high-lite', fpsCap: 60, maxDpr: 1.40, showCrescentRungs: true, dustCount: 540, nodeSizeScale: 1.03, maxPointSize: 64.0, assistPulses: 20, coreQuality: 1.0, arcEdges: true }
];

const COLOR_THEMES = {
  neural_gold: {
    deep: '#c44208', primary: '#ff8c1a', secondary: '#ffaa38', bright: '#fff0bd',
    rail: '#ffa033', rung: '#ff7d20', coreInner: '#f2660f', coreOuter: '#ffedbc',
    pulse: '#fff5cc', dust: '#ffad38', focus: '#2ee6ff'
  },
  copper_ember: {
    deep: '#8f2406', primary: '#e85d1a', secondary: '#ff8533', bright: '#ffe3b3',
    rail: '#e86824', rung: '#c44210', coreInner: '#d9480f', coreOuter: '#ffe4b5',
    pulse: '#ffebd0', dust: '#eb6c28', focus: '#24f0d8'
  },
  butler_blue: {
    deep: '#074e78', primary: '#18a8ff', secondary: '#52d6ff', bright: '#e0faff',
    rail: '#33c4ff', rung: '#1285cc', coreInner: '#0c7ec9', coreOuter: '#d6f8ff',
    pulse: '#e8fcff', dust: '#4dcfff', focus: '#ffb82e'
  },
  crimson_core: {
    deep: '#7d0909', primary: '#ff2b1c', secondary: '#ff6642', bright: '#ffd9cc',
    rail: '#ff3b28', rung: '#bd1616', coreInner: '#cc1414', coreOuter: '#ffd2c4',
    pulse: '#ffe6de', dust: '#ff523b', focus: '#32ffd4'
  },
  white_gold: {
    deep: '#8c693a', primary: '#f2d29b', secondary: '#fff0d4', bright: '#ffffff',
    rail: '#ffe5b8', rung: '#c9a36b', coreInner: '#d9b57e', coreOuter: '#ffffff',
    pulse: '#ffffff', dust: '#ffeacc', focus: '#4da6ff'
  }
};

const AREA_PALETTE = [
  '#ff595e', '#ffca3a', '#8ac926', '#1982c4', '#b565f7',
  '#ff924c', '#00d9c0', '#ff66b3', '#66b2ff', '#d4ff4d',
  '#ffa69e', '#72efdd'
];

const SHELL_COLORS = [
  new THREE.Color('#ffffff'),
  new THREE.Color('#ffbe2e'),
  new THREE.Color('#28d7ff'),
  new THREE.Color('#ff4d79')
];

const TYPE_COLORS = {
  core: new THREE.Color('#ffffff'),
  sun: new THREE.Color('#fff066'),
  helper: new THREE.Color('#ffe099'),
  area: new THREE.Color('#ffd066'),
  automation: new THREE.Color('#ff9d1c'),
  trigger: new THREE.Color('#ff621a'),
  condition: new THREE.Color('#a3e635'),
  branch: new THREE.Color('#65d6ad'),
  action: new THREE.Color('#ffd452'),
  script: new THREE.Color('#c084fc'),
  scene: new THREE.Color('#e879f9'),
  sensor: new THREE.Color('#38bdf8'),
  beacon: new THREE.Color('#2dd4bf'),
  rib_anchor: new THREE.Color('#94a3b8'),
  device: new THREE.Color('#ff5e7e')
};

const NODE_STYLE_MAP = { glow: 0, star: 1, ring: 2, crisp: 3 };
const MAX_PULSES = 64;
const SEGMENTS_PER_PULSE = 22;

// 100% GPU shell-scale + differential shell-drift + fine outer speech-vibration + speaking arm lightning-surge waves
const GLSL_SHELL_SCALE = `
  uniform vec3 uShellScales;
  uniform vec3 uShellDrift; // x=s1 angle, y=s2 angle, z=s3 angle
  uniform vec3 uSpeakWave; // x=effectiveAmplitude, y=wavePhaseTime, z=waveFrequency
  uniform vec4 uArm0; // xyz=unit arm dir, w=head radius (< -0.5 inactive)
  uniform vec4 uArm1;
  uniform vec4 uArm2;
  uniform float uArmTime;
  uniform float uAnyArmActive;

  vec3 _evalLightningArm(vec3 dir, float r, vec4 arm, inout float glowAcc) {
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

  vec3 applyShellScaleEx(vec3 p, out float armGlow) {
    float r = length(p);
    float t1 = clamp((r - 0.65) * 2.5, 0.0, 1.0);
    float t2 = clamp((r - 1.95) * 1.6666667, 0.0, 1.0);
    float t3 = clamp((r - 2.85) * 2.0, 0.0, 1.0);
    float driftAng = mix(0.0, uShellDrift.x, t1);
    driftAng = mix(driftAng, uShellDrift.y, t2);
    driftAng = mix(driftAng, uShellDrift.z, t3);
    if (abs(driftAng) > 0.0001) {
      float cd = cos(driftAng);
      float sd = sin(driftAng);
      p = vec3(p.x * cd - p.z * sd, p.y, p.x * sd + p.z * cd);
    }
    float s = mix(1.0, uShellScales.x, t1);
    s = mix(s, uShellScales.y, t2);
    s = mix(s, uShellScales.z, t3);
    vec3 dir = p / max(0.0001, r);
    if (uSpeakWave.x > 0.0001 && t3 > 0.001) {
      float freq = uSpeakWave.z;
      float wt = uSpeakWave.y;
      float wA = sin(dir.y * freq - wt + dir.x * (freq * 0.45));
      float wB = sin(dir.z * (freq * 1.36) + wt * 1.35 - dir.x * (freq * 0.72)) * 0.55;
      float wC = sin((dir.x + dir.y - dir.z) * (freq * 1.72) - wt * 1.64) * 0.35;
      s += (wA + wB + wC) * uSpeakWave.x * t3;
    }
    armGlow = 0.0;
    vec3 armDisp = vec3(0.0);
    if (uAnyArmActive > 0.5) {
      armDisp = _evalLightningArm(dir, r, uArm0, armGlow)
              + _evalLightningArm(dir, r, uArm1, armGlow)
              + _evalLightningArm(dir, r, uArm2, armGlow);
    }
    return p * s + armDisp;
  }

  vec3 applyShellScale(vec3 p) {
    float _g;
    return applyShellScaleEx(p, _g);
  }
`;

// 100% branchless GPU color-grade helper + WebGL master brightness (avoids CSS opacity compositor FBO)
const GLSL_COLOR_GRADE = `
  uniform float uSaturation;
  uniform float uColorBoost;
  uniform float uMasterBrightness;
  vec3 gradeColor(vec3 c) {
    float luma = dot(c, vec3(0.299, 0.587, 0.114));
    vec3 sat = mix(vec3(luma), c, uSaturation);
    return max(vec3(0.0), sat * uColorBoost) * uMasterBrightness;
  }
`;

const SPEECH_LAYOUT_PRESETS = {
  compact: { bounce: 1.35, amplitude: 0.016, frequency: 90, speed: 50 },
  expanded: { bounce: 1.0, amplitude: 0.012, frequency: 90, speed: 50 }
};

// Approved Neural Matrix Shell Animation Preset (Idle Breathing + AI Wake / Listening / Working)
const SHELL_ANIM_PRESET = {
  idle: {
    shell1: { amplitude: 0.026, speed: 0.70, phase: 0, baseOffset: 0.0 },
    shell2: { amplitude: 0.018, speed: 0.70, phase: 55, baseOffset: 0.0 },
    shell3: { amplitude: 0.018, speed: 0.60, phase: 110, baseOffset: 0.0 }
  },
  wake: {
    shell1: { peak: 0.04, duration: 0.85, bounces: 1.0, damping: 2.7, delay: 0.00 },
    shell2: { peak: 0.05, duration: 0.95, bounces: 1.5, damping: 2.7, delay: 0.06 },
    shell3: { peak: 0.15, duration: 1.05, bounces: 2.0, damping: 3.1, delay: 0.12 }
  },
  listening: {
    shell1: { amplitude: 0.050, speed: 2.4, irregularity: 0.68, baseOffset: 0.04 },
    shell2: { amplitude: 0.045, speed: 2.4, irregularity: 0.64, baseOffset: 0.02 },
    shell3: { amplitude: 0.030, speed: 3.4, irregularity: 0.56, baseOffset: 0.01 }
  },
  working: {
    shell1: { amplitude: 0.050, speed: 1.7, phase: 0, baseOffset: 0.0 },
    shell2: { amplitude: 0.046, speed: 1.7, phase: 55, baseOffset: 0.0 },
    shell3: { amplitude: 0.040, speed: 1.5, phase: 110, baseOffset: 0.0 }
  }
};

function _smoothstep(e0, e1, x) {
  const t = Math.max(0, Math.min(1, (x - e0) / Math.max(1e-5, e1 - e0)));
  return t * t * (3 - 2 * t);
}

class ShellAnimator {
  constructor() {
    this.elapsed = 0;
    this.mode = 'idle'; // 'idle' | 'wake_to_listen' | 'listening' | 'working' | 'cycle'
    this.modeStart = 0;
    this.wakeStart = -100;
    this.scales = [1.0, 1.0, 1.0];
    this.audioReactive = false;
    this.simulatedVoice = false;
    this.bounceScale = 1.0;
    this.audioLevel = 0;
    this.smoothedAudio = 0;
  }

  setBounceScale(scale) {
    this.bounceScale = Math.max(0.2, Math.min(3.5, Number(scale) || 1.0));
  }

  setAudioLevel(level) {
    this.audioLevel = Math.max(0, Math.min(1, Number(level) || 0));
  }

  setSimulatedVoice(enabled) {
    this.simulatedVoice = Boolean(enabled);
    if (!enabled && !this.audioReactive) {
      this.audioLevel = 0;
    }
  }

  setAudioReactive(enabled) {
    this.audioReactive = Boolean(enabled);
    if (!enabled && !this.simulatedVoice) {
      this.audioLevel = 0;
    }
  }

  _maxWakeDur() {
    const w = SHELL_ANIM_PRESET.wake;
    return Math.max(
      w.shell1.delay + w.shell1.duration,
      w.shell2.delay + w.shell2.duration,
      w.shell3.delay + w.shell3.duration
    );
  }

  _evalPulse(t, cfg) {
    return (cfg.baseOffset || 0) + Math.sin(t * cfg.speed + ((cfg.phase || 0) * Math.PI) / 180) * cfg.amplitude;
  }

  _evalWake(tSinceWake, cfg) {
    const localT = tSinceWake - (cfg.delay || 0);
    const dur = Math.max(0.1, cfg.duration || 0.85);
    if (localT <= 0 || localT >= dur) return 0;
    const u = localT / dur;
    const halfWaves = 1.0 + Math.max(0, cfg.bounces ?? 1.5);
    const damping = Math.max(0.1, cfg.damping ?? 2.7);
    const uPeak = Math.min(0.5, 0.5 / halfWaves);
    const peakNorm = Math.max(0.18, Math.sin(uPeak * Math.PI * halfWaves) * Math.exp(-damping * uPeak));
    const raw = (Math.sin(u * Math.PI * halfWaves) * Math.exp(-damping * u)) / peakNorm;
    const endFade = u < 0.82 ? 1.0 : 1.0 - _smoothstep(0.82, 1.0, u);
    return (cfg.peak || 0) * raw * endFade;
  }

  _evalListening(t, cfg, idx) {
    const spd = cfg.speed;
    const irr = cfg.irregularity;
    const baseWave = Math.sin(t * spd + idx * 1.15);
    const w1 = Math.sin(t * spd * 1.00 + idx * 1.7);
    const w2 = Math.sin(t * spd * 2.37 + idx * 3.1) * 0.68;
    const w3 = Math.sin(t * spd * 3.91 + idx * 0.8) * 0.42;
    const w4 = Math.sin(t * spd * 6.13 + idx * 2.4) * 0.24;
    const cadence = 0.38 + 0.62 * (0.5 + 0.5 * Math.sin(t * (spd * 0.29) + idx * 2.1 + Math.sin(t * 1.43) * 1.35));
    const eqWave = ((w1 + w2 + w3 + w4) / 2.2) * cadence;
    const wave = baseWave * (1 - irr) + eqWave * irr;

    if (this.audioReactive || this.simulatedVoice) {
      // Live or simulated voice-reactive modulation (for direct dashboard mic, TTS audio, & external satellites)
      const voiceGain = 0.20 + this.smoothedAudio * 2.50;
      const flutter = Math.sin(t * (spd * 2.2) + idx * 2.3) * 0.55 + Math.sin(t * (spd * 3.7) + idx * 1.1) * 0.45;
      const reactiveOffset = (this.smoothedAudio * 1.05 + flutter * voiceGain * 0.70) * cfg.amplitude * this.bounceScale;
      return (cfg.baseOffset || 0) + reactiveOffset;
    }
    return (cfg.baseOffset || 0) + wave * cfg.amplitude;
  }

  setAiPhase(phase, { audioReactive = false, skipWake = false } = {}) {
    this.setAudioReactive(audioReactive && phase === 'listening');
    if (phase === 'listening') {
      if (skipWake) {
        this.mode = 'listening';
        this.modeStart = this.elapsed;
      } else if (this.mode !== 'listening' && this.mode !== 'wake_to_listen') {
        this.mode = 'wake_to_listen';
        this.modeStart = this.elapsed;
        this.wakeStart = this.elapsed;
      }
    } else if (phase === 'thinking' || phase === 'processing' || phase === 'responding' || phase === 'working') {
      if (this.mode !== 'working') {
        this.mode = 'working';
        this.modeStart = this.elapsed;
      }
    } else {
      this.mode = 'idle';
      this.modeStart = this.elapsed;
    }
  }

  triggerCycle() {
    this.mode = 'cycle';
    this.modeStart = this.elapsed;
    this.wakeStart = this.elapsed;
  }

  update(dt, enableIdleBreathing = true) {
    this.elapsed += dt;
    const t = this.elapsed;
    const keys = ['shell1', 'shell2', 'shell3'];

    let idleW = 0, wakeW = 0, listenW = 0, workW = 0;

    if (this.mode === 'idle') {
      idleW = enableIdleBreathing ? 1.0 : 0.0;
    } else if (this.mode === 'wake_to_listen') {
      const tw = t - this.wakeStart;
      const wakeDur = this._maxWakeDur();
      if (tw < wakeDur) {
        wakeW = 1.0;
        listenW = _smoothstep(wakeDur * 0.62, wakeDur, tw);
      } else {
        this.mode = 'listening';
        listenW = 1.0;
      }
    } else if (this.mode === 'listening') {
      listenW = 1.0;
    } else if (this.mode === 'working') {
      workW = 1.0;
    } else if (this.mode === 'cycle') {
      const ts = t - this.modeStart;
      const wakeDur = this._maxWakeDur();
      const listenEnd = wakeDur + 1.4;
      const workEnd = listenEnd + 3.4;
      if (ts < wakeDur) {
        wakeW = 1.0;
        listenW = _smoothstep(wakeDur * 0.62, wakeDur, ts);
      } else if (ts < listenEnd) {
        listenW = 1.0;
      } else if (ts < workEnd) {
        const b = _smoothstep(listenEnd, listenEnd + 0.45, ts);
        listenW = 1.0 - b;
        workW = b;
      } else {
        this.mode = 'idle';
        idleW = 1.0;
      }
    }

    // Fast attack, smooth release for voice-reactive audio level
    const lvlRate = this.audioLevel > this.smoothedAudio ? 28.0 : 10.0;
    this.smoothedAudio += (this.audioLevel - this.smoothedAudio) * (1.0 - Math.exp(-lvlRate * dt));

    const followRate = wakeW > 0.01 ? 26.0 : (listenW > 0.01 ? ((this.audioReactive || this.simulatedVoice) ? 24.0 : 14.0) : 5.5);
    const alpha = 1.0 - Math.exp(-followRate * dt);

    for (let i = 0; i < 3; i++) {
      const k = keys[i];
      let offset = 0;
      if (idleW > 0) offset += this._evalPulse(t, SHELL_ANIM_PRESET.idle[k]) * idleW;
      if (wakeW > 0) offset += this._evalWake(t - this.wakeStart, SHELL_ANIM_PRESET.wake[k]) * wakeW;
      if (listenW > 0) offset += this._evalListening(t, SHELL_ANIM_PRESET.listening[k], i) * listenW;
      if (workW > 0) offset += this._evalPulse(t, SHELL_ANIM_PRESET.working[k]) * workW;
      const target = Math.max(0.65, Math.min(1.55, 1.0 + offset));
      this.scales[i] += (target - this.scales[i]) * alpha;
    }
    return this.scales;
  }
}

function sphericalToVec3(r, theta, phi) {
  const sp = Math.sin(phi);
  return [r * sp * Math.cos(theta), r * Math.cos(phi), r * sp * Math.sin(theta)];
}

function applyShellScaleJS(pos, s) {
  const r = Math.hypot(pos[0], pos[1], pos[2]);
  if (r < 0.0001) return [pos[0], pos[1], pos[2]];
  let sc = 1.0;
  if (r <= 0.65) sc = 1.0;
  else if (r <= 1.05) sc = 1.0 + (s[0] - 1.0) * ((r - 0.65) / 0.40);
  else if (r <= 1.95) sc = s[0];
  else if (r <= 2.55) sc = s[0] + (s[1] - s[0]) * ((r - 1.95) / 0.60);
  else if (r <= 3.15) sc = s[1];
  else if (r <= 3.50) sc = s[1] + (s[2] - s[1]) * ((r - 3.15) / 0.35);
  else sc = s[2];
  return [pos[0] * sc, pos[1] * sc, pos[2] * sc];
}

class NeuralLiveEngine {
  constructor(container, graphData, cfg) {
    this.container = container;
    this.cfg = { ...DEFAULT_CARD_CONFIG, ...cfg };
    this.elapsed = 0;
    this.lastFrameTime = 0;
    this.isInteracting = false;
    this.lastInteractionTime = -100;
    this.aiState = 'idle';
    this.aiIntensity = 0;
    this.aiTargetIntensity = 0;
    this.shellScalesUniform = { value: new THREE.Vector3(1, 1, 1) };
    this.shellDriftUniform = { value: new THREE.Vector3(0, 0, 0) };
    this.speakWaveUniform = { value: new THREE.Vector3(0, 0, 22.0) };
    this.armUniforms = {
      uArm0: { value: new THREE.Vector4(1, 0, 0, -10) },
      uArm1: { value: new THREE.Vector4(0, 1, 0, -10) },
      uArm2: { value: new THREE.Vector4(0, 0, 1, -10) },
      uArmTime: { value: 0 },
      uAnyArmActive: { value: 0 },
      uShellDrift: this.shellDriftUniform
    };
    this.armWaveSlots = [
      { active: false, dir: [1, 0, 0], head: -10 },
      { active: false, dir: [0, 1, 0], head: -10 },
      { active: false, dir: [0, 0, 1], head: -10 }
    ];
    this.armDirs = [];
    this._lastArmIdx = -1;
    this._nextArmWaveAt = 0;
    this._wasResponding = false;
    this.saturationUniform = { value: 1.0 };
    this.colorBoostUniform = { value: 1.0 };
    this.brightnessUniform = { value: 1.0 };
    this._targetBrightness = 1.0;
    this.lineAlphaUniform = { value: 1.0 };
    this.railAlphaUniform = { value: 1.0 };
    this.nodeAlphaUniform = { value: 1.0 };
    this.coreAlphaUniform = { value: 1.0 };
    this.themeBlendUniform = { value: 0.0 };
    this.speakWaveStrength = 0;
    this.speakWavePhase = 0;
    this.shellAnimator = new ShellAnimator();
    this.scheduledCallbacks = [];
    this.activeTrafficStreams = new Map();
    this.activePowerStreams = new Map();
    this.activeTimers = new Map();
    this.activeServiceEffects = [];
    this._aiThemeActive = false;
    this._satelliteActive = false;
    this._themeBlend = 0;
    this._themeBlendTarget = 0;
    this._palNormal = null;
    this._palAi = null;
    this._onAiStateChange = null;
    this._paused = false;
    this._inViewport = true;
    this._docHidden = typeof document !== 'undefined' ? Boolean(document.hidden) : false;
    this._builtQuality = null;
    this._fpsOverride = 0;
    this._nextFrameDueMs = 0;
    this._renderedFrames = 0;
    this._autoTierIdx = 2;
    this._autoTierName = AUTO_TIERS[2].name;
    this._autoSmoothDeltaMs = 16.67;
    this._autoSmoothExecMs = 1.0;
    this._autoOverBudgetSec = 0;
    this._autoUnderBudgetSec = 0;
    this._autoCooldownUntil = 0;
    this._pulsesDirty = false;
    this._pulseDirtyMinSlot = MAX_PULSES;
    this._pulseDirtyMaxSlot = -1;
    this._flareDirtyMin = Infinity;
    this._flareDirtyMax = -1;
    this.activePulseCount = 0;
    this._maxActivePulseSlot = -1;
    this._tmpCumLen = new Float32Array(128);
    this._invQ = new THREE.Quaternion();
    this._tmpQuat = new THREE.Quaternion();
    this._tmpPickVec = new THREE.Vector3();
    this._tmpColor = new THREE.Color();
    this._tmpNatDeep = new THREE.Color();
    this._tmpNatMid = new THREE.Color();
    this._tmpNatEdge = new THREE.Color();
    this._colAqGood = new THREE.Color('#ffd500');
    this._colAqBad = new THREE.Color('#ff0000');
    this._colAqTmp = new THREE.Color();
    this._winColorUniform = { value: new THREE.Color('#7ee8ff') };
    this._winIntensityUniform = { value: 1.3 };
    this._winSpeedUniform = { value: 0.4 };
    this._timeUniform = { value: 0 };
    this._musicPlaying = false;
    this._musicArea = '';
    this._cpuLoadNorm = 0.2;
    this._aqLevelNorm = -1; // -1 = inactive
    this._nextCascadeAt = 0;
    this._lastWinSig = '';
    this._lastBatSig = '';
    this._envMediaEids = null;
    this._envWindowEids = null;
    this._envBatteryEids = null;
    this._autoCpuEid = '';
    this._areaCenters = new Map();
    this._colDownload = new THREE.Color('#7cd8ff');
    this._colUpload = new THREE.Color('#ffd980');
    this._colSolar = new THREE.Color('#34e89e');
    this._colPower = new THREE.Color('#ffaa38');
    this._colAi = new THREE.Color('#9ee8ff');
    this._colWhiteGold = new THREE.Color('#fffbe6');
    this._colAbort = new THREE.Color('#ff2e0a');
    this._colWhite = new THREE.Color('#ffffff');
    this.pulseSlots = Array.from({ length: MAX_PULSES }, () => ({
      active: false, startTime: 0, duration: 0.6,
      points: new Float32Array((SEGMENTS_PER_PULSE + 1) * 3),
      color: new THREE.Color('#fff5cc'), sparkScale: 1.0
    }));

    this._initRenderer();
    this._initScene();
    this._buildCore();
    this._buildPulseSystem();
    this._buildFocusReticle();
    this.timerRing = new TimerWobbleRing(this.rootGroup, this.brightnessUniform);
    this.shockwaveOverlay = new ShockwaveOverlay(this.rootGroup, this.brightnessUniform);
    this.presenceOrbit = new PresenceOrbitSystem(this.rootGroup, this.brightnessUniform);
    this.holoArcs = new HoloArcSystem(this.scene, this.armUniforms, this.brightnessUniform);
    this._arcBaseCol = new THREE.Color('#ff8c1a');
    this._arcBrightCol = new THREE.Color('#fff0bd');
    this._arcAiBaseCol = new THREE.Color('#18a8ff');
    this._arcAiBrightCol = new THREE.Color('#e0faff');
    this.selectedNode = null;

    this.dynamicGroup = new THREE.Group();
    this.rootGroup.add(this.dynamicGroup);

    this._indexGraph(graphData);
    this._buildDynamicGeometry();
    this._bindEvents();
    this.updateConfig(this.cfg);
    this._prewarmGpu();

    this._animate = this._animate.bind(this);
    this.rafId = requestAnimationFrame(this._animate);
  }

  _initRenderer() {
    this.renderer = new THREE.WebGLRenderer({
      antialias: this.cfg.quality === 'high',
      alpha: Boolean(this.cfg.transparent_background),
      powerPreference: this.cfg.quality === 'low' ? 'low-power' : 'high-performance',
      stencil: false
    });
    if (this.cfg.transparent_background) {
      this.renderer.setClearColor(0x000000, 0);
    } else {
      this.renderer.setClearColor(0x030100, 1);
    }
    this.renderer.toneMapping = THREE.NoToneMapping;

    const w = this.container.clientWidth || 400;
    const h = this.container.clientHeight || 400;
    this.renderer.setSize(w, h);
    this.renderer.domElement.style.display = 'block';
    this.renderer.domElement.style.width = '100%';
    this.renderer.domElement.style.height = '100%';
    this.container.appendChild(this.renderer.domElement);

    this.camera = new THREE.PerspectiveCamera(42, w / Math.max(1, h), 0.1, 140);
    this.camera.position.set(0, 0.85, 12.2);

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.055;
    this.controls.enablePan = false;
    this.controls.minDistance = 4.0;
    this.controls.maxDistance = 24.0;
    this.controls.rotateSpeed = 0.65;
    this.controls.zoomSpeed = 0.85;
  }

  _initScene() {
    this.scene = new THREE.Scene();
    this.rootGroup = new THREE.Group();
    this.scene.add(this.rootGroup);
  }

  _indexGraph(graphData) {
    this.graph = graphData;
    this.nodeIndexById = new Map();
    this.edgesByPair = new Map();
    this.areaColorMap = new Map();
    this.nodeAdjacency = new Map();
    this.logicSeedIds = [];
    this._areaCenters = new Map();
    this._lastWinSig = '';
    this._lastBatSig = '';
    this._envMediaEids = null;
    this._envWindowEids = null;
    this._envBatteryEids = null;
    (graphData.areas_list || []).forEach((name, i) => {
      this.areaColorMap.set(name, new THREE.Color(AREA_PALETTE[i % AREA_PALETTE.length]));
    });
    const areaAccum = new Map();
    (graphData.nodes || []).forEach((n, i) => {
      this.nodeIndexById.set(n.id, i);
      this.nodeAdjacency.set(n.id, []);
      if (n.shell === 1 && (n.type === 'automation' || n.type === 'area')) {
        this.logicSeedIds.push(n.id);
      }
      if (n.shell === 3 && n.area && n.area !== 'Core' && n.pos) {
        let acc = areaAccum.get(n.area);
        if (!acc) { acc = [0, 0, 0, 0]; areaAccum.set(n.area, acc); }
        acc[0] += n.pos[0]; acc[1] += n.pos[1]; acc[2] += n.pos[2]; acc[3]++;
      }
    });
    for (const [area, acc] of areaAccum.entries()) {
      const v = new THREE.Vector3(acc[0] / acc[3], acc[1] / acc[3], acc[2] / acc[3]);
      if (v.lengthSq() > 0.01) v.normalize().multiplyScalar(4.05);
      this._areaCenters.set(area, v);
    }
    (graphData.edges || []).forEach((e) => {
      const k1 = `${e.from}->${e.to}`;
      const k2 = `${e.to}->${e.from}`;
      if (!this.edgesByPair.has(k1)) this.edgesByPair.set(k1, e);
      if (!this.edgesByPair.has(k2)) this.edgesByPair.set(k2, { ...e, points: [...e.points].reverse() });
      const a1 = this.nodeAdjacency.get(e.from);
      const a2 = this.nodeAdjacency.get(e.to);
      if (a1 && a2) { a1.push(e.to); a2.push(e.from); }
    });
    this.armDirs = (graphData.crescents || []).map((c) => {
      const sp = Math.sin(c.phi);
      const x = sp * Math.cos(c.theta);
      const y = Math.cos(c.phi);
      const z = sp * Math.sin(c.theta);
      const len = Math.hypot(x, y, z) || 1;
      return [x / len, y / len, z / len];
    });
    if (this.armDirs.length === 0) {
      this.armDirs = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
    }
  }

  _triggerArmWave() {
    const slot = this.armWaveSlots.find((s) => !s.active);
    if (!slot || !this.armDirs.length) return false;
    let idx = Math.floor(Math.random() * this.armDirs.length);
    for (let tries = 0; tries < 8; tries++) {
      const cand = this.armDirs[idx];
      const tooClose = this.armWaveSlots.some((s) => s.active && (s.dir[0] * cand[0] + s.dir[1] * cand[1] + s.dir[2] * cand[2]) > 0.72);
      if (idx !== this._lastArmIdx && !tooClose) break;
      idx = (idx + 1) % this.armDirs.length;
    }
    this._lastArmIdx = idx;
    slot.active = true;
    slot.dir = this.armDirs[idx];
    slot.head = 0.35;
    return true;
  }

  setGraphData(newGraphData) {
    this.scheduledCallbacks = [];
    for (let i = 0; i < MAX_PULSES; i++) {
      this.pulseSlots[i].active = false;
      this.sparkAlphas[i] = 0;
    }
    this.activePulseCount = 0;
    this._maxActivePulseSlot = -1;
    this._pulsesDirty = false;
    this._pulseDirtyMinSlot = MAX_PULSES;
    this._pulseDirtyMaxSlot = -1;
    if (this.pulseLines) this.pulseLines.visible = false;
    if (this.sparkPoints) this.sparkPoints.visible = false;
    this.pulseGeo.setDrawRange(0, 0);
    this.sparkGeo.setDrawRange(0, 0);
    this.sparkGeo.attributes.aAlpha.needsUpdate = true;

    this._disposeGroupChildren(this.dynamicGroup);
    this._indexGraph(newGraphData);
    this._buildDynamicGeometry();
    this.updateConfig(this.cfg);
  }

  _disposeGroupChildren(group) {
    if (!group) return;
    while (group.children.length > 0) {
      const child = group.children[0];
      group.remove(child);
      if (child.children?.length) this._disposeGroupChildren(child);
      if (child.geometry) child.geometry.dispose();
      if (child.material) {
        if (Array.isArray(child.material)) child.material.forEach((m) => m.dispose());
        else child.material.dispose();
      }
    }
  }

  _buildCore() {
    this.coreGroup = new THREE.Group();
    this.rootGroup.add(this.coreGroup);

    const coreGeo = new THREE.PlaneGeometry(1.55, 1.55);
    this.coreMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uAiIntensity: { value: 0 },
        uRespondWave: { value: 0 },
        uLivingCore: { value: 1.0 },
        uCoreQuality: { value: 1.0 },
        uCorePulse: { value: 0 },
        uMusicBoost: { value: 0 },
        uMusicColor: { value: new THREE.Color('#38d6ff') },
        uCoreInner: { value: new THREE.Color('#f2660f') },
        uCoreOuter: { value: new THREE.Color('#ffedbc') },
        uScale: { value: 1.9 },
        uSaturation: this.saturationUniform,
        uColorBoost: this.colorBoostUniform,
        uMasterBrightness: this.brightnessUniform,
        uCoreAlpha: this.coreAlphaUniform
      },
      vertexShader: `
        varying vec2 vUv;
        uniform float uScale;
        void main() {
          vUv = uv;
          vec4 mvCenter = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
          mvCenter.xy += position.xy * uScale;
          gl_Position = projectionMatrix * mvCenter;
        }
      `,
      fragmentShader: `
        varying vec2 vUv;
        uniform float uTime;
        uniform float uAiIntensity;
        uniform float uRespondWave;
        uniform float uLivingCore;
        uniform float uCoreQuality;
        uniform float uCorePulse;
        uniform float uMusicBoost;
        uniform vec3 uMusicColor;
        uniform vec3 uCoreInner;
        uniform vec3 uCoreOuter;
        uniform float uCoreAlpha;
        ${GLSL_COLOR_GRADE}

        // Zero-atan / zero-per-pixel-trig caustic ring using exact Chebyshev polar harmonics (u1, u2, u3)
        float causticRingFast(float d, vec2 u1, vec2 u2, vec2 u3, float r, float sharp, float rot, float wobbleAmp, float specPow) {
          float cr = cos(rot);
          float sr = sin(rot);
          float ca = cos(rot * 1.3);
          float sa = sin(rot * 1.3);
          float cb = cos(rot * 0.9);
          float sb = sin(rot * 0.9);
          float sin2 = u2.y * ca + u2.x * sa;
          float cos3 = u3.x * cb + u3.y * sb;
          float w = wobbleAmp * sin2 + (wobbleAmp * 0.5) * cos3;
          float line = exp(-abs(d - (r + w)) * sharp);
          float cDiff = u1.x * cr + u1.y * sr;
          float sDiff = u1.y * cr - u1.x * sr;
          float cDiff2 = cDiff * -0.92430238 - sDiff * 0.38166099; // cos(ang - rot + 2.75)
          float spec1 = pow(max(0.0, 0.5 + 0.5 * cDiff), specPow);
          float spec2 = pow(max(0.0, 0.5 + 0.5 * cDiff2), specPow * 1.4) * 0.72;
          return line * (0.28 + (spec1 + spec2) * 0.90);
        }

        void main() {
          vec2 p = (vUv - 0.5) * 2.0;
          float d2 = dot(p, p);
          if (d2 > 1.0) discard;
          float d = sqrt(d2);
          float beat = 1.0 + uCorePulse + uMusicBoost * 0.22;
          float breathe = (0.95 + 0.05 * sin(uTime * 1.6) + uAiIntensity * 0.14 * sin(uTime * 6.5)) * beat;
          float wave = 0.0;
          if (uRespondWave > 0.001) {
            float waveR = fract(uTime * 0.85) * 0.96;
            wave = exp(-abs(d - waveR) * 22.0) * uRespondWave * (1.0 - waveR);
          }

          float intensity = 0.0;
          float hotSpec = 0.0;
          if (uLivingCore > 0.5) {
            vec2 u1 = p / max(0.0001, d);
            vec2 u2 = vec2(u1.x * u1.x - u1.y * u1.y, 2.0 * u1.x * u1.y);
            vec2 u3 = vec2(u1.x * u2.x - u1.y * u2.y, u1.y * u2.x + u1.x * u2.y);
            float t = uTime * (0.90 + uAiIntensity * 0.55);
            float sh = 54.6;
            float r1 = causticRingFast(d, u1, u2, u3, 0.22 * breathe, sh * 1.15,  t * 0.65, 0.006, 3.2) * 1.15;
            float r2 = causticRingFast(d, u1, u2, u3, 0.265 * breathe, sh * 0.95, -t * 0.48 + 1.2, 0.009, 2.6) * 1.35;
            float r3 = causticRingFast(d, u1, u2, u3, 0.31 * breathe, sh * 1.30,  t * 0.36 + 2.4, 0.007, 4.0) * 0.90;
            float ibDiff = (d - 0.26 * breathe) * 13.333333;
            float irisBand = exp(-ibDiff * ibDiff) * 0.34;
            float outerRings = 0.0;
            if (uCoreQuality > 0.5) {
              float o1 = causticRingFast(d, u1, u2, u3, 0.42 * breathe, sh * 1.25, -t * 0.28 + 0.5, 0.011, 3.5) * 0.52;
              float o2 = causticRingFast(d, u1, u2, u3, 0.53 * breathe, sh * 1.45,  t * 0.22 + 3.1, 0.012, 4.5) * 0.34;
              float o3 = causticRingFast(d, u1, u2, u3, 0.64 * breathe, sh * 1.60, -t * 0.16 + 1.8, 0.010, 5.0) * 0.20;
              outerRings = o1 + o2 + o3;
            }
            float centerFill = exp(-d * 5.2) * 0.3297;
            float om = max(0.0, 1.0 - d);
            float om2 = om * om;
            float softAura = om2 * om * sqrt(om) * 0.22;
            intensity = (r1 + r2 + r3 + irisBand + outerRings + centerFill + softAura + wave * 1.2)
                      * (1.0 + uAiIntensity * 0.55 + uCorePulse * 0.6 + uMusicBoost * 0.5);
            hotSpec = clamp((r1 + r2 + r3) * 0.55, 0.0, 1.0);
          } else {
            float ring = exp(-abs(d - 0.25 * breathe) * 15.0) * 1.45;
            float innerMist = exp(-d * 6.3) * 0.95;
            float om = max(0.0, 1.0 - d);
            float outerHalo = om * om * om * 0.26;
            intensity = (ring + innerMist + outerHalo + wave * 1.2) * (1.0 + uAiIntensity * 0.55);
            hotSpec = clamp(ring + innerMist * 0.7, 0.0, 1.0);
          }

          vec3 col = mix(uCoreInner, uCoreOuter, hotSpec);
          col = mix(col, uMusicColor, uMusicBoost * 0.32);
          col = mix(col, vec3(0.72, 0.95, 1.0), uAiIntensity * 0.48);
          float outAlpha = clamp(intensity * uCoreAlpha * uMasterBrightness, 0.0, 0.98);
          gl_FragColor = vec4(gradeColor(col * intensity), outAlpha);
        }
      `
    });
    this.classicCoreMesh = new THREE.Mesh(coreGeo, this.coreMat);
    this.coreGroup.add(this.classicCoreMesh);

    this.naturalCore = new NaturalCoreSystem(GLSL_COLOR_GRADE, {
      coreAlpha: this.coreAlphaUniform,
      saturation: this.saturationUniform,
      colorBoost: this.colorBoostUniform,
      masterBrightness: this.brightnessUniform,
      arm0: this.armUniforms.uArm0,
      arm1: this.armUniforms.uArm1,
      arm2: this.armUniforms.uArm2,
      armTime: this.armUniforms.uArmTime,
      anyArmActive: this.armUniforms.uAnyArmActive
    });
    this.coreGroup.add(this.naturalCore.group);

    // Batched 1-Draw-Call Core Rings (replaces 3 separate TorusGeometry meshes & cuts 2,816 triangles!)
    this._ringEulerA = new THREE.Euler(0, 0, 0);
    this._ringEulerB = new THREE.Euler(Math.PI * 0.38, 0.4, 0.2);
    this._ringEulerC = new THREE.Euler(-Math.PI * 0.3, -0.5, 0.6);
    const ringSpecs = [
      new THREE.TorusGeometry(0.42, 0.006, 4, 56),
      new THREE.TorusGeometry(0.56, 0.005, 4, 56),
      new THREE.TorusGeometry(0.70, 0.004, 4, 64)
    ];
    let totalRingVerts = 0;
    let totalRingIdx = 0;
    for (const g of ringSpecs) {
      totalRingVerts += g.attributes.position.count;
      totalRingIdx += g.index.count;
    }
    const rPos = new Float32Array(totalRingVerts * 3);
    const rId = new Float32Array(totalRingVerts);
    const rIdx = new Uint16Array(totalRingIdx);
    let vOff = 0, iOff = 0;
    ringSpecs.forEach((g, ri) => {
      const pArr = g.attributes.position.array;
      const cnt = g.attributes.position.count;
      rPos.set(pArr, vOff * 3);
      rId.fill(ri, vOff, vOff + cnt);
      const idxArr = g.index.array;
      for (let k = 0; k < idxArr.length; k++) rIdx[iOff + k] = idxArr[k] + vOff;
      vOff += cnt;
      iOff += idxArr.length;
      g.dispose();
    });
    const mergedRingGeo = new THREE.BufferGeometry();
    mergedRingGeo.setAttribute('position', new THREE.BufferAttribute(rPos, 3));
    mergedRingGeo.setAttribute('aRingId', new THREE.BufferAttribute(rId, 1));
    mergedRingGeo.setIndex(new THREE.BufferAttribute(rIdx, 1));

    this.coreRingMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uColor: { value: new THREE.Color(0xffc970) },
        uOpacity: { value: 0.64 },
        uScale: { value: 1.9 },
        uMasterBrightness: this.brightnessUniform,
        uRingQ0: { value: new THREE.Quaternion().setFromEuler(this._ringEulerA) },
        uRingQ1: { value: new THREE.Quaternion().setFromEuler(this._ringEulerB) },
        uRingQ2: { value: new THREE.Quaternion().setFromEuler(this._ringEulerC) }
      },
      vertexShader: `
        attribute float aRingId;
        uniform float uScale;
        uniform vec4 uRingQ0;
        uniform vec4 uRingQ1;
        uniform vec4 uRingQ2;
        vec3 rotQuat(vec4 q, vec3 v) {
          return v + 2.0 * cross(q.xyz, cross(q.xyz, v) + q.w * v);
        }
        void main() {
          vec4 q = aRingId < 0.5 ? uRingQ0 : (aRingId < 1.5 ? uRingQ1 : uRingQ2);
          vec3 rp = rotQuat(q, position) * uScale;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(rp, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 uColor;
        uniform float uOpacity;
        uniform float uMasterBrightness;
        void main() {
          gl_FragColor = vec4(uColor * uMasterBrightness, uOpacity * uMasterBrightness);
        }
      `
    });
    this.coreRingsMesh = new THREE.Mesh(mergedRingGeo, this.coreRingMat);
    this.coreGroup.add(this.coreRingsMesh);

    // Optional Media-Sector Music Halo (visible only when music_rhythm_mode is 'media_sector' or 'both')
    this.mediaHaloMat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: this._timeUniform,
        uBeat: { value: 0 },
        uColor: { value: new THREE.Color('#38d6ff') },
        uMasterBrightness: this.brightnessUniform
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
        uniform float uTime;
        uniform float uBeat;
        uniform vec3 uColor;
        uniform float uMasterBrightness;
        void main() {
          if (uBeat < 0.01) discard;
          vec2 c = (vUv - 0.5) * 2.0;
          float d2 = dot(c, c);
          if (d2 > 1.0) discard;
          float d = sqrt(d2);
          float ang = atan(c.y, c.x);
          float eq = 0.04 * sin(ang * 12.0 + uTime * 6.0) * uBeat;
          float r1 = exp(-abs(d - (0.48 + uBeat * 0.14 + eq)) * 18.0);
          float r2 = exp(-abs(d - (0.72 + uBeat * 0.18 - eq)) * 14.0) * 0.65;
          float mist = exp(-d2 * 4.5) * 0.35;
          gl_FragColor = vec4(uColor * 1.4 * uMasterBrightness, clamp((r1 + r2 + mist) * uBeat * uMasterBrightness, 0.0, 0.90));
        }
      `
    });
    this.mediaHaloMesh = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.6), this.mediaHaloMat);
    this.mediaHaloMesh.visible = false;
    this.rootGroup.add(this.mediaHaloMesh);
  }

  _buildFocusReticle() {
    const geo = new THREE.PlaneGeometry(1.05, 1.05);
    this.focusMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      depthTest: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uColor: { value: new THREE.Color('#2ee6ff') },
        uMasterBrightness: this.brightnessUniform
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
        uniform float uTime;
        uniform vec3 uColor;
        uniform float uMasterBrightness;
        void main() {
          vec2 c = (vUv - 0.5) * 2.0;
          float d2 = dot(c, c);
          if (d2 > 1.0) discard;
          float d = sqrt(d2);
          // Steady inner precision ring + 2 expanding pulsing sonar rings
          float innerRing = exp(-abs(d - 0.24) * 32.0) * 0.95;
          float p1 = fract(uTime * 0.72);
          float r1 = 0.24 + p1 * 0.72;
          float ring1 = exp(-abs(d - r1) * 26.0) * (1.0 - p1) * 1.15;
          float p2 = fract(uTime * 0.72 + 0.5);
          float r2 = 0.24 + p2 * 0.72;
          float ring2 = exp(-abs(d - r2) * 26.0) * (1.0 - p2) * 1.15;
          float coreGlow = exp(-d2 * 24.0) * 0.55;
          float intensity = innerRing + ring1 + ring2 + coreGlow;
          vec3 col = mix(uColor, vec3(1.0), coreGlow * 0.65);
          gl_FragColor = vec4(col * 1.35 * uMasterBrightness, clamp(intensity * uMasterBrightness, 0.0, 1.0));
        }
      `
    });
    this.focusMesh = new THREE.Mesh(geo, this.focusMat);
    this.focusMesh.visible = false;
    this.focusMesh.renderOrder = 999;
    this.rootGroup.add(this.focusMesh);
  }

  setSelectedNode(node) {
    this.selectedNode = node || null;
    if (this.focusMesh) {
      this.focusMesh.visible = Boolean(this.selectedNode);
    }
  }

  pickNodeAt(clientX, clientY, maxPx = 18) {
    if (!this.graph?.nodes?.length || !this.renderer) return null;
    const rect = this.renderer.domElement.getBoundingClientRect();
    const lx = clientX - rect.left;
    const ly = clientY - rect.top;
    if (lx < 0 || ly < 0 || lx > rect.width || ly > rect.height) return null;

    this.rootGroup.updateMatrixWorld(true);
    const scales = [
      this.shellScalesUniform.value.x,
      this.shellScalesUniform.value.y,
      this.shellScalesUniform.value.z
    ];
    const v = this._tmpPickVec;
    let bestNode = null;
    let bestScore = Infinity;

    const nodes = this.graph.nodes;
    for (let i = 0; i < nodes.length; i++) {
      const node = nodes[i];
      if (!node.pos || node.type === 'rib_anchor') continue;
      if (this.nodeVis && this.nodeVis[i] < 0.01) continue;
      const sp = applyShellScaleJS(node.pos, scales);
      v.set(sp[0], sp[1], sp[2]).applyMatrix4(this.rootGroup.matrixWorld);
      const camDist = v.distanceTo(this.camera.position);
      v.project(this.camera);
      if (v.z < -1 || v.z > 1) continue;
      const sx = (v.x * 0.5 + 0.5) * rect.width;
      const sy = (-v.y * 0.5 + 0.5) * rect.height;
      const dPx = Math.hypot(sx - lx, sy - ly);
      if (dPx <= maxPx) {
        // Prefer front-most node, with slight bias toward exact cursor center
        const score = camDist + dPx * 0.12;
        if (score < bestScore) {
          bestScore = score;
          bestNode = node;
        }
      }
    }
    return bestNode;
  }

  _buildDynamicGeometry() {
    this._builtQuality = this.cfg.quality || 'medium';
    this._buildOuterCrescentLedges();
    this._buildHubCones();
    this._buildNetworkEdges();
    this._buildNodes();
    this._buildCrescentMicroNodes();
  }

  _buildHubCones() {
    this.hubConesMesh = null;
    this.hubBranchesMesh = null;
    this.hubConeMat = null;
    this.hubBranchMat = null;
    const nodes = this.graph?.nodes || [];
    if (!nodes.length) return;

    const HUB_PLATFORMS = [
      ['hub.fritz', new Set(['fritz'])],
      ['hub.zha', new Set(['zha'])],
      ['hub.hue', new Set(['hue'])],
      ['hub.media', new Set(['cast', 'music_assistant', 'samsungtv', 'denonavr', 'dlna_dmr', 'androidtv_remote', 'voice_satellite'])],
      ['hub.wifi_smart', new Set(['tplink', 'tuya_local', 'wled', 'esphome', 'hyperion', 'frigate', 'switch_as_x'])],
      ['hub.presence', new Set(['person', 'zone', 'mobile_app', 'ibeacon', 'waze_travel_time'])],
      ['hub.env', new Set(['weather', 'openweathermap', 'met', 'dwd_pollenflug', 'waqi', 'google', 'sun', 'mold_indicator'])]
    ];

    const resolveHub = (n) => {
      if (!n || n.id !== n.entity_id || n.sub_entity) return null;
      const plat = n.platform || '';
      for (let i = 0; i < HUB_PLATFORMS.length; i++) {
        if (HUB_PLATFORMS[i][1].has(plat)) return HUB_PLATFORMS[i][0];
      }
      if (n.domain === 'zone' || n.domain === 'person' || n.domain === 'device_tracker') return 'hub.presence';
      if (n.domain === 'weather' || n.domain === 'sun' || n.domain === 'calendar') return 'hub.env';
      if (n.domain === 'media_player' || n.domain === 'remote') return 'hub.media';
      return null;
    };

    const hubMembers = new Map(HUB_PLATFORMS.map(([id]) => [id, []]));
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      if (!n.pos || n.type === 'core' || n.type === 'area' || n.type === 'rib_anchor') continue;
      const hid = resolveHub(n);
      if (hid) hubMembers.get(hid).push(n);
    }

    const dp = this.graph?.default_params || {};
    const rCoreRing = 0.38;
    const coreSpread = Number(dp.coreSpread ?? 0.10);
    const tipSpread = Number(dp.tipSpread ?? 0.00);
    const rNeck = Number(dp.trunkLen ?? 2.80);
    const fadeStart = Number(dp.fadeStart ?? 1.20);
    const fadeStrength = Number(dp.fadeStrength ?? 1.00);
    const trunkOp = Number(dp.trunkOp ?? 0.42);

    const coneSegs = [];
    const branchSegs = [];
    const vTmp = new THREE.Vector3();
    const refY = new THREE.Vector3(0, 1, 0);
    const refX = new THREE.Vector3(1, 0, 0);

    const pushSlerp = (out, pA, pB, steps) => {
      const rA = Math.hypot(pA[0], pA[1], pA[2]) || 0.001;
      const rB = Math.hypot(pB[0], pB[1], pB[2]) || 0.001;
      const uA = [pA[0] / rA, pA[1] / rA, pA[2] / rA];
      const uB = [pB[0] / rB, pB[1] / rB, pB[2] / rB];
      const dot = Math.max(-1, Math.min(1, uA[0] * uB[0] + uA[1] * uB[1] + uA[2] * uB[2]));
      const om = Math.acos(dot);
      if (om < 0.04) { out.push(...pA, ...pB); return; }
      const sinO = Math.sin(om);
      let prev = pA;
      for (let k = 1; k <= steps; k++) {
        const t = k / steps;
        const wA = Math.sin((1 - t) * om) / sinO;
        const wB = Math.sin(t * om) / sinO;
        const r = rA + (rB - rA) * t;
        const cur = [(uA[0] * wA + uB[0] * wB) * r, (uA[1] * wA + uB[1] * wB) * r, (uA[2] * wA + uB[2] * wB) * r];
        out.push(prev[0], prev[1], prev[2], cur[0], cur[1], cur[2]);
        prev = cur;
      }
    };

    // Split wide hubs (>=10 devices, avg spread >58 deg) into 2 natural hemisphere cones via spherical 2-means
    // so every branch thread stays short & local instead of wrapping 150+ deg around the back of the sphere!
    const centroidDir = (list) => {
      let cx = 0, cy = 0, cz = 0;
      for (let i = 0; i < list.length; i++) {
        const p = list[i].pos;
        const l = Math.hypot(p[0], p[1], p[2]) || 1;
        cx += p[0] / l; cy += p[1] / l; cz += p[2] / l;
      }
      const cl = Math.hypot(cx, cy, cz) || 1;
      return new THREE.Vector3(cx / cl, cy / cl, cz / cl);
    };

    const finalConeGroups = [];
    for (const mems of hubMembers.values()) {
      if (!mems.length) continue;
      const c0 = centroidDir(mems);
      let avgAng = 0;
      for (let i = 0; i < mems.length; i++) {
        const p = mems[i].pos;
        const l = Math.hypot(p[0], p[1], p[2]) || 1;
        avgAng += Math.acos(Math.max(-1, Math.min(1, (p[0] * c0.x + p[1] * c0.y + p[2] * c0.z) / l)));
      }
      avgAng /= mems.length;

      if (mems.length >= 10 && avgAng > 1.01) {
        // Pick the two most mutually distant members as deterministic seeds
        let seedA = mems[0], seedB = mems[1], minDot = 2;
        for (let i = 0; i < mems.length; i++) {
          const pa = mems[i].pos;
          const la = Math.hypot(pa[0], pa[1], pa[2]) || 1;
          for (let j = i + 1; j < mems.length; j++) {
            const pb = mems[j].pos;
            const lb = Math.hypot(pb[0], pb[1], pb[2]) || 1;
            const d = (pa[0] * pb[0] + pa[1] * pb[1] + pa[2] * pb[2]) / (la * lb);
            if (d < minDot) { minDot = d; seedA = mems[i]; seedB = mems[j]; }
          }
        }
        let dA = new THREE.Vector3(...seedA.pos).normalize();
        let dB = new THREE.Vector3(...seedB.pos).normalize();
        let gA = [], gB = [];
        for (let it = 0; it < 5; it++) {
          gA = []; gB = [];
          for (let i = 0; i < mems.length; i++) {
            const p = mems[i].pos;
            const l = Math.hypot(p[0], p[1], p[2]) || 1;
            const dotA = (p[0] * dA.x + p[1] * dA.y + p[2] * dA.z) / l;
            const dotB = (p[0] * dB.x + p[1] * dB.y + p[2] * dB.z) / l;
            if (dotA >= dotB) gA.push(mems[i]); else gB.push(mems[i]);
          }
          if (!gA.length || !gB.length) break;
          dA = centroidDir(gA);
          dB = centroidDir(gB);
        }
        if (gA.length >= 3 && gB.length >= 3) {
          finalConeGroups.push(gA, gB);
          continue;
        }
      }
      finalConeGroups.push(mems);
    }

    for (const mems of finalConeGroups) {
      if (!mems.length) continue;
      const dir = centroidDir(mems);
      const tA = new THREE.Vector3().crossVectors(dir, Math.abs(dir.y) < 0.88 ? refY : refX).normalize();
      const tB = new THREE.Vector3().crossVectors(dir, tA).normalize();

      const sorted = mems.map((m) => {
        vTmp.set(m.pos[0], m.pos[1], m.pos[2]);
        return { m, ang: Math.atan2(vTmp.dot(tB), vTmp.dot(tA)) };
      }).sort((a, b) => a.ang - b.ang);

      const coneSteps = this.cfg.quality === 'low' ? 5 : 8;
      const branchSteps = this.cfg.quality === 'low' ? 5 : 8;
      for (let s = 0; s < sorted.length; s++) {
        const { m, ang } = sorted[s];
        const ringLayer = sorted.length > 12 ? (0.65 + 0.35 * ((s % 3) / 2)) : 1.0;
        const rBase = coreSpread * ringLayer;
        const rTip = tipSpread * ringLayer;

        const p0 = dir.clone().multiplyScalar(rCoreRing)
          .addScaledVector(tA, Math.cos(ang) * rBase)
          .addScaledVector(tB, Math.sin(ang) * rBase)
          .normalize().multiplyScalar(rCoreRing);
        const rMid = rCoreRing + (rNeck - rCoreRing) * 0.44;
        const rMidRad = rTip + (rBase - rTip) * 0.30;
        const p1 = dir.clone().multiplyScalar(rMid)
          .addScaledVector(tA, Math.cos(ang + 0.12) * rMidRad)
          .addScaledVector(tB, Math.sin(ang + 0.12) * rMidRad);
        const pNeck = dir.clone().multiplyScalar(rNeck)
          .addScaledVector(tA, Math.cos(ang + 0.22) * rTip)
          .addScaledVector(tB, Math.sin(ang + 0.22) * rTip);

        // Quadratic Bezier from p0 -> p1 -> pNeck (strictly ends at split point pNeck!)
        let prev = [p0.x, p0.y, p0.z];
        for (let k = 1; k <= coneSteps; k++) {
          const t = k / coneSteps;
          const u = 1 - t;
          const cur = [
            u * u * p0.x + 2 * u * t * p1.x + t * t * pNeck.x,
            u * u * p0.y + 2 * u * t * p1.y + t * t * pNeck.y,
            u * u * p0.z + 2 * u * t * p1.z + t * t * pNeck.z
          ];
          coneSegs.push(prev[0], prev[1], prev[2], cur[0], cur[1], cur[2]);
          prev = cur;
        }
        pushSlerp(branchSegs, [pNeck.x, pNeck.y, pNeck.z], m.pos, branchSteps);
      }
    }

    if (coneSegs.length) {
      const cGeo = new THREE.BufferGeometry();
      cGeo.setAttribute('position', new THREE.Float32BufferAttribute(coneSegs, 3));
      this.hubConeMat = new THREE.ShaderMaterial({
        transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
        uniforms: {
          uColor: { value: new THREE.Color('#ffaa38') },
          uOpacity: { value: trunkOp },
          uFadeStart: { value: fadeStart },
          uFadeStrength: { value: fadeStrength },
          uShellScales: this.shellScalesUniform,
          uShellDrift: this.shellDriftUniform,
          uSpeakWave: this.speakWaveUniform,
          uSaturation: this.saturationUniform,
          uColorBoost: this.colorBoostUniform,
          uLineAlpha: this.lineAlphaUniform,
          uMasterBrightness: this.brightnessUniform,
          ...this.armUniforms
        },
        vertexShader: `
          varying float vRad;
          ${GLSL_SHELL_SCALE}
          void main() {
            vRad = length(position);
            vec4 mvPos = modelViewMatrix * vec4(applyShellScale(position), 1.0);
            gl_Position = projectionMatrix * mvPos;
          }
        `,
        fragmentShader: `
          varying float vRad;
          uniform vec3 uColor;
          uniform float uOpacity;
          uniform float uFadeStart;
          uniform float uFadeStrength;
          uniform float uLineAlpha;
          ${GLSL_COLOR_GRADE}
          void main() {
            float t = smoothstep(0.38, max(0.42, uFadeStart), vRad);
            float a = clamp(uOpacity * mix(1.0 - uFadeStrength, 1.0, t) * uLineAlpha * uMasterBrightness, 0.0, 0.96);
            if (a < 0.004) discard;
            gl_FragColor = vec4(gradeColor(uColor), a);
          }
        `
      });
      this.hubConesMesh = new THREE.LineSegments(cGeo, this.hubConeMat);
      this.dynamicGroup.add(this.hubConesMesh);
    }

    if (branchSegs.length) {
      const bGeo = new THREE.BufferGeometry();
      bGeo.setAttribute('position', new THREE.Float32BufferAttribute(branchSegs, 3));
      this.hubBranchMat = new THREE.ShaderMaterial({
        transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
        uniforms: {
          uColor: { value: new THREE.Color('#ff9224') },
          uOpacity: { value: trunkOp * 0.42 },
          uShellScales: this.shellScalesUniform,
          uShellDrift: this.shellDriftUniform,
          uSpeakWave: this.speakWaveUniform,
          uSaturation: this.saturationUniform,
          uColorBoost: this.colorBoostUniform,
          uLineAlpha: this.lineAlphaUniform,
          uMasterBrightness: this.brightnessUniform,
          ...this.armUniforms
        },
        vertexShader: `
          varying float vDepth;
          ${GLSL_SHELL_SCALE}
          void main() {
            vec4 mvPos = modelViewMatrix * vec4(applyShellScale(position), 1.0);
            vDepth = clamp(1.48 - (-mvPos.z - 6.0) * 0.075, 0.22, 1.0);
            gl_Position = projectionMatrix * mvPos;
          }
        `,
        fragmentShader: `
          varying float vDepth;
          uniform vec3 uColor;
          uniform float uOpacity;
          uniform float uLineAlpha;
          ${GLSL_COLOR_GRADE}
          void main() {
            float a = clamp(uOpacity * vDepth * uLineAlpha * uMasterBrightness, 0.0, 0.90);
            if (a < 0.004) discard;
            gl_FragColor = vec4(gradeColor(uColor), a);
          }
        `
      });
      this.hubBranchesMesh = new THREE.LineSegments(bGeo, this.hubBranchMat);
      this.dynamicGroup.add(this.hubBranchesMesh);
    }
  }

  _buildOuterCrescentLedges() {
    const crescents = this.graph.outer_crescents || [];
    const singlePos = [], twinPos = [], rungPos = [];
    const singleAreas = [], twinAreas = [], rungAreas = [];

    for (const cr of crescents) {
      const { rStart, rEnd, points, area } = cr;
      if (!points || points.length < 2) continue;
      for (let i = 0; i < points.length - 1; i++) {
        const a = points[i], b = points[i + 1];
        singlePos.push(...sphericalToVec3(rEnd, a.theta, a.phi - 0.020), ...sphericalToVec3(rEnd, b.theta, b.phi - 0.020));
        singleAreas.push(area, area);
        twinPos.push(...sphericalToVec3(rEnd, a.theta, a.phi + 0.020), ...sphericalToVec3(rEnd, b.theta, b.phi + 0.020));
        twinAreas.push(area, area);
        const rMid = rStart + (rEnd - rStart) * 0.55;
        rungPos.push(...sphericalToVec3(rMid, a.theta, a.phi), ...sphericalToVec3(rMid, b.theta, b.phi));
        rungAreas.push(area, area);
      }
      const tickStride = Math.max(1, Math.floor(points.length / 8));
      for (let i = 0; i < points.length; i += tickStride) {
        const pt = points[i];
        rungPos.push(...sphericalToVec3(rStart, pt.theta, pt.phi), ...sphericalToVec3(rEnd, pt.theta, pt.phi));
        rungAreas.push(area, area);
        twinPos.push(...sphericalToVec3(rEnd, pt.theta, pt.phi - 0.020), ...sphericalToVec3(rEnd, pt.theta, pt.phi + 0.020));
        twinAreas.push(area, area);
      }
      for (const tip of [points[0], points[points.length - 1]]) {
        singlePos.push(...sphericalToVec3(rStart, tip.theta, tip.phi), ...sphericalToVec3(rEnd, tip.theta, tip.phi));
        singleAreas.push(area, area);
      }
    }

    const makeRail = (posArr, areaArr, op) => {
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(posArr, 3));
      geo.setAttribute('aColor', new THREE.BufferAttribute(new Float32Array(posArr.length), 3));
      geo.setAttribute('aColorAi', new THREE.BufferAttribute(new Float32Array(posArr.length), 3));
      geo.setAttribute('aWin', new THREE.BufferAttribute(new Float32Array(areaArr.length), 1));
      const mat = new THREE.ShaderMaterial({
        transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
        uniforms: {
          uTime: this._timeUniform,
          uOpacity: { value: op },
          uDeepColor: { value: new THREE.Color('#bf4008') },
          uWinColor: this._winColorUniform,
          uWinIntensity: this._winIntensityUniform,
          uWinSpeed: this._winSpeedUniform,
          uThemeBlend: this.themeBlendUniform,
          uShellScales: this.shellScalesUniform,
          uSpeakWave: this.speakWaveUniform,
          uSaturation: this.saturationUniform,
          uColorBoost: this.colorBoostUniform,
          uMasterBrightness: this.brightnessUniform,
          uRailAlpha: this.railAlphaUniform,
          ...this.armUniforms
        },
        vertexShader: `
          attribute vec3 aColor;
          attribute vec3 aColorAi;
          attribute float aWin;
          uniform float uThemeBlend;
          varying float vDepth;
          varying vec3 vColor;
          varying float vArmGlow;
          varying float vWin;
          ${GLSL_SHELL_SCALE}
          void main() {
            float ag = 0.0;
            vec4 mvPos = modelViewMatrix * vec4(applyShellScaleEx(position, ag), 1.0);
            vDepth = clamp(1.48 - (-mvPos.z - 6.0) * 0.075, 0.20, 1.0);
            vColor = mix(aColor, aColorAi, uThemeBlend);
            vArmGlow = ag;
            vWin = aWin;
            gl_Position = projectionMatrix * mvPos;
          }
        `,
        fragmentShader: `
          varying float vDepth;
          varying vec3 vColor;
          varying float vArmGlow;
          varying float vWin;
          uniform float uTime;
          uniform float uOpacity;
          uniform vec3 uDeepColor;
          uniform vec3 uWinColor;
          uniform float uWinIntensity;
          uniform float uWinSpeed;
          uniform float uRailAlpha;
          ${GLSL_COLOR_GRADE}
          void main() {
            float glow = vArmGlow * 0.1;
            vec3 col = mix(uDeepColor, vColor, vDepth) * (1.0 + glow);
            float a = clamp((uOpacity * vDepth + glow * 0.45) * uRailAlpha, 0.0, 0.98);
            if (vWin > 0.01) {
              float wave = 0.55 + 0.45 * sin(uTime * uWinSpeed * 2.4);
              float w = vWin * uWinIntensity * wave;
              col = mix(col, uWinColor * 1.45, clamp(w, 0.0, 1.0));
              a = max(a, clamp(0.68 * w * vDepth * uRailAlpha, 0.0, 0.96));
            }
            gl_FragColor = vec4(gradeColor(col), a * uMasterBrightness);
          }
        `
      });
      const mesh = new THREE.LineSegments(geo, mat);
      mesh.userData = { areas: areaArr };
      return mesh;
    };

    this.crescentSingle = makeRail(singlePos, singleAreas, 0.34);
    this.crescentTwin = makeRail(twinPos, twinAreas, 0.32);
    this.crescentRungs = makeRail(rungPos, rungAreas, 0.20);
    this.dynamicGroup.add(this.crescentSingle, this.crescentTwin, this.crescentRungs);
  }

  _buildNetworkEdges() {
    const positions = [], alphas = [], ranges = [];
    const isLow = this.cfg.quality === 'low';
    for (const edge of this.graph.edges || []) {
      const pts = edge.points;
      if (!pts || pts.length < 2) continue;
      let baseAlpha = 0.20;
      if (edge.kind === 'shell2_track') baseAlpha = 0.42;
      else if (edge.kind === 'shell3_bracket') baseAlpha = 0.46;
      else if (edge.kind === 'device_mesh') baseAlpha = 0.24;
      else if (edge.kind === 'radial_rib') baseAlpha = 0.34;
      else if (edge.kind === 'core_link') baseAlpha = 0.32;
      else if (edge.kind === 'trigger') baseAlpha = 0.22;
      else if (edge.kind === 'condition' || edge.kind === 'branch') baseAlpha = 0.26;
      else if (edge.kind === 'shared_ref') baseAlpha = 0.10;

      const startVert = positions.length / 3;
      const stride = (isLow && pts.length > 5) ? 2 : 1;
      for (let i = 0; i < pts.length - 1; i += stride) {
        const nextIdx = Math.min(pts.length - 1, i + stride);
        const a = pts[i], b = pts[nextIdx];
        positions.push(a[0], a[1], a[2], b[0], b[1], b[2]);
        alphas.push(baseAlpha, baseAlpha);
      }
      const countVert = (positions.length / 3) - startVert;
      ranges.push({ edge, start: startVert, count: countVert, areaLower: edge.area ? String(edge.area).toLowerCase() : '' });
    }
    const vertCount = positions.length / 3;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('aAlpha', new THREE.Float32BufferAttribute(alphas, 1));
    geo.setAttribute('aColor', new THREE.BufferAttribute(new Float32Array(vertCount * 3), 3));
    geo.setAttribute('aColorAi', new THREE.BufferAttribute(new Float32Array(vertCount * 3), 3));
    geo.setAttribute('aVis', new THREE.BufferAttribute(new Float32Array(vertCount).fill(1), 1));

    this.edgeRanges = ranges;
    this.edgeVertCount = vertCount;
    this.edgeGeo = geo;
    this.edgeMat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      uniforms: {
        uOpacityScale: { value: 1.05 },
        uDeepColor: { value: new THREE.Color('#c44208') },
        uThemeBlend: this.themeBlendUniform,
        uShellScales: this.shellScalesUniform,
        uSpeakWave: this.speakWaveUniform,
        uSaturation: this.saturationUniform,
        uColorBoost: this.colorBoostUniform,
        uMasterBrightness: this.brightnessUniform,
        uLineAlpha: this.lineAlphaUniform,
        ...this.armUniforms
      },
      vertexShader: `
        attribute float aAlpha;
        attribute vec3 aColor;
        attribute vec3 aColorAi;
        attribute float aVis;
        varying float vAlpha;
        varying vec3 vColor;
        varying float vArmGlow;
        uniform vec3 uDeepColor;
        uniform float uThemeBlend;
        ${GLSL_SHELL_SCALE}
        void main() {
          if (aVis < 0.01) {
            vAlpha = 0.0;
            vColor = vec3(0.0);
            vArmGlow = 0.0;
            gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
            return;
          }
          float ag = 0.0;
          vec4 mvPos = modelViewMatrix * vec4(applyShellScaleEx(position, ag), 1.0);
          float depthFade = clamp(1.5 - (-mvPos.z - 6.0) * 0.075, 0.20, 1.0);
          vAlpha = aAlpha * depthFade * aVis;
          vec3 baseCol = mix(aColor, aColorAi, uThemeBlend);
          vColor = mix(uDeepColor, baseCol, depthFade);
          vArmGlow = ag * aVis;
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: `
        varying float vAlpha;
        varying vec3 vColor;
        varying float vArmGlow;
        uniform float uOpacityScale;
        uniform float uLineAlpha;
        ${GLSL_COLOR_GRADE}
        void main() {
          if (vAlpha < 0.005) discard;
          float glow = vArmGlow * 0.1;
          vec3 col = vColor * (1.0 + glow);
          float a = clamp((vAlpha * uOpacityScale + glow * 0.45) * uLineAlpha, 0.0, 0.98);
          gl_FragColor = vec4(gradeColor(col), a * uMasterBrightness);
        }
      `
    });
    this.dynamicGroup.add(new THREE.LineSegments(geo, this.edgeMat));
  }

  _getNodeRestMetrics(n) {
    if ((n.entity_category === 'config' || n.entity_category === 'diagnostic') && n.device_class !== 'battery') {
      return { size: 5.5, baseE: 0.18 };
    }
    let size = 14.0, baseE = 0.42;
    switch (n.type) {
      case 'core': size = 22.0; baseE = 0.85; break;
      case 'sun': size = 26.0; baseE = 0.98; break;
      case 'area': size = 21.0; baseE = 0.78; break;
      case 'automation': size = 18.0; baseE = n.active ? 0.62 : 0.22; break;
      case 'trigger': case 'condition': case 'branch': case 'action': size = 10.5; baseE = 0.36; break;
      case 'script': size = 16.5; baseE = 0.48; break;
      case 'scene': size = 15.5; baseE = 0.46; break;
      case 'helper': size = 15.0; baseE = n.active ? 0.68 : 0.34; break;
      case 'beacon': size = 15.0; baseE = n.active ? 0.84 : 0.46; break;
      case 'sensor': size = 14.5; baseE = n.active ? 0.82 : 0.46; break;
      case 'rib_anchor': size = 11.5; baseE = 0.52; break;
      case 'device': size = n.active ? 21.0 : 12.5; baseE = n.active ? 0.92 : 0.36; break;
    }
    return { size, baseE };
  }

  _buildNodes() {
    const nodes = this.graph.nodes || [];
    const count = nodes.length;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const colorsAi = new Float32Array(count * 3);
    const realColors = new Float32Array(count * 3);
    const hasReal = new Float32Array(count);
    const sizes = new Float32Array(count);
    const baseEnergies = new Float32Array(count);
    const staticAlerts = new Float32Array(count);
    // GPU-evaluated transient flares: vec4(energyBoost, flareStartTime, aiBoost, alertBoost)
    const flares = new Float32Array(count * 4);
    const batFlags = new Float32Array(count);
    const winFlags = new Float32Array(count);
    const phases = new Float32Array(count);
    const vis = new Float32Array(count).fill(1);

    nodes.forEach((n, i) => {
      positions[i * 3] = n.pos[0];
      positions[i * 3 + 1] = n.pos[1];
      positions[i * 3 + 2] = n.pos[2];
      const { size, baseE } = this._getNodeRestMetrics(n);
      sizes[i] = size;
      baseEnergies[i] = baseE;
      phases[i] = (i * 1.6180339) % (Math.PI * 2);
      if (Array.isArray(n.rgb) && n.rgb.length === 3 && n.active) {
        realColors[i * 3] = n.rgb[0];
        realColors[i * 3 + 1] = n.rgb[1];
        realColors[i * 3 + 2] = n.rgb[2];
        hasReal[i] = 1.0;
      }
    });

    this.nodeBaseEnergies = baseEnergies;
    this.nodeStaticAlerts = staticAlerts;
    this.nodeFlares = flares;
    this.nodeRealColors = realColors;
    this.nodeHasReal = hasReal;
    this.nodeBatFlags = batFlags;
    this.nodeWinFlags = winFlags;
    this.nodeSizes = sizes;
    this.nodeVis = vis;
    this._flareDirtyMin = Infinity;
    this._flareDirtyMax = -1;

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('aColor', new THREE.BufferAttribute(colors, 3));
    geo.setAttribute('aColorAi', new THREE.BufferAttribute(colorsAi, 3));
    geo.setAttribute('aRealColor', new THREE.BufferAttribute(realColors, 3));
    geo.setAttribute('aHasReal', new THREE.BufferAttribute(hasReal, 1));
    geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    geo.setAttribute('aBaseEnergy', new THREE.BufferAttribute(baseEnergies, 1));
    geo.setAttribute('aStaticAlert', new THREE.BufferAttribute(staticAlerts, 1));
    geo.setAttribute('aFlare', new THREE.BufferAttribute(flares, 4));
    geo.setAttribute('aBat', new THREE.BufferAttribute(batFlags, 1));
    geo.setAttribute('aWin', new THREE.BufferAttribute(winFlags, 1));
    geo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
    geo.setAttribute('aVis', new THREE.BufferAttribute(vis, 1));
    this.nodeGeo = geo;

    this.nodeMat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 }, uPixelRatio: { value: 1 }, uSizeScale: { value: 1.25 },
        uMaxPointSize: { value: 54.0 },
        uNodeStyle: { value: 0 }, uDeepColor: { value: new THREE.Color('#cc440a') },
        uLightMix: { value: 0.70 },
        uLightHalo: { value: 0.55 },
        uWinColor: this._winColorUniform,
        uWinIntensity: this._winIntensityUniform,
        uWinSpeed: this._winSpeedUniform,
        uThemeBlend: this.themeBlendUniform,
        uShellScales: this.shellScalesUniform,
        uSpeakWave: this.speakWaveUniform,
        uSaturation: this.saturationUniform,
        uColorBoost: this.colorBoostUniform,
        uMasterBrightness: this.brightnessUniform,
        uNodeAlpha: this.nodeAlphaUniform,
        ...this.armUniforms
      },
      vertexShader: `
        attribute vec3 aColor; attribute vec3 aColorAi; attribute vec3 aRealColor; attribute float aHasReal;
        attribute float aSize; attribute float aBaseEnergy; attribute float aStaticAlert; attribute vec4 aFlare;
        attribute float aBat; attribute float aWin; attribute float aPhase; attribute float aVis;
        varying vec3 vColor; varying float vEnergy; varying float vAlert; varying float vAi;
        varying float vBat; varying float vWin; varying float vPhase; varying float vDepth; varying float vVis; varying float vArmGlow;
        uniform float uTime; uniform float uPixelRatio; uniform float uSizeScale; uniform float uMaxPointSize;
        uniform vec3 uDeepColor; uniform float uThemeBlend; uniform float uLightMix; uniform float uLightHalo;
        ${GLSL_SHELL_SCALE}
        void main() {
          if (aVis < 0.01) {
            vVis = 0.0;
            gl_PointSize = 0.0;
            gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
            return;
          }
          float ag = 0.0;
          vec4 mvPos = modelViewMatrix * vec4(applyShellScaleEx(position, ag), 1.0);
          float dist = max(1.5, -mvPos.z);
          vDepth = clamp(1.38 - (dist - 8.0) * 0.085, 0.24, 1.0);
          float dtF = max(0.0, uTime - aFlare.y);
          float fEnergy = aFlare.x > 0.001 ? aFlare.x * exp(-dtF * 2.4) : 0.0;
          float fAi = aFlare.z > 0.001 ? aFlare.z * exp(-dtF * 1.6) : 0.0;
          float fAlert = aFlare.w > 0.001 ? aFlare.w * exp(-dtF * 1.9) : 0.0;
          float curEnergy = aBaseEnergy + fEnergy;
          float curAlert = aStaticAlert + fAlert;
          float pulse = 1.0 + 0.07 * sin(uTime * 1.8 + aPhase);
          float lightBoost = 1.0 + aHasReal * uLightMix * uLightHalo;
          float energyBoost = 1.0 + max(0.0, curEnergy - 0.5) * 0.85 + curAlert * 0.9 + fAi * 0.7 + aBat * 0.55 + aWin * 0.50 + ag * 0.06;
          gl_PointSize = clamp(aSize * uSizeScale * pulse * energyBoost * lightBoost * uPixelRatio * (10.5 / dist), 0.0, uMaxPointSize);
          vec3 baseCol = mix(aColor, aColorAi, uThemeBlend);
          baseCol = mix(baseCol, aRealColor, aHasReal * uLightMix);
          vColor = mix(uDeepColor, baseCol, vDepth);
          vEnergy = curEnergy * (0.55 + 0.45 * vDepth);
          vAlert = curAlert; vAi = fAi; vBat = aBat; vWin = aWin; vPhase = aPhase; vVis = aVis; vArmGlow = ag;
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: `
        varying vec3 vColor; varying float vEnergy; varying float vAlert; varying float vAi;
        varying float vBat; varying float vWin; varying float vPhase; varying float vDepth; varying float vVis; varying float vArmGlow;
        uniform float uTime;
        uniform float uNodeStyle;
        uniform float uNodeAlpha;
        uniform vec3 uWinColor;
        uniform float uWinIntensity;
        uniform float uWinSpeed;
        ${GLSL_COLOR_GRADE}
        void main() {
          if (vVis < 0.01) discard;
          vec2 c = (gl_PointCoord - 0.5) * 2.0;
          float d2 = dot(c, c);
          if (d2 > 1.0) discard;
          float d = sqrt(d2);
          float om = max(0.0, 1.0 - d);
          float om2 = om * om;
          float shape = 0.0; float core = 0.0;
          if (uNodeStyle < 0.5) {
            float sharpness = mix(7.0, 17.0, vDepth);
            core = exp(-d2 * sharpness);
            shape = core + om2 * sqrt(om) * 0.60;
          } else if (uNodeStyle < 1.5) {
            core = exp(-d2 * 20.0);
            shape = core + (exp(-abs(c.y) * 14.0) * exp(-abs(c.x) * 3.5) + exp(-abs(c.x) * 14.0) * exp(-abs(c.y) * 3.5)) * 0.65;
          } else if (uNodeStyle < 2.5) {
            core = exp(-d2 * 28.0) * 0.65;
            shape = exp(-abs(d - 0.56) * 14.0) * 0.95 + core;
          } else {
            core = exp(-d2 * 26.0);
            shape = core + om2 * om2 * 0.28;
          }
          float armBoost = vArmGlow * 0.1;
          float extraAlpha = 0.0;
          vec3 col = mix(vColor, vec3(1.0, 0.97, 0.88), core * clamp(vEnergy * 0.85, 0.0, 1.0));
          col = mix(col, vec3(1.0, 0.20, 0.05), clamp(vAlert, 0.0, 1.0));
          if (vBat > 0.01) {
            float hb0 = 0.5 + 0.5 * sin(uTime * 8.0 + vPhase);
            float hb = hb0 * hb0 * sqrt(hb0);
            float b = vBat * hb * 1.5;
            col = mix(col, vec3(1.45), clamp(b, 0.0, 1.0));
            extraAlpha += b * 0.85;
          }
          if (vWin > 0.01) {
            float ww = 0.55 + 0.45 * sin(uTime * uWinSpeed * 2.4);
            float w = vWin * ww * uWinIntensity;
            col = mix(col, uWinColor * 1.35, clamp(w, 0.0, 1.0));
            extraAlpha += w * 0.72;
          }
          col = mix(col, vec3(0.74, 0.96, 1.0), clamp(vAi * 0.85, 0.0, 1.0));
          float alpha = shape * clamp(vEnergy + vAlert * 0.8 + vAi * 0.8 + extraAlpha + armBoost * 0.6, 0.14, 2.0) * uNodeAlpha * uMasterBrightness;
          gl_FragColor = vec4(gradeColor(col * (0.85 + core * 0.85 + armBoost)), clamp(alpha, 0.0, 1.0));
        }
      `
    });
    this.dynamicGroup.add(new THREE.Points(geo, this.nodeMat));
  }

  _buildPulseSystem() {
    const totalVerts = MAX_PULSES * SEGMENTS_PER_PULSE * 2;
    this.pulsePositions = new Float32Array(totalVerts * 3);
    this.pulseProgress = new Float32Array(totalVerts);
    this.pulseTiming = new Float32Array(totalVerts * 2);
    this.pulseColors = new Float32Array(totalVerts * 3);

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(this.pulsePositions, 3));
    geo.setAttribute('aProgress', new THREE.BufferAttribute(this.pulseProgress, 1));
    geo.setAttribute('aTiming', new THREE.BufferAttribute(this.pulseTiming, 2));
    geo.setAttribute('aColor', new THREE.BufferAttribute(this.pulseColors, 3));
    geo.setDrawRange(0, 0);
    this.pulseGeo = geo;

    this.pulseMat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uMasterBrightness: this.brightnessUniform,
        uShellScales: this.shellScalesUniform,
        uSpeakWave: this.speakWaveUniform,
        ...this.armUniforms
      },
      vertexShader: `
        attribute float aProgress; attribute vec2 aTiming; attribute vec3 aColor;
        varying float vGlow; varying vec3 vColor; uniform float uTime;
        ${GLSL_SHELL_SCALE}
        void main() {
          float head = (uTime - aTiming.x) / max(0.05, aTiming.y);
          float distBehind = head - aProgress;
          float tailLen = 0.52;
          float inTail = step(0.0, distBehind) * step(distBehind, tailLen);
          float fade = pow(max(0.0, 1.0 - distBehind / tailLen), 1.45) * inTail;
          vGlow = fade * (1.0 - smoothstep(1.0, 1.0 + tailLen, head)) * step(0.0, head);
          vColor = aColor;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(applyShellScale(position), 1.0);
        }
      `,
      fragmentShader: `
        varying float vGlow; varying vec3 vColor;
        uniform float uMasterBrightness;
        void main() {
          if (vGlow < 0.01) discard;
          vec3 col = mix(vColor, vec3(1.0, 1.0, 0.96), vGlow * 0.78);
          gl_FragColor = vec4(col * (1.6 + vGlow * 2.0) * uMasterBrightness, clamp(vGlow * 1.5 * uMasterBrightness, 0.0, 1.0));
        }
      `
    });
    const pulseLines = new THREE.LineSegments(geo, this.pulseMat);
    pulseLines.frustumCulled = false;
    pulseLines.visible = false;
    this.pulseLines = pulseLines;
    this.rootGroup.add(pulseLines);

    this.sparkPositions = new Float32Array(MAX_PULSES * 3);
    this.sparkColors = new Float32Array(MAX_PULSES * 3);
    this.sparkAlphas = new Float32Array(MAX_PULSES);
    const sparkGeo = new THREE.BufferGeometry();
    sparkGeo.setAttribute('position', new THREE.BufferAttribute(this.sparkPositions, 3));
    sparkGeo.setAttribute('aColor', new THREE.BufferAttribute(this.sparkColors, 3));
    sparkGeo.setAttribute('aAlpha', new THREE.BufferAttribute(this.sparkAlphas, 1));
    sparkGeo.setDrawRange(0, 0);
    this.sparkGeo = sparkGeo;

    this.sparkMat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      uniforms: {
        uPixelRatio: { value: 1 },
        uMasterBrightness: this.brightnessUniform,
        uShellScales: this.shellScalesUniform,
        uSpeakWave: this.speakWaveUniform,
        ...this.armUniforms
      },
      vertexShader: `
        attribute vec3 aColor; attribute float aAlpha;
        varying vec3 vColor; varying float vAlpha; uniform float uPixelRatio;
        ${GLSL_SHELL_SCALE}
        void main() {
          if (aAlpha < 0.02) {
            vAlpha = 0.0;
            vColor = vec3(0.0);
            gl_PointSize = 0.0;
            gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
            return;
          }
          vec4 mvPos = modelViewMatrix * vec4(applyShellScale(position), 1.0);
          gl_PointSize = 46.0 * uPixelRatio * (10.5 / max(1.5, -mvPos.z)) * aAlpha;
          vColor = aColor; vAlpha = aAlpha;
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: `
        varying vec3 vColor; varying float vAlpha;
        uniform float uMasterBrightness;
        void main() {
          if (vAlpha < 0.02) discard;
          vec2 c = (gl_PointCoord - 0.5) * 2.0;
          float d2 = dot(c, c);
          if (d2 > 1.0) discard;
          float d = sqrt(d2);
          float core = exp(-d2 * 12.0);
          float om = 1.0 - d;
          float halo = om * om * sqrt(om) * 0.72;
          gl_FragColor = vec4(mix(vColor, vec3(1.0, 0.99, 0.92), core) * 1.55 * uMasterBrightness, (core + halo) * vAlpha * uMasterBrightness);
        }
      `
    });
    const sp = new THREE.Points(sparkGeo, this.sparkMat);
    sp.frustumCulled = false;
    sp.visible = false;
    this.sparkPoints = sp;
    this.rootGroup.add(sp);
  }

  _buildCrescentMicroNodes() {
    const maxDust = 900;
    const pos = new Float32Array(maxDust * 3);
    const sizes = new Float32Array(maxDust);
    const phases = new Float32Array(maxDust);
    const crescents = this.graph.crescents || [{ theta: 0, phi: Math.PI / 2, arcSpan: 1.5, bandHeight: 0.16, orient: 0.3 }];

    for (let i = 0; i < maxDust; i++) {
      const c = crescents[i % crescents.length];
      const u = Math.random() - 0.5;
      const v = (Math.random() - 0.5) * 0.85;
      const taper = Math.cos(u * Math.PI * 0.82);
      const localLong = u * c.arcSpan;
      const localLat = v * c.bandHeight * (0.45 + 0.55 * taper);
      const cosO = Math.cos(c.orient || 0), sinO = Math.sin(c.orient || 0);
      const theta = c.theta + localLong * cosO - localLat * sinO;
      const phi = Math.max(0.20, Math.min(Math.PI - 0.20, c.phi + localLong * sinO + localLat * cosO));
      const layer = i % 3;
      const r = layer === 0 ? (1.42 + Math.random() * 0.42) : layer === 1 ? (2.98 + Math.random() * 0.24) : (3.47 + Math.random() * 0.48);
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.cos(phi);
      pos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
      sizes[i] = 3.2 + Math.random() * 5.8;
      phases[i] = Math.random() * Math.PI * 2;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    geo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));

    this.dustMat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: 1 },
        uColor: { value: new THREE.Color('#ffad38') },
        uMasterBrightness: this.brightnessUniform,
        uShellScales: this.shellScalesUniform,
        uSpeakWave: this.speakWaveUniform,
        ...this.armUniforms
      },
      vertexShader: `
        attribute float aSize; attribute float aPhase; varying float vAlpha;
        uniform float uTime; uniform float uPixelRatio;
        ${GLSL_SHELL_SCALE}
        void main() {
          vec4 mvPos = modelViewMatrix * vec4(applyShellScale(position), 1.0);
          float dist = max(1.5, -mvPos.z);
          vAlpha = (0.5 + 0.5 * sin(uTime * 1.4 + aPhase)) * clamp(1.3 - (dist - 8.0) * 0.08, 0.18, 0.62);
          gl_PointSize = aSize * uPixelRatio * (10.5 / dist);
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: `
        varying float vAlpha; uniform vec3 uColor; uniform float uMasterBrightness;
        void main() {
          vec2 c = (gl_PointCoord - 0.5) * 2.0;
          float d2 = dot(c, c);
          if (d2 > 1.0) discard;
          gl_FragColor = vec4(uColor * uMasterBrightness, exp(-d2 * 9.0) * vAlpha * uMasterBrightness);
        }
      `
    });
    this.dustPoints = new THREE.Points(geo, this.dustMat);
    this.dynamicGroup.add(this.dustPoints);
  }

  _getFilterContext() {
    const hiddenAreas = new Set(toStringList(this.cfg.hidden_areas).map((s) => s.toLowerCase()));
    const hiddenCats = new Set(Array.isArray(this.cfg.hidden_categories) ? this.cfg.hidden_categories : []);
    const excludeLabels = new Set(toStringList(this.cfg.exclude_label).map((s) => s.toLowerCase()));
    return { hiddenAreas, hiddenCats, excludeLabels };
  }

  _isNodeVisible(n, fctx) {
    if (!n || n.type === 'core') return true;
    if (this.cfg.hide_orphan_unavailable && n.unavailable && !n.has_real_edge && n.type !== 'area' && n.type !== 'rib_anchor') {
      return false;
    }
    if (
      this.cfg.show_config_diagnostic === false &&
      (n.entity_category === 'config' || n.entity_category === 'diagnostic') &&
      n.device_class !== 'battery' &&
      !n.in_automation
    ) {
      return false;
    }
    if (fctx.hiddenAreas.size && n.area && fctx.hiddenAreas.has(String(n.area).toLowerCase())) {
      return false;
    }
    if (fctx.excludeLabels.size && Array.isArray(n.labels)) {
      for (const lb of n.labels) {
        if (fctx.excludeLabels.has(String(lb).toLowerCase())) return false;
      }
    }
    if (fctx.hiddenCats.size) {
      const dom = n.domain || '';
      const t = n.type || '';
      if (fctx.hiddenCats.has('automations') && (t === 'automation' || t === 'trigger' || t === 'condition' || t === 'branch' || t === 'action')) return false;
      if (fctx.hiddenCats.has('scripts') && (t === 'script' || t === 'scene')) return false;
      if (fctx.hiddenCats.has('lights') && (dom === 'light' || dom === 'switch' || dom === 'button')) return false;
      if (fctx.hiddenCats.has('sensors') && (dom === 'sensor' || dom === 'binary_sensor' || dom === 'event' || dom === 'weather')) return false;
      if (fctx.hiddenCats.has('trackers') && (dom === 'device_tracker' || dom === 'person' || t === 'beacon')) return false;
      if (fctx.hiddenCats.has('media') && (dom === 'media_player' || dom === 'climate' || dom === 'camera' || dom === 'remote' || dom === 'fan' || dom === 'cover')) return false;
    }
    return true;
  }

  _evalNodePaletteColor(n, mode, pal) {
    if (mode === 'areas') return this.areaColorMap.get(n.area) || pal.cBright;
    if (mode === 'shells') return SHELL_COLORS[n.shell] || pal.cBright;
    if (mode === 'types') return TYPE_COLORS[n.type] || pal.cPrimary;
    if (n.type === 'core' || n.type === 'sun' || (n.type === 'device' && n.active)) return pal.cBright;
    if (n.type === 'area' || n.type === 'sensor' || n.type === 'beacon' || n.type === 'action' || n.type === 'scene') return pal.cSecondary;
    if (n.type === 'device') return pal.cInactiveDevice;
    return pal.cPrimary;
  }

  _buildPaletteSnapshot(mode, themeKey) {
    const theme = COLOR_THEMES[themeKey] || COLOR_THEMES.neural_gold;
    const cDeep = new THREE.Color(theme.deep);
    const cPrimary = new THREE.Color(theme.primary);
    const cSecondary = new THREE.Color(theme.secondary);
    const cBright = new THREE.Color(theme.bright);
    const cRail = new THREE.Color(theme.rail);
    const cRung = new THREE.Color(theme.rung);
    const cInactiveDevice = cDeep.clone().lerp(cPrimary, 0.4);
    const palColors = { cDeep, cPrimary, cSecondary, cBright, cInactiveDevice };

    const nodes = this.graph?.nodes || [];
    const nodeCols = new Float32Array(nodes.length * 3);
    for (let i = 0; i < nodes.length; i++) {
      const col = this._evalNodePaletteColor(nodes[i], mode, palColors);
      nodeCols[i * 3] = col.r; nodeCols[i * 3 + 1] = col.g; nodeCols[i * 3 + 2] = col.b;
    }

    const vertLen = this.edgeVertCount || 0;
    const edgeCols = new Float32Array(vertLen * 3);
    const ranges = this.edgeRanges || [];
    for (let r = 0; r < ranges.length; r++) {
      const { edge: e, start, count } = ranges[r];
      let col = cPrimary;
      if (mode === 'areas') col = this.areaColorMap.get(e.area) || cSecondary;
      else if (mode === 'shells') col = SHELL_COLORS[Math.max(e.shellFrom, e.shellTo)] || cPrimary;
      else if (mode === 'types') {
        col = e.kind === 'shell2_track' ? TYPE_COLORS.sensor
          : e.kind === 'shell3_bracket' ? TYPE_COLORS.device
          : (e.kind === 'condition' || e.kind === 'branch') ? TYPE_COLORS.condition
          : TYPE_COLORS.automation;
      } else {
        if (e.kind === 'shell2_track' || e.kind === 'shell3_bracket' || e.kind === 'core_link') col = cSecondary;
        else if (e.kind === 'shared_ref') col = cDeep;
      }
      const end = start + count;
      for (let v = start; v < end; v++) {
        edgeCols[v * 3] = col.r; edgeCols[v * 3 + 1] = col.g; edgeCols[v * 3 + 2] = col.b;
      }
    }

    const buildRailCols = (mesh, defCol) => {
      if (!mesh?.userData?.areas) return null;
      const areas = mesh.userData.areas;
      const arr = new Float32Array(areas.length * 3);
      for (let i = 0; i < areas.length; i++) {
        let col = defCol;
        if (mode === 'areas') col = this.areaColorMap.get(areas[i]) || defCol;
        else if (mode === 'shells') col = SHELL_COLORS[3];
        else if (mode === 'types') col = TYPE_COLORS.device;
        arr[i * 3] = col.r; arr[i * 3 + 1] = col.g; arr[i * 3 + 2] = col.b;
      }
      return arr;
    };

    return {
      theme,
      mode,
      palColors,
      deepNode: mode === 'neural' ? cDeep : new THREE.Color('#222222'),
      deepEdge: mode === 'neural' ? cDeep : new THREE.Color('#1a1a1a'),
      coreInner: new THREE.Color(theme.coreInner),
      coreOuter: new THREE.Color(theme.coreOuter),
      railCol: cRail,
      dustCol: new THREE.Color(theme.dust),
      nodeCols,
      edgeCols,
      railSingle: buildRailCols(this.crescentSingle, cRail),
      railTwin: buildRailCols(this.crescentTwin, cRail),
      railRungs: buildRailCols(this.crescentRungs, cRung)
    };
  }

  _uploadStaticPaletteBuffers() {
    const a = this._palNormal;
    const b = this._palAi || a;
    if (!a) return;
    if (this.nodeGeo) {
      this.nodeGeo.attributes.aColor.array.set(a.nodeCols);
      this.nodeGeo.attributes.aColor.needsUpdate = true;
      this.nodeGeo.attributes.aColorAi.array.set(b.nodeCols);
      this.nodeGeo.attributes.aColorAi.needsUpdate = true;
    }
    if (this.edgeGeo) {
      this.edgeGeo.attributes.aColor.array.set(a.edgeCols);
      this.edgeGeo.attributes.aColor.needsUpdate = true;
      this.edgeGeo.attributes.aColorAi.array.set(b.edgeCols);
      this.edgeGeo.attributes.aColorAi.needsUpdate = true;
    }
    const setRail = (mesh, arrA, arrB) => {
      if (!mesh || !arrA || !arrB) return;
      mesh.geometry.attributes.aColor.array.set(arrA);
      mesh.geometry.attributes.aColor.needsUpdate = true;
      mesh.geometry.attributes.aColorAi.array.set(arrB);
      mesh.geometry.attributes.aColorAi.needsUpdate = true;
    };
    setRail(this.crescentSingle, a.railSingle, b.railSingle);
    setRail(this.crescentTwin, a.railTwin, b.railTwin);
    setRail(this.crescentRungs, a.railRungs, b.railRungs);
  }

  _updateSingleNodeColor(idx) {
    const n = this.graph?.nodes?.[idx];
    if (!n || !this.nodeGeo || !this._palNormal) return;
    const cNorm = this._evalNodePaletteColor(n, this._palNormal.mode, this._palNormal.palColors);
    const o = idx * 3;
    this._palNormal.nodeCols[o] = cNorm.r;
    this._palNormal.nodeCols[o + 1] = cNorm.g;
    this._palNormal.nodeCols[o + 2] = cNorm.b;
    const attrA = this.nodeGeo.attributes.aColor;
    attrA.array[o] = cNorm.r; attrA.array[o + 1] = cNorm.g; attrA.array[o + 2] = cNorm.b;
    attrA.needsUpdate = true;

    const palAi = this._palAi || this._palNormal;
    const cAi = this._evalNodePaletteColor(n, palAi.mode, palAi.palColors);
    if (this._palAi && this._palAi !== this._palNormal) {
      this._palAi.nodeCols[o] = cAi.r;
      this._palAi.nodeCols[o + 1] = cAi.g;
      this._palAi.nodeCols[o + 2] = cAi.b;
    }
    const attrB = this.nodeGeo.attributes.aColorAi;
    attrB.array[o] = cAi.r; attrB.array[o + 1] = cAi.g; attrB.array[o + 2] = cAi.b;
    attrB.needsUpdate = true;
  }

  _applyBlendedPalette(t) {
    const a = this._palNormal;
    const b = this._palAi || a;
    if (!a) return;
    const k = Math.max(0, Math.min(1, t));
    this.themeBlendUniform.value = k;

    this.coreMat.uniforms.uCoreInner.value.copy(a.coreInner).lerp(b.coreInner, k);
    this.coreMat.uniforms.uCoreOuter.value.copy(a.coreOuter).lerp(b.coreOuter, k);
    if (this.naturalCore) {
      this._tmpNatDeep.copy(a.palColors.cDeep).lerp(b.palColors.cDeep, k);
      this._tmpNatMid.copy(a.coreInner).lerp(b.coreInner, k);
      this._tmpNatEdge.copy(a.coreOuter).lerp(b.coreOuter, k);
      this.naturalCore.setColors(this._tmpNatDeep, this._tmpNatMid, this._tmpNatEdge);
    }
    this.coreRingMat.uniforms.uColor.value.copy(a.railCol).lerp(b.railCol, k);
    if (this.dustMat) this.dustMat.uniforms.uColor.value.copy(a.dustCol).lerp(b.dustCol, k);
    if (this.nodeMat) this.nodeMat.uniforms.uDeepColor.value.copy(a.deepNode).lerp(b.deepNode, k);
    if (this.edgeMat) this.edgeMat.uniforms.uDeepColor.value.copy(a.deepEdge).lerp(b.deepEdge, k);
    if (this.crescentSingle) this.crescentSingle.material.uniforms.uDeepColor.value.copy(a.deepEdge).lerp(b.deepEdge, k);
    if (this.crescentTwin) this.crescentTwin.material.uniforms.uDeepColor.value.copy(a.deepEdge).lerp(b.deepEdge, k);
    if (this.crescentRungs) this.crescentRungs.material.uniforms.uDeepColor.value.copy(a.deepEdge).lerp(b.deepEdge, k);
    if (this.hubConeMat) this.hubConeMat.uniforms.uColor.value.copy(a.railCol).lerp(b.railCol, k);
    if (this.hubBranchMat) this.hubBranchMat.uniforms.uColor.value.copy(a.palColors.cPrimary).lerp(b.palColors.cPrimary, k);
  }

  _getEffectivePreset() {
    if (this.cfg.quality === 'auto') {
      return AUTO_TIERS[this._autoTierIdx] || AUTO_TIERS[2];
    }
    return PRESETS[this.cfg.quality] || PRESETS.medium;
  }

  _applyQualityRuntime() {
    const p = this._getEffectivePreset();
    const dpr = Math.min(window.devicePixelRatio || 1, p.maxDpr);
    if (Math.abs(this.renderer.getPixelRatio() - dpr) > 0.01) {
      this.renderer.setPixelRatio(dpr);
    }
    if (this.coreMat) {
      this.coreMat.uniforms.uCoreQuality.value = p.coreQuality ?? 1.0;
    }
    if (this.naturalCore && this.cfg.core_style === 'natural') {
      const natTier = this.cfg.quality === 'auto'
        ? (p.coreQuality < 0.5 ? 'low' : 'medium')
        : (this.cfg.quality || 'medium');
      this.naturalCore.ensureBuilt(natTier);
    }
    this.holoArcs?.setShowEdges(p.arcEdges !== false);

    if (this.dustMat && this.dustPoints) {
      if (this.cfg.enable_air_quality_dust && this._aqLevelNorm >= 0) {
        const maxAq = p.coreQuality < 0.5 ? 360 : 900;
        const aqCount = Math.round(120 + (maxAq - 120) * this._aqLevelNorm);
        this.dustPoints.geometry.setDrawRange(0, aqCount);
        this.dustPoints.visible = true;
      } else {
        this.dustPoints.geometry.setDrawRange(0, p.dustCount);
        this.dustPoints.visible = !this.cfg.enable_air_quality_dust && this.cfg.show_micro_dust !== false;
      }
    }

    const railStyle = this.cfg.outer_rail_style || 'double_rungs';
    if (this.crescentSingle) this.crescentSingle.visible = railStyle !== 'none';
    if (this.crescentTwin) this.crescentTwin.visible = railStyle === 'double_rungs';
    if (this.crescentRungs) this.crescentRungs.visible = railStyle === 'double_rungs' && p.showCrescentRungs;
    const showTrunks = this.cfg.show_hub_trunks !== false;
    if (this.hubConesMesh) this.hubConesMesh.visible = showTrunks;
    if (this.hubBranchesMesh) this.hubBranchesMesh.visible = showTrunks;

    if (this.nodeMat) {
      this.nodeMat.uniforms.uSizeScale.value = p.nodeSizeScale * Number(this.cfg.node_size || 1.50);
    }
    this._applyViewportPointScale();
  }

  // Pre-compile all shader programs & allocate all dynamic VBOs once at startup
  // so zero shader compiles or bufferData stalls ever happen when Listening/Thinking starts!
  _prewarmGpu() {
    if (!this.renderer || !this.scene || !this.camera) return;
    const warmArcUnits = this.holoArcs ? this.holoArcs.prewarm(this.cfg) : [];
    const toggleObjs = [
      this.pulseLines,
      this.sparkPoints,
      this.timerRing?.mesh,
      this.shockwaveOverlay?.mesh,
      this.mediaHaloMesh,
      this.focusMesh,
      this.presenceOrbit?.points,
      ...warmArcUnits.map((u) => u.gimbal)
    ].filter(Boolean);

    const savedVis = toggleObjs.map((o) => o.visible);
    const prevPulseCount = this.pulseGeo?.drawRange?.count ?? 0;
    const prevSparkCount = this.sparkGeo?.drawRange?.count ?? 0;
    const prevPresCount = this.presenceOrbit?.geo?.drawRange?.count ?? 0;
    const prevMasterBri = this.brightnessUniform.value;

    try {
      this.brightnessUniform.value = 0.0;
      for (const o of toggleObjs) o.visible = true;
      // Non-zero drawRange forces Three.js bindingStates.setup() to allocate GPU VBOs upfront
      this.pulseGeo?.setDrawRange(0, 2);
      this.sparkGeo?.setDrawRange(0, 1);
      this.presenceOrbit?.geo?.setDrawRange(0, 1);
      this.renderer.compile(this.scene, this.camera);
      this.renderer.render(this.scene, this.camera);
      this.renderer.clear();
    } catch (_e) {
      // Ignore non-fatal warm-up errors on exotic WebGL contexts
    } finally {
      this.brightnessUniform.value = prevMasterBri;
      toggleObjs.forEach((o, i) => { o.visible = savedVis[i]; });
      this.pulseGeo?.setDrawRange(0, prevPulseCount);
      this.sparkGeo?.setDrawRange(0, prevSparkCount);
      this.presenceOrbit?.geo?.setDrawRange(0, prevPresCount);
    }
  }

  updateConfig(newCfg) {
    const prevQuality = this.cfg?.quality;
    const nextCfg = { ...DEFAULT_CARD_CONFIG, ...newCfg };
    const prevWasLow = this._builtQuality === 'low';
    const nextIsLow = (nextCfg.quality || 'medium') === 'low';
    this.cfg = nextCfg;
    if (this.cfg.quality === 'auto' && prevQuality !== 'auto') {
      this._autoTierIdx = 2;
      this._autoTierName = AUTO_TIERS[2].name;
      this._autoOverBudgetSec = 0;
      this._autoUnderBudgetSec = 0;
    }
    if (this._builtQuality !== null && prevWasLow !== nextIsLow && this.graph) {
      this._disposeGroupChildren(this.dynamicGroup);
      this._buildDynamicGeometry();
    }
    const baseThemeKey = this.cfg.color_theme || 'neural_gold';
    const baseMode = this.cfg.color_mode || 'neural';
    const theme = COLOR_THEMES[baseThemeKey] || COLOR_THEMES.neural_gold;
    const fctx = this._getFilterContext();

    const isTrans = Boolean(this.cfg.transparent_background);
    this.renderer.setClearColor(isTrans ? 0x000000 : 0x030100, isTrans ? 0 : 1);
    if (isTrans) {
      this.brightnessUniform.value = 1.0;
      this._targetBrightness = 1.0;
    }
    // Approved transparentStyle preset (keeps additive glow vivid over custom dashboard backgrounds!)
    this.saturationUniform.value = isTrans ? 1.15 : 1.0;
    this.colorBoostUniform.value = isTrans ? 0.80 : 1.0;
    this.lineAlphaUniform.value = isTrans ? 3.05 : 1.0;
    this.railAlphaUniform.value = isTrans ? 2.60 : 1.0;
    this.nodeAlphaUniform.value = isTrans ? 2.20 : 1.0;
    this.coreAlphaUniform.value = isTrans ? 1.90 : 1.0;
    this.coreRingMat.uniforms.uOpacity.value = isTrans ? 0.85 : 0.64;
    this.timerRing?.setColor(theme.secondary, theme.bright);
    this.holoArcs?.setLayout(this.cfg.sphere_layout || 'compact');

    const cs = Number(this.cfg.core_size || 1.9);
    const isNaturalCore = this.cfg.core_style === 'natural';
    if (this.classicCoreMesh) this.classicCoreMesh.visible = !isNaturalCore;
    if (this.naturalCore) {
      if (isNaturalCore) {
        const pEff = this._getEffectivePreset();
        const natTier = this.cfg.quality === 'auto'
          ? (pEff.coreQuality < 0.5 ? 'low' : 'medium')
          : (this.cfg.quality || 'medium');
        this.naturalCore.ensureBuilt(natTier);
        const natScale = Math.max(0.5, Math.min(1.8, Number(this.cfg.natural_core_scale ?? 1.0)));
        this.naturalCore.setScale(cs * natScale);
      }
      this.naturalCore.group.visible = isNaturalCore;
    }
    this.coreMat.uniforms.uScale.value = cs;
    this.coreMat.uniforms.uLivingCore.value = this.cfg.enable_living_core !== false ? 1.0 : 0.0;
    this.coreRingMat.uniforms.uScale.value = cs;
    this.coreRingsMesh.visible = this.cfg.show_core_rings !== false;

    // Smart contrast color for Open Windows: white on blue theme or non-neural color modes, ice-blue otherwise!
    const useWhiteWindow = baseThemeKey === 'butler_blue' || baseMode !== 'neural';
    this._winColorUniform.value.set(useWhiteWindow ? '#ffffff' : '#7ee8ff');

    if (this.focusMat) {
      this.focusMat.uniforms.uColor.value.set(theme.focus || '#2ee6ff');
    }

    const nodeVisMap = new Map();
    const showUnavail = Boolean(this.cfg.show_unavailable_red);
    if (this.nodeGeo) {
      this.nodeMat.uniforms.uNodeStyle.value = NODE_STYLE_MAP[this.cfg.node_style] ?? 0;
      this.nodeMat.uniforms.uLightMix.value = this.cfg.enable_real_light_colors !== false ? 0.70 : 0.0;
      this.nodeMat.uniforms.uLightHalo.value = 0.55;
      const visAttr = this.nodeGeo.attributes.aVis.array;
      const nodes = this.graph.nodes || [];
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const isVis = this._isNodeVisible(n, fctx);
        // Never draw glowing dots for internal rib_anchor bend points (only real HA entities & areas!)
        visAttr[i] = (isVis && n.type !== 'rib_anchor') ? 1.0 : 0.0;
        nodeVisMap.set(n.id, isVis);
        this.nodeStaticAlerts[i] = (showUnavail && n.unavailable) ? 0.92 : 0.0;
      }
      this.nodeGeo.attributes.aVis.needsUpdate = true;
      this.nodeGeo.attributes.aStaticAlert.needsUpdate = true;
    }

    if (this.edgeGeo) {
      this.edgeMat.uniforms.uOpacityScale.value = Number(this.cfg.edge_opacity ?? 1.05);
      const visAttr = this.edgeGeo.attributes.aVis.array;
      const ranges = this.edgeRanges || [];
      const hideRoomRails = this.cfg.show_room_rails === false;
      for (let r = 0; r < ranges.length; r++) {
        const { edge: e, start, count, areaLower } = ranges[r];
        const isRoomRail = hideRoomRails && (e.kind === 'shell2_track' || e.kind === 'shell3_bracket' || e.kind === 'radial_rib');
        const fromOk = nodeVisMap.get(e.from) !== false;
        const toOk = nodeVisMap.get(e.to) !== false;
        const areaHidden = fctx.hiddenAreas.size > 0 && areaLower !== '' && fctx.hiddenAreas.has(areaLower);
        const vVal = (!isRoomRail && fromOk && toOk && !areaHidden) ? 1.0 : 0.0;
        visAttr.fill(vVal, start, start + count);
      }
      this.edgeGeo.attributes.aVis.needsUpdate = true;
    }

    this._applyQualityRuntime();

    // Precompute Normal & AI palettes once on GPU so theme transitions morph with zero per-frame buffer uploads!
    this._palNormal = this._buildPaletteSnapshot(baseMode, baseThemeKey);
    this._palAi = this.cfg.enable_ai_theme
      ? this._buildPaletteSnapshot(this.cfg.ai_color_mode || 'neural', this.cfg.ai_color_theme || 'butler_blue')
      : this._palNormal;
    this._uploadStaticPaletteBuffers();
    this._themeBlendTarget = (this.cfg.enable_ai_theme && this._aiThemeActive) ? 1.0 : 0.0;
    this._applyBlendedPalette(this._themeBlend);

    // Immediately drop any currently active timer that was added to ignored_timers
    const ignoredTimers = new Set(toStringList(this.cfg.ignored_timers));
    for (const eid of ignoredTimers) {
      this.activeTimers.delete(eid);
    }
  }

  // Live HA Event Handler (from neural_matrix/subscribe_pulses OR direct hass.states diff!)
  handleLiveEvent(ev) {
    if (!ev || !ev.kind) return;
    if (ev.kind === 'node_state') {
      const idx = this.nodeIndexById.get(ev.node_id);
      if (idx === undefined) return;
      const node = this.graph.nodes[idx];
      node.active = Boolean(ev.active);
      if (ev.unavailable !== undefined) {
        node.unavailable = Boolean(ev.unavailable);
        this.nodeStaticAlerts[idx] = (this.cfg.show_unavailable_red && node.unavailable) ? 0.92 : 0.0;
        this.nodeGeo.attributes.aStaticAlert.needsUpdate = true;
      }
      const { size, baseE } = this._getNodeRestMetrics(node);
      this.nodeBaseEnergies[idx] = baseE;
      this.nodeSizes[idx] = size;
      this.nodeGeo.attributes.aSize.needsUpdate = true;
      this.nodeGeo.attributes.aBaseEnergy.needsUpdate = true;
      this._flareNode(ev.node_id, { energy: node.active ? 3.2 : 1.6 });
      if (node.type === 'device') {
        this._updateSingleNodeColor(idx);
      }
      if (ev.rgb !== undefined && this.nodeGeo) {
        if (Array.isArray(ev.rgb) && ev.rgb.length === 3 && node.active) {
          this.nodeRealColors[idx * 3] = ev.rgb[0];
          this.nodeRealColors[idx * 3 + 1] = ev.rgb[1];
          this.nodeRealColors[idx * 3 + 2] = ev.rgb[2];
          this.nodeHasReal[idx] = 1.0;
        } else {
          this.nodeHasReal[idx] = 0.0;
        }
        this.nodeGeo.attributes.aRealColor.needsUpdate = true;
        this.nodeGeo.attributes.aHasReal.needsUpdate = true;
      }

      // Fire a clearly visible traveling pulse so toggling any light/device is unmistakably visible!
      if (ev.pulse !== false) {
        const fromId = node.active ? 'core.neural_matrix' : ev.node_id;
        const toId = node.active ? ev.node_id : 'core.neural_matrix';
        const pts = this._getEdgePoints(fromId, toId);
        if (pts) this._fireEdgePulse(pts, { duration: 0.72, color: this._colWhite });
      }
      return;
    }

    if (ev.kind === 'timer_state') {
      const ignoredTimers = new Set(toStringList(this.cfg.ignored_timers));
      if (!ev.active || ignoredTimers.has(ev.entity_id)) {
        this.activeTimers.delete(ev.entity_id);
      } else {
        const durSec = Math.max(1, parseHmsToSec(ev.duration || ev.remaining || 60));
        const finishesMs = ev.finishes_at ? Date.parse(ev.finishes_at) : (Date.now() + parseHmsToSec(ev.remaining || durSec) * 1000);
        this.activeTimers.set(ev.entity_id, {
          entityId: ev.entity_id,
          durationSec: durSec,
          finishesMs: Number.isFinite(finishesMs) ? finishesMs : (Date.now() + durSec * 1000)
        });
      }
      return;
    }

    if (ev.kind === 'timer_finished') {
      const ignoredTimers = new Set(toStringList(this.cfg.ignored_timers));
      this.activeTimers.delete(ev.entity_id);
      if (this.cfg.enable_timers === true && !ignoredTimers.has(ev.entity_id)) {
        this.timerRing?.triggerFinishFlash();
        this._flareNode('core.neural_matrix', { energy: 3.4 });
      }
      return;
    }

    if (ev.kind === 'satellite_timers') {
      const prefix = `sat::${ev.entity_id}::`;
      const prevKeys = [];
      for (const k of this.activeTimers.keys()) {
        if (k.startsWith(prefix)) prevKeys.push(k);
      }
      const nextKeys = new Set();
      const timers = Array.isArray(ev.timers) ? ev.timers : [];
      for (const t of timers) {
        if (!t || t.is_active === false) continue;
        const tid = `${prefix}${t.id || t.started_at || '0'}`;
        nextKeys.add(tid);
        const totalSec = Math.max(1, Number(t.total_seconds || ((t.start_hours || 0) * 3600 + (t.start_minutes || 0) * 60 + (t.start_seconds || 0)) || 60));
        const finishesMs = t.started_at
          ? (Number(t.started_at) + totalSec) * 1000
          : (Date.now() + Number(t.remaining_seconds || totalSec) * 1000);
        this.activeTimers.set(tid, {
          entityId: tid,
          durationSec: totalSec,
          finishesMs
        });
      }
      let removedAny = false;
      for (const pk of prevKeys) {
        if (!nextKeys.has(pk)) {
          this.activeTimers.delete(pk);
          removedAny = true;
        }
      }
      if (removedAny && ev.last_timer_event === 'finished' && this.cfg.enable_timers === true) {
        this.timerRing?.triggerFinishFlash();
        this._flareNode('core.neural_matrix', { energy: 3.4 });
      }
      return;
    }

    if (ev.kind === 'power_state') {
      if (!ev.active) {
        this.activePowerStreams.delete(ev.node_id);
      } else {
        const existing = this.activePowerStreams.get(ev.node_id);
        this.activePowerStreams.set(ev.node_id, {
          nodeId: ev.node_id,
          watts: Number(ev.watts || 100),
          isSolar: Boolean(ev.is_solar),
          nextEmit: existing ? existing.nextEmit : this.elapsed
        });
      }
      return;
    }

    if (ev.kind === 'service_effect') {
      if (this.cfg.enable_service_effects === false && !ev._isDemo) return;
      const effName = String(ev.effect || 'shockwave').toLowerCase();
      const rawDur = ev.duration;
      const persistent = rawDur === 0;
      const dur = persistent ? 0 : Math.max(0.8, Number(rawDur ?? this.cfg.effect_default_duration ?? 5));
      const col = resolveEffectColor(ev.color, effName === 'alarm' ? '#ff2b1c' : '#ffaa38');
      const effId = ev.effect_id || `${effName}_${Date.now()}`;

      // Replace existing effect with same effect_id if present
      this.activeServiceEffects = this.activeServiceEffects.filter((e) => e.id !== effId);
      this.activeServiceEffects.push({
        id: effId,
        effect: effName,
        color: col,
        area: ev.area || null,
        entityId: ev.entity_id || null,
        startTime: this.elapsed,
        duration: dur,
        persistent
      });

      // Immediate pulse feedback for sector_flash / entity_id / core_burst
      const cObj = new THREE.Color(col);
      if (effName === 'sector_flash' || ev.area || ev.entity_id) {
        const targets = [];
        if (ev.entity_id && this.nodeIndexById.has(ev.entity_id)) {
          targets.push(ev.entity_id);
        }
        if (ev.area) {
          const lowA = String(ev.area).toLowerCase();
          (this.graph.nodes || []).forEach((n) => {
            if (n.area && String(n.area).toLowerCase() === lowA && targets.length < 18) targets.push(n.id);
          });
        }
        targets.forEach((tid, ti) => {
          this._schedule(ti * 0.04, () => {
            this._flareNode(tid, { energy: 3.4, alert: effName === 'alarm' ? 1.0 : 0 });
            const pts = this._getEdgePoints('core.neural_matrix', tid);
            if (pts) this._fireEdgePulse(pts, { duration: 0.7, color: cObj, sparkScale: 0.85 });
          });
        });
      } else if (effName === 'core_burst' || effName === 'alarm') {
        this._flareNode('core.neural_matrix', { energy: 3.6, alert: effName === 'alarm' ? 1.0 : 0 });
      }
      return;
    }

    if (ev.kind === 'clear_effect') {
      for (const eff of this.activeServiceEffects) {
        if (!ev.effect_id || eff.id === ev.effect_id) {
          if (eff.fadeOutStart === undefined) eff.fadeOutStart = this.elapsed;
        }
      }
      return;
    }

    if (ev.kind === 'traffic_state') {
      if (!ev.active) {
        this.activeTrafficStreams.delete(ev.node_id);
      } else {
        const existing = this.activeTrafficStreams.get(ev.node_id);
        this.activeTrafficStreams.set(ev.node_id, {
          nodeId: ev.node_id,
          direction: ev.direction || 'download',
          rateKbs: Number(ev.rate_kbs || 50),
          nextEmit: existing ? existing.nextEmit : this.elapsed
        });
      }
      return;
    }

    if (ev.kind === 'pulse') {
      const col = ev.style === 'ai' ? this._colAi
        : ev.style === 'abort' ? this._colAbort
        : this._colWhite;
      this._flareNode(ev.from, { energy: 2.8, ai: ev.style === 'ai' ? 0.9 : 0 });
      const pts = this._getEdgePoints(ev.from, ev.to);
      if (pts) this._fireEdgePulse(pts, { duration: 0.72, color: col });
      this._schedule(0.65 / Math.max(0.3, this.cfg.pulse_speed), () => {
        this._flareNode(ev.to, { energy: 2.8, ai: ev.style === 'ai' ? 0.9 : 0 });
      });
      return;
    }

    if (ev.kind === 'trace' && Array.isArray(ev.chain) && ev.chain.length >= 1) {
      const speed = Math.max(0.3, this.cfg.pulse_speed);
      const hopDur = 0.62;
      const abortCol = this._colAbort;
      const whiteGold = this._colWhiteGold;
      this._flareNode(ev.chain[0], { energy: 2.8 });
      let t = 0;
      for (let i = 0; i < ev.chain.length - 1; i++) {
        const fromId = ev.chain[i], toId = ev.chain[i + 1];
        const isLast = i === ev.chain.length - 2 && !(ev.targets && ev.targets.length);
        const pts = this._getEdgePoints(fromId, toId);
        this._schedule(t, () => {
          if (pts) this._fireEdgePulse(pts, { duration: hopDur, color: (isLast && ev.aborted) ? abortCol : whiteGold });
        });
        t += (hopDur / speed) * 0.82;
        this._schedule(t, () => {
          this._flareNode(toId, { energy: isLast ? 3.2 : 2.4, alert: (isLast && ev.aborted) ? 1.0 : 0 });
        });
      }
      // Fan out to all switched target devices in parallel!
      const lastNode = ev.chain[ev.chain.length - 1];
      const targets = Array.isArray(ev.targets) ? ev.targets : [];
      targets.forEach((tid, ti) => {
        const pts = this._getEdgePoints(lastNode, tid);
        this._schedule(t + ti * 0.08, () => {
          if (pts) this._fireEdgePulse(pts, { duration: hopDur * 1.1, color: whiteGold });
        });
        this._schedule(t + ti * 0.08 + (hopDur / speed) * 0.95, () => {
          this._flareNode(tid, { energy: 3.4 });
        });
      });
      return;
    }

    if (ev.kind === 'ai_cycle') {
      // Never override an active real assist_satellite session with the fixed-duration chat fallback!
      if (this._satelliteActive) return;
      // Full Assist Chat / Conversation visual cycle: wake bounce -> listening -> working pulse -> idle breathing
      const exposed = (Array.isArray(ev.exposed_nodes) && ev.exposed_nodes.length > 0)
        ? ev.exposed_nodes
        : (this.graph.nodes || []).filter((n) => n.exposed_to_assist).slice(0, 20).map((n) => n.id);
      this.aiState = 'thinking';
      this.aiTargetIntensity = 1.0;
      this._syncAiVisualMode('thinking');
      this.shellAnimator.triggerCycle();

      exposed.forEach((nid, idx) => {
        this._schedule((idx / Math.max(1, exposed.length)) * 0.55, () => {
          this._flareNode(nid, { energy: 2.2, ai: 0.95 });
          const pts = this._getEdgePoints(nid, 'core.neural_matrix');
          if (pts) this._fireEdgePulse(pts, { duration: 0.72, color: this._colAi, sparkScale: 0.75 });
        });
      });

      this._schedule(2.4, () => {
        if (this._satelliteActive) return;
        this.aiState = 'responding';
        this.aiTargetIntensity = 0.78;
        this._syncAiVisualMode('responding');
      });
      this._schedule(5.4, () => {
        if (this._satelliteActive) return;
        this.aiState = 'idle';
        this.aiTargetIntensity = 0.0;
        this._syncAiVisualMode('idle');
      });
      return;
    }

    if (ev.kind === 'ai_state') {
      if (this._satRespondDelayTimer) {
        clearTimeout(this._satRespondDelayTimer);
        this._satRespondDelayTimer = null;
      }
      const nextState = ev.state || 'idle';
      this._satelliteActive = nextState !== 'idle';

      // Optional configurable delay before satellite speech animation starts (compensates AI-TTS stream buffering)
      const speechDelaySec = Math.max(0, Number(this.cfg.satellite_speech_delay) || 0);
      if (nextState === 'responding' && speechDelaySec >= 0.05) {
        this._satRespondDelayTimer = setTimeout(() => {
          this._satRespondDelayTimer = null;
          if (!this._satelliteActive) return;
          this.aiState = 'responding';
          this.shellAnimator.setAiPhase('listening', { audioReactive: false, skipWake: true });
          this.aiTargetIntensity = 0.82;
          this._syncAiVisualMode('responding');
        }, Math.round(speechDelaySec * 1000));
        return;
      }

      this.aiState = nextState;
      if (this.aiState === 'responding') {
        // During real satellite TTS playback: run listening shell motion + outer speech waves for exact full duration!
        this.shellAnimator.setAiPhase('listening', { audioReactive: false, skipWake: true });
      } else {
        this.shellAnimator.setAiPhase(this.aiState, { audioReactive: false });
      }
      this.aiTargetIntensity = this.aiState === 'thinking' ? 1.0 : this.aiState === 'responding' ? 0.82 : this.aiState === 'listening' ? 0.62 : 0.0;
      this._syncAiVisualMode(this.aiState);

      // Multi-satellite room origin pulse: fire crisp cyan wake beam from satellite's area node into the Core!
      if (this.aiState === 'listening' && this.cfg.enable_satellite_origin !== false && ev.satellite_area_node) {
        const areaNid = ev.satellite_area_node;
        this._flareNode(areaNid, { energy: 3.4, ai: 1.0 });
        const pts = this._getEdgePoints(areaNid, 'core.neural_matrix');
        if (pts) this._fireEdgePulse(pts, { duration: 0.55, color: this._colAi, sparkScale: 1.15 });
      }

      if (this.aiState === 'thinking' && Array.isArray(ev.exposed_nodes)) {
        ev.exposed_nodes.forEach((nid, idx) => {
          this._schedule((idx / Math.max(1, ev.exposed_nodes.length)) * 0.45, () => {
            this._flareNode(nid, { energy: 1.5, ai: 0.9 });
            const pts = this._getEdgePoints(nid, 'core.neural_matrix');
            if (pts) this._fireEdgePulse(pts, { duration: 0.55, color: this._colAi });
          });
        });
      }
    }
  }

  _syncAiVisualMode(phase) {
    const isAiActive = phase !== 'idle' && phase !== 'error';
    this._aiThemeActive = isAiActive;
    this._themeBlendTarget = (this.cfg.enable_ai_theme && isAiActive) ? 1.0 : 0.0;
    if (typeof this._onAiStateChange === 'function') {
      this._onAiStateChange(phase);
    }
  }

  // Direct on-card Assist voice pipeline hooks (supports live mic & TTS audio reactivity)
  setDirectAiPhase(phase, { audioReactive = false, skipWake = false } = {}) {
    if (phase === 'speaking') {
      // User requested: during TTS audio playback, run listening animation (audio-reactive) + responding core wave
      this.aiState = 'responding';
      this.aiTargetIntensity = 0.85;
      this.shellAnimator.setAiPhase('listening', { audioReactive, skipWake: true });
      this._syncAiVisualMode('speaking');
    } else if (phase === 'listening') {
      this.aiState = 'listening';
      this.aiTargetIntensity = 0.65;
      this.shellAnimator.setAiPhase('listening', { audioReactive, skipWake });
      this._syncAiVisualMode('listening');
    } else if (phase === 'working') {
      this.aiState = 'thinking';
      this.aiTargetIntensity = 1.0;
      this.shellAnimator.setAiPhase('working', { audioReactive: false });
      this._syncAiVisualMode('working');
    } else if (phase === 'error') {
      this.aiState = 'idle';
      this.aiTargetIntensity = 0.0;
      this.shellAnimator.setAiPhase('idle', { audioReactive: false });
      this._flareNode('core.neural_matrix', { energy: 2.8, alert: 1.0 });
      this._syncAiVisualMode('idle');
    } else {
      this.aiState = 'idle';
      this.aiTargetIntensity = 0.0;
      this.shellAnimator.setAiPhase('idle', { audioReactive: false });
      this._syncAiVisualMode('idle');
    }
  }

  setLiveAudioLevel(level) {
    this.shellAnimator.setAudioLevel(level);
  }

  triggerAssistDataPull() {
    const preset = this._getEffectivePreset();
    const limit = preset.assistPulses || 16;
    const exposed = (this.graph?.nodes || []).filter((n) => n.exposed_to_assist).slice(0, limit).map((n) => n.id);
    exposed.forEach((nid, idx) => {
      this._schedule((idx / Math.max(1, exposed.length)) * 0.50, () => {
        this._flareNode(nid, { energy: 2.2, ai: 0.95 });
        const pts = this._getEdgePoints(nid, 'core.neural_matrix');
        if (pts) this._fireEdgePulse(pts, { duration: 0.68, color: this._colAi, sparkScale: 0.72 });
      });
    });
  }

  _schedule(delaySec, fn) {
    this.scheduledCallbacks.push({ at: this.elapsed + delaySec, fn });
  }

  _getEdgePoints(fromId, toId) {
    const existing = this.edgesByPair.get(`${fromId}->${toId}`);
    if (existing) return existing.points;
    const iA = this.nodeIndexById.get(fromId);
    const iB = this.nodeIndexById.get(toId);
    if (iA === undefined || iB === undefined) return null;
    return [this.graph.nodes[iA].pos, this.graph.nodes[iB].pos];
  }

  _flareNode(nodeId, { energy = 1.9, alert = 0, ai = 0 } = {}) {
    const idx = this.nodeIndexById.get(nodeId);
    if (idx === undefined || !this.nodeFlares) return;
    const o = idx * 4;
    const dtF = Math.max(0, this.elapsed - this.nodeFlares[o + 1]);
    const curE = this.nodeBaseEnergies[idx] + (this.nodeFlares[o] > 0.001 ? this.nodeFlares[o] * Math.exp(-dtF * 2.4) : 0);
    const curAi = this.nodeFlares[o + 2] > 0.001 ? this.nodeFlares[o + 2] * Math.exp(-dtF * 1.6) : 0;
    const curAl = this.nodeFlares[o + 3] > 0.001 ? this.nodeFlares[o + 3] * Math.exp(-dtF * 1.9) : 0;

    this.nodeFlares[o] = Math.max(0, Math.max(curE, energy) - this.nodeBaseEnergies[idx]);
    this.nodeFlares[o + 1] = this.elapsed;
    this.nodeFlares[o + 2] = Math.max(curAi, ai);
    this.nodeFlares[o + 3] = Math.max(curAl, Math.max(0, alert - this.nodeStaticAlerts[idx]));
    if (idx < this._flareDirtyMin) this._flareDirtyMin = idx;
    if (idx > this._flareDirtyMax) this._flareDirtyMax = idx;
  }

  _resamplePolylineInto(points, targetSegments, outFlat) {
    if (!points || points.length < 2) return false;
    const nPts = points.length;
    if (this._tmpCumLen.length < nPts) {
      this._tmpCumLen = new Float32Array(nPts + 32);
    }
    const cumLen = this._tmpCumLen;
    cumLen[0] = 0;
    let total = 0;
    for (let i = 1; i < nPts; i++) {
      const a = points[i - 1], b = points[i];
      total += Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
      cumLen[i] = total;
    }
    if (total < 1e-5) return false;
    let seg = 0;
    for (let s = 0; s <= targetSegments; s++) {
      const dist = (s / targetSegments) * total;
      while (seg < nPts - 2 && cumLen[seg + 1] < dist) seg++;
      const t = (dist - cumLen[seg]) / Math.max(1e-6, cumLen[seg + 1] - cumLen[seg]);
      const a = points[seg], b = points[seg + 1];
      const o = s * 3;
      outFlat[o] = a[0] + (b[0] - a[0]) * t;
      outFlat[o + 1] = a[1] + (b[1] - a[1]) * t;
      outFlat[o + 2] = a[2] + (b[2] - a[2]) * t;
    }
    return true;
  }

  _fireEdgePulse(points, { duration = 0.48, color = null, sparkScale = 1.0 } = {}) {
    // Always pick lowest-index inactive slot so setDrawRange stays minimal (e.g. 44 verts instead of 2,816!)
    let slotIdx = -1;
    let oldestIdx = 0;
    let oldestTime = Infinity;
    for (let i = 0; i < MAX_PULSES; i++) {
      const s = this.pulseSlots[i];
      if (!s.active) { slotIdx = i; break; }
      if (s.startTime < oldestTime) { oldestTime = s.startTime; oldestIdx = i; }
    }
    if (slotIdx < 0) slotIdx = oldestIdx;

    const slot = this.pulseSlots[slotIdx];
    if (!this._resamplePolylineInto(points, SEGMENTS_PER_PULSE, slot.points)) return;

    const theme = COLOR_THEMES[this.cfg.color_theme] || COLOR_THEMES.neural_gold;
    const col = color || this._tmpColor.set(theme.pulse);
    const scaledDur = duration / Math.max(0.3, this.cfg.pulse_speed || 2.2);

    if (!slot.active) this.activePulseCount++;
    slot.active = true; slot.startTime = this.elapsed; slot.duration = scaledDur;
    slot.color.copy(col); slot.sparkScale = sparkScale;
    if (slotIdx > this._maxActivePulseSlot) this._maxActivePulseSlot = slotIdx;
    if (this.pulseLines) this.pulseLines.visible = true;
    if (this.sparkPoints) this.sparkPoints.visible = true;

    const rs = slot.points;
    const vertOffset = slotIdx * SEGMENTS_PER_PULSE * 2;
    for (let s = 0; s < SEGMENTS_PER_PULSE; s++) {
      const aOff = s * 3, bOff = (s + 1) * 3;
      const v0 = vertOffset + s * 2, v1 = v0 + 1;
      this.pulsePositions[v0 * 3] = rs[aOff]; this.pulsePositions[v0 * 3 + 1] = rs[aOff + 1]; this.pulsePositions[v0 * 3 + 2] = rs[aOff + 2];
      this.pulsePositions[v1 * 3] = rs[bOff]; this.pulsePositions[v1 * 3 + 1] = rs[bOff + 1]; this.pulsePositions[v1 * 3 + 2] = rs[bOff + 2];
      this.pulseProgress[v0] = s / SEGMENTS_PER_PULSE; this.pulseProgress[v1] = (s + 1) / SEGMENTS_PER_PULSE;
      this.pulseTiming[v0 * 2] = this.elapsed; this.pulseTiming[v0 * 2 + 1] = scaledDur;
      this.pulseTiming[v1 * 2] = this.elapsed; this.pulseTiming[v1 * 2 + 1] = scaledDur;
      this.pulseColors[v0 * 3] = col.r; this.pulseColors[v0 * 3 + 1] = col.g; this.pulseColors[v0 * 3 + 2] = col.b;
      this.pulseColors[v1 * 3] = col.r; this.pulseColors[v1 * 3 + 1] = col.g; this.pulseColors[v1 * 3 + 2] = col.b;
    }
    this._pulsesDirty = true;
    if (slotIdx < this._pulseDirtyMinSlot) this._pulseDirtyMinSlot = slotIdx;
    if (slotIdx > this._pulseDirtyMaxSlot) this._pulseDirtyMaxSlot = slotIdx;
  }

  syncInitialStatesFromHass(states) {
    if (!states || !this.graph?.nodes || !this.nodeGeo) return;
    const nodes = this.graph.nodes;
    let changed = false;
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      const eid = n.entity_id;
      if (!eid || n.id !== eid) continue;
      const st = states[eid];
      if (!st) continue;
      const lowSt = String(st.state || '').toLowerCase();
      const isUnavail = lowSt === 'unavailable';
      const isCfgDiag = n.entity_category === 'config' || n.entity_category === 'diagnostic';
      const noGlow = isCfgDiag || n.domain === 'select' || n.domain === 'number';
      const isActive = (!isUnavail) && (!noGlow) && CARD_ACTIVE_STATES.has(lowSt);
      n.active = isActive;
      n.unavailable = isUnavail;

      const { size, baseE } = this._getNodeRestMetrics(n);
      this.nodeSizes[i] = size;
      this.nodeBaseEnergies[i] = baseE;

      if (n.domain === 'light') {
        const a = st.attributes || {};
        let hasRgb = false;
        if (isActive && Array.isArray(a.rgb_color) && a.rgb_color.length === 3) {
          this.nodeRealColors[i * 3] = Math.max(0, Math.min(1, Number(a.rgb_color[0]) / 255));
          this.nodeRealColors[i * 3 + 1] = Math.max(0, Math.min(1, Number(a.rgb_color[1]) / 255));
          this.nodeRealColors[i * 3 + 2] = Math.max(0, Math.min(1, Number(a.rgb_color[2]) / 255));
          hasRgb = true;
        } else if (isActive && a.color_temp_kelvin != null) {
          const k = Math.max(1800, Math.min(6500, Number(a.color_temp_kelvin) || 3000));
          const t = (k - 1800) / (6500 - 1800);
          this.nodeRealColors[i * 3] = 1.0 - Math.max(0, (t - 0.65) * 0.25);
          this.nodeRealColors[i * 3 + 1] = 0.52 + 0.46 * Math.min(1, t * 1.2);
          this.nodeRealColors[i * 3 + 2] = 0.16 + 0.84 * Math.pow(t, 1.15);
          hasRgb = true;
        }
        this.nodeHasReal[i] = hasRgb ? 1.0 : 0.0;
      }
      changed = true;
    }
    if (changed) {
      this.nodeGeo.attributes.aSize.needsUpdate = true;
      this.nodeGeo.attributes.aBaseEnergy.needsUpdate = true;
      this.nodeGeo.attributes.aRealColor.needsUpdate = true;
      this.nodeGeo.attributes.aHasReal.needsUpdate = true;
      this.updateConfig(this.cfg);
    }
  }

  syncEnvironmentalStates(hass) {
    const states = hass?.states;
    if (!states || !this.graph) return;

    // Cache relevant entity IDs once per graph
    if (!this._envMediaEids) {
      this._envMediaEids = [];
      this._envWindowEids = [];
      this._envBatteryEids = [];
      for (const eid in states) {
        const st = states[eid];
        const dc = st?.attributes?.device_class || '';
        if (eid.startsWith('media_player.')) {
          this._envMediaEids.push(eid);
        } else if (eid.startsWith('binary_sensor.') && (dc === 'window' || dc === 'door' || dc === 'garage_door' || dc === 'opening')) {
          this._envWindowEids.push(eid);
        } else if ((eid.startsWith('sensor.') || eid.startsWith('binary_sensor.')) && dc === 'battery') {
          this._envBatteryEids.push(eid);
        }
      }
    }

    // 1. Music Rhythm: active when ANY non-ignored media_player is 'playing'
    let playing = false;
    let playArea = '';
    if (this.cfg.enable_music_rhythm !== false) {
      const ignoredMp = new Set(toStringList(this.cfg.ignored_media_players));
      for (let i = 0; i < this._envMediaEids.length; i++) {
        const eid = this._envMediaEids[i];
        if (ignoredMp.has(eid)) continue;
        const st = states[eid];
        if (st && String(st.state || '').toLowerCase() === 'playing') {
          playing = true;
          const nIdx = this.nodeIndexById.get(eid);
          if (nIdx !== undefined) playArea = this.graph.nodes[nIdx]?.area || '';
          break;
        }
      }
    }
    this._musicPlaying = playing;
    this._musicArea = playArea;

    // 2. CPU Heartbeat (auto-detect processor_use / cpu sensor if cpu_entity empty)
    if (this.cfg.enable_cpu_heartbeat !== false && !playing) {
      const customCpu = String(this.cfg.cpu_entity || '').trim();
      let cpuEid = customCpu || this._autoCpuEid;
      if (!cpuEid || !states[cpuEid]) {
        cpuEid = '';
        if (!customCpu) {
          for (const eid in states) {
            if (!eid.startsWith('sensor.')) continue;
            const low = eid.toLowerCase();
            if (low.includes('processor_use') || low.includes('cpu_percent') || low.includes('cpu_use') || low.includes('cpu_load')) {
              if (Number.isFinite(parseFloat(states[eid]?.state))) {
                cpuEid = eid;
                this._autoCpuEid = eid;
                break;
              }
            }
          }
        }
      }
      if (cpuEid && states[cpuEid]) {
        const v = parseFloat(states[cpuEid].state);
        if (Number.isFinite(v)) this._cpuLoadNorm = Math.max(0, Math.min(1, v / 100));
      }
    }

    // 3. Open Windows / Doors -> shimmer affected room rails + sensor nodes (only upload GPU buffer when changed!)
    const openAreas = new Set();
    const openNodeIds = new Set();
    if (this.cfg.enable_open_windows !== false) {
      for (let i = 0; i < this._envWindowEids.length; i++) {
        const eid = this._envWindowEids[i];
        const v = String(states[eid]?.state || '').toLowerCase();
        if (v === 'on' || v === 'open') {
          openNodeIds.add(eid);
          const nIdx = this.nodeIndexById.get(eid);
          if (nIdx !== undefined) {
            const area = this.graph.nodes[nIdx]?.area;
            if (area && area !== 'Core') openAreas.add(area);
          }
        }
      }
    }
    const winSig = `${Array.from(openAreas).sort().join('|')}::${Array.from(openNodeIds).sort().join('|')}`;
    if (winSig !== this._lastWinSig) {
      this._lastWinSig = winSig;
      if (this.nodeGeo && this.nodeWinFlags) {
        const nodes = this.graph.nodes || [];
        for (let i = 0; i < nodes.length; i++) {
          const n = nodes[i];
          this.nodeWinFlags[i] = (openNodeIds.has(n.id) || (openAreas.has(n.area) && n.shell === 3)) ? 1.0 : 0.0;
        }
        this.nodeGeo.attributes.aWin.needsUpdate = true;
      }
      const updateRailWin = (mesh) => {
        if (!mesh?.userData?.areas || !mesh.geometry?.attributes?.aWin) return;
        const areas = mesh.userData.areas;
        const arr = mesh.geometry.attributes.aWin.array;
        for (let i = 0; i < areas.length; i++) arr[i] = openAreas.has(areas[i]) ? 1.0 : 0.0;
        mesh.geometry.attributes.aWin.needsUpdate = true;
      };
      updateRailWin(this.crescentSingle);
      updateRailWin(this.crescentTwin);
      updateRailWin(this.crescentRungs);
    }

    // 4. Low Batteries -> fast crisp white pulse on affected sensor nodes (with explicit ignore list!)
    const lowBatIds = new Set();
    if (this.cfg.enable_low_battery !== false) {
      const thresh = Math.max(1, Math.min(50, Number(this.cfg.low_battery_threshold ?? 15)));
      const ignoredBat = new Set(toStringList(this.cfg.ignored_battery_entities));
      for (let i = 0; i < this._envBatteryEids.length; i++) {
        const eid = this._envBatteryEids[i];
        if (ignoredBat.has(eid)) continue;
        const st = states[eid];
        if (!st) continue;
        if (eid.startsWith('binary_sensor.')) {
          if (String(st.state || '').toLowerCase() === 'on') lowBatIds.add(eid);
        } else {
          const v = parseFloat(st.state);
          if (Number.isFinite(v) && v >= 0 && v <= thresh) lowBatIds.add(eid);
        }
      }
    }
    const batSig = Array.from(lowBatIds).sort().join('|');
    if (batSig !== this._lastBatSig && this.nodeGeo && this.nodeBatFlags) {
      this._lastBatSig = batSig;
      const nodes = this.graph.nodes || [];
      for (let i = 0; i < nodes.length; i++) {
        this.nodeBatFlags[i] = lowBatIds.has(nodes[i].id) ? 1.0 : 0.0;
      }
      this.nodeGeo.attributes.aBat.needsUpdate = true;
    }

    // 5. Air Quality / Pollen (supports 1 or multiple sensors; uses highest normalized burden!)
    if (this.cfg.enable_air_quality_dust && this.dustMat && this.dustPoints) {
      const aqEids = toStringList(this.cfg.air_quality_entity);
      let maxNorm = -1;
      for (let i = 0; i < aqEids.length; i++) {
        const aqEid = aqEids[i];
        const st = states[aqEid];
        if (!st) continue;
        const raw = parseFloat(st.state);
        if (!Number.isFinite(raw)) continue;
        const unit = String(st.attributes?.unit_of_measurement || '').toLowerCase();
        const lowId = aqEid.toLowerCase();
        let nVal;
        if (unit === '%') nVal = raw / 100;
        else if (lowId.includes('pollen')) nVal = raw / 3.0;
        else if (unit.includes('µg') || unit.includes('ug')) nVal = raw / 75.0;
        else nVal = raw / 150.0; // standard AQI scale
        nVal = Math.max(0, Math.min(1, nVal));
        if (nVal > maxNorm) maxNorm = nVal;
      }
      const norm = maxNorm >= 0 ? maxNorm : 0.25;
      this._aqLevelNorm = norm;
      const aqCount = Math.round(140 + (900 - 140) * norm);
      this.dustPoints.geometry.setDrawRange(0, aqCount);
      this.dustPoints.visible = true;
      const theme = COLOR_THEMES[this.cfg.color_theme] || COLOR_THEMES.neural_gold;
      this._colAqTmp.copy(this._colAqGood).lerp(this._colAqBad, norm);
      this.dustMat.uniforms.uColor.value.set(theme.dust).lerp(this._colAqTmp, 0.7);
    } else {
      this._aqLevelNorm = -1;
    }
  }

  _triggerSynapseCascade() {
    if (!this.logicSeedIds.length) return;
    const seedId = this.logicSeedIds[Math.floor(Math.random() * this.logicSeedIds.length)];
    const seedIdx = this.nodeIndexById.get(seedId);
    if (seedIdx !== undefined) {
      this._flareNode(seedId, { energy: 1.45 });
    }
    const nbrs = (this.nodeAdjacency.get(seedId) || []).slice(0, 3);
    for (let i = 0; i < nbrs.length; i++) {
      const nb = nbrs[i];
      const pts = this._getEdgePoints(seedId, nb);
      if (pts) {
        this._fireEdgePulse(pts, { duration: 0.40, color: this._colWhiteGold, sparkScale: 0.35 });
      }
      this._flareNode(nb, { energy: 1.55 });
    }
  }

  _applyViewportPointScale() {
    const p = this._getEffectivePreset();
    const dpr = Math.min(window.devicePixelRatio || 1, p.maxDpr);
    const w = this.container?.clientWidth || 520;
    const h = this.container?.clientHeight || 520;
    // Scale gl_PointSize down proportionally for small widgets (< 520px), never inflate > 1.0 on large/fullscreen dashboards!
    const vpScale = Math.max(0.08, Math.min(1.0, Math.min(w, h) / 520.0));
    const effPr = dpr * vpScale;
    if (this.nodeMat) {
      this.nodeMat.uniforms.uPixelRatio.value = effPr;
      this.nodeMat.uniforms.uMaxPointSize.value = (p.maxPointSize || 54.0) * vpScale;
    }
    if (this.sparkMat) this.sparkMat.uniforms.uPixelRatio.value = effPr;
    if (this.dustMat) this.dustMat.uniforms.uPixelRatio.value = effPr;
    this.presenceOrbit?.setPixelRatio(effPr);

    // Sub-pixel line attenuation for small widgets (compensates WebGL's fixed 1px lineWidth so mini cards don't over-brighten)
    const isTrans = Boolean(this.cfg.transparent_background);
    const lineScale = vpScale < 0.85 ? Math.max(0.28, Math.pow(vpScale / 0.85, 0.58)) : 1.0;
    this.lineAlphaUniform.value = (isTrans ? 3.05 : 1.0) * lineScale;
    this.railAlphaUniform.value = (isTrans ? 2.60 : 1.0) * lineScale;
  }

  _bindEvents() {
    this._onResize = () => {
      const w = this.container.clientWidth || 10;
      const h = this.container.clientHeight || 10;
      this.camera.aspect = w / Math.max(1, h);
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(w, h);
      this._applyViewportPointScale();
    };
    this._resizeObserver = new ResizeObserver(this._onResize);
    this._resizeObserver.observe(this.container);

    if (typeof IntersectionObserver !== 'undefined') {
      this._intersectionObserver = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          this._inViewport = entry.isIntersecting;
        }
        if (this._inViewport) this.lastFrameTime = performance.now();
      }, { threshold: 0.01 });
      this._intersectionObserver.observe(this.container);
    }

    this._onVisibilityChange = () => {
      this._docHidden = Boolean(document.hidden);
      if (!this._docHidden) this.lastFrameTime = performance.now();
    };
    document.addEventListener('visibilitychange', this._onVisibilityChange);

    this.controls.addEventListener('start', () => { this.isInteracting = true; });
    this.controls.addEventListener('end', () => {
      this.isInteracting = false;
      this.lastInteractionTime = this.elapsed;
    });
  }

  setPowerSave({ paused = false, fpsOverride = 0, brightness = 1.0 } = {}) {
    const wasPaused = this._paused;
    const prevFpsOverride = this._fpsOverride;
    this._paused = Boolean(paused);
    this._fpsOverride = Number(fpsOverride || 0);
    this._targetBrightness = Math.max(0, Math.min(1, Number(brightness ?? 1.0)));
    if ((wasPaused && !this._paused) || (prevFpsOverride > 0 && this._fpsOverride === 0)) {
      this.lastFrameTime = performance.now();
      this._nextFrameDueMs = 0;
    }
  }

  _updateAutoQuality(rawDeltaMs, execMs, targetFps, dt) {
    if (this.cfg.quality !== 'auto' || this._fpsOverride > 0) return;
    // Ignore tab/pause jumps > 250ms
    if (rawDeltaMs <= 0 || rawDeltaMs > 250) return;

    const budgetMs = 1000 / Math.max(15, targetFps);
    this._autoSmoothDeltaMs += (rawDeltaMs - this._autoSmoothDeltaMs) * 0.12;
    this._autoSmoothExecMs += (execMs - this._autoSmoothExecMs) * 0.15;

    if (this.elapsed < this._autoCooldownUntil) return;

    if (this._autoSmoothDeltaMs > budgetMs * 1.26) {
      this._autoOverBudgetSec += dt;
      this._autoUnderBudgetSec = 0;
      if (this._autoOverBudgetSec >= 1.4 && this._autoTierIdx > 0) {
        this._autoTierIdx--;
        this._autoTierName = AUTO_TIERS[this._autoTierIdx].name;
        this._autoOverBudgetSec = 0;
        this._autoCooldownUntil = this.elapsed + 2.2;
        this._applyQualityRuntime();
      }
    } else if (!this.isInteracting && this._autoSmoothDeltaMs <= budgetMs * 1.05 && this._autoSmoothExecMs < budgetMs * 0.35) {
      this._autoOverBudgetSec = Math.max(0, this._autoOverBudgetSec - dt * 0.5);
      const maxTier = this._autoSmoothExecMs < 2.2 ? 3 : 2;
      if (this._autoTierIdx < maxTier) {
        this._autoUnderBudgetSec += dt;
        if (this._autoUnderBudgetSec >= 5.0) {
          this._autoTierIdx++;
          this._autoTierName = AUTO_TIERS[this._autoTierIdx].name;
          this._autoUnderBudgetSec = 0;
          this._autoCooldownUntil = this.elapsed + 3.0;
          this._applyQualityRuntime();
        }
      }
    } else {
      this._autoOverBudgetSec = Math.max(0, this._autoOverBudgetSec - dt * 0.5);
      this._autoUnderBudgetSec = Math.max(0, this._autoUnderBudgetSec - dt * 0.5);
    }
  }

  _animate(nowMs) {
    this.rafId = requestAnimationFrame(this._animate);
    if (this._paused || this._docHidden || !this._inViewport) return;

    const preset = this._getEffectivePreset();
    const userFps = Number(this.cfg.fps_limit) || 0;
    const baseCap = userFps > 0 ? userFps : preset.fpsCap;
    const targetFps = this._fpsOverride > 0 ? Math.min(baseCap, this._fpsOverride) : baseCap;

    // Drift-free VSync-aligned frame pacing with proportional tolerance (supports 30/45/60/90/120/144 Hz cleanly)
    if (targetFps > 0 && targetFps < 142) {
      const interval = 1000 / targetFps;
      const tol = Math.min(4.0, interval * 0.14);
      if (this._nextFrameDueMs > 0 && nowMs < this._nextFrameDueMs - tol) return;
      if (this._nextFrameDueMs <= 0 || nowMs - this._nextFrameDueMs > interval) {
        this._nextFrameDueMs = nowMs + interval;
      } else {
        this._nextFrameDueMs += interval;
      }
    } else {
      this._nextFrameDueMs = 0;
    }

    const frameStartMs = performance.now();
    const rawDeltaMs = this.lastFrameTime > 0 ? (nowMs - this.lastFrameTime) : (1000 / targetFps);
    const dt = Math.min(0.05, Math.max(0.001, rawDeltaMs / 1000));
    this.lastFrameTime = nowMs;
    this.elapsed += dt;
    this._renderedFrames++;

    // Smooth WebGL master brightness transition (zero browser compositor FBO cost)
    if (!this.cfg.transparent_background) {
      const bDiff = this._targetBrightness - this.brightnessUniform.value;
      if (Math.abs(bDiff) > 0.002) {
        this.brightnessUniform.value += bDiff * (1.0 - Math.exp(-5.0 * dt));
      } else {
        this.brightnessUniform.value = this._targetBrightness;
      }
    }

    for (let i = this.scheduledCallbacks.length - 1; i >= 0; i--) {
      if (this.scheduledCallbacks[i].at <= this.elapsed) {
        const fn = this.scheduledCallbacks[i].fn;
        this.scheduledCallbacks.splice(i, 1);
        fn();
      }
    }

    // Continuous subtle router traffic streams along curved network tracks (while rate >= threshold!)
    for (const st of this.activeTrafficStreams.values()) {
      if (this.elapsed < st.nextEmit) continue;
      // Smoothly scale cadence by throughput: ~1.5s at 40 kB/s down to ~0.55s at heavy speedtest
      const interval = Math.max(0.55, 1.55 - Math.min(1.0, Math.log10(Math.max(10, st.rateKbs) / 30) / 2.2) * 1.0);
      st.nextEmit = this.elapsed + interval;

      const baseChain = (this.graph.router_traffic_paths && this.graph.router_traffic_paths[st.nodeId])
        || [st.nodeId, 'core.neural_matrix'];
      const chain = st.direction === 'upload' ? [...baseChain].reverse() : baseChain;
      const col = st.direction === 'download' ? this._colDownload : this._colUpload;
      const speed = Math.max(0.4, this.cfg.pulse_speed || 2.2);
      const hopDur = 0.72;
      let tOff = 0;
      for (let i = 0; i < chain.length - 1; i++) {
        const pts = this._getEdgePoints(chain[i], chain[i + 1]);
        if (!pts) continue;
        this._schedule(tOff, () => {
          this._fireEdgePulse(pts, { duration: hopDur, color: col, sparkScale: 0.26 });
        });
        tOff += (hopDur / speed) * 0.85;
      }
    }

    // Continuous subtle power / solar energy flow streams (when enabled or demo active)
    if (this.cfg.enable_power_flow || this.activePowerStreams.has('__demo_power__')) {
      for (const st of this.activePowerStreams.values()) {
        if (this.elapsed < st.nextEmit) continue;
        const interval = Math.max(0.55, 1.5 - Math.min(1.0, Math.abs(st.watts) / 2500) * 0.9);
        st.nextEmit = this.elapsed + interval;
        const baseChain = (this.graph.power_paths && this.graph.power_paths[st.nodeId])
          || [st.nodeId, 'core.neural_matrix'];
        const chain = st.isSolar ? baseChain : [...baseChain].reverse();
        const col = st.isSolar ? this._colSolar : this._colPower;
        const speed = Math.max(0.4, this.cfg.pulse_speed || 2.2);
        const hopDur = 0.78;
        let tOff = 0;
        for (let i = 0; i < chain.length - 1; i++) {
          const pts = this._getEdgePoints(chain[i], chain[i + 1]);
          if (!pts) continue;
          this._schedule(tOff, () => {
            this._fireEdgePulse(pts, { duration: hopDur, color: col, sparkScale: 0.34 });
          });
          tOff += (hopDur / speed) * 0.85;
        }
      }
    }

    // Expire timed service effects smoothly (let fade-out finish cleanly over 0.75s!)
    let hasRippleEffect = false;
    for (let i = this.activeServiceEffects.length - 1; i >= 0; i--) {
      const eff = this.activeServiceEffects[i];
      const age = this.elapsed - eff.startTime;
      if (eff.fadeOutStart !== undefined) {
        if ((this.elapsed - eff.fadeOutStart) >= 0.78) {
          this.activeServiceEffects.splice(i, 1);
          continue;
        }
      } else if (!eff.persistent && age >= eff.duration) {
        this.activeServiceEffects.splice(i, 1);
        continue;
      }
      if (eff.effect === 'ripple') {
        hasRippleEffect = true;
      }
    }

    // Snappy ~0.18s GPU Dual-Theme color morph on AI wake, smooth ~0.65s return to idle
    if (Math.abs(this._themeBlend - this._themeBlendTarget) > 0.002) {
      const rate = this._themeBlendTarget > this._themeBlend ? 11.5 : 3.2;
      this._themeBlend += (this._themeBlendTarget - this._themeBlend) * (1.0 - Math.exp(-rate * dt));
      if (Math.abs(this._themeBlend - this._themeBlendTarget) <= 0.004) {
        this._themeBlend = this._themeBlendTarget;
      }
      this._applyBlendedPalette(this._themeBlend);
    }

    const rot = Number(this.cfg.rotation_speed ?? 0.45);
    const idleTime = this.elapsed - this.lastInteractionTime;
    const autoBlend = this.isInteracting ? 0 : Math.min(1, Math.max(0, (idleTime - 2.5) / 2.0));
    this.rootGroup.rotation.y += dt * 0.042 * rot * autoBlend;
    this.rootGroup.rotation.x = Math.sin(this.elapsed * 0.06 * Math.max(0.2, rot)) * 0.14;
    this.rootGroup.rotation.z = Math.cos(this.elapsed * 0.045 * Math.max(0.2, rot)) * 0.06;

    // Shell drift disabled permanently (preserves straight conical hub trunks)
    this.shellDriftUniform.value.set(0, 0, 0);

    // 2. Music Rhythm (bpm=72, intensity=0.2) — when playing, suppresses CPU Heartbeat!
    let musicBeat = 0;
    if (this.cfg.enable_music_rhythm !== false && this._musicPlaying) {
      const bps = 72 / 60;
      const ph = (this.elapsed * bps) % 1.0;
      musicBeat = (Math.exp(-ph * 7.5) * 0.78 + (0.5 + 0.5 * Math.sin(this.elapsed * bps * Math.PI * 0.5)) * 0.22) * 0.2;
    }
    const mMode = this.cfg.music_rhythm_mode || 'waves';
    const musicCore = (mMode === 'core' || mMode === 'both') ? musicBeat : 0;
    const musicWaves = (mMode === 'waves' || mMode === 'both') ? musicBeat : 0;

    // 3. CPU Heartbeat (minRate=0.3, maxRate=1.8, amplitude=0.08) — paused while music is playing!
    let cpuPulse = 0;
    if (this.cfg.enable_cpu_heartbeat !== false && !this._musicPlaying) {
      const rate = 0.3 + (1.8 - 0.3) * this._cpuLoadNorm;
      const ph = (this.elapsed * rate) % 1.0;
      const b1 = Math.exp(-Math.pow((ph - 0.12) / 0.055, 2));
      const b2 = Math.exp(-Math.pow((ph - 0.28) / 0.075, 2)) * 0.65;
      cpuPulse = (b1 + b2) * 0.08;
    }

    // 4. Optional Synapse Cascades while AI is thinking (default off; hopDepth=1, cadence=0.15s)
    if (this.cfg.enable_synapse_cascades && (this.aiState === 'thinking' || this.aiState === 'processing')) {
      if (this.elapsed >= this._nextCascadeAt) {
        this._triggerSynapseCascade();
        this._nextCascadeAt = this.elapsed + 0.15;
      }
    }

    const baseCs = Number(this.cfg.core_size || 1.9);
    const ringCs = baseCs * (1.0 + cpuPulse * 0.16 + musicCore * 0.10);
    if (this.coreRingsMesh && this.coreRingsMesh.visible) {
      this._ringEulerA.y += dt * (0.25 + this.aiIntensity * 0.7 + musicCore * 0.9);
      this._ringEulerB.x -= dt * (0.18 + this.aiIntensity * 0.5 + musicCore * 0.6);
      this._ringEulerC.z += dt * (0.14 + this.aiIntensity * 0.4 + musicCore * 0.5);
      this.coreRingMat.uniforms.uScale.value = ringCs;
      this.coreRingMat.uniforms.uRingQ0.value.setFromEuler(this._ringEulerA);
      this.coreRingMat.uniforms.uRingQ1.value.setFromEuler(this._ringEulerB);
      this.coreRingMat.uniforms.uRingQ2.value.setFromEuler(this._ringEulerC);
    }

    if (this.mediaHaloMesh) {
      this.mediaHaloMesh.visible = false;
    }
    this._timeUniform.value = this.elapsed;

    this.aiIntensity += (this.aiTargetIntensity - this.aiIntensity) * Math.min(1, dt * 3.5);
    const shellScales = this.shellAnimator.update(dt, this.cfg.enable_idle_breathing !== false);
    this.shellScalesUniform.value.set(shellScales[0], shellScales[1], shellScales[2]);
    const spPreset = SPEECH_LAYOUT_PRESETS[this.cfg.sphere_layout === 'expanded' ? 'expanded' : 'compact'];
    this.shellAnimator.setBounceScale(this.cfg.speech_bounce_scale ?? spPreset.bounce);
    const baseWaveAmp = Math.max(0.002, Math.min(0.06, Number(this.cfg.speech_wave_amplitude ?? spPreset.amplitude)));
    let targetSpeakWave = 0.0;
    if (this.aiState === 'responding' && this.cfg.enable_speech_waves !== false) {
      if (this.shellAnimator.audioReactive) {
        this.shellAnimator.setSimulatedVoice(false);
        targetSpeakWave = baseWaveAmp * (this.shellAnimator.smoothedAudio * 1.25);
      } else {
        const phrase = 0.5 + 0.5 * Math.sin(this.elapsed * 1.4 + Math.sin(this.elapsed * 0.55));
        const syl = Math.max(0, Math.sin(this.elapsed * 8.4) * 0.62 + Math.sin(this.elapsed * 14.1) * 0.38);
        const simLvl = phrase > 0.22 ? Math.min(1, 0.25 + Math.pow(syl, 1.15) * 0.90 * phrase) : 0.04;
        this.shellAnimator.setSimulatedVoice(true);
        this.shellAnimator.setAudioLevel(simLvl);
        targetSpeakWave = baseWaveAmp * (simLvl * 1.25);
      }
    } else {
      this.shellAnimator.setSimulatedVoice(false);
    }
    if (musicWaves > 0.005) {
      targetSpeakWave = Math.max(targetSpeakWave, 0.020 * Math.min(1.25, 0.35 + musicWaves * 5.2));
    }
    if (hasRippleEffect) {
      targetSpeakWave = Math.max(targetSpeakWave, 0.026);
    }
    const waveRate = targetSpeakWave > this.speakWaveStrength ? 22.0 : 9.0;
    this.speakWaveStrength += (targetSpeakWave - this.speakWaveStrength) * (1.0 - Math.exp(-waveRate * dt));
    const waveSpeed = Math.max(1, Number(this.cfg.speech_wave_speed ?? spPreset.speed));
    const waveFreq = Math.max(2, Number(this.cfg.speech_wave_frequency ?? spPreset.frequency));
    this.speakWavePhase += dt * waveSpeed;
    this.speakWaveUniform.value.set(this.speakWaveStrength, this.speakWavePhase, waveFreq);

    // Speaking & Music arm lightning-surge waves (active waves always finish cleanly to outer edge)
    const isResp = (this.aiState === 'responding' && this.cfg.enable_arm_waves !== false) || (musicWaves > 0.005);
    if (isResp) {
      if (!this._wasResponding) {
        this._nextArmWaveAt = this.elapsed + 0.15 + Math.random() * 0.35;
      }
      if (this.elapsed >= this._nextArmWaveAt) {
        this._triggerArmWave();
        this._nextArmWaveAt = this.elapsed + Math.max(0.25, 1.8 * (0.55 + Math.random() * 0.95));
      }
    }
    this._wasResponding = isResp;

    let anyArmActive = false;
    for (let i = 0; i < 3; i++) {
      const s = this.armWaveSlots[i];
      const uArm = this.armUniforms[`uArm${i}`].value;
      if (s.active) {
        s.head += 3.7 * dt;
        if (s.head > 4.45 + 0.46 * 1.65) {
          s.active = false;
          s.head = -10;
          uArm.set(1, 0, 0, -10);
        } else {
          uArm.set(s.dir[0], s.dir[1], s.dir[2], s.head);
          anyArmActive = true;
        }
      } else if (uArm.w > -5) {
        uArm.set(1, 0, 0, -10);
      }
    }
    this.armUniforms.uAnyArmActive.value = anyArmActive ? 1.0 : 0.0;
    if (anyArmActive) {
      this.armUniforms.uArmTime.value = this.elapsed;
    }

    // Update Wobble-Equalizer Timer Ring (shortest remaining active HA timer)
    let timerActive = false;
    let timerProgress = 1.0;
    if (this.cfg.enable_timers === true && this.activeTimers.size > 0) {
      const nowMsWall = Date.now();
      let minRem = Infinity;
      for (const [eid, tm] of this.activeTimers.entries()) {
        const remMs = tm.finishesMs - nowMsWall;
        if (remMs <= 0) {
          this.activeTimers.delete(eid);
          this.timerRing?.triggerFinishFlash();
          continue;
        }
        if (remMs < minRem) {
          minRem = remMs;
          timerActive = true;
          timerProgress = Math.max(0, Math.min(1, (remMs / 1000) / Math.max(1, tm.durationSec)));
        }
      }
    }
    this.timerRing?.update(dt, timerActive, timerProgress, this.camera.quaternion, this.rootGroup.quaternion, this._invQ);
    this.shockwaveOverlay?.update(this.activeServiceEffects, this.elapsed, this.camera.quaternion, this.rootGroup.quaternion, this._invQ);
    this.presenceOrbit?.update(dt);
    if (this.holoArcs) {
      const thNorm = COLOR_THEMES[this.cfg.color_theme] || COLOR_THEMES.neural_gold;
      this._arcBaseCol.set(thNorm.primary);
      this._arcBrightCol.set(thNorm.bright);
      if (this.cfg.enable_ai_theme && this._themeBlend > 0.005) {
        const thAi = COLOR_THEMES[this.cfg.ai_color_theme] || COLOR_THEMES.butler_blue;
        this._arcAiBaseCol.set(thAi.primary);
        this._arcAiBrightCol.set(thAi.bright);
        this._arcBaseCol.lerp(this._arcAiBaseCol, this._themeBlend);
        this._arcBrightCol.lerp(this._arcAiBrightCol, this._themeBlend);
      }
      this.holoArcs.update(dt, this.elapsed, this.cfg, this.aiState, this._arcBaseCol, this._arcBrightCol, this.rootGroup.quaternion);
    }
    if (this.focusMesh && this.focusMesh.visible && this.selectedNode?.pos) {
      const sp = applyShellScaleJS(this.selectedNode.pos, shellScales);
      this.focusMesh.position.set(sp[0], sp[1], sp[2]);
      // Zero-allocation camera-facing billboard inside rotated rootGroup
      this._invQ.copy(this.rootGroup.quaternion).invert();
      this.focusMesh.quaternion.copy(this._invQ).multiply(this.camera.quaternion);
      this.focusMat.uniforms.uTime.value = this.elapsed;
    }
    this.coreMat.uniforms.uTime.value = this.elapsed;
    this.coreMat.uniforms.uAiIntensity.value = this.aiIntensity;
    this.coreMat.uniforms.uRespondWave.value = this.aiState === 'responding' ? 0.9 : 0.0;
    this.coreMat.uniforms.uCorePulse.value = cpuPulse;
    this.coreMat.uniforms.uMusicBoost.value = musicCore;
    if (this.naturalCore && this.naturalCore.group.visible) {
      this.naturalCore.update(dt, this.elapsed, {
        aiState: this.aiState,
        audioLevel: this.shellAnimator.smoothedAudio || 0,
        cpuPulse,
        musicBeat: musicCore > 0 ? musicCore : (musicWaves > 0 ? musicWaves * 0.55 : 0),
        hasRippleEffect,
        idleBreathing: this.cfg.enable_idle_breathing !== false,
        coreQuality: this.coreMat.uniforms.uCoreQuality.value
      });
    }

    if (this.nodeGeo) {
      if (this._flareDirtyMin <= this._flareDirtyMax) {
        const attr = this.nodeGeo.attributes.aFlare;
        attr.clearUpdateRanges();
        attr.addUpdateRange(this._flareDirtyMin * 4, (this._flareDirtyMax - this._flareDirtyMin + 1) * 4);
        attr.needsUpdate = true;
        this._flareDirtyMin = Infinity;
        this._flareDirtyMax = -1;
      }
      this.nodeMat.uniforms.uTime.value = this.elapsed;
    }

    if (this._pulsesDirty) {
      this._pulsesDirty = false;
      const minVert = this._pulseDirtyMinSlot * SEGMENTS_PER_PULSE * 2;
      const vertCount = (this._pulseDirtyMaxSlot - this._pulseDirtyMinSlot + 1) * SEGMENTS_PER_PULSE * 2;
      this._pulseDirtyMinSlot = MAX_PULSES;
      this._pulseDirtyMaxSlot = -1;
      if (vertCount > 0) {
        const pPos = this.pulseGeo.attributes.position;
        const pProg = this.pulseGeo.attributes.aProgress;
        const pTim = this.pulseGeo.attributes.aTiming;
        const pCol = this.pulseGeo.attributes.aColor;
        pPos.clearUpdateRanges(); pPos.addUpdateRange(minVert * 3, vertCount * 3); pPos.needsUpdate = true;
        pProg.clearUpdateRanges(); pProg.addUpdateRange(minVert, vertCount); pProg.needsUpdate = true;
        pTim.clearUpdateRanges(); pTim.addUpdateRange(minVert * 2, vertCount * 2); pTim.needsUpdate = true;
        pCol.clearUpdateRanges(); pCol.addUpdateRange(minVert * 3, vertCount * 3); pCol.needsUpdate = true;
      }
      this.pulseGeo.setDrawRange(0, (this._maxActivePulseSlot + 1) * SEGMENTS_PER_PULSE * 2);
    }

    if (this.activePulseCount > 0) {
      let sparksDirty = false;
      let anySparkVisible = false;
      let highestActive = -1;
      const limitSlot = this._maxActivePulseSlot;
      for (let i = 0; i <= limitSlot; i++) {
        const slot = this.pulseSlots[i];
        if (!slot.active) {
          if (this.sparkAlphas[i] !== 0) { this.sparkAlphas[i] = 0; sparksDirty = true; }
          continue;
        }
        const prog = (this.elapsed - slot.startTime) / slot.duration;
        if (prog >= 1.55) {
          slot.active = false;
          this.activePulseCount = Math.max(0, this.activePulseCount - 1);
          if (this.sparkAlphas[i] !== 0) { this.sparkAlphas[i] = 0; sparksDirty = true; }
          continue;
        }
        highestActive = i;
        if (prog >= 1.0) {
          if (this.sparkAlphas[i] !== 0) { this.sparkAlphas[i] = 0; sparksDirty = true; }
          continue;
        }
        const fIdx = prog * SEGMENTS_PER_PULSE;
        const idx0 = Math.min(SEGMENTS_PER_PULSE - 1, Math.floor(fIdx));
        const frac = fIdx - idx0;
        const o0 = idx0 * 3, o1 = (idx0 + 1) * 3;
        const pts = slot.points;
        this.sparkPositions[i * 3] = pts[o0] + (pts[o1] - pts[o0]) * frac;
        this.sparkPositions[i * 3 + 1] = pts[o0 + 1] + (pts[o1 + 1] - pts[o0 + 1]) * frac;
        this.sparkPositions[i * 3 + 2] = pts[o0 + 2] + (pts[o1 + 2] - pts[o0 + 2]) * frac;
        this.sparkColors[i * 3] = slot.color.r; this.sparkColors[i * 3 + 1] = slot.color.g; this.sparkColors[i * 3 + 2] = slot.color.b;
        this.sparkAlphas[i] = Math.sin(Math.min(1, prog) * Math.PI) * (slot.sparkScale ?? 1.0);
        sparksDirty = true;
        anySparkVisible = true;
      }
      if (highestActive !== this._maxActivePulseSlot) {
        this._maxActivePulseSlot = highestActive;
        this.pulseGeo.setDrawRange(0, Math.max(0, (highestActive + 1) * SEGMENTS_PER_PULSE * 2));
      }
      const sparkCount = Math.max(0, highestActive + 1);
      this.sparkGeo.setDrawRange(0, sparkCount);
      if (sparksDirty && limitSlot >= 0) {
        const upCnt = limitSlot + 1;
        const sPos = this.sparkGeo.attributes.position;
        const sCol = this.sparkGeo.attributes.aColor;
        const sAlp = this.sparkGeo.attributes.aAlpha;
        sPos.clearUpdateRanges(); sPos.addUpdateRange(0, upCnt * 3); sPos.needsUpdate = true;
        sCol.clearUpdateRanges(); sCol.addUpdateRange(0, upCnt * 3); sCol.needsUpdate = true;
        sAlp.clearUpdateRanges(); sAlp.addUpdateRange(0, upCnt); sAlp.needsUpdate = true;
      }
      if (this.sparkPoints) this.sparkPoints.visible = anySparkVisible;
      if (this.activePulseCount === 0) {
        this._maxActivePulseSlot = -1;
        if (this.pulseLines) this.pulseLines.visible = false;
        if (this.sparkPoints) this.sparkPoints.visible = false;
      } else {
        this.pulseMat.uniforms.uTime.value = this.elapsed;
      }
    }

    if (this.dustMat && this.dustPoints?.visible) this.dustMat.uniforms.uTime.value = this.elapsed;
    this.controls.update();
    this.renderer.render(this.scene, this.camera);
    const execMs = performance.now() - frameStartMs;
    this._updateAutoQuality(rawDeltaMs, execMs, targetFps, dt);
  }

  dispose() {
    cancelAnimationFrame(this.rafId);
    if (this._satRespondDelayTimer) {
      clearTimeout(this._satRespondDelayTimer);
      this._satRespondDelayTimer = null;
    }
    if (this._onVisibilityChange) {
      document.removeEventListener('visibilitychange', this._onVisibilityChange);
      this._onVisibilityChange = null;
    }
    this._intersectionObserver?.disconnect();
    this._resizeObserver?.disconnect();
    this.timerRing?.dispose();
    this.shockwaveOverlay?.dispose();
    this.presenceOrbit?.dispose();
    this.holoArcs?.dispose();
    this._disposeGroupChildren(this.rootGroup);
    this.controls.dispose();
    this.renderer.dispose();
    if (this.renderer.domElement.parentNode === this.container) {
      this.container.removeChild(this.renderer.domElement);
    }
  }
}

// =========================================================================
// DIRECT ON-CARD ASSIST VOICE CONTROLLER (Tap-to-Talk via assist_pipeline)
// =========================================================================
function downsampleToInt16(float32, inputRate, targetRate = 16000) {
  if (inputRate === targetRate) {
    const out = new Int16Array(float32.length);
    for (let i = 0; i < float32.length; i++) {
      const s = Math.max(-1, Math.min(1, float32[i]));
      out[i] = s < 0 ? s * 0x8000 : s * 0x7fff;
    }
    return out;
  }
  const ratio = inputRate / targetRate;
  const newLen = Math.max(1, Math.round(float32.length / ratio));
  const out = new Int16Array(newLen);
  let outIdx = 0;
  let inIdx = 0;
  while (outIdx < newLen) {
    const nextInIdx = Math.round((outIdx + 1) * ratio);
    let sum = 0, cnt = 0;
    for (let i = inIdx; i < nextInIdx && i < float32.length; i++) {
      sum += float32[i];
      cnt++;
    }
    const sample = cnt > 0 ? Math.max(-1, Math.min(1, sum / cnt)) : 0;
    out[outIdx++] = sample < 0 ? sample * 0x8000 : sample * 0x7fff;
    inIdx = nextInIdx;
  }
  return out;
}

class AssistVoiceController {
  constructor(getHass, getEngine, getPipelineId, getContextTimeoutSec, getAutoContinueMode, onSubtitle, getTtsVolume) {
    this._getHass = getHass;
    this._getEngine = getEngine;
    this._getPipelineId = getPipelineId;
    this._getContextTimeoutSec = getContextTimeoutSec;
    this._getAutoContinueMode = getAutoContinueMode;
    this._onSubtitle = onSubtitle;
    this._getTtsVolume = getTtsVolume;

    this.state = 'idle'; // 'idle' | 'listening' | 'working' | 'speaking'
    this._ttsAudioCtx = null;
    this._micAudioCtx = null;
    this._workletLoaded = false;
    this._micStream = null;
    this._micSource = null;
    this._processor = null;
    this._binaryHandlerId = null;
    this._unsubPipeline = null;
    this._ttsAudio = null;
    this._ttsBufferSource = null;
    this._ttsAnalyser = null;
    this._ttsRaf = null;
    this._hasTtsPlayback = false;
    this._conversationId = null;
    this._lastConversationMs = 0;
    this._shouldContinue = false;
    this._suppressTts = false;
    this._isAutoFollowUp = false;
    this._heardSpeech = false;
    this._silenceTimer = null;
    this._continueTimer = null;
    this._listenStartMs = 0;
    this._pendingPcmChunks = [];
  }

  resetConversation() {
    this._conversationId = null;
    this._lastConversationMs = 0;
  }

  get isActive() {
    return this.state !== 'idle';
  }

  async toggle() {
    if (this.state === 'listening') {
      // Debounce accidental double-taps on touchscreens right after starting
      if (performance.now() - this._listenStartMs < 900) return;
      // Second tap while listening: finish audio stream immediately so HA processes right away
      this._finishMicStream();
      return;
    }
    if (this.state !== 'idle') {
      // Tap while working or speaking: cancel session cleanly
      this.stop(true);
      return;
    }
    await this.start();
  }

  async start({ isAutoFollowUp = false } = {}) {
    const hass = this._getHass();
    const engine = this._getEngine();
    const pipelineId = this._getPipelineId();
    if (!hass || !hass.connection || !engine || !pipelineId) return;

    this._clearTimers();
    this._isAutoFollowUp = Boolean(isAutoFollowUp);
    this._shouldContinue = false;
    this._suppressTts = false;
    this._heardSpeech = false;

    // 1. Check mic API availability first
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      console.warn('[neural-matrix-card] Microphone API unavailable (HTTPS or localhost required for tap-to-talk).');
      engine.setDirectAiPhase('error');
      return;
    }

    // 2. Unlock dedicated TTS AudioContext synchronously inside user gesture (never attaches mic so mobile OS stays on media channel!)
    let resumePromise = null;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!this._ttsAudioCtx) this._ttsAudioCtx = new AudioCtx();
      if (this._ttsAudioCtx.state === 'suspended') {
        resumePromise = this._ttsAudioCtx.resume().catch(() => {});
      }
      if (!this._micAudioCtx) {
        this._micAudioCtx = new AudioCtx();
        this._workletLoaded = false;
      }
      if (this._micAudioCtx.state === 'suspended') {
        const micResume = this._micAudioCtx.resume().catch(() => {});
        resumePromise = resumePromise ? Promise.all([resumePromise, micResume]) : micResume;
      }
    } catch (err) {
      console.warn('[neural-matrix-card] AudioContext unavailable:', err);
    }

    // 3. Trigger Wake Bounce + AI theme morph IMMEDIATELY on tap (0 ms latency even while mobile mic wakes up!)
    this.state = 'listening';
    this._listenStartMs = performance.now();
    this._hasTtsPlayback = false;
    this._binaryHandlerId = null;
    this._pendingPcmChunks = [];
    engine.setDirectAiPhase('listening', { audioReactive: true, skipWake: false });

    // 4. Request microphone access in parallel with the visual wake animation
    // echoCancellation: false prevents Android/iOS from switching into low-volume VoIP/earpiece communication mode
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: false,
          noiseSuppression: false,
          autoGainControl: true,
          channelCount: 1
        }
      });
      if (this.state !== 'listening') {
        // User tapped again to cancel while mobile mic was waking up
        stream.getTracks().forEach((t) => t.stop());
        return;
      }
      this._micStream = stream;
    } catch (err) {
      console.warn('[neural-matrix-card] Microphone permission denied or unavailable:', err);
      this.state = 'idle';
      engine.setDirectAiPhase('error');
      return;
    }

    if (resumePromise) await resumePromise;
    if (this.state !== 'listening') return;

    this._startMicCapture();

    // If auto-opened after an AI question, silently close only if user stays completely silent for 6.5s
    if (this._isAutoFollowUp) {
      this._silenceTimer = setTimeout(() => {
        if (this.state === 'listening' && !this._heardSpeech) {
          this.stop(true);
        }
      }, 6500);
    }

    // 3. Subscribe to Home Assistant Assist Pipeline WebSocket
    const msg = {
      type: 'assist_pipeline/run',
      start_stage: 'stt',
      end_stage: 'tts',
      input: { sample_rate: 16000 }
    };
    if (pipelineId && pipelineId !== 'preferred') {
      msg.pipeline = pipelineId;
    }
    const timeoutSec = Math.max(0, Number(this._getContextTimeoutSec?.() ?? 120));
    if (
      timeoutSec > 0 &&
      this._conversationId &&
      (Date.now() - this._lastConversationMs) <= timeoutSec * 1000
    ) {
      msg.conversation_id = this._conversationId;
    } else {
      this._conversationId = null;
    }

    try {
      this._unsubPipeline = await hass.connection.subscribeMessage(
        (ev) => this._handlePipelineEvent(ev),
        msg
      );
    } catch (err) {
      console.error('[neural-matrix-card] assist_pipeline/run failed:', err);
      this.stop(true);
      engine.setDirectAiPhase('error');
    }
  }

  _handleMicPcmChunk(pcm16, rms) {
    if (this.state !== 'listening') return;
    const norm = Math.max(0, Math.min(1, (rms - 0.006) * 5.4));
    if (rms > 0.009) {
      this._heardSpeech = true;
      if (this._silenceTimer) {
        clearTimeout(this._silenceTimer);
        this._silenceTimer = null;
      }
    }
    this._getEngine()?.setLiveAudioLevel(norm);

    const hass = this._getHass();
    const socket = hass?.connection?.socket;
    if (this._binaryHandlerId != null && socket && socket.readyState === WebSocket.OPEN) {
      const payload = new Uint8Array(1 + pcm16.byteLength);
      payload[0] = this._binaryHandlerId;
      payload.set(new Uint8Array(pcm16.buffer, pcm16.byteOffset, pcm16.byteLength), 1);
      socket.send(payload.buffer);
    } else if (this._pendingPcmChunks.length < 10) {
      this._pendingPcmChunks.push(pcm16);
    }
  }

  async _startMicCapture() {
    if (!this._micAudioCtx || !this._micStream) return;
    const sampleRate = this._micAudioCtx.sampleRate || 48000;
    this._micSource = this._micAudioCtx.createMediaStreamSource(this._micStream);
    const silentGain = this._micAudioCtx.createGain();
    silentGain.gain.value = 0;
    silentGain.connect(this._micAudioCtx.destination);
    this._silentGain = silentGain;

    // Prefer off-main-thread AudioWorklet so mic capture never competes with WebGL frames
    if (this._micAudioCtx.audioWorklet && typeof Blob !== 'undefined' && typeof URL !== 'undefined') {
      try {
        if (!this._workletLoaded) {
          const workletSrc = `
            class NeuralMicProcessor extends AudioWorkletProcessor {
              constructor() {
                super();
                this._buf = new Float32Array(2048);
                this._fill = 0;
              }
              process(inputs) {
                const ch = inputs[0] && inputs[0][0];
                if (!ch) return true;
                let offset = 0;
                while (offset < ch.length) {
                  const take = Math.min(ch.length - offset, 2048 - this._fill);
                  this._buf.set(ch.subarray(offset, offset + take), this._fill);
                  this._fill += take;
                  offset += take;
                  if (this._fill >= 2048) {
                    let sumSq = 0;
                    for (let i = 0; i < 2048; i++) sumSq += this._buf[i] * this._buf[i];
                    const rms = Math.sqrt(sumSq / 2048);
                    const ratio = sampleRate / 16000;
                    const newLen = Math.max(1, Math.round(2048 / ratio));
                    const out = new Int16Array(newLen);
                    let inIdx = 0;
                    for (let o = 0; o < newLen; o++) {
                      const nextIn = Math.round((o + 1) * ratio);
                      let sum = 0, cnt = 0;
                      for (let i = inIdx; i < nextIn && i < 2048; i++) { sum += this._buf[i]; cnt++; }
                      const s = cnt > 0 ? Math.max(-1, Math.min(1, sum / cnt)) : 0;
                      out[o] = s < 0 ? s * 0x8000 : s * 0x7fff;
                      inIdx = nextIn;
                    }
                    this.port.postMessage({ pcm: out.buffer, rms }, [out.buffer]);
                    this._fill = 0;
                  }
                }
                return true;
              }
            }
            registerProcessor('neural-mic-proc', NeuralMicProcessor);
          `;
          const blobUrl = URL.createObjectURL(new Blob([workletSrc], { type: 'application/javascript' }));
          try {
            await this._micAudioCtx.audioWorklet.addModule(blobUrl);
            this._workletLoaded = true;
          } finally {
            URL.revokeObjectURL(blobUrl);
          }
        }
        if (this.state !== 'listening' || !this._micSource || !this._micAudioCtx) return;
        const workletNode = new AudioWorkletNode(this._micAudioCtx, 'neural-mic-proc');
        workletNode.port.onmessage = (ev) => {
          if (ev.data?.pcm) this._handleMicPcmChunk(new Int16Array(ev.data.pcm), ev.data.rms || 0);
        };
        this._micSource.connect(workletNode);
        workletNode.connect(silentGain);
        this._processor = workletNode;
        return;
      } catch (_err) {
        // Fall through cleanly to ScriptProcessorNode if CSP blocks Blob AudioWorklet
      }
    }

    if (this.state !== 'listening' || !this._micSource || !this._micAudioCtx) return;
    this._processor = this._micAudioCtx.createScriptProcessor(2048, 1, 1);
    this._processor.onaudioprocess = (e) => {
      if (this.state !== 'listening') return;
      const input = e.inputBuffer.getChannelData(0);
      let sumSq = 0;
      for (let i = 0; i < input.length; i++) sumSq += input[i] * input[i];
      const rms = Math.sqrt(sumSq / input.length);
      const pcm16 = downsampleToInt16(input, sampleRate, 16000);
      this._handleMicPcmChunk(pcm16, rms);
    };
    this._micSource.connect(this._processor);
    this._processor.connect(silentGain);
  }

  _finishMicStream() {
    // Signal end-of-audio to HA with a 1-byte packet [binaryHandlerId]
    const hass = this._getHass();
    const socket = hass?.connection?.socket;
    if (this._binaryHandlerId != null && socket && socket.readyState === WebSocket.OPEN) {
      try {
        socket.send(new Uint8Array([this._binaryHandlerId]).buffer);
      } catch (_e) { /* ignore */ }
    }
    this._stopMicTracks();
  }

  _stopMicTracks() {
    this._binaryHandlerId = null;
    if (this._processor) {
      try { this._processor.disconnect(); } catch (_e) { /* ignore */ }
      if (this._processor.port) this._processor.port.onmessage = null;
      this._processor.onaudioprocess = null;
      this._processor = null;
    }
    if (this._micSource) {
      try { this._micSource.disconnect(); } catch (_e) { /* ignore */ }
      this._micSource = null;
    }
    if (this._silentGain) {
      try { this._silentGain.disconnect(); } catch (_e) { /* ignore */ }
      this._silentGain = null;
    }
    if (this._micStream) {
      this._micStream.getTracks().forEach((t) => t.stop());
      this._micStream = null;
    }
    if (this._micAudioCtx) {
      try { this._micAudioCtx.close(); } catch (_e) { /* ignore */ }
      this._micAudioCtx = null;
      this._workletLoaded = false;
    }
    this._getEngine()?.setLiveAudioLevel(0);
  }

  _handlePipelineEvent(ev) {
    const engine = this._getEngine();
    if (!ev || !ev.type) return;

    if (ev.type === 'run-start') {
      this._binaryHandlerId = ev.data?.runner_data?.stt_binary_handler_id ?? null;
      // Flush any pre-roll audio chunks captured while waiting for run-start so first word is never clipped!
      const socket = this._getHass()?.connection?.socket;
      if (this._binaryHandlerId != null && socket && socket.readyState === WebSocket.OPEN && this._pendingPcmChunks.length) {
        for (const pcm16 of this._pendingPcmChunks) {
          const payload = new Uint8Array(1 + pcm16.byteLength);
          payload[0] = this._binaryHandlerId;
          payload.set(new Uint8Array(pcm16.buffer), 1);
          socket.send(payload.buffer);
        }
        this._pendingPcmChunks = [];
      }
    } else if (ev.type === 'stt-vad-start') {
      this._heardSpeech = true;
      if (this._silenceTimer) {
        clearTimeout(this._silenceTimer);
        this._silenceTimer = null;
      }
    } else if (ev.type === 'stt-end') {
      this._stopMicTracks();
      const heard = String(ev.data?.stt_output?.text || '').trim();
      if (heard && typeof this._onSubtitle === 'function') {
        this._onSubtitle('user', heard);
      }
      if (this.state === 'listening') {
        this.state = 'working';
        engine?.setDirectAiPhase('working');
        engine?.triggerAssistDataPull();
      }
    } else if (ev.type === 'intent-start') {
      this._stopMicTracks();
      if (this.state !== 'working' && this.state !== 'speaking') {
        this.state = 'working';
        engine?.setDirectAiPhase('working');
        engine?.triggerAssistDataPull();
      }
    } else if (ev.type === 'intent-end') {
      const out = ev.data?.intent_output || {};
      if (out.conversation_id) {
        this._conversationId = out.conversation_id;
        this._lastConversationMs = Date.now();
      }
      const speech = String(out.response?.speech?.plain?.speech || '').trim();
      // Silent abort/ignore tokens (e.g. from Gemini system prompt when input was background noise / not directed at AI)
      if (/^\s*\[{1,2}\s*(IGNORE|ABORT|SILENT|CANCEL)\s*\]{1,2}\s*$/i.test(speech) || /\[\s*(IGNORE|ABORT)\s*\]/i.test(speech)) {
        this._suppressTts = true;
        this._shouldContinue = false;
        this.stop(true);
        return;
      }
      if (speech && typeof this._onSubtitle === 'function') {
        this._onSubtitle('ai', speech);
      }
      const mode = this._getAutoContinueMode?.() || 'question';
      const haFlag = Boolean(out.continue_conversation);
      const endsWithQuestion = /\?\s*["'»”„)]*$/.test(speech);
      if (mode === 'ha_only') {
        this._shouldContinue = haFlag;
      } else if (mode === 'question') {
        this._shouldContinue = haFlag || endsWithQuestion;
      } else {
        this._shouldContinue = false;
      }
    } else if (ev.type === 'tts-end') {
      if (this._suppressTts) return;
      const rawUrl = ev.data?.tts_output?.url;
      if (rawUrl) {
        // Keep same-origin relative URLs (/api/tts_proxy/...) directly to avoid HTTPS/HTTP mixed-content blocks!
        this._hasTtsPlayback = true;
        this._playTtsAudio(rawUrl);
      } else {
        console.warn('[neural-matrix-card] tts-end received without tts_output.url:', ev.data);
      }
    } else if (ev.type === 'run-end') {
      this._stopMicTracks();
      this._unsubWs();
      if (!this._hasTtsPlayback) {
        const shouldCont = this._shouldContinue && !this._suppressTts;
        this.stop(true);
        if (shouldCont) {
          this._scheduleAutoContinue();
        }
      }
    } else if (ev.type === 'error') {
      const code = String(ev.data?.code || '');
      const silentErr = code === 'stt-no-text-recognized' || (this._isAutoFollowUp && code.startsWith('stt-'));
      if (!silentErr) {
        console.warn('[neural-matrix-card] Assist pipeline error:', ev.data);
      }
      this.stop(true);
      if (!silentErr) {
        engine?.setDirectAiPhase('error');
      }
    }
  }

  _scheduleAutoContinue() {
    this._clearTimers();
    this._continueTimer = setTimeout(() => {
      this._continueTimer = null;
      if (this.state === 'idle') {
        this.start({ isAutoFollowUp: true });
      }
    }, 240);
  }

  _clearTimers() {
    if (this._silenceTimer) {
      clearTimeout(this._silenceTimer);
      this._silenceTimer = null;
    }
    if (this._continueTimer) {
      clearTimeout(this._continueTimer);
      this._continueTimer = null;
    }
  }

  async _playTtsAudio(url) {
    const engine = this._getEngine();
    this._stopTtsAudio();
    this.state = 'speaking';

    const finish = () => {
      if (this.state !== 'speaking') return;
      const shouldCont = this._shouldContinue && !this._suppressTts;
      this._shouldContinue = false;
      this._stopTtsAudio();
      this.state = 'idle';
      this._hasTtsPlayback = false;
      if (this._conversationId) this._lastConversationMs = Date.now();
      this._getEngine()?.setDirectAiPhase('idle');
      if (shouldCont) {
        this._scheduleAutoContinue();
      }
    };

    const volPct = Math.max(20, Math.min(250, Number(this._getTtsVolume?.() ?? 100) || 100));
    const gainVal = volPct / 100;

    // Primary path: fetch + WebAudio AudioBufferSourceNode inside the dedicated playback-only AudioContext
    // (immune to mobile/Chrome autoplay blocks and VoIP/mic routing, with optional gain boost + limiter and 60fps voice reactivity!)
    if (this._ttsAudioCtx) {
      try {
        if (this._ttsAudioCtx.state === 'suspended') {
          await this._ttsAudioCtx.resume();
        }
        const token = this._getHass()?.auth?.data?.access_token;
        const headers = token ? { Authorization: `Bearer ${token}` } : {};
        let resp = await fetch(url, { credentials: 'same-origin', headers });
        if (!resp.ok && token) {
          resp = await fetch(url, { credentials: 'same-origin' });
        }
        if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
        const arrayBuf = await resp.arrayBuffer();
        if (this.state !== 'speaking') return;

        const audioBuf = await this._ttsAudioCtx.decodeAudioData(arrayBuf.slice(0));
        if (this.state !== 'speaking') return;

        const src = this._ttsAudioCtx.createBufferSource();
        src.buffer = audioBuf;
        const analyser = this._ttsAudioCtx.createAnalyser();
        analyser.fftSize = 512;
        const gainNode = this._ttsAudioCtx.createGain();
        gainNode.gain.value = gainVal;

        src.connect(analyser);
        analyser.connect(gainNode);
        if (gainVal > 1.01 && typeof this._ttsAudioCtx.createDynamicsCompressor === 'function') {
          // Soft limiter prevents harsh digital clipping when boosting quiet TTS above 100%
          const limiter = this._ttsAudioCtx.createDynamicsCompressor();
          limiter.threshold.value = -2;
          limiter.knee.value = 6;
          limiter.ratio.value = 12;
          limiter.attack.value = 0.003;
          limiter.release.value = 0.08;
          gainNode.connect(limiter);
          limiter.connect(this._ttsAudioCtx.destination);
        } else {
          gainNode.connect(this._ttsAudioCtx.destination);
        }
        this._ttsBufferSource = src;
        this._ttsAnalyser = analyser;

        engine?.setDirectAiPhase('speaking', { audioReactive: true });

        const buf = new Uint8Array(analyser.fftSize);
        const trackLevel = () => {
          if (this.state !== 'speaking' || !this._ttsAnalyser) return;
          this._ttsAnalyser.getByteTimeDomainData(buf);
          let sumSq = 0;
          for (let i = 0; i < buf.length; i++) {
            const v = (buf[i] - 128) / 128;
            sumSq += v * v;
          }
          const rms = Math.sqrt(sumSq / buf.length);
          const norm = Math.max(0, Math.min(1, (rms - 0.005) * 4.8));
          this._getEngine()?.setLiveAudioLevel(norm);
          this._ttsRaf = requestAnimationFrame(trackLevel);
        };
        this._ttsRaf = requestAnimationFrame(trackLevel);

        src.onended = finish;
        src.start(0);
        return;
      } catch (err) {
        console.warn('[neural-matrix-card] WebAudio TTS playback failed, falling back to HTML5 Audio:', err);
      }
    }

    // Fallback path: plain HTML5 Audio without crossOrigin/MediaElementSource so browser never mutes it
    if (this.state !== 'speaking') return;
    const audio = new Audio(url);
    audio.volume = Math.max(0, Math.min(1, gainVal));
    this._ttsAudio = audio;
    engine?.setDirectAiPhase('speaking', { audioReactive: false });
    audio.onended = finish;
    audio.onerror = finish;
    audio.play().catch((err) => {
      console.warn('[neural-matrix-card] HTML5 TTS autoplay blocked or failed:', err);
      finish();
    });
  }

  _stopTtsAudio() {
    if (this._ttsRaf) {
      cancelAnimationFrame(this._ttsRaf);
      this._ttsRaf = null;
    }
    this._ttsAnalyser = null;
    if (this._ttsBufferSource) {
      try {
        this._ttsBufferSource.onended = null;
        this._ttsBufferSource.stop();
        this._ttsBufferSource.disconnect();
      } catch (_e) { /* ignore */ }
      this._ttsBufferSource = null;
    }
    if (this._ttsAudio) {
      try {
        this._ttsAudio.onended = null;
        this._ttsAudio.onerror = null;
        this._ttsAudio.pause();
        this._ttsAudio.src = '';
      } catch (_e) { /* ignore */ }
      this._ttsAudio = null;
    }
  }

  _unsubWs() {
    if (this._unsubPipeline) {
      try { this._unsubPipeline(); } catch (_e) { /* ignore */ }
      this._unsubPipeline = null;
    }
  }

  stop(resetVisuals = true) {
    this._clearTimers();
    this._stopMicTracks();
    this._stopTtsAudio();
    this._unsubWs();
    this._hasTtsPlayback = false;
    this._shouldContinue = false;
    this._isAutoFollowUp = false;
    this.state = 'idle';
    if (resetVisuals) {
      this._getEngine()?.setDirectAiPhase('idle');
    }
  }

  destroy() {
    this.stop(false);
    if (this._micAudioCtx) {
      try { this._micAudioCtx.close(); } catch (_e) { /* ignore */ }
      this._micAudioCtx = null;
      this._workletLoaded = false;
    }
    if (this._ttsAudioCtx) {
      try { this._ttsAudioCtx.close(); } catch (_e) { /* ignore */ }
      this._ttsAudioCtx = null;
    }
  }
}

const CARD_ACTIVE_STATES = new Set([
  'on', 'playing', 'home', 'open', 'unlocked', 'detected',
  'above_horizon', 'active', 'running', 'heating', 'cooling', 'cleaning'
]);

// =========================================================================
// HOME ASSISTANT CUSTOM LOVELACE CARD (Clean & Floating, Zero HUD/Frame!)
// =========================================================================
class NeuralMatrixCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._config = { ...DEFAULT_CARD_CONFIG };
    this._hass = null;
    this._engine = null;
    this._unsubPulses = null;
    this._initialized = false;
    this._lastStateSnapshot = new Map();
    this._lastStateObjs = new Map();
    this._cachedTimerEids = null;
    this._cachedSatelliteEids = null;
    this._recentEventTimes = new Map();
    this._tapStart = null;
    this._selectedNode = null;
    this._lastStateSyncMs = 0;
    this._stateSyncTimer = null;
    this._subtitleTimer = null;
    this._scheduleTimer = null;
    this._aiVisualPhase = 'idle';
    this._onDemoEvent = (e) => this._handleDemoEffect(e?.detail?.type);
    this._assist = new AssistVoiceController(
      () => this._hass,
      () => this._engine,
      () => this._config.assist_pipeline || '',
      () => this._config.assist_context_timeout ?? 120,
      () => this._config.assist_auto_continue || 'question',
      (role, text) => this._showSubtitle(role, text),
      () => this._config.assist_tts_volume ?? 100
    );
  }

  static getConfigElement() {
    return document.createElement('neural-matrix-card-editor');
  }

  static getStubConfig() {
    return {
      sphere_layout: 'compact',
      quality: 'medium',
      color_theme: 'neural_gold',
      height: '520px'
    };
  }

  _isInCardPicker() {
    let node = this;
    while (node) {
      const tag = node.tagName ? node.tagName.toUpperCase() : '';
      if (tag === 'HUI-CARD-PICKER' || tag === 'HUI-CARD-PICKER-ITEM') return true;
      node = node.parentNode || node.host;
    }
    return false;
  }

  _renderCardPickerPreview() {
    this._pickerPreview = true;
    this._host = null;
    this.shadowRoot.innerHTML = `
      <style>
        :host { display: block; width: 100%; background: transparent !important; }
        .picker-prev {
          width: 100%; height: 220px; display: flex; align-items: center; justify-content: center;
          background: transparent !important; padding: 8px; box-sizing: border-box;
        }
        .picker-prev img {
          max-width: 100%; max-height: 100%; object-fit: contain;
          background: transparent !important; pointer-events: none; user-select: none;
        }
      </style>
      <div class="picker-prev">
        <img src="/neural_matrix/preview.png" alt="Neural Matrix" />
      </div>
    `;
  }

  setConfig(config) {
    const prevPipeline = this._config.assist_pipeline;
    const prevLayout = this._config.sphere_layout || 'compact';
    const prevLang = this._config.language || 'auto';
    this._config = { ...DEFAULT_CARD_CONFIG, ...(config || {}) };
    const nextLayout = this._config.sphere_layout || 'compact';
    if (prevPipeline !== this._config.assist_pipeline) {
      this._assist?.resetConversation();
    }
    this._renderContainer();
    if (prevLang !== (this._config.language || 'auto') && this._selectedNode) {
      this._renderInspectCard();
    }
    if (this._engine) {
      this._engine.updateConfig(this._config);
      this._syncPresenceOrbit();
      this._applyPowerAndBrightness();
      if (prevLayout !== nextLayout && this._hass?.connection) {
        this._reloadLayoutGraph(nextLayout);
      }
    }
  }

  async _reloadLayoutGraph(layout) {
    if (!this._hass?.connection || !this._engine) return;
    try {
      const updated = await this._hass.connection.sendMessagePromise({
        type: 'neural_matrix/get_graph',
        layout: layout || 'compact'
      });
      if (!this._engine || !updated) return;
      this._engine.setGraphData(updated);
      if (this._hass?.states) {
        this._engine.syncInitialStatesFromHass(this._hass.states);
      }
    } catch (_e) { /* ignore transient */ }
  }

  set hass(hass) {
    const firstHass = !this._hass && hass;
    const prevHaLang = this._hass?.language;
    this._hass = hass;
    if (this._pickerPreview || (this.isConnected && this._isInCardPicker())) return;
    if (firstHass && this.isConnected && !this._initialized) {
      this._initialized = true;
      this._connectAndStart();
      return;
    }
    if ((!this._config.language || this._config.language === 'auto') && prevHaLang !== hass?.language && this._selectedNode) {
      this._renderInspectCard();
    }
    if (this._engine && hass && hass.states) {
      this._scheduleStateSync();
    }
  }

  _hasUrgentSatelliteChange(states) {
    if (!states) return false;
    if (!this._cachedSatelliteEids) {
      this._cachedSatelliteEids = Object.keys(states).filter((eid) => eid.startsWith('assist_satellite.'));
    }
    for (let i = 0; i < this._cachedSatelliteEids.length; i++) {
      const eid = this._cachedSatelliteEids[i];
      const st = states[eid];
      if (st && this._lastStateObjs.get(eid) !== st) return true;
    }
    return false;
  }

  _scheduleStateSync() {
    const now = performance.now();
    const urgent = this._hasUrgentSatelliteChange(this._hass?.states);
    if (urgent || now - this._lastStateSyncMs >= 250) {
      if (this._stateSyncTimer) {
        clearTimeout(this._stateSyncTimer);
        this._stateSyncTimer = null;
      }
      this._lastStateSyncMs = now;
      this._runStateSyncTick();
      return;
    }
    if (!this._stateSyncTimer) {
      this._stateSyncTimer = setTimeout(() => {
        this._stateSyncTimer = null;
        this._lastStateSyncMs = performance.now();
        this._runStateSyncTick();
      }, 260);
    }
  }

  _runStateSyncTick() {
    const states = this._hass?.states;
    if (!this._engine || !states) return;
    // When server push (subscribe_pulses) is connected, skip scanning all 1,200+ graph nodes!
    // Only refresh lightweight UI overlays/inspect card when their specific entities changed.
    if (this._unsubPulses) {
      if (this._selectedNode?.entity_id) {
        const selEid = this._selectedNode.entity_id;
        if (this._lastStateObjs.get(selEid) !== states[selEid]) {
          this._lastStateObjs.set(selEid, states[selEid]);
          this._renderInspectCard();
        }
      }
      this._syncPresenceOrbit();
      this._applyPowerAndBrightness();
      return;
    }
    this._syncHassStatesDiff(states);
    if (this._selectedNode) this._renderInspectCard();
  }

  _wasRecentlyHandled(entityId) {
    const now = performance.now();
    const prev = this._recentEventTimes.get(entityId) || 0;
    if (now - prev < 500) return true;
    this._recentEventTimes.set(entityId, now);
    if (this._recentEventTimes.size > 256) {
      for (const [k, t] of this._recentEventTimes) {
        if (now - t > 5000) this._recentEventTimes.delete(k);
      }
    }
    return false;
  }

  _syncHassStatesDiff(states) {
    if (!this._engine || !this._engine.graph) return;
    for (const node of this._engine.graph.nodes) {
      const eid = node.entity_id;
      if (!eid) continue;
      const st = states[eid];
      if (!st || this._lastStateObjs.get(eid) === st) continue;
      this._lastStateObjs.set(eid, st);

      const a = st.attributes || {};
      const attrSig = node.domain === 'light'
        ? `${a.brightness ?? ''}|${a.color_temp_kelvin ?? ''}|${a.effect ?? ''}|${Array.isArray(a.rgb_color) ? a.rgb_color.join(',') : ''}`
        : node.domain === 'media_player'
          ? `${a.volume_level ?? ''}|${a.source ?? ''}`
          : '';
      const sig = `${st.state}|${a.last_triggered || ''}|${attrSig}`;
      const prev = this._lastStateSnapshot.get(eid);
      const dom = node.domain || eid.split('.')[0];

      if (dom === 'sensor' && a.device_class === 'data_rate') {
        if (prev === sig) continue;
        this._lastStateSnapshot.set(eid, sig);
        const lowEid = eid.toLowerCase();
        if (!lowEid.includes('max') && !lowEid.includes('link') && !lowEid.includes('limit')) {
          let val = parseFloat(st.state);
          if (Number.isFinite(val)) {
            const unit = String(a.unit_of_measurement || 'kB/s').trim();
            if (unit === 'MB/s' || unit === 'MiB/s') val *= 1024;
            else if (unit === 'Mbit/s' || unit === 'Mbps') val *= 125;
            else if (unit === 'kbit/s' || unit === 'kbps') val /= 8;
            else if (unit === 'B/s') val /= 1024;
            this._engine.handleLiveEvent({
              kind: 'traffic_state',
              node_id: eid,
              direction: lowEid.includes('upload') ? 'upload' : 'download',
              rate_kbs: val,
              active: val >= 35
            });
          }
        }
        continue;
      }

      if (dom === 'sensor' && a.device_class === 'power') {
        if (prev === sig) continue;
        this._lastStateSnapshot.set(eid, sig);
        let watts = parseFloat(st.state);
        if (Number.isFinite(watts)) {
          const unit = String(a.unit_of_measurement || 'W').trim();
          if (unit === 'kW') watts *= 1000;
          const lowEid = eid.toLowerCase();
          const isSolar = lowEid.includes('solar') || lowEid.includes('pv') || lowEid.includes('production') || lowEid.includes('erzeugung') || lowEid.includes('einspeisung');
          this._engine.handleLiveEvent({
            kind: 'power_state',
            node_id: eid,
            watts,
            is_solar: isSolar,
            active: Math.abs(watts) >= 25
          });
        }
        continue;
      }

      if (prev === undefined) {
        this._lastStateSnapshot.set(eid, sig);
        continue;
      }
      if (prev === sig) continue;
      this._lastStateSnapshot.set(eid, sig);

      if (this._wasRecentlyHandled(eid)) continue;

      if (dom === 'conversation' || dom === 'ai_task') {
        const sats = this._cachedSatelliteEids || [];
        const anySatActive = sats.some((sk) => {
          const sv = String(states[sk]?.state || '').toLowerCase();
          return sv === 'listening' || sv === 'processing' || sv === 'thinking' || sv === 'responding';
        });
        if (!this._assist?.isActive && !this._engine?._satelliteActive && !anySatActive) {
          this._engine.handleLiveEvent({ kind: 'ai_cycle', agent_id: eid });
        }
      } else if (dom === 'automation' && a.last_triggered) {
        this._engine.handleLiveEvent({ kind: 'pulse', from: 'core.neural_matrix', to: eid, style: 'gold' });
      } else if (node.type === 'device') {
        const lowSt = String(st.state || '').toLowerCase();
        const isUnavail = lowSt === 'unavailable';
        this._engine.handleLiveEvent({
          kind: 'node_state',
          node_id: eid,
          active: (!isUnavail) && CARD_ACTIVE_STATES.has(lowSt),
          unavailable: isUnavail,
          pulse: !isUnavail
        });
      } else if (dom === 'binary_sensor' || dom === 'event' || dom === 'weather' || dom === 'device_tracker') {
        const isAct = CARD_ACTIVE_STATES.has(String(st.state || '').toLowerCase());
        if (isAct || dom === 'event' || dom === 'weather') {
          this._engine.handleLiveEvent({ kind: 'pulse', from: eid, to: 'core.neural_matrix', style: 'gold' });
        }
      }
    }

    // Cache timer.* and assist_satellite.* keys once so we never allocate Object.entries(states) repeatedly
    if (!this._cachedTimerEids || !this._cachedSatelliteEids) {
      this._cachedTimerEids = [];
      this._cachedSatelliteEids = [];
      for (const eid in states) {
        if (eid.startsWith('timer.')) this._cachedTimerEids.push(eid);
        else if (eid.startsWith('assist_satellite.')) this._cachedSatelliteEids.push(eid);
      }
    }

    for (let i = 0; i < this._cachedTimerEids.length; i++) {
      const eid = this._cachedTimerEids[i];
      const st = states[eid];
      if (!st || this._lastStateObjs.get(`tm::${eid}`) === st) continue;
      this._lastStateObjs.set(`tm::${eid}`, st);
      const a = st.attributes || {};
      this._engine.handleLiveEvent({
        kind: 'timer_state',
        entity_id: eid,
        active: String(st.state || '').toLowerCase() === 'active',
        finishes_at: a.finishes_at,
        duration: a.duration,
        remaining: a.remaining
      });
    }

    for (let i = 0; i < this._cachedSatelliteEids.length; i++) {
      const eid = this._cachedSatelliteEids[i];
      const st = states[eid];
      if (!st || this._lastStateObjs.get(`sat::${eid}`) === st) continue;
      this._lastStateObjs.set(`sat::${eid}`, st);
      if (Array.isArray(st.attributes?.active_timers)) {
        this._engine.handleLiveEvent({
          kind: 'satellite_timers',
          entity_id: eid,
          timers: st.attributes.active_timers,
          last_timer_event: st.attributes.last_timer_event
        });
      }
    }

    this._syncPresenceOrbit();
    this._applyPowerAndBrightness();
  }

  _syncPresenceOrbit() {
    if (!this._engine || !this._hass?.states) return;
    if (this._engine.presenceOrbit) {
      // Hide presence orbit dots when 3D hologram presence bars are active
      const list = this._config.enable_arc_presence ? [] : toStringList(this._config.presence_entities);
      this._engine.presenceOrbit.syncEntities(list, this._hass.states);
    }
    this._engine.holoArcs?.syncFromHass(this._hass, this._config);
    this._engine.syncEnvironmentalStates?.(this._hass);
  }

  _isInDimWindow() {
    if (!this._config.enable_schedule_dimming) return false;
    const parseMin = (hhmm, def) => {
      const m = String(hhmm || def).split(':').map(Number);
      return (m.length >= 2 && Number.isFinite(m[0]) && Number.isFinite(m[1])) ? (m[0] * 60 + m[1]) : 0;
    };
    const now = new Date();
    const cur = now.getHours() * 60 + now.getMinutes();
    const start = parseMin(this._config.dim_start, '22:00');
    const end = parseMin(this._config.dim_end, '07:00');
    if (start === end) return false;
    return start < end ? (cur >= start && cur < end) : (cur >= start || cur < end);
  }

  _applyPowerAndBrightness() {
    if (!this._host) return;
    const aiActive = this._aiVisualPhase !== 'idle';
    let brightnessPct = 100;
    let paused = false;
    let fpsOverride = 0;

    // 1. Presence power-saving mode
    let isPresent = false;
    const presEid = String(this._config.presence_entity || '').trim();
    if (presEid && this._hass?.states?.[presEid]) {
      const val = String(this._hass.states[presEid].state || '').toLowerCase();
      isPresent = CARD_ACTIVE_STATES.has(val) || val === 'present';
      if (!isPresent && !aiActive) {
        if (this._config.presence_idle_mode === 'off') {
          brightnessPct = 0;
          paused = true;
        } else {
          brightnessPct = Math.min(brightnessPct, 15);
          fpsOverride = 10;
        }
      }
    }

    // 2. Time-based dimming (optionally overridden to 100% during AI speech/listening or presence)
    if (!paused && this._isInDimWindow()) {
      const wakeByAi = aiActive && this._config.dim_wake_full_brightness !== false;
      const wakeByPresence = isPresent && Boolean(this._config.presence_wake_from_dim);
      if (!wakeByAi && !wakeByPresence) {
        brightnessPct = Math.min(brightnessPct, Math.max(5, Math.min(100, Number(this._config.dim_brightness ?? 30))));
      }
    }

    const normBri = brightnessPct / 100;
    if (!this._config.transparent_background && !paused) {
      // Dim inside WebGL shader to avoid forcing a second fullscreen browser compositor FBO
      this._host.style.opacity = '1';
      this._engine?.setPowerSave({ paused, fpsOverride, brightness: normBri });
    } else {
      this._host.style.opacity = String(normBri);
      this._engine?.setPowerSave({ paused, fpsOverride, brightness: 1.0 });
    }
  }

  _showSubtitle(role, text) {
    if (!this._subtitleBar || !this._config.show_subtitles || !text) return;
    const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const lang = resolveLanguage(this._config?.language, this._hass);
    const aiName = String(this._config.subtitle_ai_name || 'Neural Matrix').trim() || 'Neural Matrix';
    const prefix = role === 'user' ? `${t(lang, 'subtitle_user')}: ` : `${aiName}: `;
    this._subtitleBar.innerHTML = `<span class="sub-role">${esc(prefix)}</span>${esc(text)}`;
    this._subtitleBar.classList.add('show');
    clearTimeout(this._subtitleTimer);
    const durSec = Math.max(2, Math.min(30, Number(this._config.subtitle_duration ?? 6)));
    this._subtitleTimer = setTimeout(() => {
      this._subtitleBar?.classList.remove('show');
    }, Math.round(durSec * 1000));
  }

  _updateEdgeGlow(phase) {
    this._aiVisualPhase = phase || 'idle';
    this._applyPowerAndBrightness();
    if (!this._edgeGlow) return;
    if (!this._config.enable_edge_glow || phase === 'idle') {
      this._edgeGlow.className = 'edge-glow';
      return;
    }
    this._edgeGlow.className = `edge-glow active ${phase}`;
  }

  _handleDemoEffect(type) {
    if (!this._engine || !type) return;
    if (type === 'clear') {
      this._engine.handleLiveEvent({ kind: 'clear_effect' });
      this._engine.activeTimers.delete('__demo_timer__');
      this._engine.activePowerStreams.delete('__demo_power__');
      this._engine.setDirectAiPhase('idle');
      return;
    }
    if (type === 'shockwave' || type === 'alarm' || type === 'core_burst') {
      this._engine.handleLiveEvent({
        kind: 'service_effect',
        effect: type,
        color: type === 'alarm' ? '#ff2b1c' : '#ffaa38',
        duration: type === 'alarm' ? 5 : 3.6,
        _isDemo: true
      });
    } else if (type === 'timer') {
      this._engine.handleLiveEvent({
        kind: 'timer_state',
        entity_id: '__demo_timer__',
        active: true,
        duration: '00:00:12',
        remaining: '00:00:12'
      });
    } else if (type === 'power') {
      const sampleNode = (this._engine.graph?.nodes || []).find((n) => n.shell === 2)?.id || 'core.neural_matrix';
      this._engine.handleLiveEvent({
        kind: 'power_state',
        node_id: '__demo_power__',
        watts: 1450,
        is_solar: true,
        active: true
      });
      if (this._engine.graph) {
        this._engine.graph.power_paths = this._engine.graph.power_paths || {};
        this._engine.graph.power_paths.__demo_power__ = [sampleNode, 'core.neural_matrix'];
      }
      setTimeout(() => this._engine?.activePowerStreams?.delete('__demo_power__'), 8000);
    } else if (type === 'ai') {
      const lang = resolveLanguage(this._config?.language, this._hass);
      this._showSubtitle('user', t(lang, 'demo_ai_question'));
      this._engine.handleLiveEvent({ kind: 'ai_cycle' });
      setTimeout(() => this._showSubtitle('ai', t(lang, 'demo_ai_answer')), 2200);
    } else if (type === 'speak') {
      const lang = resolveLanguage(this._config?.language, this._hass);
      this._showSubtitle('ai', t(lang, 'demo_ai_answer'));
      this._engine.setDirectAiPhase('speaking', { audioReactive: false });
      if (this._speakDemoTimer) clearTimeout(this._speakDemoTimer);
      this._speakDemoTimer = setTimeout(() => {
        this._speakDemoTimer = null;
        if (this._engine?.aiState === 'responding') {
          this._engine.setDirectAiPhase('idle');
        }
      }, 8000);
    }
  }

  connectedCallback() {
    if (this._isInCardPicker()) {
      this._renderCardPickerPreview();
      return;
    }
    this._renderContainer();
    window.addEventListener('neural-demo-effect', this._onDemoEvent);
    if (!this._scheduleTimer) {
      this._scheduleTimer = setInterval(() => this._applyPowerAndBrightness(), 30000);
    }
    if (this._hass && !this._initialized) {
      this._initialized = true;
      this._connectAndStart();
    }
  }

  disconnectedCallback() {
    window.removeEventListener('neural-demo-effect', this._onDemoEvent);
    if (this._scheduleTimer) {
      clearInterval(this._scheduleTimer);
      this._scheduleTimer = null;
    }
    if (this._subtitleTimer) {
      clearTimeout(this._subtitleTimer);
      this._subtitleTimer = null;
    }
    if (this._stateSyncTimer) {
      clearTimeout(this._stateSyncTimer);
      this._stateSyncTimer = null;
    }
    this._assist?.destroy();
    if (this._unsubPulses) {
      this._unsubPulses();
      this._unsubPulses = null;
    }
    if (this._engine) {
      this._engine.dispose();
      this._engine = null;
    }
    this._lastStateObjs.clear();
    this._lastStateSnapshot.clear();
    this._cachedTimerEids = null;
    this._cachedSatelliteEids = null;
    this._initialized = false;
  }

  getCardSize() {
    return this._config.fullscreen ? 12 : 8;
  }

  getGridOptions() {
    if (this._config.fullscreen) {
      return { columns: 'full', min_columns: 6, rows: 12, min_rows: 6 };
    }
    return { columns: 12, min_columns: 1, rows: 8, min_rows: 1 };
  }

  _renderContainer() {
    if (this._pickerPreview || (this.isConnected && this._isInCardPicker())) {
      this._renderCardPickerPreview();
      return;
    }
    const bg = this._config.transparent_background ? 'transparent' : '#030100';
    const isFull = Boolean(this._config.fullscreen);
    const height = isFull ? 'calc(100vh - var(--header-height, 56px))' : (this._config.height || '520px');
    const radius = isFull ? '0px' : 'var(--ha-card-border-radius, 12px)';
    const theme = COLOR_THEMES[this._config.color_theme] || COLOR_THEMES.neural_gold;
    const accent = theme.focus || '#2ee6ff';
    if (!this._host) {
      this.shadowRoot.innerHTML = `
        <style>
          :host { display: block; width: 100%; height: 100%; }
          ha-card {
            position: relative;
            background: ${bg};
            border: none;
            box-shadow: none;
            border-radius: ${radius};
            overflow: hidden;
            width: 100%;
            height: ${height};
            min-height: ${isFull ? '100%' : '10px'};
          }
          #backdrop-shade {
            position: absolute;
            inset: 0;
            pointer-events: none;
            z-index: 1;
            display: none;
            background: radial-gradient(
              circle closest-side at 50% 50%,
              rgba(0, 0, 0, 0.64) 0%,
              rgba(0, 0, 0, 0.44) 42%,
              rgba(0, 0, 0, 0.16) 72%,
              rgba(0, 0, 0, 0) 96%
            );
          }
          #host { position: relative; z-index: 2; width: 100%; height: 100%; transition: opacity 0.45s ease; }
          .edge-glow {
            position: absolute;
            inset: 0;
            pointer-events: none;
            z-index: 15;
            opacity: 0;
            will-change: opacity;
            transition: opacity 0.35s ease;
          }
          .edge-glow.active { opacity: 1; }
          .edge-glow.listening, .edge-glow.speaking {
            box-shadow: inset 0 0 38px 6px rgba(46, 230, 255, 0.42), inset 0 0 80px 10px rgba(46, 230, 255, 0.16);
          }
          .edge-glow.working, .edge-glow.thinking, .edge-glow.responding {
            box-shadow: inset 0 0 38px 6px rgba(255, 174, 25, 0.42), inset 0 0 80px 10px rgba(255, 174, 25, 0.16);
          }
          .subtitle-bar {
            position: absolute;
            left: 50%;
            bottom: 18px;
            transform: translateX(-50%) translateY(8px);
            max-width: min(88%, 740px);
            padding: 8px 18px;
            border-radius: 18px;
            background: rgba(8, 10, 15, 0.90);
            border: 1px solid rgba(255, 196, 80, 0.28);
            color: #fff6e0;
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
            font-size: var(--neural-matrix-subtitle-size, 13px);
            line-height: 1.35;
            text-align: center;
            opacity: 0;
            visibility: hidden;
            pointer-events: none;
            will-change: opacity, transform;
            transition: opacity 0.25s ease, transform 0.25s ease, visibility 0s linear 0.25s;
            z-index: 22;
          }
          .subtitle-bar.blur {
            background: rgba(10, 10, 14, 0.80);
            backdrop-filter: blur(10px);
            -webkit-backdrop-filter: blur(10px);
          }
          .subtitle-bar.show {
            opacity: 1;
            visibility: visible;
            transform: translateX(-50%) translateY(0);
            transition: opacity 0.25s ease, transform 0.25s ease, visibility 0s;
          }
          .sub-role { color: #7ee8ff; font-weight: 700; }
          .inspect-card {
            position: absolute;
            top: 18px;
            right: 18px;
            width: min(295px, calc(100% - 36px));
            padding: 13px 15px;
            border-radius: 14px;
            background: rgba(10, 12, 16, 0.86);
            border: 1px solid var(--neural-matrix-focus, ${accent});
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.55), 0 0 18px rgba(46, 230, 255, 0.14);
            backdrop-filter: blur(12px);
            -webkit-backdrop-filter: blur(12px);
            color: #eef4fa;
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
            z-index: 25;
            display: none;
            pointer-events: auto;
          }
          .inspect-card.open { display: block; }
          .ic-head {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 8px;
            margin-bottom: 6px;
          }
          .ic-badge {
            font-size: 10.5px;
            font-weight: 700;
            letter-spacing: 0.5px;
            text-transform: uppercase;
            color: var(--neural-matrix-focus, ${accent});
            background: rgba(255, 255, 255, 0.06);
            border: 1px solid rgba(255, 255, 255, 0.12);
            padding: 2px 8px;
            border-radius: 999px;
          }
          .ic-close {
            width: 24px;
            height: 24px;
            border-radius: 8px;
            border: 1px solid rgba(255, 255, 255, 0.14);
            background: rgba(255, 255, 255, 0.06);
            color: #d8e2ec;
            font-size: 15px;
            line-height: 1;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
          }
          .ic-close:hover { background: rgba(255, 255, 255, 0.16); color: #fff; }
          .ic-title {
            font-size: 15px;
            font-weight: 700;
            color: #ffffff;
            line-height: 1.25;
            word-break: break-word;
          }
          .ic-sub {
            font-size: 11px;
            color: rgba(220, 232, 245, 0.65);
            margin-top: 2px;
            word-break: break-all;
          }
          .ic-divider {
            height: 1px;
            background: rgba(255, 255, 255, 0.10);
            margin: 9px 0;
          }
          .ic-rows {
            display: flex;
            flex-direction: column;
            gap: 5px;
            font-size: 12px;
          }
          .ic-row {
            display: flex;
            justify-content: space-between;
            gap: 10px;
          }
          .ic-k { color: rgba(215, 228, 242, 0.65); }
          .ic-v { color: #ffffff; font-weight: 600; text-align: right; word-break: break-word; }
          .ic-more {
            margin-top: 10px;
            width: 100%;
            padding: 6px 10px;
            border-radius: 8px;
            border: 1px solid rgba(255, 255, 255, 0.16);
            background: rgba(255, 255, 255, 0.07);
            color: var(--neural-matrix-focus, ${accent});
            font-size: 11.5px;
            font-weight: 600;
            cursor: pointer;
          }
          .ic-more:hover { background: rgba(255, 255, 255, 0.14); }
        </style>
        <ha-card>
          <div id="backdrop-shade"></div>
          <div id="host"></div>
          <div id="edge-glow" class="edge-glow"></div>
          <div id="subtitle-bar" class="subtitle-bar"></div>
          <div id="inspect-card" class="inspect-card"></div>
        </ha-card>
      `;
      this._card = this.shadowRoot.querySelector('ha-card');
      this._backdropShade = this.shadowRoot.getElementById('backdrop-shade');
      this._host = this.shadowRoot.getElementById('host');
      this._edgeGlow = this.shadowRoot.getElementById('edge-glow');
      this._subtitleBar = this.shadowRoot.getElementById('subtitle-bar');
      this._inspectCard = this.shadowRoot.getElementById('inspect-card');
      this._bindTapToTalk();
    } else if (this._card) {
      this._card.style.background = bg;
      this._card.style.height = height;
      this._card.style.borderRadius = radius;
      this._card.style.minHeight = isFull ? '100%' : '10px';
    }
    if (this._backdropShade) {
      this._backdropShade.style.display = this._config.transparent_background ? 'block' : 'none';
    }
    if (this._subtitleBar) {
      this._subtitleBar.classList.toggle('blur', this._config.quality === 'high');
      const subPx = Math.max(10, Math.min(36, Number(this._config.subtitle_font_size || 13)));
      this._subtitleBar.style.setProperty('--neural-matrix-subtitle-size', `${subPx}px`);
    }
    if (this._inspectCard) {
      this._inspectCard.style.setProperty('--neural-matrix-focus', accent);
    }
    if (!this._config.enable_node_inspection && this._selectedNode) {
      this._clearSelection();
    }
    if (this._host) {
      this._host.style.cursor = (this._config.assist_pipeline || this._config.enable_node_inspection) ? 'pointer' : 'grab';
    }
  }

  _clearSelection() {
    this._selectedNode = null;
    this._engine?.setSelectedNode(null);
    if (this._backdropShade) {
      this._backdropShade.style.display = this._config.transparent_background ? 'block' : 'none';
    }
    if (this._subtitleBar) {
      this._subtitleBar.classList.toggle('blur', this._config.quality === 'high');
      const subPx = Math.max(10, Math.min(36, Number(this._config.subtitle_font_size || 13)));
      this._subtitleBar.style.setProperty('--neural-matrix-subtitle-size', `${subPx}px`);
    }
    if (this._inspectCard) {
      this._inspectCard.classList.remove('open');
      this._inspectCard.innerHTML = '';
    }
  }

  _selectNode(node) {
    this._selectedNode = node;
    this._engine?.setSelectedNode(node);
    this._renderInspectCard();
  }

  _renderInspectCard() {
    if (!this._inspectCard) return;
    const node = this._selectedNode;
    if (!node || !this._config.enable_node_inspection) {
      this._inspectCard.classList.remove('open');
      return;
    }

    const lang = resolveLanguage(this._config?.language, this._hass);
    const tr = (k) => t(lang, k);
    const TYPE_LABELS = {
      core: tr('type_core'), sun: tr('type_sun'), area: tr('type_area'), helper: tr('type_helper'),
      automation: tr('type_automation'), trigger: tr('type_trigger'), condition: tr('type_condition'),
      branch: tr('type_branch'), action: tr('type_action'), script: tr('type_script'), scene: tr('type_scene'),
      sensor: tr('type_sensor'), beacon: tr('type_beacon'), rib_anchor: tr('type_rib_anchor'), device: tr('type_device')
    };
    const STATE_LABELS = {
      on: tr('state_on'), off: tr('state_off'), home: tr('state_home'), not_home: tr('state_not_home'),
      open: tr('state_open'), closed: tr('state_closed'), playing: tr('state_playing'), paused: tr('state_paused'),
      idle: tr('state_idle'), unavailable: tr('state_unavailable'), unknown: tr('state_unknown'),
      above_horizon: tr('state_above_horizon'), below_horizon: tr('state_below_horizon')
    };
    const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

    const eid = node.entity_id || '';
    const st = eid && this._hass?.states ? this._hass.states[eid] : null;
    const attrs = st?.attributes || {};
    const title = attrs.friendly_name || node.label || eid || node.id;
    const badge = TYPE_LABELS[node.type] || node.type || tr('type_node');
    const subParts = [];
    if (node.area) subParts.push(node.area);
    if (eid) subParts.push(eid);

    const rows = [];
    if (st) {
      const rawSt = String(st.state ?? '');
      const unit = attrs.unit_of_measurement ? ` ${attrs.unit_of_measurement}` : '';
      const niceState = STATE_LABELS[rawSt.toLowerCase()] || rawSt;
      rows.push([tr('insp_state'), `${niceState}${unit}`]);
      if (attrs.brightness != null) rows.push([tr('insp_brightness'), `${Math.round((Number(attrs.brightness) / 255) * 100)} %`]);
      if (attrs.color_temp_kelvin != null) rows.push([tr('insp_color_temp'), `${attrs.color_temp_kelvin} K`]);
      if (attrs.temperature != null) rows.push([tr('insp_target_temp'), `${attrs.temperature} °C`]);
      if (attrs.current_temperature != null) rows.push([tr('insp_current_temp'), `${attrs.current_temperature} °C`]);
      if (attrs.volume_level != null) rows.push([tr('insp_volume'), `${Math.round(Number(attrs.volume_level) * 100)} %`]);
      if (attrs.media_title) rows.push([tr('insp_title'), attrs.media_title]);
      if (attrs.battery_level != null) rows.push([tr('insp_battery'), `${attrs.battery_level} %`]);
      if (attrs.last_triggered) {
        try {
          const d = new Date(attrs.last_triggered);
          if (!isNaN(d.getTime())) rows.push([tr('insp_last_triggered'), d.toLocaleString(getLocale(lang), { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })]);
        } catch (_e) { /* ignore */ }
      }
    } else {
      rows.push([tr('insp_shell'), `${tr('insp_sphere')} ${node.shell ?? 0}`]);
      if (node.active !== undefined) rows.push([tr('insp_status'), node.active ? tr('insp_active') : tr('insp_inactive')]);
    }

    this._inspectCard.innerHTML = `
      <div class="ic-head">
        <span class="ic-badge">${esc(badge)}</span>
        <button class="ic-close" id="ic-close-btn" title="${esc(tr('insp_close'))}">×</button>
      </div>
      <div class="ic-title">${esc(title)}</div>
      ${subParts.length ? `<div class="ic-sub">${esc(subParts.join(' · '))}</div>` : ''}
      <div class="ic-divider"></div>
      <div class="ic-rows">
        ${rows.map(([k, v]) => `<div class="ic-row"><span class="ic-k">${esc(k)}</span><span class="ic-v">${esc(v)}</span></div>`).join('')}
      </div>
      ${eid ? `<button class="ic-more" id="ic-more-btn">${esc(tr('insp_more_info'))}</button>` : ''}
    `;
    this._inspectCard.classList.add('open');

    this._inspectCard.querySelector('#ic-close-btn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      this._clearSelection();
    });
    this._inspectCard.querySelector('#ic-more-btn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      this.dispatchEvent(new CustomEvent('hass-more-info', {
        detail: { entityId: eid },
        bubbles: true,
        composed: true
      }));
    });
  }

  _bindTapToTalk() {
    if (!this._host) return;
    this._host.addEventListener('pointerdown', (e) => {
      if (!this._config.assist_pipeline && !this._config.enable_node_inspection) return;
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      this._tapStart = { x: e.clientX, y: e.clientY, t: performance.now(), id: e.pointerId };
    });
    this._host.addEventListener('pointerup', (e) => {
      if (!this._tapStart || e.pointerId !== this._tapStart.id) return;
      const dx = e.clientX - this._tapStart.x;
      const dy = e.clientY - this._tapStart.y;
      const dt = performance.now() - this._tapStart.t;
      this._tapStart = null;
      // Only trigger on a crisp tap/click (< 9px movement, < 420ms) — never interfere with orbit/zoom!
      if (Math.hypot(dx, dy) >= 9 || dt >= 420) return;

      if (this._config.enable_node_inspection && this._engine) {
        const hit = this._engine.pickNodeAt(e.clientX, e.clientY, 18);
        if (hit) {
          this._selectNode(hit);
          return;
        }
        if (this._selectedNode) {
          this._clearSelection();
          return;
        }
      }

      if (this._config.assist_pipeline) {
        this._assist.toggle();
      }
    });
    this._host.addEventListener('pointercancel', () => {
      this._tapStart = null;
    });
  }

  async _connectAndStart() {
    if (!this._hass || !this._hass.connection) return;
    try {
      const graph = await this._hass.connection.sendMessagePromise({
        type: 'neural_matrix/get_graph',
        layout: this._config.sphere_layout || 'compact'
      });
      if (!this._host) return;
      this._engine = new NeuralLiveEngine(this._host, graph, this._config);
      this._engine._onAiStateChange = (phase) => this._updateEdgeGlow(phase);
      if (this._hass && this._hass.states) {
        this._engine.syncInitialStatesFromHass(this._hass.states);
        this._syncHassStatesDiff(this._hass.states);
      }

      this._unsubPulses = await this._hass.connection.subscribeMessage(
        async (ev) => {
          if (!this._engine) return;
          if (ev.kind === 'graph_updated') {
            try {
              const updated = await this._hass.connection.sendMessagePromise({
                type: 'neural_matrix/get_graph',
                layout: this._config.sphere_layout || 'compact'
              });
              this._cachedTimerEids = null;
              this._cachedSatelliteEids = null;
              this._engine?.setGraphData(updated);
              if (this._hass?.states) {
                this._engine?.syncInitialStatesFromHass(this._hass.states);
              }
            } catch (_e) { /* ignore transient */ }
            return;
          }
          if (ev.kind === 'ai_subtitle') {
            if (!this._assist?.isActive && ev.text) {
              this._showSubtitle(ev.role || 'ai', ev.text);
            }
            return;
          }
          const eid = ev.node_id || ev.automation_id || ev.from;
          if (eid) this._recentEventTimes.set(eid, performance.now());
          if (ev.kind === 'ai_cycle' && this._assist?.isActive) return;
          this._engine.handleLiveEvent(ev);
        },
        { type: 'neural_matrix/subscribe_pulses' }
      );
    } catch (err) {
      const code = String(err?.code || '').toLowerCase();
      const msg = String(err?.message || '').toLowerCase();
      if (this._host && (code === 'unauthorized' || msg.includes('unauthorized'))) {
        this._renderAdminRequiredNotice();
        return;
      }
      console.error('[neural-matrix-card] Connection failed:', err);
    }
  }

  _renderAdminRequiredNotice() {
    if (!this._host) return;
    const lang = resolveLanguage(this._config?.language, this._hass);
    this._host.textContent = '';
    const box = document.createElement('div');
    box.style.cssText = [
      'position:absolute',
      'inset:0',
      'display:flex',
      'flex-direction:column',
      'align-items:center',
      'justify-content:center',
      'text-align:center',
      'padding:24px',
      'box-sizing:border-box',
      'color:rgba(255,232,190,0.92)',
      'font-family:system-ui,-apple-system,sans-serif',
      'gap:8px'
    ].join(';');
    const title = document.createElement('div');
    title.style.cssText = 'font-size:15px;font-weight:600;letter-spacing:0.02em;color:#ffd07a;';
    title.textContent = t(lang, 'admin_required_title');
    const body = document.createElement('div');
    body.style.cssText = 'font-size:13px;line-height:1.45;max-width:360px;color:rgba(255,232,190,0.72);';
    body.textContent = t(lang, 'admin_required_body');
    box.appendChild(title);
    box.appendChild(body);
    this._host.appendChild(box);
  }
}

// =========================================================================
// VISUAL LOVELACE CARD EDITOR (All 4 Color Modes + 5 Themes + 3 Quality Tiers!)
// =========================================================================
const NeuralMatrixCardEditor = createCardEditorClass(DEFAULT_CARD_CONFIG);

if (!customElements.get('neural-matrix-card')) {
  customElements.define('neural-matrix-card', NeuralMatrixCard);
}
if (!customElements.get('neural-matrix-card-editor')) {
  customElements.define('neural-matrix-card-editor', NeuralMatrixCardEditor);
}

window.customCards = window.customCards || [];
window.customCards.push({
  type: 'neural-matrix-card',
  name: 'Neural Matrix',
  description: 'Interactive 3D holographic neural matrix visualizing live Home Assistant automations, switches, sensors, devices, router traffic, and Assist AI.',
  preview: true
});
