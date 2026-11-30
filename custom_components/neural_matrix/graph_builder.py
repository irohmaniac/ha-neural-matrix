"""Server-side 3D Neural Matrix graph builder for Home Assistant.

Generates the 4-shell 3D Neural Matrix crescent graph on the HA server using the
default design preset so weak wall tablets / Raspberry Pi 3 clients
perform zero layout or YAML parsing work.
"""

from __future__ import annotations

from datetime import datetime, timezone
import logging
import math
from pathlib import Path
import re
from typing import Any

from homeassistant.core import HomeAssistant
from homeassistant.helpers import (
    area_registry as ar,
    device_registry as dr,
    entity_registry as er,
)
from homeassistant.util import yaml as yaml_util

from .const import (
    ACTIVE_STATES,
    ACTUATOR_DOMAINS,
    DEFAULT_DESIGN_PARAMS,
    EXCLUDED_DOMAINS,
    HELPER_DOMAINS,
    NON_GLOW_DOMAINS,
    SENSOR_DOMAINS,
)

try:
    from homeassistant.components.homeassistant.exposed_entities import (
        async_should_expose as _ha_async_should_expose,
    )
except Exception:  # noqa: BLE001
    _ha_async_should_expose = None

_LOGGER = logging.getLogger(__name__)

_ALL_TRACKED_DOMAINS = sorted(
    ACTUATOR_DOMAINS | SENSOR_DOMAINS | HELPER_DOMAINS | {"automation", "script", "scene"},
    key=len,
    reverse=True,
)
ENTITY_ID_RE = re.compile(r"\b(?:" + "|".join(_ALL_TRACKED_DOMAINS) + r")\.[a-z0-9_]+\b")


def _hash_str(text: str) -> int:
    h = 2166136261
    for ch in text:
        h ^= ord(ch)
        h = (h * 16777619) & 0xFFFFFFFF
    return h


def _mulberry32(seed: int):
    state = [seed & 0xFFFFFFFF]

    def _next() -> float:
        state[0] = (state[0] + 0x6D2B79F5) & 0xFFFFFFFF
        a = state[0]
        t = ((a ^ (a >> 15)) * (1 | a)) & 0xFFFFFFFF
        t = (t + (((t ^ (t >> 7)) * (61 | t)) & 0xFFFFFFFF)) ^ t
        t &= 0xFFFFFFFF
        return ((t ^ (t >> 14)) & 0xFFFFFFFF) / 4294967296.0

    return _next


def _spherical_to_cartesian(r: float, theta: float, phi: float) -> list[float]:
    sin_phi = math.sin(phi)
    return [
        round(r * sin_phi * math.cos(theta), 3),
        round(r * math.cos(phi), 3),
        round(r * sin_phi * math.sin(theta), 3),
    ]


def _cartesian_to_spherical(pos: list[float]) -> tuple[float, float, float, bool]:
    x, y, z = pos
    r = math.sqrt(x * x + y * y + z * z)
    if r < 0.001:
        return 0.0, 0.0, math.pi * 0.5, True
    phi = math.acos(max(-1.0, min(1.0, y / r)))
    theta = math.atan2(z, x)
    return r, theta, phi, False


def _slerp_arc_points(
    pos_a: list[float],
    pos_b: list[float],
    r_mode: str = "interp",
    fixed_r: float | None = None,
) -> list[list[float]]:
    r_a = math.sqrt(pos_a[0] ** 2 + pos_a[1] ** 2 + pos_a[2] ** 2) or 0.0001
    r_b = math.sqrt(pos_b[0] ** 2 + pos_b[1] ** 2 + pos_b[2] ** 2) or 0.0001
    u_a = (pos_a[0] / r_a, pos_a[1] / r_a, pos_a[2] / r_a)
    u_b = (pos_b[0] / r_b, pos_b[1] / r_b, pos_b[2] / r_b)

    dot = max(-1.0, min(1.0, u_a[0] * u_b[0] + u_a[1] * u_b[1] + u_a[2] * u_b[2]))
    omega = math.acos(dot)
    steps = max(3, min(20, math.ceil(omega / 0.075)))
    sin_omega = math.sin(omega)

    pts: list[list[float]] = []
    for i in range(steps + 1):
        t = i / steps
        if sin_omega < 1e-4:
            x = u_a[0] + (u_b[0] - u_a[0]) * t
            y = u_a[1] + (u_b[1] - u_a[1]) * t
            z = u_a[2] + (u_b[2] - u_a[2]) * t
            ln = math.sqrt(x * x + y * y + z * z) or 1.0
            x, y, z = x / ln, y / ln, z / ln
        else:
            w_a = math.sin((1.0 - t) * omega) / sin_omega
            w_b = math.sin(t * omega) / sin_omega
            x = u_a[0] * w_a + u_b[0] * w_b
            y = u_a[1] * w_a + u_b[1] * w_b
            z = u_a[2] * w_a + u_b[2] * w_b

        smooth_t = t * t * (3.0 - 2.0 * t)
        r = fixed_r if (r_mode == "fixed" and fixed_r is not None) else (r_a + (r_b - r_a) * smooth_t)
        pts.append([round(x * r, 3), round(y * r, 3), round(z * r, 3)])

    if r_mode != "fixed":
        pts[0] = pos_a
        pts[-1] = pos_b
    return pts


def _make_edge_path(pos_a: list[float], pos_b: list[float], kind: str) -> list[list[float]]:
    r_a, _, _, orig_a = _cartesian_to_spherical(pos_a)
    r_b, th_b, ph_b, orig_b = _cartesian_to_spherical(pos_b)

    if orig_a or kind == "core_link":
        start_r = 0.42
        pts = [
            _spherical_to_cartesian(start_r + (r_b - start_r) * (i / 4.0), th_b, ph_b)
            for i in range(5)
        ]
        pts[-1] = pos_b
        return pts

    if orig_b:
        _, th_a, ph_a, _ = _cartesian_to_spherical(pos_a)
        end_r = 0.42
        pts = [
            _spherical_to_cartesian(r_a + (end_r - r_a) * (i / 4.0), th_a, ph_a)
            for i in range(5)
        ]
        pts[0] = pos_a
        return pts

    if kind == "radial_rib":
        return _slerp_arc_points(pos_a, pos_b, "interp")

    if abs(r_a - r_b) > 0.45 and kind in ("trigger", "action", "script_call", "scene_ref"):
        track_r = min(r_a, r_b)
        pts: list[list[float]] = []
        if abs(r_a - track_r) > 0.04:
            pts.append(pos_a)
        pts.extend(_slerp_arc_points(pos_a, pos_b, "fixed", track_r))
        if abs(r_b - track_r) > 0.04:
            pts.append(pos_b)
        return pts

    return _slerp_arc_points(pos_a, pos_b, "interp")


def _make_shell_arc(r: float, th0: float, th1: float, ph0: float, ph1: float) -> list[list[float]]:
    return _slerp_arc_points(
        _spherical_to_cartesian(r, th0, ph0),
        _spherical_to_cartesian(r, th1, ph1),
        "fixed",
        r,
    )


def _fibonacci_angle(idx: int, total: int, jitter_seed: float = 0.0) -> tuple[float, float]:
    golden = math.pi * (3.0 - math.sqrt(5.0))
    y = 0.80 - ((idx + 0.5) / max(1, total)) * 1.60
    phi = math.acos(max(-0.99, min(0.99, y)))
    theta = ((idx * golden + jitter_seed) % (math.pi * 2.0) + math.pi * 2.0) % (math.pi * 2.0)
    return theta, phi


