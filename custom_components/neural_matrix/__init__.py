"""The Neural Matrix Home Assistant integration."""

from __future__ import annotations

import asyncio
import logging
from pathlib import Path
from typing import Any

from homeassistant.components.frontend import add_extra_js_url
from homeassistant.components.http import StaticPathConfig
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import EVENT_HOMEASSISTANT_STARTED
from homeassistant.core import Event, HomeAssistant, ServiceCall, callback

from .const import (
    ACTIVE_STATES,
    CONF_INCLUDE_UNCONNECTED_DEVICES,
    DEFAULT_INCLUDE_UNCONNECTED_DEVICES,
    DOMAIN,
    FRONTEND_CARD_URL,
    FRONTEND_URL_BASE,
    LAYOUT_PRESETS,
    NON_GLOW_DOMAINS,
)
from .graph_builder import _extract_light_rgb, async_build_graph
from .live_events import NeuralLiveEventHub
from .websocket_api import async_register_websocket_commands

_LOGGER = logging.getLogger(__name__)


class NeuralMatrixManager:
    """Manages cached 3D graph state and live event streaming."""

    def __init__(self, hass: HomeAssistant, entry: ConfigEntry) -> None:
        self.hass = hass
        self.entry = entry
        self._graphs: dict[str, dict[str, Any]] = {}
        self._index: dict[str, Any] = {}
        self._build_lock = asyncio.Lock()
        self._rebuild_task: asyncio.Task | None = None

        self.hub = NeuralLiveEventHub(
            hass=hass,
            get_index=lambda: self._index,
            get_options=lambda: dict(self.entry.options),
            on_reload_needed=self.schedule_rebuild,
        )

    async def async_start(self) -> None:
        """Start event listeners and perform initial graph build."""
        self.hub.start()
        if self.hass.is_running:
            await self.async_rebuild_graph()
        else:
            @callback
            def _on_started(_event: Event) -> None:
                self.hass.async_create_task(self.async_rebuild_graph())

            self.hass.bus.async_listen_once(EVENT_HOMEASSISTANT_STARTED, _on_started)

    def stop(self) -> None:
        """Stop listeners and pending rebuild tasks."""
        if self._rebuild_task and not self._rebuild_task.done():
            self._rebuild_task.cancel()
        self.hub.stop()

    @callback
    def schedule_rebuild(self) -> None:
        """Debounced graph rebuild when automations/scripts/scenes reload."""
        if self._rebuild_task and not self._rebuild_task.done():
            self._rebuild_task.cancel()

        async def _delayed() -> None:
            await asyncio.sleep(2.0)
            await self.async_rebuild_graph()

        self._rebuild_task = self.hass.async_create_task(_delayed())

    async def async_get_graph(self, layout: str = "compact") -> dict[str, Any]:
        """Return cached graph for requested layout ('compact' | 'expanded') with live states."""
        layout_key = layout if layout in LAYOUT_PRESETS else "compact"
        if layout_key not in self._graphs:
            await self.async_rebuild_graph(layout=layout_key, clear_others=False, broadcast_update=False)
        graph = self._graphs.get(layout_key)
        if not graph:
            return {}
        # Refresh live active / unavailable / light RGB flags from current hass.states (<1ms)
        for node in graph.get("nodes") or ():
            eid = node.get("entity_id")
            if not eid or node.get("id") != eid:
                continue
            st = self.hass.states.get(eid)
            if st is None:
                continue
            low_st = str(st.state or "").lower()
            is_unavail = low_st == "unavailable"
            is_cfg_diag = node.get("entity_category") in ("config", "diagnostic")
            no_glow = is_cfg_diag or (node.get("domain") in NON_GLOW_DOMAINS)
            is_active = (not is_unavail) and (not no_glow) and (low_st in ACTIVE_STATES)
            node["active"] = is_active
            if is_unavail:
                node["unavailable"] = True
            else:
                node.pop("unavailable", None)
            if node.get("domain") == "light":
                rgb = _extract_light_rgb(st.attributes) if is_active else None
                if rgb is not None:
                    node["rgb"] = rgb
                else:
                    node.pop("rgb", None)
        return graph

    async def async_rebuild_graph(
        self,
        layout: str = "compact",
        clear_others: bool = True,
        broadcast_update: bool = True,
    ) -> dict[str, Any]:
        """Recompute and cache the 3D graph on the HA server."""
        layout_key = layout if layout in LAYOUT_PRESETS else "compact"
        async with self._build_lock:
            include_unconn = self.entry.options.get(
                CONF_INCLUDE_UNCONNECTED_DEVICES, DEFAULT_INCLUDE_UNCONNECTED_DEVICES
            )
            graph, index = await async_build_graph(
                self.hass,
                include_unconnected_devices=include_unconn,
                params=LAYOUT_PRESETS[layout_key],
            )
            if clear_others:
                self._graphs.clear()
            self._graphs[layout_key] = graph
            if layout_key == "compact" or not self._index:
                self._index = index
            _LOGGER.info(
                "Neural Matrix graph built (%s): %s nodes, %s edges",
                layout_key,
                graph["stats"]["node_count"],
                graph["stats"]["edge_count"],
            )
            if broadcast_update:
                self.hub.broadcast({"kind": "graph_updated", "stats": graph["stats"]})
            return graph


