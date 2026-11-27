"""Real-time Home Assistant event & trace streamer for Neural Matrix."""

from __future__ import annotations

import asyncio
from collections.abc import Callable
import logging
import re
import time
from typing import Any

from homeassistant.const import EVENT_CALL_SERVICE, EVENT_STATE_CHANGED
from homeassistant.core import Event, HomeAssistant, callback

from .const import (
    ACTIVE_STATES,
    ACTUATOR_DOMAINS,
    CONF_ENABLE_ROUTER_TRAFFIC,
    CONF_TRAFFIC_THRESHOLD_KBS,
    DEFAULT_ENABLE_ROUTER_TRAFFIC,
    DEFAULT_TRAFFIC_THRESHOLD_KBS,
    NON_GLOW_DOMAINS,
)
from .graph_builder import _extract_light_rgb

_LOGGER = logging.getLogger(__name__)


class NeuralLiveEventHub:
    """Listens to HA events and broadcasts compact GPU pulse commands to dashboards."""

    def __init__(
        self,
        hass: HomeAssistant,
        get_index: Callable[[], dict[str, Any]],
        get_options: Callable[[], dict[str, Any]],
        on_reload_needed: Callable[[], None],
    ) -> None:
        self.hass = hass
        self._get_index = get_index
        self._get_options = get_options
        self._on_reload_needed = on_reload_needed

        self._subscribers: set[Callable[[dict[str, Any]], None]] = set()
        self._unsubs: list[Callable[[], None]] = []
        self._last_traffic_pulse: dict[str, float] = {}
        self._last_traffic_active: dict[str, bool] = {}
        self._last_power_pulse: dict[str, float] = {}
        self._last_power_active: dict[str, bool] = {}
        self._last_sensor_pulse: dict[str, float] = {}
        self._ai_active_until: float = 0.0
        self._active_satellites: set[str] = set()
        self._last_satellite_activity: float = 0.0
        self._pending_responding_mp: dict[str, str] = {}
        self._pending_responding_timers: dict[str, Any] = {}
        self._sent_subtitle_keys: list[tuple[str, str]] = []
        self._subtitle_retry_timers: list[Any] = []

    def start(self) -> None:
        """Register HA event bus listeners."""
        bus = self.hass.bus
        self._unsubs.append(bus.async_listen("automation_triggered", self._on_automation_triggered))
        self._unsubs.append(bus.async_listen("hue_event", self._on_switch_event))
        self._unsubs.append(bus.async_listen("zha_event", self._on_switch_event))
        self._unsubs.append(bus.async_listen("timer.finished", self._on_timer_finished))
        self._unsubs.append(bus.async_listen(EVENT_STATE_CHANGED, self._on_state_changed))
        self._unsubs.append(bus.async_listen(EVENT_CALL_SERVICE, self._on_call_service))

    def stop(self) -> None:
        """Unregister all HA event bus listeners and cancel pending timers."""
        for timer_handle in self._pending_responding_timers.values():
            try:
                timer_handle.cancel()
            except Exception:  # noqa: BLE001
                pass
        self._pending_responding_timers.clear()
        for timer_handle in self._subtitle_retry_timers:
            try:
                timer_handle.cancel()
            except Exception:  # noqa: BLE001
                pass
        self._subtitle_retry_timers.clear()
        self._pending_responding_mp.clear()
        self._active_satellites.clear()
        for unsub in self._unsubs:
            try:
                unsub()
            except Exception:  # noqa: BLE001
                pass
        self._unsubs.clear()
        self._subscribers.clear()

    def subscribe(self, cb: Callable[[dict[str, Any]], None]) -> Callable[[], None]:
        """Register a WebSocket client callback."""
        self._subscribers.add(cb)

        def _unsub() -> None:
            self._subscribers.discard(cb)

        return _unsub

    def broadcast(self, payload: dict[str, Any]) -> None:
        """Push a lightweight event dict to all connected dashboards."""
        if not self._subscribers:
            return
        for cb in list(self._subscribers):
            try:
                cb(payload)
            except Exception as err:  # noqa: BLE001
                _LOGGER.debug("Subscriber send error: %s", err)

    @callback
    def _on_automation_triggered(self, event: Event) -> None:
        if not self._subscribers:
            return
        idx = self._get_index()
        entity_id = event.data.get("entity_id")
        if not entity_id or entity_id not in idx.get("node_ids", ()):
            return

        auto_meta = idx.get("automations", {}).get(entity_id) or {}
        chain: list[str] = []

        # Try to identify the triggering source entity if present
        sources = auto_meta.get("trigger_sources") or []
        triggers = auto_meta.get("triggers") or []
        if sources:
            chain.append(sources[0])
        if triggers:
            chain.append(triggers[0])
        chain.append(entity_id)

        conditions = auto_meta.get("conditions") or []
        if conditions:
            chain.extend(conditions[:2])
        actions = auto_meta.get("actions") or []
        if actions:
            chain.append(actions[0])
        targets = auto_meta.get("targets") or []

        self.broadcast({
            "kind": "trace",
            "automation_id": entity_id,
            "chain": chain,
            "targets": targets[:4],
            "aborted": False,
        })

    def _emit_satellite_subtitle(self, want_role: str, retry: bool = True) -> None:
        """Read latest STT user query or AI speech reply from HA assist_pipeline debug store."""
        if not self._subscribers:
            return
        try:
            pipeline_data = self.hass.data.get("assist_pipeline")
            debug_map = getattr(pipeline_data, "pipeline_debug", None) if pipeline_data else None
            if not isinstance(debug_map, dict) or not debug_map:
                return

            best_run_id: str | None = None
            best_run: Any = None
            best_ts: str = ""
            for runs in debug_map.values():
                if not runs:
                    continue
                try:
                    items = list(runs.items())
                except Exception:  # noqa: BLE001
                    continue
                if not items:
                    continue
                run_id, run_dbg = items[-1]
                ts = str(getattr(run_dbg, "timestamp", "") or "")
                if best_run is None or ts >= best_ts:
                    best_ts = ts
                    best_run_id = str(run_id)
                    best_run = run_dbg

            if best_run is None or not best_run_id:
                return

            key = (best_run_id, want_role)
            if key in self._sent_subtitle_keys:
                return

            events = getattr(best_run, "events", None) or []
            extracted = ""
            for ev in events:
                ev_type = str(getattr(ev, "type", None) or (ev.get("type") if isinstance(ev, dict) else "") or "")
                ev_data = getattr(ev, "data", None) if not isinstance(ev, dict) else ev.get("data")
                if not isinstance(ev_data, dict):
                    continue
                if want_role == "user" and ev_type == "stt-end":
                    stt_out = ev_data.get("stt_output")
                    if isinstance(stt_out, dict):
                        txt = str(stt_out.get("text") or "").strip()
                        if txt:
                            extracted = txt
                elif want_role == "ai":
                    if ev_type == "intent-end":
                        intent_out = ev_data.get("intent_output")
                        if isinstance(intent_out, dict):
                            resp = intent_out.get("response") or {}
                            speech_obj = resp.get("speech") if isinstance(resp, dict) else None
                            plain = speech_obj.get("plain") if isinstance(speech_obj, dict) else None
                            txt = str(plain.get("speech") or "").strip() if isinstance(plain, dict) else ""
                            if txt:
                                extracted = txt
                    elif ev_type == "tts-start" and not extracted:
                        txt = str(ev_data.get("tts_input") or "").strip()
                        if txt:
                            extracted = txt

            if extracted:
                if want_role == "ai" and re.match(
                    r"^\s*\[{1,2}\s*(IGNORE|ABORT|SILENT|CANCEL)\s*\]{1,2}\s*$",
                    extracted,
                    re.IGNORECASE,
                ):
                    self._sent_subtitle_keys.append(key)
                    if len(self._sent_subtitle_keys) > 40:
                        self._sent_subtitle_keys = self._sent_subtitle_keys[-24:]
                    return
                self._sent_subtitle_keys.append(key)
                if len(self._sent_subtitle_keys) > 40:
                    self._sent_subtitle_keys = self._sent_subtitle_keys[-24:]
                self.broadcast({
                    "kind": "ai_subtitle",
                    "role": want_role,
                    "text": extracted,
                })
                return
        except Exception:  # noqa: BLE001
            _LOGGER.debug("Could not read assist_pipeline subtitle", exc_info=True)
            return

        if retry:
            def _retry_later(role: str = want_role) -> None:
                self._emit_satellite_subtitle(role, retry=False)

            handle = self.hass.loop.call_later(0.20, _retry_later)
            self._subtitle_retry_timers.append(handle)
            if len(self._subtitle_retry_timers) > 12:
                self._subtitle_retry_timers = self._subtitle_retry_timers[-8:]

    @callback
    def _on_switch_event(self, event: Event) -> None:
        """Handle hue_event and zha_event (physical wall switches / dimmers)."""
        if not self._subscribers:
            return
        idx = self._get_index()
        data = event.data or {}
        dev_id = data.get("device_id")
        if not dev_id and data.get("device_ieee"):
            dev_id = idx.get("ieee_to_device", {}).get(str(data["device_ieee"]).lower())

        if not dev_id:
            return
        node_id = idx.get("device_to_node", {}).get(dev_id)
        if not node_id or node_id not in idx.get("node_ids", ()):
            return

        # Flash the physical switch node & send pulse to any linked automation
        linked_autos = idx.get("switch_to_automations", {}).get(node_id) or []
        if linked_autos:
            self.broadcast({
                "kind": "pulse",
                "from": node_id,
                "to": linked_autos[0],
                "style": "gold",
            })
        else:
            self.broadcast({
                "kind": "pulse",
                "from": node_id,
                "to": "core.neural_matrix",
                "style": "gold",
            })

    @callback
    def _on_state_changed(self, event: Event) -> None:
        if not self._subscribers:
            return
        entity_id = event.data.get("entity_id")
        new_state = event.data.get("new_state")
        old_state = event.data.get("old_state")
        if not entity_id or new_state is None:
            return

        old_val = old_state.state if old_state else None
        new_val = new_state.state
        domain = entity_id.split(".", 1)[0]
        now = time.monotonic()

        # Detect light brightness/color/effect, media volume/source, climate & assist_satellite active_timers changes even while state stays unchanged!
        if new_val == old_val:
            if domain == "assist_satellite" and old_state is not None:
                new_timers = new_state.attributes.get("active_timers")
                old_timers = old_state.attributes.get("active_timers")
                if new_timers != old_timers and isinstance(new_timers, list):
                    self.broadcast({
                        "kind": "satellite_timers",
                        "entity_id": entity_id,
                        "timers": new_timers,
                        "last_timer_event": new_state.attributes.get("last_timer_event"),
                    })
                return
            if domain in ("light", "media_player", "climate") and old_state is not None:
                watched = (
                    ("brightness", "rgb_color", "color_temp_kelvin", "effect")
                    if domain == "light"
                    else ("volume_level", "source", "media_title")
                    if domain == "media_player"
                    else ("temperature", "hvac_action")
                )
                changed = any(
                    new_state.attributes.get(k) != old_state.attributes.get(k)
                    for k in watched
                )
                if changed and (now - self._last_sensor_pulse.get(f"attr.{entity_id}", 0.0)) > 0.7:
                    idx = self._get_index()
                    if entity_id in idx.get("node_ids", ()):
                        self._last_sensor_pulse[f"attr.{entity_id}"] = now
                        if domain == "light":
                            rgb = _extract_light_rgb(new_state.attributes) if new_val.lower() == "on" else None
                            self.broadcast({
                                "kind": "node_state",
                                "node_id": entity_id,
                                "active": new_val.lower() == "on",
                                "rgb": rgb,
                                "pulse": True,
                            })
                        else:
                            self.broadcast({
                                "kind": "pulse",
                                "from": "core.neural_matrix",
                                "to": entity_id,
                                "style": "gold",
                            })
            return

        idx = self._get_index()

        # 1. Assist Satellite live phases (listening / thinking / responding / idle) + room origin + active_timers!
        if domain == "assist_satellite":
            sat_timers = new_state.attributes.get("active_timers")
            if isinstance(sat_timers, list):
                self.broadcast({
                    "kind": "satellite_timers",
                    "entity_id": entity_id,
                    "timers": sat_timers,
                    "last_timer_event": new_state.attributes.get("last_timer_event"),
                })
            phase = new_val.lower()
            sat_area_node = idx.get("satellite_area_nodes", {}).get(entity_id)
            coupled_mp = idx.get("satellite_media_players", {}).get(entity_id)

            # Cancel any pending responding delay for this satellite
            if entity_id in self._pending_responding_timers:
                try:
                    self._pending_responding_timers.pop(entity_id).cancel()
                except Exception:  # noqa: BLE001
                    pass
            if coupled_mp and self._pending_responding_mp.get(coupled_mp) == entity_id:
                self._pending_responding_mp.pop(coupled_mp, None)

            if phase in ("listening", "thinking", "processing", "responding"):
                self._active_satellites.add(entity_id)
                self._last_satellite_activity = now
                self._ai_active_until = now + 45.0

                if phase in ("thinking", "processing"):
                    self._emit_satellite_subtitle("user")
                elif phase == "responding":
                    self._emit_satellite_subtitle("user", retry=False)
                    self._emit_satellite_subtitle("ai")

                # Sync responding animation with coupled media_player 'playing' so TTS pre-buffering doesn't start animation too early!
                if phase == "responding" and coupled_mp:
                    mp_state = self.hass.states.get(coupled_mp)
                    if mp_state is not None and mp_state.state.lower() != "playing":
                        self._pending_responding_mp[coupled_mp] = entity_id

                        def _fallback_fire(sat_id: str = entity_id, mp_id: str = coupled_mp, area_n: str | None = sat_area_node) -> None:
                            self._pending_responding_timers.pop(sat_id, None)
                            if self._pending_responding_mp.get(mp_id) == sat_id:
                                self._pending_responding_mp.pop(mp_id, None)
                                if sat_id in self._active_satellites:
                                    self.broadcast({
                                        "kind": "ai_state",
                                        "state": "responding",
                                        "satellite_id": sat_id,
                                        "satellite_area_node": area_n,
                                        "exposed_nodes": [],
                                    })

                        self._pending_responding_timers[entity_id] = self.hass.loop.call_later(1.8, _fallback_fire)
                        return

                self.broadcast({
                    "kind": "ai_state",
                    "state": "thinking" if phase == "processing" else phase,
                    "satellite_id": entity_id,
                    "satellite_area_node": sat_area_node,
                    "exposed_nodes": idx.get("exposed_nodes", [])[:28] if phase in ("thinking", "processing") else [],
                })
            elif phase in ("idle", "unavailable", "unknown"):
                self._active_satellites.discard(entity_id)
                self._last_satellite_activity = now
                if not self._active_satellites:
                    self._ai_active_until = 0.0
                    self.broadcast({
                        "kind": "ai_state",
                        "state": "idle",
                        "satellite_id": entity_id,
                        "satellite_area_node": sat_area_node,
                        "exposed_nodes": [],
                    })
            return

        # 1a. Coupled Satellite Media Player started playing TTS -> fire synchronized 'responding' right on audio onset!
        if domain == "media_player" and entity_id in self._pending_responding_mp and new_val.lower() == "playing":
            sat_id = self._pending_responding_mp.pop(entity_id)
            if sat_id in self._pending_responding_timers:
                try:
                    self._pending_responding_timers.pop(sat_id).cancel()
                except Exception:  # noqa: BLE001
                    pass
            if sat_id in self._active_satellites:
                self.broadcast({
                    "kind": "ai_state",
                    "state": "responding",
                    "satellite_id": sat_id,
                    "satellite_area_node": idx.get("satellite_area_nodes", {}).get(sat_id),
                    "exposed_nodes": [],
                })

        # 1c. Active Home Assistant Timers -> Wobble-Equalizer Timer Ring!
        if domain == "timer":
            attrs = new_state.attributes or {}
            self.broadcast({
                "kind": "timer_state",
                "entity_id": entity_id,
                "state": new_val.lower(),
                "active": new_val.lower() == "active",
                "finishes_at": attrs.get("finishes_at"),
                "duration": attrs.get("duration"),
                "remaining": attrs.get("remaining"),
            })
            return

        # 1b. Assist Chat / Conversation Agent & AI Task (ONLY when no real assist_satellite is active!)
        if domain in ("conversation", "ai_task"):
            if self._active_satellites or (now - self._last_satellite_activity) < 4.0:
                return
            if (now - self._last_sensor_pulse.get(entity_id, 0.0)) > 1.5:
                self._last_sensor_pulse[entity_id] = now
                self._ai_active_until = now + 10.0
                self.broadcast({
                    "kind": "ai_cycle",
                    "agent_id": entity_id,
                    "exposed_nodes": idx.get("exposed_nodes", [])[:28],
                })
            return

        if entity_id not in idx.get("node_ids", ()):
            return

        # 2. Actuators / Devices on Shell 3 -> update live steady glow + unavailable flag + RGB color + traveling pulse!
        if domain in ACTUATOR_DOMAINS:
            is_unavail = new_val.lower() == "unavailable"
            no_glow = (domain in NON_GLOW_DOMAINS) or (entity_id in idx.get("config_diag_nodes", ()))
            is_active = (not is_unavail) and (not no_glow) and (new_val.lower() in ACTIVE_STATES)
            payload: dict[str, Any] = {
                "kind": "node_state",
                "node_id": entity_id,
                "active": is_active,
                "unavailable": is_unavail,
                "pulse": (not is_unavail) and (not no_glow),
            }
            if domain == "light":
                payload["rgb"] = _extract_light_rgb(new_state.attributes) if is_active else None
            self.broadcast(payload)

            # Group cascade: when a group entity (e.g. light.kochbereich) is toggled, fire nerve impulses to its members!
            if (not is_unavail) and (not no_glow):
                members = idx.get("group_members", {}).get(entity_id) or ()
                for member_id in members[:12]:
                    self.broadcast({
                        "kind": "pulse",
                        "from": entity_id,
                        "to": member_id,
                        "style": "gold",
                    })
            return

        # 3. Event entities (Hue/Zigbee/Matter switches) -> immediate flash!
        if domain == "event":
            linked = idx.get("switch_to_automations", {}).get(entity_id) or []
            target = linked[0] if linked else "core.neural_matrix"
            self.broadcast({
                "kind": "pulse",
                "from": entity_id,
                "to": target,
                "style": "gold",
            })
            return

        # 4. Binary sensors (motion, doors, occupancy) -> inward pulse when activated
        if domain == "binary_sensor":
            is_active = new_val.lower() in ACTIVE_STATES
            self.broadcast({
                "kind": "node_state",
                "node_id": entity_id,
                "active": is_active,
            })
            if is_active and (now - self._last_sensor_pulse.get(entity_id, 0.0)) > 2.0:
                self._last_sensor_pulse[entity_id] = now
                self.broadcast({
                    "kind": "pulse",
                    "from": entity_id,
                    "to": "core.neural_matrix",
                    "style": "gold",
                })
            return

        # 5. Weather updates -> gentle inward data-stream pulse into Core
        if domain == "weather":
            self.broadcast({
                "kind": "pulse",
                "from": entity_id,
                "to": "core.neural_matrix",
                "style": "gold",
            })
            return

        # 6. Bluetooth Beacons & FRITZ!Box Network Device Trackers -> presence/network pulse!
        if domain == "device_tracker":
            is_home = new_val.lower() == "home"
            self.broadcast({
                "kind": "node_state",
                "node_id": entity_id,
                "active": is_home,
            })
            if (now - self._last_sensor_pulse.get(entity_id, 0.0)) > 5.0:
                self._last_sensor_pulse[entity_id] = now
                self.broadcast({
                    "kind": "pulse",
                    "from": entity_id if is_home else "core.neural_matrix",
                    "to": "core.neural_matrix" if is_home else entity_id,
                    "style": "beacon",
                })
            return

        # 7. Router Upload / Download Traffic Sensors (throttled state-based stream)
        if entity_id in idx.get("router_traffic_nodes", ()):
            opts = self._get_options()
            if not opts.get(CONF_ENABLE_ROUTER_TRAFFIC, DEFAULT_ENABLE_ROUTER_TRAFFIC):
                if self._last_traffic_active.pop(entity_id, False):
                    self.broadcast({"kind": "traffic_state", "node_id": entity_id, "active": False})
                return
            threshold = float(opts.get(CONF_TRAFFIC_THRESHOLD_KBS, DEFAULT_TRAFFIC_THRESHOLD_KBS))
            try:
                val = float(new_val)
            except (ValueError, TypeError):
                return

            unit = str(new_state.attributes.get("unit_of_measurement") or "kB/s").strip()
            if unit in ("MB/s", "MiB/s"):
                val *= 1024.0
            elif unit in ("Mbit/s", "Mbps"):
                val *= 125.0
            elif unit in ("kbit/s", "kbps"):
                val /= 8.0
            elif unit in ("B/s",):
                val /= 1024.0

            is_active = val >= threshold
            was_active = self._last_traffic_active.get(entity_id, False)
            if not is_active and not was_active:
                return
            if is_active == was_active and (now - self._last_traffic_pulse.get(entity_id, 0.0)) < 2.0:
                return
            self._last_traffic_active[entity_id] = is_active
            self._last_traffic_pulse[entity_id] = now

            direction = "upload" if "upload" in entity_id.lower() else "download"
            self.broadcast({
                "kind": "traffic_state",
                "node_id": entity_id,
                "direction": direction,
                "rate_kbs": round(val, 1),
                "active": is_active,
                "threshold": threshold,
            })
            return

        # 8. Power / Energy Flow Sensors (device_class: power) -> throttled continuous energy flow stream
        if entity_id in idx.get("power_nodes", ()):
            try:
                watts = float(new_val)
            except (ValueError, TypeError):
                return
            unit = str(new_state.attributes.get("unit_of_measurement") or "W").strip()
            if unit == "kW":
                watts *= 1000.0
            is_active = abs(watts) >= 25.0
            was_active = self._last_power_active.get(entity_id, False)
            if not is_active and not was_active:
                return
            if is_active == was_active and (now - self._last_power_pulse.get(entity_id, 0.0)) < 2.0:
                return
            self._last_power_active[entity_id] = is_active
            self._last_power_pulse[entity_id] = now

            low_eid = entity_id.lower()
            is_solar = any(k in low_eid for k in ("solar", "pv", "production", "erzeugung", "einspeisung", "battery_discharge"))
            self.broadcast({
                "kind": "power_state",
                "node_id": entity_id,
                "watts": round(watts, 1),
                "is_solar": is_solar,
                "active": is_active,
            })

    @callback
    def _on_timer_finished(self, event: Event) -> None:
        if not self._subscribers:
            return
        eid = event.data.get("entity_id")
        if eid:
            self.broadcast({
                "kind": "timer_finished",
                "entity_id": eid,
            })

    def broadcast_effect(
        self,
        effect: str,
        color: str | None = None,
        area: str | None = None,
        entity_id: str | None = None,
        duration: float | None = None,
        effect_id: str | None = None,
    ) -> None:
        """Broadcast a custom visual effect from neural_matrix.trigger_effect service."""
        self.broadcast({
            "kind": "service_effect",
            "effect": effect,
            "color": color,
            "area": area,
            "entity_id": entity_id,
            "duration": duration,
            "effect_id": effect_id,
        })

    def broadcast_clear_effect(self, effect_id: str | None = None) -> None:
        """Clear persistent visual effect(s) started with duration=0."""
        self.broadcast({
            "kind": "clear_effect",
            "effect_id": effect_id,
        })

    @callback
    def _on_call_service(self, event: Event) -> None:
        domain = event.data.get("domain", "")
        service = event.data.get("service", "")

        # Auto-rebuild cached 3D graph whenever automations/scripts/scenes reload!
        if service == "reload" and domain in ("automation", "script", "scene"):
            self._on_reload_needed()
            return

        # Conversation / AI Task service calls trigger the AI visual cycle ONLY if no real assist_satellite is active!
        if domain in ("conversation", "ai_task") and self._subscribers:
            now = time.monotonic()
            if self._active_satellites or (now - self._last_satellite_activity) < 4.0:
                return
            if (now - self._last_sensor_pulse.get(f"svc.{domain}", 0.0)) > 1.5:
                self._last_sensor_pulse[f"svc.{domain}"] = now
                self._ai_active_until = now + 10.0
                idx = self._get_index()
                self.broadcast({
                    "kind": "ai_cycle",
                    "agent_id": f"{domain}.{service}",
                    "exposed_nodes": idx.get("exposed_nodes", [])[:28],
                })
            return

        # If Assist AI is active, visualize outbound AI service calls from Core -> target devices!
        if not self._subscribers or time.monotonic() > self._ai_active_until:
            return
        service_data = event.data.get("service_data") or {}
        targets = service_data.get("entity_id")
        if not targets:
            return
        if isinstance(targets, str):
            targets = [targets]
        idx = self._get_index()
        node_ids = idx.get("node_ids", ())
        for tid in targets[:6]:
            if tid in node_ids:
                self.broadcast({
                    "kind": "pulse",
                    "from": "core.neural_matrix",
                    "to": tid,
                    "style": "ai",
                })
