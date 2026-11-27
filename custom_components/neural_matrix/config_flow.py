"""Config flow for Neural Matrix."""

from __future__ import annotations

from typing import Any
import voluptuous as vol

from homeassistant import config_entries
from homeassistant.core import callback
from homeassistant.data_entry_flow import FlowResult

from .const import (
    CONF_ENABLE_ROUTER_TRAFFIC,
    CONF_INCLUDE_UNCONNECTED_DEVICES,
    CONF_TRAFFIC_THRESHOLD_KBS,
    DEFAULT_ENABLE_ROUTER_TRAFFIC,
    DEFAULT_INCLUDE_UNCONNECTED_DEVICES,
    DEFAULT_TRAFFIC_THRESHOLD_KBS,
    DOMAIN,
)


class NeuralMatrixConfigFlow(config_entries.ConfigFlow, domain=DOMAIN):
    """Handle a config flow for Neural Matrix."""

    VERSION = 1

    async def async_step_user(
        self, user_input: dict[str, Any] | None = None
    ) -> FlowResult:
        """Handle the initial setup step."""
        await self.async_set_unique_id(DOMAIN)
        self._abort_if_unique_id_configured()

        if user_input is not None:
            return self.async_create_entry(
                title="Neural Matrix",
                data={},
                options={
                    CONF_ENABLE_ROUTER_TRAFFIC: DEFAULT_ENABLE_ROUTER_TRAFFIC,
                    CONF_TRAFFIC_THRESHOLD_KBS: DEFAULT_TRAFFIC_THRESHOLD_KBS,
                    CONF_INCLUDE_UNCONNECTED_DEVICES: DEFAULT_INCLUDE_UNCONNECTED_DEVICES,
                },
            )

        return self.async_show_form(step_id="user", data_schema=vol.Schema({}))

    @staticmethod
    @callback
    def async_get_options_flow(
        config_entry: config_entries.ConfigEntry,
    ) -> NeuralMatrixOptionsFlow:
        """Return the options flow."""
        return NeuralMatrixOptionsFlow()


class NeuralMatrixOptionsFlow(config_entries.OptionsFlow):
    """Handle options for Neural Matrix."""

    async def async_step_init(
        self, user_input: dict[str, Any] | None = None
    ) -> FlowResult:
        """Manage the options."""
        if user_input is not None:
            return self.async_create_entry(title="", data=user_input)

        opts = self.config_entry.options
        schema = vol.Schema(
            {
                vol.Optional(
                    CONF_ENABLE_ROUTER_TRAFFIC,
                    default=opts.get(CONF_ENABLE_ROUTER_TRAFFIC, DEFAULT_ENABLE_ROUTER_TRAFFIC),
                ): bool,
                vol.Optional(
                    CONF_TRAFFIC_THRESHOLD_KBS,
                    default=opts.get(CONF_TRAFFIC_THRESHOLD_KBS, DEFAULT_TRAFFIC_THRESHOLD_KBS),
                ): vol.All(vol.Coerce(float), vol.Range(min=10.0, max=50000.0)),
                vol.Optional(
                    CONF_INCLUDE_UNCONNECTED_DEVICES,
                    default=opts.get(
                        CONF_INCLUDE_UNCONNECTED_DEVICES,
                        DEFAULT_INCLUDE_UNCONNECTED_DEVICES,
                    ),
                ): bool,
            }
        )
        return self.async_show_form(step_id="init", data_schema=schema)
