"""Constants for the Neural Matrix integration."""

DOMAIN = "neural_matrix"
VERSION = "6.0.10"

FRONTEND_URL_BASE = "/neural_matrix"
FRONTEND_CARD_URL = f"{FRONTEND_URL_BASE}/neural-matrix-card.js?v={VERSION}"

# Official Sphere Layout Presets (selectable per dashboard card)
LAYOUT_PRESETS = {
    "compact": {
        "shell1Radius": 1.75,
        "shell2Radius": 2.80,
        "shell3Radius": 3.45,
        "cfgRadius": 3.05,
        "crescentLength": 1.70,
        "bandWidth": 0.25,
        "weaveTilt": 1.55,
    },
    "expanded": {
        "shell1Radius": 1.90,
        "shell2Radius": 2.80,
        "shell3Radius": 4.25,
        "cfgRadius": 3.45,
        "crescentLength": 1.70,
        "bandWidth": 0.45,
        "weaveTilt": 1.55,
    },
}

# Default 3D Neural Matrix Design Preset (v6.0.0 Compact Standard)
DEFAULT_DESIGN_PARAMS = {
    "layoutMode": "crescents",
    **LAYOUT_PRESETS["compact"],
    "clusterSpread": 1.0,
    "edgeStyle": "slerp",
    "connectivity": "hyper",
    "inspectMode": "neural",
    "focusArea": "",
    "colorTheme": "neural_gold",
    "nodeStyle": "glow",
    "outerRailStyle": "double_rungs",
    "edgeOpacity": 1.10,
    "nodeSize": 1.50,
    "coreSize": 1.90,
    "rotationSpeed": 1.50,
    "pulseSpeed": 3.0,
    "coreSpread": 0.10,
    "tipSpread": 0.00,
    "trunkLen": 2.80,
    "fadeStart": 1.20,
    "fadeStrength": 1.00,
    "trunkOp": 0.42,
    "showShell0": True,
    "showShell1": True,
    "showShell2": True,
    "showShell3": True,
    "showOuterRails": True,
    "showMicroDust": False,
}

# Options keys
CONF_ENABLE_ROUTER_TRAFFIC = "enable_router_traffic"
CONF_TRAFFIC_THRESHOLD_KBS = "traffic_threshold_kbs"
CONF_INCLUDE_UNCONNECTED_DEVICES = "include_unconnected_devices"

DEFAULT_ENABLE_ROUTER_TRAFFIC = True
DEFAULT_TRAFFIC_THRESHOLD_KBS = 35.0
DEFAULT_INCLUDE_UNCONNECTED_DEVICES = True

# Entity domain classification
ACTUATOR_DOMAINS = frozenset({
    "light", "switch", "media_player", "fan", "remote", "camera", "button",
    "climate", "cover", "lock", "vacuum", "select", "number", "notify",
    "humidifier", "water_heater", "siren", "valve", "lawn_mower",
})
SENSOR_DOMAINS = frozenset({
    "binary_sensor", "event", "person", "weather", "sensor", "device_tracker", "zone",
})
HELPER_DOMAINS = frozenset({
    "input_boolean", "input_button", "input_select", "input_text", "input_number", "input_datetime",
    "counter", "timer", "sun", "calendar", "time", "schedule",
    "ai_task", "conversation", "tts", "stt", "tag", "todo", "assist_satellite",
})
EXCLUDED_DOMAINS = frozenset({"update", "persistent_notification"})
NON_GLOW_DOMAINS = frozenset({"select", "number"})

ACTIVE_STATES = frozenset({
    "on", "playing", "home", "open", "unlocked", "detected",
    "above_horizon", "active", "running", "heating", "cooling", "cleaning",
})