def _extract_refs(obj: Any, entity_out: set[str], device_out: set[str], ieee_out: set[str]) -> None:
    if obj is None:
        return
    if isinstance(obj, str):
        for match in ENTITY_ID_RE.finditer(obj):
            entity_out.add(match.group(0))
        return
    if isinstance(obj, list):
        for item in obj:
            _extract_refs(item, entity_out, device_out, ieee_out)
        return
    if isinstance(obj, dict):
        dev_id = obj.get("device_id")
        if isinstance(dev_id, str) and dev_id:
            device_out.add(dev_id)
        elif isinstance(dev_id, list):
            for d in dev_id:
                if isinstance(d, str) and d:
                    device_out.add(d)
        dev_ieee = obj.get("device_ieee")
        if isinstance(dev_ieee, str) and dev_ieee:
            ieee_out.add(dev_ieee.lower())
        for val in obj.values():
            _extract_refs(val, entity_out, device_out, ieee_out)


def _infer_area_from_name(name: str | None) -> str | None:
    if not name:
        return None
    idx = name.find(":")
    if 1 < idx < 24:
        return name[:idx].strip()
    return None


def _load_yaml_safe(path: Path) -> Any:
    if not path.exists():
        return None
    try:
        return yaml_util.load_yaml(str(path))
    except Exception as err:  # noqa: BLE001
        _LOGGER.debug("Could not parse %s: %s", path.name, err)
        return None


def _load_config_files(config_dir: str) -> tuple[dict[str, dict], dict[str, dict], dict[str, dict]]:
    """Read automations.yaml, scripts.yaml and scenes.yaml in executor thread."""
    base = Path(config_dir)
    automations_by_id: dict[str, dict] = {}
    raw_autos = _load_yaml_safe(base / "automations.yaml")
    if isinstance(raw_autos, list):
        for item in raw_autos:
            if isinstance(item, dict) and item.get("id"):
                automations_by_id[str(item["id"])] = item

    scripts_by_key: dict[str, dict] = {}
    raw_scripts = _load_yaml_safe(base / "scripts.yaml")
    if isinstance(raw_scripts, dict):
        for k, v in raw_scripts.items():
            if isinstance(v, dict):
                scripts_by_key[f"script.{k}"] = v

    scenes_by_id: dict[str, dict] = {}
    raw_scenes = _load_yaml_safe(base / "scenes.yaml")
    if isinstance(raw_scenes, list):
        for item in raw_scenes:
            if isinstance(item, dict) and item.get("id"):
                scenes_by_id[str(item["id"])] = item

    return automations_by_id, scripts_by_key, scenes_by_id


def _extract_light_rgb(attrs: Any) -> list[float] | None:
    """Return normalized [r, g, b] in 0..1 from light rgb_color or color_temp_kelvin."""
    if not attrs:
        return None
    rgb = attrs.get("rgb_color")
    if isinstance(rgb, (list, tuple)) and len(rgb) == 3:
        try:
            return [
                round(max(0.0, min(1.0, float(rgb[0]) / 255.0)), 3),
                round(max(0.0, min(1.0, float(rgb[1]) / 255.0)), 3),
                round(max(0.0, min(1.0, float(rgb[2]) / 255.0)), 3),
            ]
        except (TypeError, ValueError):
            pass
    kelvin = attrs.get("color_temp_kelvin")
    if kelvin is not None:
        try:
            k = max(1800.0, min(6500.0, float(kelvin)))
            t = (k - 1800.0) / (6500.0 - 1800.0)
            r = 1.0 - max(0.0, (t - 0.65) * 0.25)
            g = 0.52 + 0.46 * min(1.0, t * 1.2)
            b = 0.16 + 0.84 * (t ** 1.15)
            return [round(r, 3), round(g, 3), round(b, 3)]
        except (TypeError, ValueError):
            pass
    return None


def _is_exposed_to_assist(hass: HomeAssistant, entity_id: str, domain: str) -> bool:
    """Check whether entity is exposed to Assist conversation agent."""
    if _ha_async_should_expose is not None:
        try:
            return bool(_ha_async_should_expose(hass, "conversation", entity_id))
        except Exception:  # noqa: BLE001
            pass
    return domain in ("light", "media_player", "fan", "climate", "cover", "lock", "scene")


async def async_build_graph(
    hass: HomeAssistant,
    include_unconnected_devices: bool = True,
    params: dict[str, Any] | None = None,
) -> tuple[dict[str, Any], dict[str, Any]]:
    """Snapshot HA registries on the event loop, then compute the 3D graph in an executor thread."""
    area_reg = ar.async_get(hass)
    dev_reg = dr.async_get(hass)
    ent_reg = er.async_get(hass)

    area_by_id: dict[str, str] = {a.id: a.name for a in area_reg.async_list_areas()}
    device_area_by_id: dict[str, str] = {}
    device_labels_by_id: dict[str, set[str]] = {}
    via_device_by_id: dict[str, str] = {}
    ieee_to_device_id: dict[str, str] = {}

    for dev in dev_reg.devices.values():
        if dev.area_id and dev.area_id in area_by_id:
            device_area_by_id[dev.id] = area_by_id[dev.area_id]
        if getattr(dev, "labels", None):
            device_labels_by_id[dev.id] = set(dev.labels)
        if getattr(dev, "via_device_id", None):
            via_device_by_id[dev.id] = dev.via_device_id
        for ident in dev.identifiers:
            if (
                isinstance(ident, tuple)
                and len(ident) >= 2
                and ident[0] == "zha"
                and isinstance(ident[1], str)
            ):
                ieee_to_device_id[ident[1].lower()] = dev.id

    # Collect lightweight entity metadata (avoid copying heavy state attributes dicts)
    all_entities: dict[str, dict[str, Any]] = {}
    device_to_primary_sensor: dict[str, str] = {}
    device_to_any_entity: dict[str, str] = {}

    for re_ent in ent_reg.entities.values():
        if re_ent.disabled_by is not None:
            continue
        eid = re_ent.entity_id
        domain = eid.split(".", 1)[0]
        if domain in EXCLUDED_DOMAINS:
            continue
        ent_labels = set(getattr(re_ent, "labels", None) or ())
        if re_ent.device_id and re_ent.device_id in device_labels_by_id:
            ent_labels |= device_labels_by_id[re_ent.device_id]
        _raw_cat = re_ent.entity_category
        _cat_str = (getattr(_raw_cat, "value", str(_raw_cat)) if _raw_cat else "").lower()
        all_entities[eid] = {
            "entity_id": eid,
            "domain": domain,
            "state": "unknown",
            "friendly_name": re_ent.name or re_ent.original_name or eid,
            "device_class": re_ent.device_class or re_ent.original_device_class or "",
            "area_id": re_ent.area_id,
            "device_id": re_ent.device_id,
            "unique_id": re_ent.unique_id,
            "platform": str(getattr(re_ent, "platform", "") or "").lower(),
            "entity_category": _cat_str,
            "labels": sorted(ent_labels),
        }
        if re_ent.device_id:
            device_to_any_entity.setdefault(re_ent.device_id, eid)
            if domain == "event" or (
                domain == "binary_sensor" and re_ent.device_id not in device_to_primary_sensor
            ):
                device_to_primary_sensor[re_ent.device_id] = eid

    for st in hass.states.async_all():
        eid = st.entity_id
        domain = st.domain
        if domain in EXCLUDED_DOMAINS:
            continue
        attrs = st.attributes
        prev = all_entities.get(eid, {})
        ent_dict: dict[str, Any] = {
            **prev,
            "entity_id": eid,
            "domain": domain,
            "state": st.state,
            "friendly_name": attrs.get("friendly_name") or prev.get("friendly_name") or eid,
            "device_class": attrs.get("device_class") or prev.get("device_class") or "",
        }
        if domain == "automation":
            ent_dict["auto_id"] = str(attrs.get("id") or prev.get("unique_id") or "")
        elif domain == "scene":
            ent_dict["scene_id"] = str(attrs.get("id") or prev.get("unique_id") or "")
            if isinstance(attrs.get("entity_id"), list):
                ent_dict["scene_entities"] = list(attrs["entity_id"])
        else:
            if isinstance(attrs.get("entity_id"), list) and attrs["entity_id"]:
                ent_dict["group_members"] = [str(x) for x in attrs["entity_id"] if isinstance(x, str)]
            if domain == "person":
                ptargets: list[str] = []
                if isinstance(attrs.get("device_trackers"), list):
                    ptargets.extend(str(x) for x in attrs["device_trackers"] if isinstance(x, str))
                if isinstance(attrs.get("in_zones"), list):
                    ptargets.extend(str(x) for x in attrs["in_zones"] if isinstance(x, str))
                if ptargets:
                    ent_dict["person_targets"] = ptargets
            if domain == "light" and str(st.state).lower() == "on":
                rgb = _extract_light_rgb(attrs)
                if rgb is not None:
                    ent_dict["rgb"] = rgb
        all_entities[eid] = ent_dict

    exposed_eids: set[str] = set()
    expose_candidate_domains = ACTUATOR_DOMAINS | SENSOR_DOMAINS | {"script", "scene"}
    for eid, ent in all_entities.items():
        dom = ent["domain"]
        if dom in expose_candidate_domains and _is_exposed_to_assist(hass, eid, dom):
            exposed_eids.add(eid)

    return await hass.async_add_executor_job(
        _build_graph_sync,
        hass.config.config_dir,
        include_unconnected_devices,
        params,
        area_by_id,
        device_area_by_id,
        via_device_by_id,
        ieee_to_device_id,
        all_entities,
        device_to_primary_sensor,
        device_to_any_entity,
        exposed_eids,
    )


