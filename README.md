# Neural Matrix for Home Assistant

🇬🇧 **English** | 🇩🇪 [Deutsch](README.de.md) | 🇪🇸 [Español](README.es.md) | 🇫🇷 [Français](README.fr.md) | 🇵🇹 [Português](README.pt.md) | 🇯🇵 [日本語](README.ja.md)

[![Open your Home Assistant instance and open a repository inside the Home Assistant Community Store.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=irohmaniac&repository=ha-neural-matrix&category=integration)

![Neural Matrix Hero Preview](docs/images/hero-preview.gif)

**Neural Matrix** is a high-performance, interactive **3D dashboard card** for **Home Assistant** (packaged as a **HACS Custom Integration**) that brings both your **smart home** and your **Home Assistant Assist voice interactions** to life as a multi-layered neural network.

* **Living Assist Voice Interface:** Click or tap the sphere (**Tap-to-Talk**) to use it directly as an interactive voice assistant with an audio-reactive core and live subtitles — or watch it react automatically in real time whenever anyone talks to any **Home Assistant voice satellite** (`assist_satellite.*`) in your home (listening, thinking, responding, and active timers).
* **Your Smart Home as a Layered Neural Network:** Modeled after a multi-layered neural network, the 3D sphere organizes your home into concentric layers (core, logic, areas, and devices) and shows **automations flowing live across these layers** — complete with triggers, conditions, branches, scripts, scenes, light switches, sensors, helpers, and network data streams as GPU-accelerated light pulses, optimized for **wall tablets, smartphones**, and desktop browsers.

---

## Features

### 1. Living 3D Topology & Real-Time Signal Flows
![Real-Time Signal Flows](docs/images/feature-live-pulses.gif)
* **Server-Side Graph Builder:** Computes and caches the 3D layout on the Home Assistant server — keeping client load minimal *(requires a Home Assistant administrator account because it visualizes automations, scripts, and scenes)*.
* **Automations & Light Switches:** Supports standard `entity_id` triggers as well as `device_id` triggers (e.g., Hue switches), `zha_event` (Zigbee/Aqara), and `hue_event`/`event.*`.
* **Live Device States & Switching Pulses:** Active devices glow softly on the outer sphere and emit crisp light pulses through the network whenever they change state.
* **Network, Beacons & Environment:** Visualizes `device_tracker` (Bluetooth beacons & router devices), `weather.*` updates, and active router upload/download streams (e.g., FRITZ!Box).

### 2. Live Assist Voice Assistant Integration
![Assist Voice Assistant](docs/images/feature-assist-ai.gif)
* **Dedicated Animations for Every Voice Phase:** Triggers a **listening animation** as soon as a speaker/satellite starts listening, a **thinking animation** while processing (pulling exposed entities toward the core and firing `call_service` pulses), and a **speaking animation** during voice output.
* **Two Usage Modes:**
  1. **Pure Visualization (External Satellites):** Visualizes external `assist_satellite.*` speakers/satellites live without requiring microphone or audio permissions on the dashboard device.
  2. **Tap-to-Talk via the Sphere:** Optionally tap/click the sphere to let Assist listen directly through the dashboard device, complete with an audio-reactive core and customizable live subtitles.
* **Important Browser / App Note for Tap-to-Talk:** Depending on the browser — and even inside the official Home Assistant Companion App — microphone access and audio output permissions (as well as HTTPS requirements) can be restrictive. For reliable tap-to-talk usage on wall tablets, a **dedicated kiosk browser** with explicitly granted microphone and audio permissions is recommended.

### 3. Rich Visual Customization in the Card Editor
![Visual Card Editor](docs/images/feature-editor.png)
All options can be configured directly in the Home Assistant visual card editor — no YAML required:
* **2 Sphere Layouts:** `compact` and `expanded`
* **4 Color Modes:** `neural` · `areas` · `shells` · `types`
* **5 Color Themes:** `neural_gold` · `copper_ember` · `butler_blue` · `crimson_core` · `white_gold`
* **4 Node Styles:** `glow` · `star` · `ring` · `crisp`
* **Multilingual UI:** Automatically follows your Home Assistant language (English, German, Spanish, French, Portuguese, Japanese) or can be overridden per card.

### 4. Built for Wall Tablets, Smartphones & Flexible Dashboards
![Fullscreen & Compact Dashboard](docs/images/feature-fullscreen.png)
* **100% Offline:** Bundles Three.js locally — no external CDN requests.
* **Fine-Grained Performance Tuning:** Offers **3 performance presets** (`low`, `medium`, `high`) plus **configurable FPS limits** so you can tune the rendering smoothly to match any wall tablet, smartphone, or PC.
* **Fullscreen & Compact Transparent Mode:** Supports true borderless fullscreen (`Panel` view) as well as a **transparent background** — allowing you to place a compact 3D sphere anywhere on any dashboard as a sleek **voice assistant button**.

---

## Installation

### Option A: Via HACS (Recommended)
1. Open **HACS** in Home Assistant → **Integrations**.
2. Search for **Neural Matrix** and click **Download** *(or use the **Open in HACS** button at the top of this page)*.
3. **Restart Home Assistant**.
4. Go to **Settings → Devices & Services → Add Integration** and add **Neural Matrix**.

### Option B: Manual Installation
1. Copy `custom_components/neural_matrix/` into `/config/custom_components/neural_matrix/`.
2. **Restart Home Assistant**.
3. Go to **Settings → Devices & Services → Add Integration** and add **Neural Matrix**.
4. The Lovelace card is registered automatically (clear your browser cache once with **Ctrl+F5**).

---

## Adding the Card to Your Dashboard
1. Open your dashboard in edit mode and click **Add Card**.
2. Search for **Neural Matrix** and select it.
3. Adjust layout, colors, FPS, performance level, transparency, or voice assistant options directly in the visual editor.

### Manual Graph Rebuild (Service)
If you want to manually trigger a topology recalculation after major smart home changes:
```yaml
action: neural_matrix.rebuild_graph
```

---

## Feedback, Issues & License
* **Bugs or Feature Requests:** Please open an [Issue on GitHub](https://github.com/irohmaniac/ha-neural-matrix/issues).
* **Transparency:** This project was conceived, developed, and documented with the assistance of AI-powered development tools. All features were tested in a real Home Assistant environment.
* **License:** Released under the [MIT License](LICENSE).