async def _async_register_frontend(hass: HomeAssistant) -> None:
    """Serve frontend/ static files and auto-register the Lovelace custom card."""
    if hass.data.setdefault(DOMAIN, {}).get("frontend_registered"):
        return

    frontend_dir = Path(__file__).parent / "frontend"
    if frontend_dir.exists():
        await hass.http.async_register_static_paths(
            [StaticPathConfig(FRONTEND_URL_BASE, str(frontend_dir), cache_headers=True)]
        )
        add_extra_js_url(hass, FRONTEND_CARD_URL)
        hass.data[DOMAIN]["frontend_registered"] = True
        _LOGGER.debug("Registered Neural Matrix frontend card at %s", FRONTEND_CARD_URL)


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Set up Neural Matrix from a config entry."""
    hass.data.setdefault(DOMAIN, {})

    await _async_register_frontend(hass)
    if not hass.data[DOMAIN].get("ws_registered"):
        async_register_websocket_commands(hass)
        hass.data[DOMAIN]["ws_registered"] = True

    manager = NeuralMatrixManager(hass, entry)
    hass.data[DOMAIN]["manager"] = manager
    await manager.async_start()

    async def _handle_rebuild_service(_call: ServiceCall) -> None:
        mgr: NeuralMatrixManager | None = hass.data.get(DOMAIN, {}).get("manager")
        if mgr:
            await mgr.async_rebuild_graph()

    async def _handle_trigger_effect(call: ServiceCall) -> None:
        mgr: NeuralMatrixManager | None = hass.data.get(DOMAIN, {}).get("manager")
        if not mgr:
            return
        effect = str(call.data.get("effect") or "shockwave").lower()
        color = call.data.get("color")
        area = call.data.get("area")
        entity_id = call.data.get("entity_id")
        duration = call.data.get("duration")
        if duration is not None:
            try:
                duration = float(duration)
            except (ValueError, TypeError):
                duration = None
        effect_id = call.data.get("effect_id")
        mgr.hub.broadcast_effect(
            effect=effect,
            color=str(color) if color else None,
            area=str(area) if area else None,
            entity_id=str(entity_id) if entity_id else None,
            duration=duration,
            effect_id=str(effect_id) if effect_id else None,
        )

    async def _handle_clear_effect(call: ServiceCall) -> None:
        mgr: NeuralMatrixManager | None = hass.data.get(DOMAIN, {}).get("manager")
        if not mgr:
            return
        effect_id = call.data.get("effect_id")
        mgr.hub.broadcast_clear_effect(str(effect_id) if effect_id else None)

    if not hass.services.has_service(DOMAIN, "rebuild_graph"):
        hass.services.async_register(DOMAIN, "rebuild_graph", _handle_rebuild_service)
    if not hass.services.has_service(DOMAIN, "trigger_effect"):
        hass.services.async_register(DOMAIN, "trigger_effect", _handle_trigger_effect)
    if not hass.services.has_service(DOMAIN, "clear_effect"):
        hass.services.async_register(DOMAIN, "clear_effect", _handle_clear_effect)

    entry.async_on_unload(entry.add_update_listener(_async_options_updated))
    return True


async def _async_options_updated(hass: HomeAssistant, entry: ConfigEntry) -> None:
    """Rebuild graph when integration options change."""
    manager: NeuralMatrixManager | None = hass.data.get(DOMAIN, {}).get("manager")
    if manager:
        await manager.async_rebuild_graph()


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Unload a config entry."""
    manager: NeuralMatrixManager | None = hass.data.get(DOMAIN, {}).pop("manager", None)
    if manager:
        manager.stop()
    return True
