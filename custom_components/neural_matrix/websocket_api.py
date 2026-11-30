"""WebSocket API for Neural Matrix."""

from __future__ import annotations

from typing import Any
import voluptuous as vol

from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant, callback

from .const import DOMAIN


def async_register_websocket_commands(hass: HomeAssistant) -> None:
    """Register Neural Matrix WebSocket commands."""
    websocket_api.async_register_command(hass, ws_get_graph)
    websocket_api.async_register_command(hass, ws_subscribe_pulses)
    websocket_api.async_register_command(hass, ws_rebuild_graph)


@websocket_api.websocket_command({
    vol.Required("type"): f"{DOMAIN}/get_graph",
    vol.Optional("layout", default="compact"): vol.In(["compact", "expanded"]),
})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_get_graph(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Return the server-cached 3D graph JSON for the requested layout preset."""
    manager = hass.data.get(DOMAIN, {}).get("manager")
    if manager is None:
        connection.send_error(msg["id"], "not_ready", "Neural Matrix is not initialized")
        return

    layout = msg.get("layout", "compact")
    graph = await manager.async_get_graph(layout=layout)
    connection.send_result(msg["id"], graph)


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/subscribe_pulses"})
@websocket_api.require_admin
@callback
def ws_subscribe_pulses(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Subscribe a dashboard client to the lightweight live pulse stream."""
    manager = hass.data.get(DOMAIN, {}).get("manager")
    if manager is None:
        connection.send_error(msg["id"], "not_ready", "Neural Matrix is not initialized")
        return

    @callback
    def _send_event(payload: dict[str, Any]) -> None:
        connection.send_message(websocket_api.event_message(msg["id"], payload))

    unsub = manager.hub.subscribe(_send_event)
    connection.subscriptions[msg["id"]] = unsub
    connection.send_result(msg["id"])


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/rebuild_graph"})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_rebuild_graph(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Trigger a server-side graph rebuild and return updated stats."""
    manager = hass.data.get(DOMAIN, {}).get("manager")
    if manager is None:
        connection.send_error(msg["id"], "not_ready", "Neural Matrix is not initialized")
        return

    graph = await manager.async_rebuild_graph()
    connection.send_result(msg["id"], graph.get("stats", {}))
