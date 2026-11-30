# Neural Matrix para Home Assistant

🇬🇧 [English](README.md) | 🇩🇪 [Deutsch](README.de.md) | 🇪🇸 **Español** | 🇫🇷 [Français](README.fr.md) | 🇵🇹 [Português](README.pt.md) | 🇯🇵 [日本語](README.ja.md)

[![Abrir en HACS](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=irohmaniac&repository=ha-neural-matrix&category=integration)

![Vista previa de Neural Matrix](docs/images/hero-preview.gif)

**Neural Matrix** es una **tarjeta de panel 3D** interactiva y de alto rendimiento para **Home Assistant** (empaquetada como **integración personalizada de HACS**) que da vida tanto a tu **hogar inteligente** como a tus **interacciones con el asistente de voz Assist** en forma de una red neuronal multicapa.

* **Asistente de voz Assist interactivo:** Haz clic o toca la esfera (**Tap-to-Talk**) para usarla directamente como asistente de voz interactivo con núcleo reactivo al audio y subtítulos en vivo, o observa cómo reacciona automáticamente en tiempo real cuando alguien habla con cualquier **satélite de voz de Home Assistant** (`assist_satellite.*`) en casa (escuchando, pensando, respondiendo y temporizadores activos).
* **Tu hogar inteligente como una red neuronal multicapa:** Inspirada en una red neuronal, la esfera 3D divide tu hogar en capas concéntricas (núcleo, lógica, áreas y dispositivos) y muestra cómo **las automatizaciones fluyen en vivo a través de esas capas** — con disparadores, árboles de condiciones y ramificaciones, scripts, escenas, interruptores, sensores, ayudantes y flujos de red como pulsos de luz acelerados por GPU, optimizada para **tablets de pared, smartphones** y navegadores de escritorio.

---

## Características principales

### 1. Topología 3D viva y flujos de señal en tiempo real
![Flujos de señal en tiempo real](docs/images/feature-live-pulses.gif)
* **Generador de grafos en el servidor:** Calcula y almacena en caché el diseño 3D directamente en el servidor de Home Assistant, manteniendo la carga del cliente al mínimo *(requiere una cuenta de administrador de Home Assistant, ya que visualiza automatizaciones, scripts y escenas)*.
* **Automatizaciones e interruptores:** Compatible con disparadores estándar `entity_id`, disparadores `device_id` (p. ej., interruptores Hue), `zha_event` (Zigbee/Aqara) y `hue_event`/`event.*`.
* **Estados en vivo y pulsos de conmutación:** Los dispositivos activos brillan suavemente en la esfera exterior y envían pulsos de luz al cambiar de estado.
* **Red, balizas y entorno:** Visualiza `device_tracker` (balizas Bluetooth y dispositivos del router), actualizaciones de `weather.*` y flujos de subida/bajada del router (p. ej., FRITZ!Box).

### 2. Integración en vivo con el asistente de voz Assist
![Asistente de voz Assist](docs/images/feature-assist-ai.gif)
* **Animaciones dedicadas para cada fase:** Activa una **animación de escucha** en cuanto un altavoz/satélite empieza a escuchar, una **animación de pensamiento** durante el procesamiento (atrayendo entidades hacia el núcleo y emitiendo pulsos `call_service`) y una **animación de respuesta de voz** al hablar.
* **Dos modos de uso:**
  1. **Solo visualización (satélites externos):** Visualiza altavoces externos `assist_satellite.*` en tiempo real sin necesidad de permisos de micrófono o audio en el dispositivo del panel.
  2. **Pulsar para hablar desde la esfera:** Opcionalmente, toca o haz clic en la esfera para que Assist escuche directamente desde el dispositivo del panel, con núcleo reactivo al audio y subtítulos en vivo personalizables.
* **Nota importante sobre navegador y aplicación (Tap-to-Talk):** Dependiendo del navegador —e incluso en la aplicación oficial de Home Assistant— los permisos de micrófono y reproducción de audio (además de HTTPS) pueden ser restrictivos. Para un uso fiable en tablets de pared, se recomienda un **navegador de kiosco** con permisos de micrófono y audio habilitados explícitamente.

### 3. Amplia personalización visual en el editor de la tarjeta
![Editor visual de la tarjeta](docs/images/feature-editor.png)
Todas las opciones se configuran cómodamente desde el editor visual de Home Assistant, sin necesidad de YAML:
* **2 diseños de esfera:** `compact` y `expanded`
* **4 modos de color:** `neural` · `areas` · `shells` · `types`
* **5 temas de color:** `neural_gold` · `copper_ember` · `butler_blue` · `crimson_core` · `white_gold`
* **4 estilos de nodo:** `glow` · `star` · `ring` · `crisp`
* **Interfaz multilingüe:** Sigue automáticamente el idioma de Home Assistant (español, inglés, alemán, francés, portugués, japonés) o puede configurarse por tarjeta.

### 4. Optimizada para tablets de pared, smartphones y paneles flexibles
![Pantalla completa y modo compacto](docs/images/feature-fullscreen.png)
* **100 % sin conexión:** Incluye Three.js localmente, sin dependencias de CDN externos.
* **Ajuste preciso de rendimiento:** Ofrece **3 niveles de rendimiento** (`low`, `medium`, `high`) más un **límite de FPS configurable** para adaptar el renderizado de forma óptima a cada dispositivo.
* **Pantalla completa y modo compacto transparente:** Admite pantalla completa sin bordes (vista *Panel*) así como **fondo transparente**, lo que permite colocar una esfera pequeña en cualquier panel como un atractivo **botón de asistente de voz**.

---

## Instalación

### Opción A: Mediante HACS (Recomendado)
1. Abre **HACS** en Home Assistant → **Integraciones**.
2. Busca **Neural Matrix** y haz clic en **Descargar** *(o usa el botón **Open in HACS** en la parte superior de esta página)*.
3. **Reinicia Home Assistant**.
4. Ve a **Ajustes → Dispositivos y servicios → Añadir integración** y añade **Neural Matrix**.

### Opción B: Instalación manual
1. Copia la carpeta `custom_components/neural_matrix/` en `/config/custom_components/neural_matrix/`.
2. **Reinicia Home Assistant**.
3. Ve a **Ajustes → Dispositivos y servicios → Añadir integración** y añade **Neural Matrix**.
4. La tarjeta Lovelace se registra automáticamente (limpia la caché del navegador una vez con **Ctrl+F5**).

---

## Añadir la tarjeta al panel
1. Abre tu panel en modo de edición y haz clic en **Añadir tarjeta**.
2. Busca **Neural Matrix** y selecciónala.
3. Ajusta el diseño, los colores, los FPS, el rendimiento, la transparencia o las opciones del asistente de voz directamente en el editor visual.

### Reconstrucción manual del grafo (Servicio)
Si deseas recalcular la topología manualmente tras cambios importantes en tu hogar inteligente:
```yaml
action: neural_matrix.rebuild_graph
```

---

## Comentarios, problemas y licencia
* **Errores o sugerencias:** Abre un [Issue en GitHub](https://github.com/irohmaniac/ha-neural-matrix/issues).
* **Transparencia:** Este proyecto fue concebido, desarrollado y documentado con la ayuda de herramientas de desarrollo basadas en IA. Todas las funciones se probaron en un entorno real de Home Assistant.
* **Licencia:** Publicado bajo la [Licencia MIT](LICENSE).