def _build_graph_sync(
    config_dir: str,
    include_unconnected_devices: bool,
    params: dict[str, Any] | None,
    area_by_id: dict[str, str],
    device_area_by_id: dict[str, str],
    via_device_by_id: dict[str, str],
    ieee_to_device_id: dict[str, str],
    all_entities: dict[str, dict[str, Any]],
    device_to_primary_sensor: dict[str, str],
    device_to_any_entity: dict[str, str],
    exposed_eids: set[str],
) -> tuple[dict[str, Any], dict[str, Any]]:
    """Compute the full 3D graph and SLERP curves off the asyncio event loop."""
    p = {**DEFAULT_DESIGN_PARAMS, **(params or {})}
    s1_base = float(p["shell1Radius"])
    s2_base = float(p["shell2Radius"])
    s3_max = float(p["shell3Radius"])
    cfg_radius = float(p.get("cfgRadius", 3.05))
    crescent_len = float(p["crescentLength"])
    band_width = float(p["bandWidth"])
    weave_tilt = float(p["weaveTilt"])
    connectivity = str(p["connectivity"])

    automations_by_id, scripts_by_key, scenes_by_id = _load_config_files(config_dir)

    # Resolve automation configs (from automations.yaml via unique_id/id attribute)
    auto_configs: dict[str, dict[str, Any]] = {}
    for eid, ent in all_entities.items():
        if ent["domain"] != "automation":
            continue
        auto_id = str(ent.get("auto_id") or ent.get("unique_id") or "")
        if auto_id and auto_id in automations_by_id:
            auto_configs[eid] = automations_by_id[auto_id]

    def _resolve_entity_base_cluster(ent: dict[str, Any]) -> str:
        d = ent["domain"]
        area_name = None
        if ent.get("area_id") and ent["area_id"] in area_by_id:
            area_name = area_by_id[ent["area_id"]]
        elif ent.get("device_id") and ent["device_id"] in device_area_by_id:
            area_name = device_area_by_id[ent["device_id"]]
        if area_name:
            return area_name
        inferred = _infer_area_from_name(ent.get("friendly_name"))
        if inferred:
            return inferred
        if d in ("device_tracker", "person", "zone"):
            return "Präsenz"
        if d in ("weather", "calendar"):
            return "Umwelt"
        return "System"

    all_list = list(all_entities.values())

    # Assign one unified base cluster per physical device_id so entities of the same device
    # (e.g. Pixel 9 Pro notify + charger sensor + tracker) are NEVER split across different crescents!
    device_cluster_by_id: dict[str, str] = {}
    for ent in all_list:
        did = ent.get("device_id")
        if not did:
            continue
        c = _resolve_entity_base_cluster(ent)
        prev_c = device_cluster_by_id.get(did)
        if prev_c is None or (prev_c == "System" and c != "System"):
            device_cluster_by_id[did] = c

    # Place unassigned HA group entities (e.g. helper light groups) in the majority area of their members
    # instead of dumping them into "System" and stretching long cross-sphere arcs to their own room!
    group_cluster_by_eid: dict[str, str] = {}
    for ent in all_list:
        members = ent.get("group_members")
        if not members or ent.get("area_id") in area_by_id:
            continue
        did = ent.get("device_id")
        if did and did in device_area_by_id:
            continue
        m_counts: dict[str, int] = {}
        for mid in members:
            m_ent = all_entities.get(mid)
            if not m_ent:
                continue
            mc = device_cluster_by_id.get(m_ent.get("device_id") or "") or _resolve_entity_base_cluster(m_ent)
            if mc and mc != "System":
                m_counts[mc] = m_counts.get(mc, 0) + 1
        if m_counts:
            group_cluster_by_eid[ent["entity_id"]] = max(m_counts.items(), key=lambda kv: kv[1])[0]

    def resolve_cluster(ent: dict[str, Any]) -> str:
        eid = ent["entity_id"]
        if eid in group_cluster_by_eid:
            return group_cluster_by_eid[eid]
        did = ent.get("device_id")
        if did and did in device_cluster_by_id:
            return device_cluster_by_id[did]
        return _resolve_entity_base_cluster(ent)

    cluster_counts: dict[str, int] = {}
    for ent in all_list:
        c = resolve_cluster(ent)
        cluster_counts[c] = cluster_counts.get(c, 0) + 1

    # Generically split any very large cluster (>25% of entities) into sub-clusters by device_id
    # (never by domain!) so every physical device stays tightly together on one crescent.
    total_count = max(1, len(all_list))
    large_clusters = {c for c, cnt in cluster_counts.items() if cnt > total_count * 0.25 and cnt > 40}

    def resolve_balanced_cluster(ent: dict[str, Any]) -> str:
        base = resolve_cluster(ent)
        if base in large_clusters:
            key = str(ent.get("device_id") or ent["entity_id"])
            if (_hash_str(key) & 1) == 1:
                return f"{base} (2)"
        return base

    cluster_counts_bal: dict[str, int] = {}
    for ent in all_list:
        c = resolve_balanced_cluster(ent)
        cluster_counts_bal[c] = cluster_counts_bal.get(c, 0) + 1
    cluster_list = sorted(cluster_counts_bal.keys())

    orient_angles = [0.22, -0.58, 0.92, -0.25, 0.62, -0.95, 0.35, -0.72, 1.15, -0.42]
    cluster_crescents: dict[str, dict[str, Any]] = {}
    for idx, name in enumerate(cluster_list):
        th, ph = _fibonacci_angle(idx, len(cluster_list), 0.45)
        cnt = cluster_counts_bal[name]
        arc_span = min(1.85, max(1.05, 0.85 + math.sqrt(cnt) * 0.12)) * crescent_len
        orient = orient_angles[idx % len(orient_angles)] * weave_tilt
        cluster_crescents[name] = {
            "name": name,
            "theta": th,
            "phi": max(0.26, min(math.pi - 0.26, ph)),
            "arcSpan": arc_span,
            "bandHeight": band_width,
            "orient": orient,
        }

    def crescent_angle(cluster_name: str, u: float, v: float) -> tuple[float, float]:
        c = cluster_crescents.get(cluster_name)
        if not c:
            return 0.0, math.pi * 0.5
        taper = math.cos(u * math.pi * 0.82)
        local_long = u * c["arcSpan"]
        local_lat = v * c["bandHeight"] * (0.45 + 0.55 * taper)
        cos_o = math.cos(c["orient"])
        sin_o = math.sin(c["orient"])
        d_th = local_long * cos_o - local_lat * sin_o
        d_ph = local_long * sin_o + local_lat * cos_o
        return c["theta"] + d_th, max(0.20, min(math.pi - 0.20, c["phi"] + d_ph))

    def pick_crescent_angle(cluster_name: str, seed_str: str) -> tuple[float, float]:
        rng = _mulberry32(_hash_str(seed_str))
        return crescent_angle(cluster_name, rng() - 0.5, (rng() + rng() - 1.0) * 0.5)

    nodes: list[dict[str, Any]] = []
    node_by_id: dict[str, dict[str, Any]] = {}
    edges: list[dict[str, Any]] = []
    edge_dedup: set[str] = set()

    def add_node(node: dict[str, Any]) -> dict[str, Any]:
        nid = node["id"]
        if nid in node_by_id:
            return node_by_id[nid]
        nodes.append(node)
        node_by_id[nid] = node
        return node

    def add_edge(
        from_id: str,
        to_id: str,
        kind: str,
        custom_pts: list[list[float]] | None = None,
    ) -> dict[str, Any] | None:
        if not from_id or not to_id or from_id == to_id:
            return None
        if from_id not in node_by_id or to_id not in node_by_id:
            return None
        key = f"{from_id}->{to_id}:{kind}"
        if key in edge_dedup:
            return None
        edge_dedup.add(key)
        a = node_by_id[from_id]
        b = node_by_id[to_id]
        edge = {
            "id": f"e_{len(edges)}",
            "from": from_id,
            "to": to_id,
            "kind": kind,
            "shellFrom": a["shell"],
            "shellTo": b["shell"],
            "area": a["area"] if a["area"] != "Core" else b["area"],
            "points": custom_pts if custom_pts is not None else _make_edge_path(a["pos"], b["pos"], kind),
        }
        edges.append(edge)
        return edge

    # =========================================================================
    # SHELL 0: CORE & GLOBAL HELPERS
    # =========================================================================
    add_node({
        "id": "core.neural_matrix",
        "type": "core",
        "domain": "core",
        "shell": 0,
        "pos": [0.0, 0.0, 0.0],
        "area": "Core",
        "entity_id": "core.neural_matrix",
        "label": "Home Assistant Core",
        "active": True,
        "exposed_to_assist": False,
    })

    helper_entities = [e for e in all_list if e["domain"] in HELPER_DOMAINS]
    sun_state = (all_entities.get("sun.sun") or {}).get("state", "above_horizon")
    helper_max_r = min(s1_base - 0.38, 1.15)

    for idx, ent in enumerate(helper_entities):
        eid = ent["entity_id"]
        area = resolve_balanced_cluster(ent)
        if eid == "sun.sun":
            r = max(0.82, helper_max_r)
            th = 0.72
            ph = 0.62 if sun_state == "above_horizon" else math.pi - 0.62
        else:
            r = max(0.68, helper_max_r - 0.22) + (idx % 3) * 0.09
            th, ph = _fibonacci_angle(idx, max(1, len(helper_entities)), 0.7)

        add_node({
            "id": eid,
            "type": "sun" if eid == "sun.sun" else "helper",
            "domain": ent["domain"],
            "shell": 0,
            "pos": _spherical_to_cartesian(r, th, ph),
            "area": area,
            "entity_id": eid,
            "label": ent["friendly_name"],
            "active": str(ent.get("state", "")).lower() in ACTIVE_STATES,
            "exposed_to_assist": False,
        })
        add_edge("core.neural_matrix", eid, "core_link")

    # Room Crescent Hubs on Shell 1 & Shell 2
    area_s1_hubs: dict[str, str] = {}
    area_s2_hubs: dict[str, str] = {}
    for name in cluster_list:
        c = cluster_crescents[name]
        slug = re.sub(r"[^a-z0-9]+", "_", name.lower())
        h1_id = f"area.s1.{slug}"
        h2_id = f"area.s2.{slug}"

        add_node({
            "id": h1_id,
            "type": "area",
            "domain": "area",
            "shell": 1,
            "pos": _spherical_to_cartesian(s1_base, c["theta"], c["phi"]),
            "area": name,
            "entity_id": h1_id,
            "label": f"{name} (Logik)",
            "active": True,
            "exposed_to_assist": False,
        })
        add_node({
            "id": h2_id,
            "type": "area",
            "domain": "area",
            "shell": 2,
            "pos": _spherical_to_cartesian(s2_base + 0.07, c["theta"], c["phi"]),
            "area": name,
            "entity_id": h2_id,
            "label": f"{name} (Sensoren)",
            "active": True,
            "exposed_to_assist": False,
        })
        area_s1_hubs[name] = h1_id
        area_s2_hubs[name] = h2_id
        add_edge("core.neural_matrix", h1_id, "core_link")
        add_edge(h1_id, h2_id, "radial_rib")

    # =========================================================================
    # SHELL 2: SENSORS, SWITCH EVENTS, BEACONS, WEATHER, NETWORK TRACKERS
    # =========================================================================
    sensor_entities = [e for e in all_list if e["domain"] in SENSOR_DOMAINS]
    sensors_by_cluster: dict[str, list[dict]] = {}
    for ent in sensor_entities:
        sensors_by_cluster.setdefault(resolve_balanced_cluster(ent), []).append(ent)

    shell2_by_cluster: dict[str, list[dict]] = {}
    router_traffic_nodes: list[str] = []
    router_traffic_paths: dict[str, list[str]] = {}

    for cluster, lst in sensors_by_cluster.items():
        lst.sort(key=lambda x: (str(x.get("device_id") or x["entity_id"]), x["entity_id"]))
        placed: list[dict] = []
        lanes: list[list[dict]] = [[], [], []]

        for idx, ent in enumerate(lst):
            eid = ent["entity_id"]
            lane_idx = idx % 3
            u = 0.0 if len(lst) == 1 else (idx / (len(lst) - 1)) - 0.5
            v = (lane_idx - 1) * 0.30
            th, ph = crescent_angle(cluster, u, v)
            r = s2_base + lane_idx * 0.07
            dom = ent["domain"]
            ent_cat = ent.get("entity_category") or ""
            is_cfg_diag = ent_cat in ("config", "diagnostic")
            is_active = (not is_cfg_diag) and (str(ent.get("state", "")).lower() in ACTIVE_STATES)
            is_beacon = dom == "device_tracker" and (
                "ibeacon" in eid or "ble" in eid or "beacon" in eid
            )
            if ent.get("device_class") == "data_rate":
                low_eid = eid.lower()
                if not any(skip in low_eid for skip in ("max", "link", "limit", "nominal")):
                    router_traffic_nodes.append(eid)
                    hub2_id = area_s2_hubs.get(cluster)
                    hub1_id = area_s1_hubs.get(cluster)
                    if hub2_id and hub1_id:
                        router_traffic_paths[eid] = [eid, hub2_id, hub1_id, "core.neural_matrix"]

            node = add_node({
                "id": eid,
                "type": "beacon" if is_beacon else "sensor",
                "domain": dom,
                "shell": 2,
                "pos": _spherical_to_cartesian(r, th, ph),
                "area": cluster,
                "entity_id": eid,
                "label": ent["friendly_name"],
                "active": is_active,
                "exposed_to_assist": eid in exposed_eids,
                "_th": th,
                "_ph": ph,
                "_u": u,
                "_r": r,
                "_device_id": ent.get("device_id"),
            })
            placed.append(node)
            lanes[lane_idx].append(node)

        shell2_by_cluster[cluster] = placed
        hub2 = area_s2_hubs.get(cluster)
        if hub2 and placed:
            add_edge(hub2, placed[len(placed) // 2]["id"], "shell2_track")
            for rn in router_traffic_nodes:
                if rn in router_traffic_paths and router_traffic_paths[rn][1] == hub2:
                    add_edge(rn, hub2, "shell2_track")
        if connectivity != "minimal":
            for lane in lanes:
                for i in range(len(lane) - 1):
                    a, b = lane[i], lane[i + 1]
                    add_edge(
                        a["id"],
                        b["id"],
                        "shell2_track",
                        _make_shell_arc(a["_r"], a["_th"], b["_th"], a["_ph"], b["_ph"]),
                    )

    # =========================================================================
    # SHELL 3: OUTER DEVICES / ACTUATORS ON STEPPED CRESCENT LEDGES
    # =========================================================================
    referenced_eids: set[str] = set()
    if not include_unconnected_devices:
        tmp_dev: set[str] = set()
        tmp_ieee: set[str] = set()
        for cfg in auto_configs.values():
            _extract_refs(cfg, referenced_eids, tmp_dev, tmp_ieee)
        for cfg in scripts_by_key.values():
            _extract_refs(cfg, referenced_eids, tmp_dev, tmp_ieee)
        for cfg in scenes_by_id.values():
            _extract_refs(cfg, referenced_eids, tmp_dev, tmp_ieee)

    actuator_entities = [
        e
        for e in all_list
        if e["domain"] in ACTUATOR_DOMAINS
        and (include_unconnected_devices or e["entity_id"] in referenced_eids)
    ]
    actuators_by_cluster: dict[str, list[dict]] = {}
    for ent in actuator_entities:
        actuators_by_cluster.setdefault(resolve_balanced_cluster(ent), []).append(ent)

    s3_min = max(s2_base + 0.42, s3_max - 0.64)
    tier_radii = [s3_min, (s3_min + s3_max) * 0.5, s3_max]
    outer_crescents: list[dict[str, Any]] = []

    for cluster, lst in actuators_by_cluster.items():
        if not lst:
            continue
        lst.sort(key=lambda x: str(x.get("device_id") or x["entity_id"]))
        num_tiers = 3 if len(lst) >= 15 else (2 if len(lst) >= 5 else 1)
        buckets: list[list[dict]] = [[] for _ in range(num_tiers)]
        for i, ent in enumerate(lst):
            if num_tiers == 3:
                tier = 0 if (i % 6) < 3 else (1 if (i % 6) < 5 else 2)
            elif num_tiers == 2:
                tier = 0 if (i % 3) < 2 else 1
            else:
                tier = 0
            buckets[tier].append(ent)

        cluster_sensors = shell2_by_cluster.get(cluster, [])

        for tier_idx, bucket in enumerate(buckets):
            if not bucket:
                continue
            r_tier = tier_radii[tier_idx]
            u_scale = 0.96 if tier_idx == 0 else (0.72 if tier_idx == 1 else 0.48)
            v_offset = (tier_idx - (num_tiers - 1) / 2.0) * 0.22

            tier_nodes: list[dict] = []
            for idx, ent in enumerate(bucket):
                eid = ent["entity_id"]
                dom = ent["domain"]
                ent_cat = ent.get("entity_category") or ""
                is_cfg_diag = ent_cat in ("config", "diagnostic")
                no_glow = is_cfg_diag or (dom in NON_GLOW_DOMAINS)
                is_active = (not no_glow) and (str(ent.get("state", "")).lower() in ACTIVE_STATES)
                u = (0.0 if len(bucket) == 1 else (idx / (len(bucket) - 1)) - 0.5) * u_scale
                th, ph = crescent_angle(cluster, u, v_offset)
                dev_node = add_node({
                    "id": eid,
                    "type": "device",
                    "domain": dom,
                    "shell": 3,
                    "pos": _spherical_to_cartesian(r_tier, th, ph),
                    "area": cluster,
                    "entity_id": eid,
                    "label": ent["friendly_name"],
                    "active": is_active,
                    "exposed_to_assist": eid in exposed_eids,
                    "_th": th,
                    "_ph": ph,
                    "_u": u,
                    "_r": r_tier,
                    "_device_id": ent.get("device_id"),
                })
                tier_nodes.append(dev_node)

            if connectivity != "minimal":
                for i in range(len(tier_nodes) - 1):
                    a, b = tier_nodes[i], tier_nodes[i + 1]
                    add_edge(
                        a["id"],
                        b["id"],
                        "shell3_bracket",
                        _make_shell_arc(r_tier, a["_th"], b["_th"], a["_ph"], b["_ph"]),
                    )

            step_stride = max(1, len(tier_nodes) // 4)
            for i in range(0, len(tier_nodes), step_stride):
                dn = tier_nodes[i]
                anchor_id = f"s2.step.{cluster}.{tier_idx}.{i}"
                anchor_pos = _spherical_to_cartesian(s2_base + 0.12, dn["_th"], dn["_ph"])
                add_node({
                    "id": anchor_id,
                    "type": "rib_anchor",
                    "domain": "rib_anchor",
                    "shell": 2,
                    "pos": anchor_pos,
                    "area": cluster,
                    "entity_id": anchor_id,
                    "label": f"{cluster} Stufe",
                    "active": False,
                    "exposed_to_assist": False,
                })
                add_edge(anchor_id, dn["id"], "radial_rib", [anchor_pos, dn["pos"]])
                if cluster_sensors:
                    nearest_idx = min(
                        len(cluster_sensors) - 1,
                        max(0, int((dn["_u"] + 0.5) * len(cluster_sensors))),
                    )
                    add_edge(cluster_sensors[nearest_idx]["id"], anchor_id, "shell2_track")
                else:
                    hub2 = area_s2_hubs.get(cluster)
                    if hub2:
                        add_edge(hub2, anchor_id, "shell2_track")

            if len(tier_nodes) >= 2:
                spine_steps = 20
                smooth_spine = []
                for s in range(spine_steps + 1):
                    u_s = ((s / spine_steps) - 0.5) * u_scale
                    th_s, ph_s = crescent_angle(cluster, u_s, v_offset)
                    smooth_spine.append({"theta": round(th_s, 3), "phi": round(ph_s, 3)})
                outer_crescents.append({
                    "area": cluster,
                    "rStart": round(s2_base + 0.12, 3),
                    "rEnd": round(r_tier, 3),
                    "points": smooth_spine,
                })

    # Full Co-device links (ALL entities of the same physical device_id -> primary entity)
    by_phys_dev: dict[str, list[dict]] = {}
    primary_by_dev: dict[str, str] = {}
    for n in nodes:
        did = n.get("_device_id")
        if did and n["id"] == n.get("entity_id"):
            by_phys_dev.setdefault(did, []).append(n)
    for did, dev_nodes in by_phys_dev.items():
        dev_nodes.sort(
            key=lambda x: (
                1 if (all_entities.get(x["id"], {}).get("entity_category") in ("config", "diagnostic")) else 0,
                -(x.get("shell") or 0),
                x["id"],
            )
        )
        hub_n = dev_nodes[0]
        primary_by_dev[did] = hub_n["id"]
        for other_n in dev_nodes[1:]:
            add_edge(hub_n["id"], other_n["id"], "device_mesh")

    # Note: via_device_id hub hierarchies (Hue Bridge, ZHA Coordinator, FRITZ!Box) are already
    # cleanly bundled by the conical hub trunks in the frontend (avoiding cross-sphere spiderwebs).

    # Real HA Groups -> member entities (light groups like Kochbereich, media_player groups, etc.)
    group_members_index: dict[str, list[str]] = {}
    for ent in all_list:
        eid = ent["entity_id"]
        if eid not in node_by_id:
            continue
        members = ent.get("group_members")
        if members:
            valid_m = [m for m in members if m in node_by_id and m != eid]
            if valid_m:
                group_members_index[eid] = valid_m
                for m in valid_m:
                    add_edge(eid, m, "action")
        ptargets = ent.get("person_targets")
        if ptargets:
            for tid in ptargets:
                if tid in node_by_id and tid != eid:
                    add_edge(eid, tid, "trigger")
        if ent.get("platform") == "waze_travel_time":
            for z_eid in ("zone.navigation_start", "zone.navigation_ziel"):
                if z_eid in node_by_id:
                    add_edge(eid, z_eid, "shared_ref")

    # =========================================================================
    # SHELL 1: SCRIPTS, SCENES & FULL AUTOMATION TREES (with device_id + zha_event switch wiring!)
    # =========================================================================
    for ent in all_list:
        dom = ent["domain"]
        if dom not in ("script", "scene"):
            continue
        eid = ent["entity_id"]
        cluster = resolve_balanced_cluster(ent)
        th, ph = pick_crescent_angle(cluster, eid)
        r = s1_base + (0.36 if dom == "script" else 0.52)
        add_node({
            "id": eid,
            "type": dom,
            "domain": dom,
            "shell": 1,
            "pos": _spherical_to_cartesian(r, th, ph),
            "area": cluster,
            "entity_id": eid,
            "label": ent["friendly_name"],
            "active": False,
            "exposed_to_assist": eid in exposed_eids,
        })

    # Wire Scripts & Scenes to their real target entities from scripts.yaml / scenes.yaml
    for script_eid, scfg in scripts_by_key.items():
        if script_eid not in node_by_id:
            continue
        e_refs: set[str] = set()
        d_refs: set[str] = set()
        i_refs: set[str] = set()
        _extract_refs(scfg, e_refs, d_refs, i_refs)
        for target_eid in e_refs:
            if target_eid in node_by_id:
                add_edge(script_eid, target_eid, "script_call")

    for ent in all_list:
        if ent["domain"] != "scene":
            continue
        eid = ent["entity_id"]
        scene_id = str(ent.get("scene_id") or ent.get("unique_id") or "")
        scfg = scenes_by_id.get(scene_id)
        if scfg and isinstance(scfg.get("entities"), dict):
            for target_eid in scfg["entities"]:
                if target_eid in node_by_id:
                    add_edge(eid, target_eid, "scene_ref")
        elif isinstance(ent.get("scene_entities"), list):
            for target_eid in ent["scene_entities"]:
                if target_eid in node_by_id:
                    add_edge(eid, target_eid, "scene_ref")

    # Helper to resolve device_id / device_ieee (Hue / Aqara switches!) to their real Shell-2 node
    def resolve_switch_nodes(dev_ids: set[str], ieees: set[str]) -> list[str]:
        out: list[str] = []
        resolved_devs = set(dev_ids)
        for ieee in ieees:
            if ieee in ieee_to_device_id:
                resolved_devs.add(ieee_to_device_id[ieee])
        for did in resolved_devs:
            nid = device_to_primary_sensor.get(did) or device_to_any_entity.get(did)
            if nid and nid in node_by_id:
                out.append(nid)
        return out

    # Runtime index for live_events.py (fast O(1) lookups on live HA events!)
    automation_index: dict[str, dict[str, Any]] = {}
    switch_to_automations: dict[str, list[str]] = {}

    auto_entities = [e for e in all_list if e["domain"] == "automation"]
    for auto_idx, ent in enumerate(auto_entities):
        eid = ent["entity_id"]
        cluster = resolve_balanced_cluster(ent)
        th, ph = pick_crescent_angle(cluster, eid)
        cfg = auto_configs.get(eid) or {}
        base_r = s1_base + (auto_idx % 3) * 0.12

        add_node({
            "id": eid,
            "type": "automation",
            "domain": "automation",
            "shell": 1,
            "pos": _spherical_to_cartesian(base_r, th, ph),
            "area": cluster,
            "entity_id": eid,
            "label": cfg.get("alias") or ent["friendly_name"],
            "active": ent.get("state") == "on",
            "exposed_to_assist": False,
        })

        hub1 = area_s1_hubs.get(cluster)
        if hub1:
            add_edge(hub1, eid, "condition")

        def _as_list(val: Any) -> list:
            if not val:
                return []
            return val if isinstance(val, list) else [val]

        triggers = _as_list(cfg.get("triggers") or cfg.get("trigger"))
        conditions = _as_list(cfg.get("conditions") or cfg.get("condition"))
        actions = _as_list(cfg.get("actions") or cfg.get("action"))

        trigger_nodes: list[str] = []
        condition_nodes: list[str] = []
        action_nodes: list[str] = []
        target_entities: list[str] = []
        trigger_sources: list[str] = []
        sub_counter = [0]

        for ti, trig in enumerate(triggers):
            if not isinstance(trig, dict):
                continue
            tid = f"{eid}::trig_{ti}"
            spread = (ti - (len(triggers) - 1) / 2.0) * 0.045
            t_pos = _spherical_to_cartesian(
                base_r + 0.24,
                th + spread,
                max(0.22, min(math.pi - 0.22, ph - 0.04)),
            )
            add_node({
                "id": tid,
                "type": "trigger",
                "domain": "trigger",
                "shell": 1,
                "pos": t_pos,
                "area": cluster,
                "entity_id": eid,
                "label": str(trig.get("id") or trig.get("trigger") or trig.get("platform") or f"Trigger {ti + 1}"),
                "active": False,
                "exposed_to_assist": False,
            })
            add_edge(tid, eid, "trigger")
            trigger_nodes.append(tid)

            e_refs: set[str] = set()
            d_refs: set[str] = set()
            i_refs: set[str] = set()
            _extract_refs(trig, e_refs, d_refs, i_refs)
            for ref_id in e_refs:
                if ref_id in node_by_id:
                    add_edge(ref_id, tid, "trigger")
                    trigger_sources.append(ref_id)
            for sw_node in resolve_switch_nodes(d_refs, i_refs):
                add_edge(sw_node, tid, "trigger")
                trigger_sources.append(sw_node)
                switch_to_automations.setdefault(sw_node, []).append(eid)

        def walk_conditions(cond_list: list, parent_id: str, depth: int) -> str:
            last_id = parent_id
            for cond in cond_list:
                if not isinstance(cond, dict):
                    continue
                idx_c = sub_counter[0]
                sub_counter[0] += 1
                cid = f"{eid}::cond_{idx_c}"
                c_pos = _spherical_to_cartesian(
                    base_r + 0.07 + depth * 0.08,
                    th + 0.05 * (depth + 1) + (idx_c % 3) * 0.02,
                    max(0.22, min(math.pi - 0.22, ph + (1 if idx_c % 2 else -1) * (0.032 + depth * 0.015))),
                )
                add_node({
                    "id": cid,
                    "type": "condition",
                    "domain": "condition",
                    "shell": 1,
                    "pos": c_pos,
                    "area": cluster,
                    "entity_id": eid,
                    "label": str(cond.get("alias") or cond.get("condition") or "Condition"),
                    "active": False,
                    "exposed_to_assist": False,
                })
                add_edge(last_id, cid, "condition")
                condition_nodes.append(cid)

                if connectivity != "minimal":
                    e_r, d_r, i_r = set(), set(), set()
                    _extract_refs(cond, e_r, d_r, i_r)
                    for ref_id in e_r:
                        if ref_id in node_by_id:
                            add_edge(ref_id, cid, "shared_ref")

                nested = _as_list(cond.get("conditions"))
                if nested and depth < 4:
                    walk_conditions(nested, cid, depth + 1)
                last_id = cid
            return last_id

        after_conds = walk_conditions(conditions, eid, 0)

        def walk_actions(act_list: list, parent_id: str, depth: int, b_idx: int) -> None:
            cur_parent = parent_id
            for act in act_list:
                if not isinstance(act, dict):
                    continue
                if isinstance(act.get("choose"), list):
                    choices = act["choose"]
                    for ci, ch in enumerate(choices):
                        if not isinstance(ch, dict):
                            continue
                        idx_b = sub_counter[0]
                        sub_counter[0] += 1
                        bid = f"{eid}::branch_{idx_b}"
                        b_pos = _spherical_to_cartesian(
                            min(s1_base + 0.58, base_r + 0.16 + depth * 0.10),
                            th + 0.07 + ci * 0.05,
                            max(0.22, min(math.pi - 0.22, ph + (ci - len(choices) / 2.0) * 0.04)),
                        )
                        add_node({
                            "id": bid,
                            "type": "branch",
                            "domain": "branch",
                            "shell": 1,
                            "pos": b_pos,
                            "area": cluster,
                            "entity_id": eid,
                            "label": str(ch.get("alias") or f"Branch {ci + 1}"),
                            "active": False,
                            "exposed_to_assist": False,
                        })
                        add_edge(cur_parent, bid, "branch")
                        ch_conds = _as_list(ch.get("conditions"))
                        b_parent = walk_conditions(ch_conds, bid, depth + 1) if (ch_conds and depth < 3) else bid
                        walk_actions(_as_list(ch.get("sequence")), b_parent, depth + 1, ci)
                    if act.get("default"):
                        walk_actions(_as_list(act.get("default")), cur_parent, depth + 1, 9)
                    continue

                if act.get("if"):
                    idx_b = sub_counter[0]
                    sub_counter[0] += 1
                    bid = f"{eid}::if_{idx_b}"
                    b_pos = _spherical_to_cartesian(
                        min(s1_base + 0.58, base_r + 0.15 + depth * 0.09),
                        th + 0.065 + b_idx * 0.045,
                        max(0.22, min(math.pi - 0.22, ph + 0.04)),
                    )
                    add_node({
                        "id": bid,
                        "type": "condition",
                        "domain": "condition",
                        "shell": 1,
                        "pos": b_pos,
                        "area": cluster,
                        "entity_id": eid,
                        "label": str(act.get("alias") or "If"),
                        "active": False,
                        "exposed_to_assist": False,
                    })
                    add_edge(cur_parent, bid, "condition")
                    if act.get("then"):
                        walk_actions(_as_list(act.get("then")), bid, depth + 1, b_idx)
                    if act.get("else"):
                        walk_actions(_as_list(act.get("else")), bid, depth + 1, b_idx + 1)
                    continue

                if isinstance(act.get("parallel"), list):
                    for pi, p_item in enumerate(act["parallel"]):
                        seq = p_item.get("sequence") if isinstance(p_item, dict) else p_item
                        walk_actions(_as_list(seq), cur_parent, depth + 1, pi)
                    continue

                if isinstance(act.get("repeat"), dict) and act["repeat"].get("sequence"):
                    walk_actions(_as_list(act["repeat"]["sequence"]), cur_parent, depth + 1, b_idx)
                    continue

                e_r, d_r, i_r = set(), set(), set()
                _extract_refs(act, e_r, d_r, i_r)
                action_name = str(act.get("action") or act.get("service") or "")
                if action_name.startswith("script."):
                    e_r.add(action_name)

                idx_a = sub_counter[0]
                sub_counter[0] += 1
                aid = f"{eid}::act_{idx_a}"
                a_pos = _spherical_to_cartesian(
                    min(s1_base + 0.60, base_r + 0.24 + depth * 0.09),
                    th + 0.075 + (idx_a % 4) * 0.04,
                    max(0.22, min(math.pi - 0.22, ph + ((idx_a % 5) - 2) * 0.035)),
                )
                add_node({
                    "id": aid,
                    "type": "action",
                    "domain": "action",
                    "shell": 1,
                    "pos": a_pos,
                    "area": cluster,
                    "entity_id": eid,
                    "label": str(act.get("alias") or action_name or "Step"),
                    "active": False,
                    "exposed_to_assist": False,
                })
                add_edge(cur_parent, aid, "action")
                action_nodes.append(aid)

                for ref_id in e_r:
                    if ref_id in node_by_id:
                        d = ref_id.split(".", 1)[0]
                        ekind = "script_call" if d == "script" else ("scene_ref" if d == "scene" else "action")
                        add_edge(aid, ref_id, ekind)
                        target_entities.append(ref_id)
                cur_parent = aid

        walk_actions(actions, after_conds, 0, 0)

        automation_index[eid] = {
            "triggers": trigger_nodes,
            "trigger_sources": trigger_sources,
            "conditions": condition_nodes,
            "actions": action_nodes,
            "targets": target_entities[:8],
        }

    # Enrich all nodes with labels, device_class and unavailable state from HA
    power_nodes: list[str] = []
    power_paths: dict[str, list[str]] = {}
    satellite_area_nodes: dict[str, str] = {}
    satellite_media_players: dict[str, str] = {}
    device_media_player: dict[str, str] = {}

    for eid, ent in all_entities.items():
        if ent["domain"] == "media_player" and ent.get("device_id"):
            device_media_player.setdefault(ent["device_id"], eid)

    for eid, ent in all_entities.items():
        if ent["domain"] == "assist_satellite":
            cl = resolve_balanced_cluster(ent)
            area_node = area_s1_hubs.get(cl) or area_s2_hubs.get(cl)
            if area_node and area_node in node_by_id:
                satellite_area_nodes[eid] = area_node
            dev_id = ent.get("device_id")
            if dev_id and dev_id in device_media_player:
                satellite_media_players[eid] = device_media_player[dev_id]

    # Track which entities are referenced by automations/scripts/scenes
    automation_referenced: set[str] = set()
    for ameta in automation_index.values():
        automation_referenced.update(ameta.get("trigger_sources") or ())
        automation_referenced.update(ameta.get("targets") or ())

    config_diag_nodes: set[str] = set()
    for n in nodes:
        eid = n.get("entity_id")
        if eid and eid in all_entities:
            ent = all_entities[eid]
            if ent.get("labels"):
                n["labels"] = ent["labels"]
            dc = ent.get("device_class") or ""
            if dc:
                n["device_class"] = dc
            ent_cat = ent.get("entity_category") or ""
            if ent_cat in ("config", "diagnostic") and n["id"] == eid:
                n["entity_category"] = ent_cat
                config_diag_nodes.add(eid)
                if eid in automation_referenced:
                    n["in_automation"] = True
            if ent.get("rgb") and n["id"] == eid:
                n["rgb"] = ent["rgb"]
            st_low = str(ent.get("state", "")).lower()
            if st_low == "unavailable":
                n["unavailable"] = True
            if ent["domain"] == "sensor" and dc == "power" and n["id"] == eid:
                power_nodes.append(eid)
                cl = n.get("area")
                hub2_id = area_s2_hubs.get(cl) if cl else None
                hub1_id = area_s1_hubs.get(cl) if cl else None
                if hub2_id and hub1_id:
                    power_paths[eid] = [eid, hub2_id, hub1_id, "core.neural_matrix"]

    # Pull config/diagnostic nodes (except batteries) radially onto cfg_radius and snap
    # connected edge endpoints to create the approved inward 3D depth spikes
    moved_pos: dict[str, list[float]] = {}
    for n in nodes:
        if (
            n.get("entity_category") in ("config", "diagnostic")
            and n.get("shell") in (2, 3)
            and n.get("device_class") != "battery"
            and n.get("pos")
        ):
            px, py, pz = n["pos"]
            r_cur = math.sqrt(px * px + py * py + pz * pz) or 1.0
            sc = cfg_radius / r_cur
            new_pos = [round(px * sc, 3), round(py * sc, 3), round(pz * sc, 3)]
            n["pos"] = new_pos
            n["shell"] = 2
            n["active"] = False
            moved_pos[n["id"]] = new_pos

    if moved_pos:
        for e in edges:
            pts = e.get("points")
            if not pts:
                continue
            if e["from"] in moved_pos:
                pts[0] = moved_pos[e["from"]]
            if e["to"] in moved_pos:
                pts[-1] = moved_pos[e["to"]]

    # Core-Bus inner routing (r = 1.05): route long cross-area logic edges radially inward to the
    # inner core bus, travel in a clean SLERP arc there, and rise back out into the target crescent.
    # Keeps outer shells S2 & S3 clean and unobstructed while preserving 100% of real cross-room logic!
    core_bus_r = 1.05
    skip_bus_kinds = {"core_link", "shell2_track", "shell3_bracket", "radial_rib"}
    for e in edges:
        if e["kind"] in skip_bus_kinds:
            continue
        na = node_by_id.get(e["from"])
        nb = node_by_id.get(e["to"])
        if not na or not nb or not na.get("pos") or not nb.get("pos"):
            continue
        if na.get("area") == nb.get("area"):
            continue
        pa, pb = na["pos"], nb["pos"]
        r_a = math.sqrt(pa[0] * pa[0] + pa[1] * pa[1] + pa[2] * pa[2]) or 0.01
        r_b = math.sqrt(pb[0] * pb[0] + pb[1] * pb[1] + pb[2] * pb[2]) or 0.01
        if max(r_a, r_b) <= core_bus_r + 0.15:
            continue
        u_a = (pa[0] / r_a, pa[1] / r_a, pa[2] / r_a)
        u_b = (pb[0] / r_b, pb[1] / r_b, pb[2] / r_b)
        dot = max(-1.0, min(1.0, u_a[0] * u_b[0] + u_a[1] * u_b[1] + u_a[2] * u_b[2]))
        om = math.acos(dot)
        if om < 0.32:
            continue
        r_via_a = min(r_a, core_bus_r)
        r_via_b = min(r_b, core_bus_r)
        sin_o = math.sin(om) or 1e-6
        bus_pts: list[list[float]] = []
        if r_a > r_via_a + 0.08:
            bus_pts.append([round(pa[0], 3), round(pa[1], 3), round(pa[2], 3)])
        steps = 12
        for si in range(steps + 1):
            t = si / steps
            w_a = math.sin((1.0 - t) * om) / sin_o
            w_b = math.sin(t * om) / sin_o
            rr = r_via_a + (r_via_b - r_via_a) * t
            bus_pts.append([
                round((u_a[0] * w_a + u_b[0] * w_b) * rr, 3),
                round((u_a[1] * w_a + u_b[1] * w_b) * rr, 3),
                round((u_a[2] * w_a + u_b[2] * w_b) * rr, 3),
            ])
        if r_b > r_via_b + 0.08:
            bus_pts.append([round(pb[0], 3), round(pb[1], 3), round(pb[2], 3)])
        e["points"] = bus_pts

    # Enrich nodes with platform & real-edge flag (for bundled hub trunks & orphan-unavailable filter)
    real_edge_kinds = {
        "trigger", "condition", "branch", "action", "script_call",
        "scene_ref", "shared_ref", "device_mesh",
    }
    has_real_edge_ids: set[str] = set()
    for e in edges:
        if e["kind"] in real_edge_kinds:
            has_real_edge_ids.add(e["from"])
            has_real_edge_ids.add(e["to"])

    primary_node_ids = set(primary_by_dev.values())
    for n in nodes:
        eid = n.get("entity_id")
        if eid and eid in all_entities and n["id"] == eid:
            plat = all_entities[eid].get("platform") or ""
            if plat:
                n["platform"] = plat
            if n.get("_device_id") and n["id"] not in primary_node_ids:
                n["sub_entity"] = True
        if n["id"] in has_real_edge_ids:
            n["has_real_edge"] = True

    # Strip internal builder keys
    clean_nodes = [
        {k: v for k, v in n.items() if not k.startswith("_")}
        for n in nodes
    ]

    graph_payload = {
        "version": 2,
        "generated_at": datetime.now(timezone.utc).isoformat(),
        "default_params": p,
        "areas_list": cluster_list,
        "router_traffic_paths": router_traffic_paths,
        "power_paths": power_paths,
        "stats": {
            "node_count": len(clean_nodes),
            "edge_count": len(edges),
            "crescent_count": len(outer_crescents),
            "cluster_count": len(cluster_list),
            "automation_count": len(auto_entities),
        },
        "crescents": list(cluster_crescents.values()),
        "outer_crescents": outer_crescents,
        "nodes": clean_nodes,
        "edges": edges,
    }

    runtime_index = {
        "node_ids": set(node_by_id.keys()),
        "device_to_node": {
            did: (device_to_primary_sensor.get(did) or device_to_any_entity.get(did))
            for did in set(device_to_primary_sensor) | set(device_to_any_entity)
        },
        "ieee_to_device": ieee_to_device_id,
        "automations": automation_index,
        "switch_to_automations": switch_to_automations,
        "router_traffic_nodes": set(router_traffic_nodes),
        "power_nodes": set(power_nodes),
        "config_diag_nodes": config_diag_nodes,
        "group_members": group_members_index,
        "satellite_area_nodes": satellite_area_nodes,
        "satellite_media_players": satellite_media_players,
        "exposed_nodes": [n["id"] for n in clean_nodes if n.get("exposed_to_assist")],
    }

    return graph_payload, runtime_index
