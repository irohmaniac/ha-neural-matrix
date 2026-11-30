# Neural Matrix für Home Assistant

🇬🇧 [English](README.md) | 🇩🇪 **Deutsch** | 🇪🇸 [Español](README.es.md) | 🇫🇷 [Français](README.fr.md) | 🇵🇹 [Português](README.pt.md) | 🇯🇵 [日本語](README.ja.md)

[![In HACS öffnen](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=irohmaniac&repository=ha-neural-matrix&category=integration)

![Neural Matrix Hero Vorschau](docs/images/hero-preview.gif)

**Neural Matrix** ist eine performante, interaktive **3D-Dashboard-Karte** für **Home Assistant** (verpackt als **HACS Custom Integration**), die sowohl dein **Smart Home** als auch deine **Home-Assistant-Assist-Interaktionen** als mehrschichtiges neuronales Netz zum Leben erweckt.

* **Lebendiger Assist-Sprachassistent:** Nutze die Sphäre direkt per Klick/Tipp (**Tap-to-Talk**) als interaktiven Sprachassistenten mit audio-reaktivem Kern und Live-Untertiteln – oder lass sie automatisch in Echtzeit reagieren, sobald irgendwo im Haus über **Home-Assistant-Sprachsatelliten** (`assist_satellite.*`) kommuniziert wird (Zuhören, Nachdenken, Antworten & aktive Timer).
* **Dein Smart Home als mehrschichtiges neuronales Netz:** Angelehnt an ein neuronales Netz ist die 3D-Sphäre in verschachtelte Ebenen (Kern, Logik, Bereiche und Geräte) aufgeteilt – **Automationen fließen live sichtbar als Lichtimpulse durch diese Ebenen** (inkl. Auslösern, Bedingungs- und Verzweigungsbäumen, Skripten, Szenen, Lichtschaltern, Sensoren, Helfern und Netzwerk-Datenströmen), GPU-beschleunigt und optimiert für **Wandtablets, Smartphones** sowie Desktop-Browser.

---

## Features im Überblick

### 1. Lebendige 3D-Topologie & Echtzeit-Signalflüsse
![Echtzeit-Signalflüsse](docs/images/feature-live-pulses.gif)
* **Serverseitiger Graph-Builder:** Berechnet und cached das 3D-Layout direkt auf dem Home-Assistant-Server – das entlastet Client-Geräte *(erfordert ein Home-Assistant-Administrator-Konto, da Automationen, Skripte und Szenen visualisiert werden)*.
* **Automationen & Lichtschalter:** Visualisiert nicht nur klassische `entity_id`-Trigger, sondern auch `device_id`-Trigger (z. B. Hue-Schalter) sowie `zha_event` (Zigbee/Aqara) und `hue_event`/`event.*`.
* **Geräte-Dauerstatus & Schalt-Impulse:** Aktive Geräte leuchten sanft auf der äußeren Sphäre und senden beim Schalten klare Lichtimpulse durch das Netz.
* **Netzwerk, Beacons & Umwelt:** Stellt `device_tracker` (Bluetooth-Beacons & Router-Geräte), `weather.*`-Updates sowie laufende Router-Upload/Download-Datenströme (z. B. FRITZ!Box) dar.

### 2. Live-Integration für den Assist-Sprachassistenten
![Assist Sprachassistent](docs/images/feature-assist-ai.gif)
* **Eigene Animation für jede Sprachphase:** Sobald ein Lautsprecher/Satellit zuhört, startet sofort eine **Zuhör-Animation**, gefolgt von einer **Nachdenk-Animation** während der Verarbeitung (inkl. Daten-Sog und `call_service`-Impulsen) sowie einer **Sprachausgabe-Animation** bei der Antwort.
* **Zwei Nutzungs-Varianten:**
  1. **Reine Visualisierung (externe Satelliten):** Visualisiert externe `assist_satellite.*`-Lautsprecher live, ohne dass auf dem Dashboard-Gerät Mikrofon- oder Ton-Berechtigungen nötig sind.
  2. **Tap-to-Talk über die Sphäre:** Optional lässt sich einstellen, dass per Klick/Tipp auf die Sphäre ein Assistent direkt über das Dashboard-Gerät zuhört – inklusive audio-reaktivem Kern und anpassbaren Live-Untertiteln.
* **Wichtiger Hinweis zu Mikrofon & Tonausgabe bei Tap-to-Talk:** Je nach Browser – und selbst in der offiziellen Home Assistant App – können Mikrofon- und Audio-Berechtigungen (sowie HTTPS-Vorgaben) eingeschränkt sein. Für den zuverlässigen Tap-to-Talk-Betrieb auf Wandtablets empfiehlt sich daher ein **Kiosk-Browser**, in dem Mikrofon und Tonausgabe explizit freigeschaltet werden.

### 3. Umfangreiche Optik- & Design-Optionen im visuellen Editor
![Visueller Karten-Editor](docs/images/feature-editor.png)
Alle Einstellungen lassen sich bequem ohne YAML direkt im grafischen Home-Assistant-Karten-Editor anpassen:
* **2 Sphären-Layouts:** `compact` und `expanded`
* **4 Farbmodi:** `neural` (Neuronales Netz) · `areas` (Nach Räumen) · `shells` (Nach Schalen) · `types` (Nach Entitätstypen)
* **5 Farb-Themen:** `neural_gold` · `copper_ember` · `butler_blue` · `crimson_core` · `white_gold`
* **4 Punkt-Stile:** `glow` · `star` · `ring` · `crisp`
* **Mehrsprachig:** Passt sich automatisch an die Home-Assistant-Sprache an (Deutsch, Englisch, Spanisch, Französisch, Portugiesisch, Japanisch) oder lässt sich pro Karte festlegen.

### 4. Optimiert für Wandtablets, Smartphones & flexible Dashboards
![Vollbild & Kompakt-Dashboard](docs/images/feature-fullscreen.png)
* **100 % Offline-fähig:** Die gebundelte Lovelace Card bringt Three.js direkt mit – keine externen CDN-Abhängigkeiten.
* **Maximal anpassbare Performance:** **3 Leistungsstufen** (`low`, `medium`, `high`) sowie eine **frei einstellbare FPS-Begrenzung** sorgen dafür, dass die Karte optimal an jedes Gerät angepasst werden kann.
* **Vollbild & transparenter Kompakt-Modus:** Unterstützt sowohl echtes randloses Vollbild (Ansichtstyp *Panel*) als auch einen **transparenten Hintergrund** – damit kannst du die Sphäre auch in klein auf jedes beliebige Dashboard setzen, z. B. als schicken **Button für die Sprachassistenz**.

---

## Installation

### Option A: Über HACS (Empfohlen)
1. Öffne **HACS** in Home Assistant → **Integrationen**.
2. Suche nach **Neural Matrix** und klicke auf **Herunterladen** *(oder nutze direkt den **In HACS öffnen**-Button ganz oben auf dieser Seite)*.
3. **Home Assistant neu starten**.
4. Gehe zu **Einstellungen → Geräte & Dienste → Integration hinzufügen** und füge **Neural Matrix** hinzu.

### Option B: Manuelle Installation
1. Kopiere den Ordner `custom_components/neural_matrix/` in dein Home-Assistant-Verzeichnis unter `/config/custom_components/neural_matrix/`.
2. **Home Assistant neu starten**.
3. Unter **Einstellungen → Geräte & Dienste → Integration hinzufügen** nach **Neural Matrix** suchen und einrichten.
4. Die Dashboard-Karte wird automatisch registriert (einmal Browser-Cache leeren mit **Strg+F5**).

---

## Dashboard-Karte einbinden
1. Öffne dein Dashboard im Bearbeitungsmodus und klicke auf **Karte hinzufügen**.
2. Suche nach **Neural Matrix** und wähle die Karte aus.
3. Alle Optionen (Layout, Farben, FPS, Leistungsstufe, Transparenz, Sprachassistent) kannst du direkt im visuellen Editor konfigurieren.

### Manueller Graph-Neuaufbau (Service)
Falls du nach größeren Umbauten im Smart Home die 3D-Topologie manuell neu berechnen lassen möchtest:
```yaml
action: neural_matrix.rebuild_graph
```

---

## Feedback, Probleme & Lizenz
* **Fehler oder Ideen:** Bitte einfach ein [Issue auf GitHub](https://github.com/irohmaniac/ha-neural-matrix/issues) eröffnen.
* **Transparenz-Hinweis:** Dieses Projekt wurde mit Unterstützung von KI-gestützten Entwicklungstools konzipiert, programmiert und dokumentiert. Alle Funktionen wurden in einer realen Home-Assistant-Umgebung getestet.
* **Lizenz:** Veröffentlicht unter der [MIT-Lizenz](LICENSE).
