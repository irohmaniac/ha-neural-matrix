// =========================================================================
// Neural Matrix — Visual Lovelace Card Editor
// Collapsible Sections + Searchable Multi-Select Pickers + Live Demo
// =========================================================================

import { LANGUAGE_OPTIONS, resolveLanguage, t } from './neural-matrix-i18n.js';

function toList(val) {
  if (Array.isArray(val)) return val.map((v) => String(v).trim()).filter(Boolean);
  if (typeof val === 'string') return val.split(',').map((s) => s.trim()).filter(Boolean);
  return [];
}

function esc(s) {
  return String(s ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

export function createCardEditorClass(DEFAULT_CARD_CONFIG) {
  return class NeuralMatrixCardEditor extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: 'open' });
      this._config = { ...DEFAULT_CARD_CONFIG };
      this._hass = null;
      this._pipelines = [];
      this._areas = [];
      this._labels = [];
      this._metaLoaded = false;
      this._openSections = new Set(['display']);
      this._searchQueries = {};
      this._openPickers = new Set();
    }

    _lang() {
      return resolveLanguage(this._config?.language, this._hass);
    }

    set hass(hass) {
      const first = !this._hass && hass;
      const prevHaLang = this._hass?.language;
      this._hass = hass;
      if (hass && hass.connection && !this._metaLoaded) {
        this._metaLoaded = true;
        const lang = this._lang();
        Promise.allSettled([
          hass.connection.sendMessagePromise({ type: 'assist_pipeline/pipeline/list' }),
          hass.connection.sendMessagePromise({ type: 'config/area_registry/list' }),
          hass.connection.sendMessagePromise({ type: 'config/label_registry/list' })
        ]).then(([pipeRes, areaRes, labelRes]) => {
          if (pipeRes.status === 'fulfilled' && Array.isArray(pipeRes.value?.pipelines)) {
            this._pipelines = pipeRes.value.pipelines;
          }
          if (areaRes.status === 'fulfilled' && Array.isArray(areaRes.value)) {
            this._areas = areaRes.value
              .map((a) => ({ value: a.name, label: a.name, sub: a.area_id }))
              .sort((a, b) => a.label.localeCompare(b.label, lang));
          }
          if (labelRes.status === 'fulfilled' && Array.isArray(labelRes.value)) {
            this._labels = labelRes.value
              .map((l) => ({ value: l.label_id, label: l.name || l.label_id, sub: l.label_id }))
              .sort((a, b) => a.label.localeCompare(b.label, lang));
          }
          this._render();
        });
      } else if (first || ((!this._config.language || this._config.language === 'auto') && prevHaLang !== hass?.language)) {
        this._render();
      }
    }

    setConfig(config) {
      this._config = { ...DEFAULT_CARD_CONFIG, ...(config || {}) };
      this._render();
    }

    _emitChange(patch) {
      this._config = { ...this._config, ...patch };
      this.dispatchEvent(new CustomEvent('config-changed', {
        detail: { config: this._config },
        bubbles: true,
        composed: true
      }));
    }

    _triggerDemo(type) {
      window.dispatchEvent(new CustomEvent('neural-demo-effect', { detail: { type } }));
    }

    _getEntityOptions(domains) {
      const states = this._hass?.states || {};
      const order = new Map(domains.map((d, i) => [d, i]));
      const items = [];
      for (const [eid, st] of Object.entries(states)) {
        const dom = eid.split('.')[0];
        if (!order.has(dom)) continue;
        const name = st.attributes?.friendly_name || eid;
        items.push({ value: eid, label: name, sub: eid, _ord: order.get(dom) });
      }
      const lang = this._lang();
      items.sort((a, b) => (a._ord - b._ord) || a.label.localeCompare(b.label, lang));
      return items;
    }

    _renderPickerHtml({ id, options, selected, multiple = true, placeholder, emptyHint }) {
      const lang = this._lang();
      const ph = placeholder || t(lang, 'pk_placeholder_default');
      const eh = emptyHint || t(lang, 'pk_empty_default');
      const selList = multiple ? toList(selected) : (selected ? [String(selected).trim()] : []);
      const selSet = new Set(selList);
      const optMap = new Map(options.map((o) => [o.value, o]));
      const q = (this._searchQueries[id] || '').trim().toLowerCase();
      const filtered = q
        ? options.filter((o) => o.label.toLowerCase().includes(q) || o.value.toLowerCase().includes(q) || (o.sub || '').toLowerCase().includes(q))
        : options;
      const isOpen = this._openPickers.has(id);

      const chipsHtml = selList.length
        ? `<div class="chips">${selList.map((val) => {
            const o = optMap.get(val);
            const lbl = o ? o.label : val;
            return `<span class="chip"><span>${esc(lbl)}</span><button type="button" class="chip-x" data-picker-remove="${esc(id)}" data-val="${esc(val)}" title="${esc(t(lang, 'pk_remove'))}">×</button></span>`;
          }).join('')}</div>`
        : '';

      const listHtml = filtered.length
        ? filtered.slice(0, 80).map((o) => {
            const checked = selSet.has(o.value);
            return `
              <div class="pk-item ${checked ? 'sel' : ''}" data-picker-toggle="${esc(id)}" data-val="${esc(o.value)}" data-multi="${multiple ? '1' : '0'}">
                <input type="${multiple ? 'checkbox' : 'radio'}" ${checked ? 'checked' : ''} tabindex="-1" />
                <div class="pk-txt">
                  <div class="pk-lbl">${esc(o.label)}</div>
                  ${o.sub && o.sub !== o.label ? `<div class="pk-sub">${esc(o.sub)}</div>` : ''}
                </div>
              </div>
            `;
          }).join('')
        : `<div class="pk-empty">${esc(eh)}</div>`;

      return `
        <div class="picker" data-picker-box="${esc(id)}">
          ${chipsHtml}
          <div class="pk-input-row">
            <input type="text" class="pk-search" data-picker-search="${esc(id)}" placeholder="${esc(ph)}" value="${esc(this._searchQueries[id] || '')}" autocomplete="off" />
            <button type="button" class="pk-toggle-btn" data-picker-btn="${esc(id)}" title="${esc(t(lang, 'pk_toggle'))}">${isOpen ? '▴' : '▾'}</button>
          </div>
          <div class="pk-list ${isOpen ? 'open' : ''}" data-picker-list="${esc(id)}">${listHtml}</div>
        </div>
      `;
    }

    _bindPickers(pickerDefs) {
      const defMap = new Map(pickerDefs.map((d) => [d.id, d]));

      const applyToggle = (id, val, multiple) => {
        const def = defMap.get(id);
        if (!def) return;
        if (multiple) {
          const cur = new Set(toList(this._config[id]));
          if (cur.has(val)) cur.delete(val);
          else cur.add(val);
          this._emitChange({ [id]: Array.from(cur) });
        } else {
          const nextVal = this._config[id] === val ? '' : val;
          this._openPickers.delete(id);
          this._emitChange({ [id]: nextVal });
        }
        this._render();
        // Restore focus & cursor in search box if still open
        if (multiple && this._openPickers.has(id)) {
          const inp = this.shadowRoot.querySelector(`input[data-picker-search="${id}"]`);
          if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
        }
      };

      this.shadowRoot.querySelectorAll('[data-picker-remove]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const id = btn.dataset.pickerRemove;
          const val = btn.dataset.val;
          const def = defMap.get(id);
          if (!def) return;
          if (def.multiple) {
            const next = toList(this._config[id]).filter((v) => v !== val);
            this._emitChange({ [id]: next });
          } else {
            this._emitChange({ [id]: '' });
          }
          this._render();
        });
      });

      this.shadowRoot.querySelectorAll('[data-picker-btn]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const id = btn.dataset.pickerBtn;
          if (this._openPickers.has(id)) this._openPickers.delete(id);
          else this._openPickers.add(id);
          this._render();
        });
      });

      this.shadowRoot.querySelectorAll('[data-picker-search]').forEach((inp) => {
        const id = inp.dataset.pickerSearch;
        inp.addEventListener('focus', () => {
          if (!this._openPickers.has(id)) {
            this._openPickers.add(id);
            const listEl = this.shadowRoot.querySelector(`[data-picker-list="${id}"]`);
            if (listEl) listEl.classList.add('open');
            const btnEl = this.shadowRoot.querySelector(`[data-picker-btn="${id}"]`);
            if (btnEl) btnEl.textContent = '▴';
          }
        });
        inp.addEventListener('input', () => {
          this._searchQueries[id] = inp.value;
          this._openPickers.add(id);
          // Live-filter list DOM in place without losing input focus!
          const def = defMap.get(id);
          const listEl = this.shadowRoot.querySelector(`[data-picker-list="${id}"]`);
          if (!def || !listEl) return;
          const q = inp.value.trim().toLowerCase();
          const filtered = q
            ? def.options.filter((o) => o.label.toLowerCase().includes(q) || o.value.toLowerCase().includes(q) || (o.sub || '').toLowerCase().includes(q))
            : def.options;
          const selSet = new Set(def.multiple ? toList(this._config[id]) : (this._config[id] ? [String(this._config[id])] : []));
          listEl.innerHTML = filtered.length
            ? filtered.slice(0, 80).map((o) => {
                const checked = selSet.has(o.value);
                return `
                  <div class="pk-item ${checked ? 'sel' : ''}" data-picker-toggle="${esc(id)}" data-val="${esc(o.value)}" data-multi="${def.multiple ? '1' : '0'}">
                    <input type="${def.multiple ? 'checkbox' : 'radio'}" ${checked ? 'checked' : ''} tabindex="-1" />
                    <div class="pk-txt">
                      <div class="pk-lbl">${esc(o.label)}</div>
                      ${o.sub && o.sub !== o.label ? `<div class="pk-sub">${esc(o.sub)}</div>` : ''}
                    </div>
                  </div>
                `;
              }).join('')
            : `<div class="pk-empty">${esc(def.emptyHint || t(this._lang(), 'pk_no_matches'))}</div>`;
          listEl.classList.add('open');
          listEl.querySelectorAll('[data-picker-toggle]').forEach((item) => {
            item.addEventListener('click', (ev) => {
              ev.stopPropagation();
              applyToggle(item.dataset.pickerToggle, item.dataset.val, item.dataset.multi === '1');
            });
          });
        });
      });

      this.shadowRoot.querySelectorAll('[data-picker-toggle]').forEach((item) => {
        item.addEventListener('click', (e) => {
          e.stopPropagation();
          applyToggle(item.dataset.pickerToggle, item.dataset.val, item.dataset.multi === '1');
        });
      });
    }

    _render() {
      const c = this._config;
      const lang = this._lang();
      const tr = (k) => t(lang, k);
      const hiddenCats = new Set(Array.isArray(c.hidden_categories) ? c.hidden_categories : []);
      const isOpen = (key) => this._openSections.has(key) ? 'open' : '';

      const presenceOptions = this._getEntityOptions(['person', 'device_tracker', 'input_boolean', 'binary_sensor']);
      const timerOptions = this._getEntityOptions(['timer']);
      const powerSensorOptions = this._getEntityOptions(['binary_sensor', 'input_boolean', 'person', 'device_tracker']);
      const weatherOptions = this._getEntityOptions(['weather', 'sensor']);
      const energyOptions = this._getEntityOptions(['sensor']);
      const mediaPlayerOptions = this._getEntityOptions(['media_player']);
      const batteryOptions = this._getEntityOptions(['sensor', 'binary_sensor']).filter((o) => {
        const dc = this._hass?.states?.[o.value]?.attributes?.device_class || '';
        return dc === 'battery' || o.value.toLowerCase().includes('battery') || o.value.toLowerCase().includes('akku');
      });

      const pickerDefs = [
        { id: 'presence_entities', options: presenceOptions, selected: c.presence_entities, multiple: true, placeholder: tr('pk_presence_entities_ph'), emptyHint: tr('pk_presence_entities_empty') },
        { id: 'ignored_timers', options: timerOptions, selected: c.ignored_timers, multiple: true, placeholder: tr('pk_ignored_timers_ph'), emptyHint: tr('pk_ignored_timers_empty') },
        { id: 'hidden_areas', options: this._areas, selected: c.hidden_areas, multiple: true, placeholder: tr('pk_hidden_areas_ph'), emptyHint: tr('pk_hidden_areas_empty') },
        { id: 'exclude_label', options: this._labels, selected: c.exclude_label, multiple: true, placeholder: tr('pk_exclude_label_ph'), emptyHint: tr('pk_exclude_label_empty') },
        { id: 'presence_entity', options: powerSensorOptions, selected: c.presence_entity, multiple: false, placeholder: tr('pk_presence_entity_ph'), emptyHint: tr('pk_presence_entity_empty') },
        { id: 'arc_weather_entity', options: weatherOptions, selected: c.arc_weather_entity, multiple: false, placeholder: tr('pk_arc_weather_ph'), emptyHint: tr('pk_arc_weather_empty') },
        { id: 'arc_energy_entity', options: energyOptions, selected: c.arc_energy_entity, multiple: false, placeholder: tr('pk_arc_energy_ph'), emptyHint: tr('pk_arc_energy_empty') },
        { id: 'ignored_media_players', options: mediaPlayerOptions, selected: c.ignored_media_players, multiple: true, placeholder: tr('pk_ignored_media_ph'), emptyHint: tr('pk_ignored_media_empty') },
        { id: 'cpu_entity', options: energyOptions, selected: c.cpu_entity, multiple: false, placeholder: tr('pk_cpu_entity_ph'), emptyHint: tr('pk_cpu_entity_empty') },
        { id: 'air_quality_entity', options: energyOptions, selected: c.air_quality_entity, multiple: true, placeholder: tr('pk_air_quality_ph'), emptyHint: tr('pk_air_quality_empty') },
        { id: 'ignored_battery_entities', options: batteryOptions.length ? batteryOptions : energyOptions, selected: c.ignored_battery_entities, multiple: true, placeholder: tr('pk_ignored_battery_ph'), emptyHint: tr('pk_ignored_battery_empty') }
      ];

      this.shadowRoot.innerHTML = `
        <style>
          .wrap { display: flex; flex-direction: column; gap: 8px; padding: 4px 0; font-family: var(--paper-font-body1_-_font-family, sans-serif); }
          details {
            border: 1px solid var(--divider-color, rgba(255,255,255,0.12));
            border-radius: 10px;
            background: rgba(255,255,255,0.02);
            overflow: hidden;
          }
          summary {
            padding: 10px 12px; font-size: 13px; font-weight: 600; cursor: pointer;
            list-style: none; display: flex; align-items: center; justify-content: space-between; user-select: none;
          }
          summary::-webkit-details-marker { display: none; }
          summary::after { content: '▸'; opacity: 0.65; transition: transform 0.15s; }
          details[open] > summary::after { transform: rotate(90deg); }
          details.adv-sec {
            margin-top: 10px;
            border: 1px dashed var(--divider-color, rgba(255,255,255,0.16));
            border-radius: 8px;
            background: rgba(255,255,255,0.015);
          }
          details.adv-sec > summary {
            padding: 8px 10px; font-size: 12px; font-weight: 600; opacity: 0.82;
          }
          details.adv-sec > .sec-body { padding: 4px 10px 10px; }
          .sec-body { padding: 4px 12px 12px; border-top: 1px solid var(--divider-color, rgba(255,255,255,0.08)); }
          .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; padding-top: 8px; }
          .row { display: flex; flex-direction: column; gap: 4px; }
          .full { grid-column: 1 / -1; }
          label { font-size: 12px; font-weight: 500; opacity: 0.85; }
          .hint { font-size: 11px; opacity: 0.62; line-height: 1.35; }
          select, input[type="text"], input[type="number"], input[type="time"] {
            padding: 7px 9px; border-radius: 6px; border: 1px solid var(--divider-color, #444);
            background: var(--card-background-color, #1c1c1c); color: var(--primary-text-color, #fff); font-size: 13px;
            width: 100%; box-sizing: border-box;
          }
          input[type="range"] {
            width: 100%; margin: 2px 0; accent-color: var(--primary-color, #ffaa38); cursor: pointer;
          }
          .chk { display: flex; align-items: center; gap: 8px; padding-top: 4px; font-size: 12.5px; cursor: pointer; }
          .chk.disabled { opacity: 0.45; pointer-events: none; }
          .cat-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 4px 10px; padding-top: 4px; }
          .demo-row { display: flex; flex-wrap: wrap; gap: 6px; padding-top: 8px; }
          .demo-btn {
            padding: 6px 11px; border-radius: 999px; font-size: 12px; cursor: pointer;
            border: 1px solid var(--primary-color, #ffaa38);
            background: rgba(255, 170, 56, 0.14); color: var(--primary-text-color, #fff);
          }
          .demo-btn:hover { background: rgba(255, 170, 56, 0.30); }

          /* Searchable Multi-Select Picker */
          .picker { display: flex; flex-direction: column; gap: 5px; }
          .chips { display: flex; flex-wrap: wrap; gap: 5px; }
          .chip {
            display: inline-flex; align-items: center; gap: 5px;
            padding: 3px 8px; border-radius: 999px; font-size: 11.5px;
            background: rgba(255, 170, 56, 0.18); border: 1px solid rgba(255, 170, 56, 0.48);
            color: var(--primary-text-color, #fff);
          }
          .chip-x {
            border: none; background: transparent; color: inherit; cursor: pointer;
            font-size: 14px; line-height: 1; padding: 0 1px; opacity: 0.78;
          }
          .chip-x:hover { opacity: 1; }
          .pk-input-row { display: flex; gap: 4px; }
          .pk-search { flex: 1; }
          .pk-toggle-btn {
            width: 32px; flex-shrink: 0; border-radius: 6px;
            border: 1px solid var(--divider-color, #444);
            background: var(--card-background-color, #1c1c1c);
            color: var(--primary-text-color, #fff); cursor: pointer; font-size: 12px;
          }
          .pk-list {
            display: none; max-height: 180px; overflow-y: auto;
            border: 1px solid var(--divider-color, #444); border-radius: 8px;
            background: var(--card-background-color, #161616);
          }
          .pk-list.open { display: block; }
          .pk-item {
            display: flex; align-items: center; gap: 8px; padding: 6px 9px;
            cursor: pointer; border-bottom: 1px solid rgba(255,255,255,0.04);
          }
          .pk-item:hover { background: rgba(255, 170, 56, 0.12); }
          .pk-item.sel { background: rgba(255, 170, 56, 0.18); }
          .pk-item input { pointer-events: none; margin: 0; accent-color: #ffaa38; }
          .pk-txt { min-width: 0; flex: 1; }
          .pk-lbl { font-size: 12.5px; font-weight: 500; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
          .pk-sub { font-size: 10.5px; opacity: 0.6; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
          .pk-empty { padding: 10px; font-size: 11.5px; opacity: 0.65; text-align: center; }
        </style>

        <div class="wrap">
          <!-- 1. DISPLAY & PERFORMANCE -->
          <details data-sec="display" ${isOpen('display')}>
            <summary>${esc(tr('sec_display'))}</summary>
            <div class="sec-body">
              <div class="grid">
                <div class="row">
                  <label>${esc(tr('lbl_sphere_layout'))}</label>
                  <select id="sphere_layout">
                    <option value="compact" ${(c.sphere_layout || 'compact') === 'compact' ? 'selected' : ''}>${esc(tr('opt_layout_compact'))}</option>
                    <option value="expanded" ${c.sphere_layout === 'expanded' ? 'selected' : ''}>${esc(tr('opt_layout_expanded'))}</option>
                  </select>
                </div>

                <div class="row">
                  <label>${esc(tr('lbl_quality'))}</label>
                  <select id="quality">
                    <option value="auto" ${c.quality === 'auto' ? 'selected' : ''}>${esc(tr('opt_quality_auto'))}</option>
                    <option value="low" ${c.quality === 'low' ? 'selected' : ''}>${esc(tr('opt_quality_low'))}</option>
                    <option value="medium" ${c.quality === 'medium' ? 'selected' : ''}>${esc(tr('opt_quality_medium'))}</option>
                    <option value="high" ${c.quality === 'high' ? 'selected' : ''}>${esc(tr('opt_quality_high'))}</option>
                  </select>
                </div>

                <div class="row">
                  <label>${esc(tr('lbl_fps_limit'))}</label>
                  <select id="fps_limit">
                    <option value="0" ${!Number(c.fps_limit) ? 'selected' : ''}>${esc(tr('opt_fps_0'))}</option>
                    <option value="144" ${Number(c.fps_limit) === 144 ? 'selected' : ''}>${esc(tr('opt_fps_144'))}</option>
                    <option value="120" ${Number(c.fps_limit) === 120 ? 'selected' : ''}>${esc(tr('opt_fps_120'))}</option>
                    <option value="90" ${Number(c.fps_limit) === 90 ? 'selected' : ''}>${esc(tr('opt_fps_90'))}</option>
                    <option value="60" ${Number(c.fps_limit) === 60 ? 'selected' : ''}>${esc(tr('opt_fps_60'))}</option>
                    <option value="45" ${Number(c.fps_limit) === 45 ? 'selected' : ''}>${esc(tr('opt_fps_45'))}</option>
                    <option value="30" ${Number(c.fps_limit) === 30 ? 'selected' : ''}>${esc(tr('opt_fps_30'))}</option>
                  </select>
                </div>

                <div class="row">
                  <label>${esc(tr('lbl_color_theme'))}</label>
                  <select id="color_theme">
                    <option value="neural_gold" ${c.color_theme === 'neural_gold' ? 'selected' : ''}>${esc(tr('opt_theme_neural_gold'))}</option>
                    <option value="copper_ember" ${c.color_theme === 'copper_ember' ? 'selected' : ''}>${esc(tr('opt_theme_copper_ember'))}</option>
                    <option value="butler_blue" ${c.color_theme === 'butler_blue' ? 'selected' : ''}>${esc(tr('opt_theme_butler_blue'))}</option>
                    <option value="crimson_core" ${c.color_theme === 'crimson_core' ? 'selected' : ''}>${esc(tr('opt_theme_crimson_core'))}</option>
                    <option value="white_gold" ${c.color_theme === 'white_gold' ? 'selected' : ''}>${esc(tr('opt_theme_white_gold'))}</option>
                  </select>
                </div>

                <div class="row">
                  <label>${esc(tr('lbl_core_style'))}</label>
                  <select id="core_style">
                    <option value="classic" ${(c.core_style || 'classic') === 'classic' ? 'selected' : ''}>${esc(tr('opt_core_classic'))}</option>
                    <option value="natural" ${c.core_style === 'natural' ? 'selected' : ''}>${esc(tr('opt_core_natural'))}</option>
                  </select>
                </div>

                <div class="row">
                  <label>${esc(tr('lbl_height'))}</label>
                  <input type="text" id="height" value="${esc(c.height || '520px')}" />
                </div>

                <div class="row full">
                  <label class="chk"><input type="checkbox" id="fullscreen" ${c.fullscreen ? 'checked' : ''} /> ${esc(tr('chk_fullscreen'))}</label>
                  <label class="chk"><input type="checkbox" id="enable_node_inspection" ${c.enable_node_inspection ? 'checked' : ''} /> ${esc(tr('chk_node_inspection'))}</label>
                </div>
              </div>

              <details class="adv-sec" data-sec="display_adv" ${isOpen('display_adv')}>
                <summary>${esc(tr('sec_advanced'))}</summary>
                <div class="sec-body">
                  <div class="grid">
                    <div class="row">
                      <label>${esc(tr('lbl_color_mode'))}</label>
                      <select id="color_mode">
                        <option value="neural" ${c.color_mode === 'neural' ? 'selected' : ''}>${esc(tr('opt_mode_neural'))}</option>
                        <option value="areas" ${c.color_mode === 'areas' ? 'selected' : ''}>${esc(tr('opt_mode_areas'))}</option>
                        <option value="shells" ${c.color_mode === 'shells' ? 'selected' : ''}>${esc(tr('opt_mode_shells'))}</option>
                        <option value="types" ${c.color_mode === 'types' ? 'selected' : ''}>${esc(tr('opt_mode_types'))}</option>
                      </select>
                    </div>

                    <div class="row">
                      <label>${esc(tr('lbl_node_style'))}</label>
                      <select id="node_style">
                        <option value="glow" ${c.node_style === 'glow' ? 'selected' : ''}>${esc(tr('opt_node_glow'))}</option>
                        <option value="star" ${c.node_style === 'star' ? 'selected' : ''}>${esc(tr('opt_node_star'))}</option>
                        <option value="ring" ${c.node_style === 'ring' ? 'selected' : ''}>${esc(tr('opt_node_ring'))}</option>
                        <option value="crisp" ${c.node_style === 'crisp' ? 'selected' : ''}>${esc(tr('opt_node_crisp'))}</option>
                      </select>
                    </div>

                    <div class="row full">
                      <label>${esc(tr('lbl_outer_rail_style'))}</label>
                      <select id="outer_rail_style">
                        <option value="double_rungs" ${c.outer_rail_style === 'double_rungs' ? 'selected' : ''}>${esc(tr('opt_rail_double'))}</option>
                        <option value="single" ${c.outer_rail_style === 'single' ? 'selected' : ''}>${esc(tr('opt_rail_single'))}</option>
                        <option value="none" ${c.outer_rail_style === 'none' ? 'selected' : ''}>${esc(tr('opt_rail_none'))}</option>
                      </select>
                    </div>

                    <div class="row">
                      <label>${esc(tr('lbl_rotation_speed'))}</label>
                      <input type="number" id="rotation_speed" min="0" max="2.5" step="0.05" value="${c.rotation_speed}" />
                    </div>

                    <div class="row">
                      <label>${esc(tr('lbl_pulse_speed'))}</label>
                      <input type="number" id="pulse_speed" min="0.4" max="3.0" step="0.1" value="${c.pulse_speed}" />
                    </div>

                    <div class="row full ${c.core_style === 'natural' ? '' : 'disabled'}">
                      <label>${esc(tr('lbl_natural_core_scale'))}: <strong id="natural_core_scale_val">${Math.round((Number(c.natural_core_scale ?? 1.0)) * 100)}%</strong></label>
                      <input type="range" id="natural_core_scale" min="50" max="180" step="5" value="${Math.round((Number(c.natural_core_scale ?? 1.0)) * 100)}" ${c.core_style === 'natural' ? '' : 'disabled'} />
                    </div>

                    <div class="row full">
                      <label class="chk"><input type="checkbox" id="transparent_background" ${c.transparent_background ? 'checked' : ''} /> ${esc(tr('chk_transparent_bg'))}</label>
                      <label class="chk"><input type="checkbox" id="enable_living_core" ${c.enable_living_core !== false ? 'checked' : ''} /> ${esc(tr('chk_living_core'))}</label>
                      <label class="chk"><input type="checkbox" id="enable_real_light_colors" ${c.enable_real_light_colors !== false ? 'checked' : ''} /> ${esc(tr('chk_real_light_colors'))}</label>
                      <label class="chk"><input type="checkbox" id="enable_synapse_cascades" ${c.enable_synapse_cascades ? 'checked' : ''} /> ${esc(tr('chk_synapse_cascades'))}</label>
                      <label class="chk"><input type="checkbox" id="enable_idle_breathing" ${c.enable_idle_breathing !== false ? 'checked' : ''} /> ${esc(tr('chk_idle_breathing'))}</label>
                      <label class="chk"><input type="checkbox" id="enable_speech_waves" ${c.enable_speech_waves !== false ? 'checked' : ''} /> ${esc(tr('chk_speech_waves'))}</label>
                      <label class="chk"><input type="checkbox" id="enable_arm_waves" ${c.enable_arm_waves !== false ? 'checked' : ''} /> ${esc(tr('chk_arm_waves'))}</label>
                      <label class="chk ${c.enable_air_quality_dust ? 'disabled' : ''}"><input type="checkbox" id="show_micro_dust" ${(!c.enable_air_quality_dust && c.show_micro_dust !== false) ? 'checked' : ''} ${c.enable_air_quality_dust ? 'disabled' : ''} /> ${esc(tr('chk_micro_dust'))} ${esc(c.enable_air_quality_dust ? tr('hint_micro_dust_aqi') : tr('hint_micro_dust_off'))}</label>
                      <label class="chk"><input type="checkbox" id="show_core_rings" ${c.show_core_rings !== false ? 'checked' : ''} /> ${esc(tr('chk_core_rings'))}</label>
                      <label class="chk"><input type="checkbox" id="show_hub_trunks" ${c.show_hub_trunks !== false ? 'checked' : ''} /> ${esc(tr('chk_hub_trunks'))}</label>
                      <label class="chk"><input type="checkbox" id="show_room_rails" ${c.show_room_rails !== false ? 'checked' : ''} /> ${esc(tr('chk_room_rails'))}</label>
                      <label class="chk"><input type="checkbox" id="show_config_diagnostic" ${c.show_config_diagnostic !== false ? 'checked' : ''} /> ${esc(tr('chk_config_diag'))}</label>
                      <label class="chk"><input type="checkbox" id="hide_orphan_unavailable" ${c.hide_orphan_unavailable ? 'checked' : ''} /> ${tr('chk_hide_orphan')}</label>
                    </div>
                  </div>
                </div>
              </details>
            </div>
          </details>

          <!-- 2. VOICE ASSISTANT & FEEDBACK -->
          <details data-sec="assist" ${isOpen('assist')}>
            <summary>${esc(tr('sec_assist'))}</summary>
            <div class="sec-body">
              <div class="grid">
                <div class="row ${c.assist_pipeline ? '' : 'full'}">
                  <label>${esc(tr('lbl_assist_pipeline'))}</label>
                  <select id="assist_pipeline">
                    <option value="" ${!c.assist_pipeline ? 'selected' : ''}>${esc(tr('opt_assist_off'))}</option>
                    <option value="preferred" ${c.assist_pipeline === 'preferred' ? 'selected' : ''}>${esc(tr('opt_assist_preferred'))}</option>
                    ${this._pipelines.map((p) => {
                      const pLang = p.language ? ` (${p.language})` : '';
                      return `<option value="${esc(p.id)}" ${c.assist_pipeline === p.id ? 'selected' : ''}>${esc(p.name || p.id)}${esc(pLang)}</option>`;
                    }).join('')}
                  </select>
                </div>

                ${c.assist_pipeline ? `
                  <div class="row">
                    <label>${esc(tr('lbl_assist_context'))}</label>
                    <input type="number" id="assist_context_timeout" min="0" max="1800" step="10" value="${c.assist_context_timeout ?? 180}" />
                  </div>
                  <div class="row full">
                    <label>${esc(tr('lbl_assist_tts_volume'))}: <strong id="assist_tts_volume_val">${Math.round(c.assist_tts_volume ?? 100)} %</strong></label>
                    <input type="range" id="assist_tts_volume" min="20" max="250" step="10" value="${c.assist_tts_volume ?? 100}" />
                    <span class="hint">${esc(tr('hint_assist_tts_volume'))}</span>
                  </div>
                ` : ''}

                <div class="row full">
                  <label>${esc(tr('lbl_sat_delay'))}</label>
                  <input type="number" id="satellite_speech_delay" min="0" max="5" step="0.1" value="${c.satellite_speech_delay ?? 0}" />
                  <span class="hint">${esc(tr('hint_sat_delay'))}</span>
                </div>

                <div class="row full">
                  <label class="chk"><input type="checkbox" id="enable_satellite_origin" ${c.enable_satellite_origin !== false ? 'checked' : ''} /> ${esc(tr('chk_sat_origin'))}</label>
                  <label class="chk"><input type="checkbox" id="show_subtitles" ${c.show_subtitles ? 'checked' : ''} /> ${esc(tr('chk_subtitles'))}</label>
                  <label class="chk"><input type="checkbox" id="enable_edge_glow" ${c.enable_edge_glow ? 'checked' : ''} /> ${esc(tr('chk_edge_glow'))}</label>
                  <label class="chk"><input type="checkbox" id="enable_ai_theme" ${c.enable_ai_theme ? 'checked' : ''} /> ${esc(tr('chk_ai_theme'))}</label>
                </div>

                ${c.enable_ai_theme ? `
                  <div class="row">
                    <label>${esc(tr('lbl_ai_color_mode'))}</label>
                    <select id="ai_color_mode">
                      <option value="neural" ${(c.ai_color_mode || 'neural') === 'neural' ? 'selected' : ''}>${esc(tr('opt_mode_neural'))}</option>
                      <option value="areas" ${c.ai_color_mode === 'areas' ? 'selected' : ''}>${esc(tr('opt_mode_areas'))}</option>
                      <option value="shells" ${c.ai_color_mode === 'shells' ? 'selected' : ''}>${esc(tr('opt_mode_shells'))}</option>
                      <option value="types" ${c.ai_color_mode === 'types' ? 'selected' : ''}>${esc(tr('opt_mode_types'))}</option>
                    </select>
                  </div>
                  <div class="row">
                    <label>${esc(tr('lbl_ai_color_theme'))}</label>
                    <select id="ai_color_theme">
                      <option value="butler_blue" ${(c.ai_color_theme || 'butler_blue') === 'butler_blue' ? 'selected' : ''}>${esc(tr('opt_theme_butler_blue'))}</option>
                      <option value="neural_gold" ${c.ai_color_theme === 'neural_gold' ? 'selected' : ''}>${esc(tr('opt_theme_neural_gold'))}</option>
                      <option value="copper_ember" ${c.ai_color_theme === 'copper_ember' ? 'selected' : ''}>${esc(tr('opt_theme_copper_ember'))}</option>
                      <option value="crimson_core" ${c.ai_color_theme === 'crimson_core' ? 'selected' : ''}>${esc(tr('opt_theme_crimson_core'))}</option>
                      <option value="white_gold" ${c.ai_color_theme === 'white_gold' ? 'selected' : ''}>${esc(tr('opt_theme_white_gold'))}</option>
                    </select>
                  </div>
                ` : ''}
              </div>

              <details class="adv-sec" data-sec="assist_adv" ${isOpen('assist_adv')}>
                <summary>${esc(tr('sec_advanced'))}</summary>
                <div class="sec-body">
                  <div class="grid">
                    <div class="row full">
                      <label>${esc(tr('lbl_auto_continue'))}</label>
                      <select id="assist_auto_continue">
                        <option value="ha_only" ${(c.assist_auto_continue || 'ha_only') === 'ha_only' ? 'selected' : ''}>${esc(tr('opt_cont_ha'))}</option>
                        <option value="question" ${c.assist_auto_continue === 'question' ? 'selected' : ''}>${esc(tr('opt_cont_question'))}</option>
                        <option value="off" ${c.assist_auto_continue === 'off' ? 'selected' : ''}>${esc(tr('opt_cont_off'))}</option>
                      </select>
                    </div>
                    <div class="row full">
                      <label>${esc(tr('lbl_subtitle_ai_name'))}</label>
                      <input type="text" id="subtitle_ai_name" placeholder="Neural Matrix" value="${esc(c.subtitle_ai_name ?? 'Neural Matrix')}" />
                    </div>
                    <div class="row">
                      <label>${esc(tr('lbl_subtitle_font_size'))}</label>
                      <input type="number" id="subtitle_font_size" min="10" max="36" step="1" value="${c.subtitle_font_size ?? 13}" />
                    </div>
                    <div class="row">
                      <label>${esc(tr('lbl_subtitle_duration'))}</label>
                      <input type="number" id="subtitle_duration" min="2" max="30" step="1" value="${c.subtitle_duration ?? 6}" />
                    </div>
                  </div>
                </div>
              </details>
            </div>
          </details>

          <!-- 3. TIMERS, EFFECTS & LIVE DATA -->
          <details data-sec="data" ${isOpen('data')}>
            <summary>${esc(tr('sec_data'))}</summary>
            <div class="sec-body">
              <div class="grid">
                <div class="row full">
                  <label>${esc(tr('lbl_presence_entities'))}</label>
                  ${this._renderPickerHtml(pickerDefs[0])}
                  <span class="hint">${esc(tr('hint_presence_entities'))}</span>
                </div>

                <div class="row full">
                  <label class="chk"><input type="checkbox" id="enable_timers" ${c.enable_timers ? 'checked' : ''} /> ${esc(tr('chk_timers'))}</label>
                </div>
                ${c.enable_timers ? `
                  <div class="row full">
                    <label>${esc(tr('lbl_ignored_timers'))}</label>
                    ${this._renderPickerHtml(pickerDefs[1])}
                    <span class="hint">${esc(tr('hint_ignored_timers'))}</span>
                  </div>
                ` : ''}

                <div class="row full">
                  <label class="chk"><input type="checkbox" id="enable_open_windows" ${c.enable_open_windows !== false ? 'checked' : ''} /> ${esc(tr('chk_open_windows'))}</label>
                  <label class="chk"><input type="checkbox" id="enable_air_quality_dust" ${c.enable_air_quality_dust ? 'checked' : ''} /> ${esc(tr('chk_aqi_dust'))}</label>
                </div>
                ${c.enable_air_quality_dust ? `
                  <div class="row full">
                    <label>${esc(tr('lbl_aqi_sensors'))}</label>
                    ${this._renderPickerHtml(pickerDefs[9])}
                    <span class="hint">${esc(tr('hint_aqi_sensors'))}</span>
                  </div>
                ` : ''}

                <div class="row full">
                  <label class="chk"><input type="checkbox" id="enable_power_flow" ${c.enable_power_flow ? 'checked' : ''} /> ${esc(tr('chk_power_flow'))}</label>
                  <label class="chk"><input type="checkbox" id="enable_music_rhythm" ${c.enable_music_rhythm !== false ? 'checked' : ''} /> ${esc(tr('chk_music_rhythm'))}</label>
                </div>
                ${c.enable_music_rhythm !== false ? `
                  <div class="row full">
                    <label>${esc(tr('lbl_ignored_media'))}</label>
                    ${this._renderPickerHtml(pickerDefs[7])}
                  </div>
                ` : ''}

                <div class="row full">
                  <label class="chk"><input type="checkbox" id="enable_cpu_heartbeat" ${c.enable_cpu_heartbeat ? 'checked' : ''} /> ${esc(tr('chk_cpu_heartbeat'))}</label>
                </div>
                ${c.enable_cpu_heartbeat ? `
                  <div class="row full">
                    <label>${esc(tr('lbl_cpu_entity'))}</label>
                    ${this._renderPickerHtml(pickerDefs[8])}
                  </div>
                ` : ''}

                <div class="row full">
                  <label class="chk"><input type="checkbox" id="enable_low_battery" ${c.enable_low_battery !== false ? 'checked' : ''} /> ${esc(tr('chk_low_battery'))}</label>
                </div>
                ${c.enable_low_battery !== false ? `
                  <div class="row full">
                    <label>${esc(tr('lbl_ignored_battery'))}</label>
                    ${this._renderPickerHtml(pickerDefs[10])}
                  </div>
                  <div class="row">
                    <label>${esc(tr('lbl_battery_threshold'))}</label>
                    <input type="number" id="low_battery_threshold" min="1" max="50" step="1" value="${c.low_battery_threshold ?? 15}" />
                  </div>
                ` : ''}

                <div class="row full">
                  <label class="chk"><input type="checkbox" id="enable_service_effects" ${c.enable_service_effects !== false ? 'checked' : ''} /> ${esc(tr('chk_service_effects'))}</label>
                </div>
              </div>

              <details class="adv-sec" data-sec="data_adv" ${isOpen('data_adv')}>
                <summary>${esc(tr('sec_advanced'))}</summary>
                <div class="sec-body">
                  <div class="grid">
                    <div class="row">
                      <label>${esc(tr('lbl_effect_duration'))}</label>
                      <input type="number" id="effect_default_duration" min="1" max="120" step="0.5" value="${c.effect_default_duration ?? 5}" />
                    </div>
                    <div class="row">
                      <label>${esc(tr('lbl_music_mode'))}</label>
                      <select id="music_rhythm_mode">
                        <option value="waves" ${(c.music_rhythm_mode || 'waves') === 'waves' ? 'selected' : ''}>${esc(tr('opt_music_waves'))}</option>
                        <option value="core" ${c.music_rhythm_mode === 'core' ? 'selected' : ''}>${esc(tr('opt_music_core'))}</option>
                        <option value="both" ${c.music_rhythm_mode === 'both' ? 'selected' : ''}>${esc(tr('opt_music_both'))}</option>
                      </select>
                    </div>
                    <div class="row full">
                      <label class="chk"><input type="checkbox" id="show_unavailable_red" ${c.show_unavailable_red ? 'checked' : ''} /> ${esc(tr('chk_unavail_red'))}</label>
                    </div>
                  </div>
                </div>
              </details>
            </div>
          </details>

          <!-- 4. 3D HOLOGRAM BARS -->
          <details data-sec="holo_arcs" ${isOpen('holo_arcs')}>
            <summary>${esc(tr('sec_holo_arcs'))}</summary>
            <div class="sec-body">
              <div class="grid">
                <div class="row full">
                  <label class="chk"><input type="checkbox" id="enable_arc_sun" ${c.enable_arc_sun ? 'checked' : ''} /> ${esc(tr('chk_arc_sun'))}</label>
                  ${c.enable_arc_sun ? `<label class="chk" style="padding-left:22px;"><input type="checkbox" id="arc_sun_tint" ${c.arc_sun_tint !== false ? 'checked' : ''} /> ${esc(tr('chk_arc_sun_tint'))}</label>` : ''}
                  <label class="chk"><input type="checkbox" id="enable_arc_moon" ${c.enable_arc_moon ? 'checked' : ''} /> ${esc(tr('chk_arc_moon'))}</label>
                  ${c.enable_arc_moon ? `<label class="chk" style="padding-left:22px;"><input type="checkbox" id="arc_moon_tint" ${c.arc_moon_tint !== false ? 'checked' : ''} /> ${esc(tr('chk_arc_moon_tint'))}</label>` : ''}
                  <label class="chk"><input type="checkbox" id="enable_arc_presence" ${c.enable_arc_presence ? 'checked' : ''} /> ${esc(tr('chk_arc_presence'))}</label>
                  <label class="chk"><input type="checkbox" id="enable_arc_ai_gyro" ${c.enable_arc_ai_gyro ? 'checked' : ''} /> ${esc(tr('chk_arc_ai_gyro'))}</label>
                  <label class="chk"><input type="checkbox" id="enable_arc_weather" ${c.enable_arc_weather ? 'checked' : ''} /> ${esc(tr('chk_arc_weather'))}</label>
                  <label class="chk"><input type="checkbox" id="enable_arc_energy" ${c.enable_arc_energy ? 'checked' : ''} /> ${esc(tr('chk_arc_energy'))}</label>
                </div>

                ${c.enable_arc_weather ? `
                  <div class="row full">
                    <label>${esc(tr('lbl_arc_weather_src'))}</label>
                    ${this._renderPickerHtml(pickerDefs[5])}
                  </div>
                ` : ''}

                ${c.enable_arc_energy ? `
                  <div class="row full">
                    <label>${esc(tr('lbl_arc_energy_src'))}</label>
                    ${this._renderPickerHtml(pickerDefs[6])}
                  </div>
                  <div class="row">
                    <label>${esc(tr('lbl_arc_energy_max'))}</label>
                    <input type="number" id="arc_energy_max" min="50" max="50000" step="100" value="${c.arc_energy_max ?? 3500}" />
                  </div>
                ` : ''}
              </div>
            </div>
          </details>

          <!-- 5. FILTERS -->
          <details data-sec="filter" ${isOpen('filter')}>
            <summary>${esc(tr('sec_filter'))}</summary>
            <div class="sec-body">
              <div class="grid">
                <div class="row full">
                  <label>${esc(tr('lbl_hidden_areas'))}</label>
                  ${this._renderPickerHtml(pickerDefs[2])}
                </div>

                <div class="row full">
                  <label>${esc(tr('lbl_exclude_label'))}</label>
                  ${this._renderPickerHtml(pickerDefs[3])}
                  <span class="hint">${esc(tr('hint_exclude_label'))}</span>
                </div>

                <div class="row full">
                  <label>${esc(tr('lbl_visible_cats'))}</label>
                  <div class="cat-grid">
                    <label class="chk"><input type="checkbox" data-cat="automations" ${!hiddenCats.has('automations') ? 'checked' : ''} /> ${esc(tr('cat_automations'))}</label>
                    <label class="chk"><input type="checkbox" data-cat="scripts" ${!hiddenCats.has('scripts') ? 'checked' : ''} /> ${esc(tr('cat_scripts'))}</label>
                    <label class="chk"><input type="checkbox" data-cat="lights" ${!hiddenCats.has('lights') ? 'checked' : ''} /> ${esc(tr('cat_lights'))}</label>
                    <label class="chk"><input type="checkbox" data-cat="sensors" ${!hiddenCats.has('sensors') ? 'checked' : ''} /> ${esc(tr('cat_sensors'))}</label>
                    <label class="chk"><input type="checkbox" data-cat="trackers" ${!hiddenCats.has('trackers') ? 'checked' : ''} /> ${esc(tr('cat_trackers'))}</label>
                    <label class="chk"><input type="checkbox" data-cat="media" ${!hiddenCats.has('media') ? 'checked' : ''} /> ${esc(tr('cat_media'))}</label>
                  </div>
                </div>
              </div>
            </div>
          </details>

          <!-- 6. BRIGHTNESS & POWER SAVING -->
          <details data-sec="power" ${isOpen('power')}>
            <summary>${esc(tr('sec_power'))}</summary>
            <div class="sec-body">
              <div class="grid">
                <div class="row full">
                  <label class="chk"><input type="checkbox" id="enable_schedule_dimming" ${c.enable_schedule_dimming ? 'checked' : ''} /> ${esc(tr('chk_schedule_dim'))}</label>
                </div>

                ${c.enable_schedule_dimming ? `
                  <div class="row">
                    <label>${esc(tr('lbl_dim_start'))}</label>
                    <input type="time" id="dim_start" value="${esc(c.dim_start || '23:00')}" />
                  </div>
                  <div class="row">
                    <label>${esc(tr('lbl_dim_end'))}</label>
                    <input type="time" id="dim_end" value="${esc(c.dim_end || '07:00')}" />
                  </div>
                  <div class="row">
                    <label>${esc(tr('lbl_dim_brightness'))}</label>
                    <input type="number" id="dim_brightness" min="5" max="100" step="5" value="${c.dim_brightness ?? 30}" />
                  </div>
                  <div class="row full">
                    <label class="chk"><input type="checkbox" id="dim_wake_full_brightness" ${c.dim_wake_full_brightness !== false ? 'checked' : ''} /> ${esc(tr('chk_dim_wake_ai'))}</label>
                  </div>
                ` : ''}

                <div class="row full">
                  <label>${esc(tr('lbl_presence_sensor'))}</label>
                  ${this._renderPickerHtml(pickerDefs[4])}
                </div>

                ${c.presence_entity ? `
                  <div class="row full">
                    <label>${esc(tr('lbl_presence_idle'))}</label>
                    <select id="presence_idle_mode">
                      <option value="dim" ${(c.presence_idle_mode || 'dim') === 'dim' ? 'selected' : ''}>${esc(tr('opt_idle_dim'))}</option>
                      <option value="off" ${c.presence_idle_mode === 'off' ? 'selected' : ''}>${esc(tr('opt_idle_off'))}</option>
                    </select>
                  </div>
                  <div class="row full">
                    <label class="chk"><input type="checkbox" id="presence_wake_from_dim" ${c.presence_wake_from_dim ? 'checked' : ''} /> ${esc(tr('chk_presence_wake'))}</label>
                    <span class="hint">${esc(tr('hint_presence_wake'))}</span>
                  </div>
                ` : ''}
              </div>
            </div>
          </details>

          <!-- 7. LIVE DEMO -->
          <details data-sec="demo" ${isOpen('demo')}>
            <summary>${esc(tr('sec_demo'))}</summary>
            <div class="sec-body">
              <div class="hint">${esc(tr('hint_demo'))}</div>
              <div class="demo-row">
                <button type="button" class="demo-btn" data-demo="shockwave">${esc(tr('btn_demo_shockwave'))}</button>
                <button type="button" class="demo-btn" data-demo="alarm">${esc(tr('btn_demo_alarm'))}</button>
                <button type="button" class="demo-btn" data-demo="core_burst">${esc(tr('btn_demo_core_burst'))}</button>
                <button type="button" class="demo-btn" data-demo="timer">${esc(tr('btn_demo_timer'))}</button>
                <button type="button" class="demo-btn" data-demo="power">${esc(tr('btn_demo_power'))}</button>
                <button type="button" class="demo-btn" data-demo="ai">${esc(tr('btn_demo_ai'))}</button>
                <button type="button" class="demo-btn" data-demo="clear">${esc(tr('btn_demo_clear'))}</button>
              </div>
            </div>
          </details>

          <!-- 8. LANGUAGE -->
          <details data-sec="language" ${isOpen('language')}>
            <summary>${esc(tr('sec_language'))}</summary>
            <div class="sec-body">
              <div class="grid">
                <div class="row full">
                  <label>${esc(tr('lbl_language'))}</label>
                  <select id="language">
                    ${LANGUAGE_OPTIONS.map((opt) => {
                      const lbl = opt.labelKey ? tr(opt.labelKey) : opt.label;
                      const curLang = c.language || 'auto';
                      return `<option value="${esc(opt.value)}" ${curLang === opt.value ? 'selected' : ''}>${esc(lbl)}</option>`;
                    }).join('')}
                  </select>
                  <span class="hint">${esc(tr('hint_language'))}</span>
                </div>
              </div>
            </div>
          </details>
        </div>
      `;

      // Track open/closed <details> sections across re-renders
      this.shadowRoot.querySelectorAll('details[data-sec]').forEach((el) => {
        el.addEventListener('toggle', () => {
          const key = el.dataset.sec;
          if (el.open) this._openSections.add(key);
          else this._openSections.delete(key);
        });
      });

      this._bindPickers(pickerDefs);

      const bindSelect = (id, rerender = false) => {
        this.shadowRoot.getElementById(id)?.addEventListener('change', (e) => {
          this._emitChange({ [id]: e.target.value });
          if (rerender) this._render();
        });
      };
      const bindText = (id) => {
        this.shadowRoot.getElementById(id)?.addEventListener('change', (e) => {
          this._emitChange({ [id]: e.target.value.trim() });
        });
      };
      const bindNum = (id, minVal = 0) => {
        this.shadowRoot.getElementById(id)?.addEventListener('change', (e) => {
          const v = Number(e.target.value);
          this._emitChange({ [id]: Number.isFinite(v) ? Math.max(minVal, v) : minVal });
        });
      };
      const bindChk = (id, rerender = false) => {
        this.shadowRoot.getElementById(id)?.addEventListener('change', (e) => {
          this._emitChange({ [id]: e.target.checked });
          if (rerender) this._render();
        });
      };

      ['sphere_layout', 'quality', 'color_mode', 'color_theme', 'node_style', 'outer_rail_style', 'assist_auto_continue', 'ai_color_mode', 'ai_color_theme', 'presence_idle_mode', 'music_rhythm_mode'].forEach((id) => bindSelect(id));
      bindSelect('core_style', true);
      const natScaleEl = this.shadowRoot.getElementById('natural_core_scale');
      const natScaleValEl = this.shadowRoot.getElementById('natural_core_scale_val');
      if (natScaleEl) {
        natScaleEl.addEventListener('input', (e) => {
          if (natScaleValEl) natScaleValEl.textContent = `${e.target.value}%`;
        });
        natScaleEl.addEventListener('change', (e) => {
          const pct = Math.max(50, Math.min(180, Number(e.target.value) || 100));
          if (natScaleValEl) natScaleValEl.textContent = `${pct}%`;
          this._emitChange({ natural_core_scale: Number((pct / 100).toFixed(2)) });
        });
      }
      this.shadowRoot.getElementById('fps_limit')?.addEventListener('change', (e) => {
        this._emitChange({ fps_limit: Number(e.target.value) || 0 });
      });
      bindSelect('assist_pipeline', true);
      bindSelect('language', true);

      bindText('height');
      bindText('subtitle_ai_name');
      bindText('dim_start');
      bindText('dim_end');

      bindNum('rotation_speed', 0);
      bindNum('pulse_speed', 0.4);
      bindNum('assist_context_timeout', 0);
      const ttsVolEl = this.shadowRoot.getElementById('assist_tts_volume');
      const ttsVolValEl = this.shadowRoot.getElementById('assist_tts_volume_val');
      if (ttsVolEl) {
        ttsVolEl.addEventListener('input', (e) => {
          if (ttsVolValEl) ttsVolValEl.textContent = `${Math.round(Number(e.target.value) || 100)} %`;
        });
        ttsVolEl.addEventListener('change', (e) => {
          const v = Math.max(20, Math.min(250, Math.round(Number(e.target.value) || 100)));
          if (ttsVolValEl) ttsVolValEl.textContent = `${v} %`;
          this._emitChange({ assist_tts_volume: v });
        });
      }
      bindNum('satellite_speech_delay', 0);
      bindNum('subtitle_font_size', 10);
      bindNum('subtitle_duration', 2);
      bindNum('effect_default_duration', 0.5);
      bindNum('dim_brightness', 5);
      bindNum('arc_energy_max', 50);
      bindNum('low_battery_threshold', 1);

      ['fullscreen', 'transparent_background', 'enable_living_core',
        'enable_real_light_colors', 'enable_synapse_cascades', 'enable_idle_breathing', 'enable_speech_waves',
        'enable_arm_waves', 'show_micro_dust', 'show_core_rings', 'enable_node_inspection', 'enable_satellite_origin',
        'enable_edge_glow', 'enable_service_effects',
        'show_unavailable_red', 'enable_power_flow', 'enable_open_windows', 'dim_wake_full_brightness',
        'presence_wake_from_dim', 'show_hub_trunks', 'show_room_rails', 'show_config_diagnostic', 'hide_orphan_unavailable', 'arc_sun_tint', 'arc_moon_tint', 'enable_arc_presence', 'enable_arc_ai_gyro'].forEach((id) => bindChk(id));
      bindChk('enable_arc_sun', true);
      bindChk('enable_arc_moon', true);
      bindChk('enable_music_rhythm', true);
      bindChk('enable_cpu_heartbeat', true);
      bindChk('enable_low_battery', true);
      this.shadowRoot.getElementById('enable_air_quality_dust')?.addEventListener('change', (e) => {
        const checked = e.target.checked;
        this._emitChange(checked ? { enable_air_quality_dust: true, show_micro_dust: false } : { enable_air_quality_dust: false });
        this._render();
      });
      bindChk('enable_arc_weather', true);
      bindChk('enable_arc_energy', true);
      bindChk('enable_timers', true);
      bindChk('show_subtitles', true);
      bindChk('enable_ai_theme', true);
      bindChk('enable_schedule_dimming', true);

      // Category visibility checkboxes -> stored as hidden_categories array
      this.shadowRoot.querySelectorAll('input[data-cat]').forEach((cb) => {
        cb.addEventListener('change', () => {
          const next = new Set(Array.isArray(this._config.hidden_categories) ? this._config.hidden_categories : []);
          if (cb.checked) next.delete(cb.dataset.cat);
          else next.add(cb.dataset.cat);
          this._emitChange({ hidden_categories: Array.from(next) });
        });
      });

      // Demo buttons
      this.shadowRoot.querySelectorAll('button[data-demo]').forEach((btn) => {
        btn.addEventListener('click', () => this._triggerDemo(btn.dataset.demo));
      });
    }
  };
}
