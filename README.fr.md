# Neural Matrix pour Home Assistant

🇬🇧 [English](README.md) | 🇩🇪 [Deutsch](README.de.md) | 🇪🇸 [Español](README.es.md) | 🇫🇷 **Français** | 🇵🇹 [Português](README.pt.md) | 🇯🇵 [日本語](README.ja.md)

[![Ouvrir dans HACS](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=irohmaniac&repository=ha-neural-matrix&category=integration)

![Aperçu Neural Matrix](docs/images/hero-preview.gif)

**Neural Matrix** est une **carte de tableau de bord 3D** interactive et performante pour **Home Assistant** (proposée en tant qu'**intégration personnalisée HACS**) qui donne vie à votre **maison connectée** ainsi qu'à vos **interactions vocales Assist** sous forme d'un réseau neuronal multicouche.

* **Interface vocale Assist vivante :** Cliquez ou touchez la sphère (**Tap-to-Talk**) pour l'utiliser directement comme assistant vocal interactif avec un cœur réactif à l'audio et des sous-titres en direct — ou regardez-la réagir automatiquement en temps réel dès que quelqu'un parle à un **satellite vocal Home Assistant** (`assist_satellite.*`) dans la maison (écoute, réflexion, réponse et minuteurs actifs).
* **Votre maison connectée en réseau neuronal multicouche :** Inspirée d'un réseau neuronal, la sphère 3D est organisée en couches concentriques (cœur, logique, pièces et appareils) et montre **les automatisations circuler en direct à travers ces couches** — avec déclencheurs, arbres de conditions et de branches, scripts, scènes, interrupteurs, capteurs, entrées (helpers) et flux réseau sous forme d'impulsions lumineuses accélérées par GPU, optimisée pour les **tablettes murales, smartphones** et navigateurs de bureau.

---

## Fonctionnalités

### 1. Topologie 3D vivante & flux de signaux en temps réel
![Flux de signaux en temps réel](docs/images/feature-live-pulses.gif)
* **Générateur de graphe côté serveur :** Calcule et met en cache la disposition 3D sur le serveur Home Assistant — réduisant la charge côté client *(nécessite un compte administrateur Home Assistant car elle visualise les automatisations, scripts et scènes)*.
* **Automatisations & interrupteurs :** Prend en charge les déclencheurs `entity_id` classiques ainsi que `device_id` (ex. interrupteurs Hue), `zha_event` (Zigbee/Aqara) et `hue_event`/`event.*`.
* **États en direct & impulsions :** Les appareils actifs brillent doucement sur la sphère extérieure et envoient des impulsions lumineuses à chaque changement d'état.
* **Réseau, balises & environnement :** Visualise `device_tracker` (balises Bluetooth & appareils du routeur), les mises à jour `weather.*` et les flux montants/descendants du routeur (ex. FRITZ!Box).

### 2. Intégration en direct de l'assistant vocal Assist
![Assistant vocal Assist](docs/images/feature-assist-ai.gif)
* **Animations dédiées pour chaque phase vocale :** Déclenche une **animation d'écoute** dès qu'un haut-parleur/satellite écoute, une **animation de réflexion** pendant le traitement (attirant les entités vers le cœur et envoyant des impulsions `call_service`) et une **animation de réponse vocale** lors de la lecture.
* **Deux modes d'utilisation :**
  1. **Visualisation pure (satellites externes) :** Visualise les satellites externes `assist_satellite.*` en direct sans nécessiter d'autorisation micro ou audio sur l'appareil affichant le tableau de bord.
  2. **Appuyer pour parler via la sphère :** En option, touchez ou cliquez sur la sphère pour qu'Assist écoute directement via l'appareil du tableau de bord, avec un cœur réactif à l'audio et des sous-titres en direct personnalisables.
* **Remarque importante (navigateur / application) pour le mode tactile :** Selon le navigateur — et même dans l'application officielle Home Assistant Companion — les autorisations de microphone et de sortie audio (ainsi que HTTPS) peuvent être restrictives. Pour un usage fiable sur tablette murale, un **navigateur kiosque** avec autorisations micro et audio activées explicitement est recommandé.

### 3. Personnalisation visuelle complète dans l'éditeur
![Éditeur visuel de carte](docs/images/feature-editor.png)
Toutes les options se configurent directement dans l'éditeur visuel Home Assistant, sans YAML :
* **2 dispositions de sphère :** `compact` et `expanded`
* **4 modes de couleur :** `neural` · `areas` · `shells` · `types`
* **5 thèmes de couleur :** `neural_gold` · `copper_ember` · `butler_blue` · `crimson_core` · `white_gold`
* **4 styles de nœuds :** `glow` · `star` · `ring` · `crisp`
* **Interface multilingue :** Suit automatiquement la langue de Home Assistant (français, anglais, allemand, espagnol, portugais, japonais) ou peut être définie par carte.

### 4. Conçue pour tablettes murales, smartphones & tableaux de bord flexibles
![Mode plein écran et compact](docs/images/feature-fullscreen.png)
* **100 % hors ligne :** Embarque Three.js localement, sans aucune requête CDN externe.
* **Réglage fin des performances :** Propose **3 niveaux de performance** (`low`, `medium`, `high`) et une **limite de FPS configurable** afin d'adapter idéalement le rendu à chaque appareil.
* **Plein écran & mode compact transparent :** Prend en charge le véritable plein écran sans bordure (vue *Panneau*) ainsi qu'un **arrière-plan transparent**, permettant de placer une petite sphère 3D sur n'importe quel tableau de bord comme un **bouton d'assistant vocal** élégant.

---

## Installation

### Option A : Via HACS (Recommandé)
1. Ouvrez **HACS** dans Home Assistant → **Intégrations**.
2. Recherchez **Neural Matrix** et cliquez sur **Télécharger** *(ou utilisez le bouton **Open in HACS** en haut de cette page)*.
3. **Redémarrez Home Assistant**.
4. Allez dans **Paramètres → Appareils et services → Ajouter une intégration** et ajoutez **Neural Matrix**.

### Option B : Installation manuelle
1. Copiez le dossier `custom_components/neural_matrix/` dans `/config/custom_components/neural_matrix/`.
2. **Redémarrez Home Assistant**.
3. Allez dans **Paramètres → Appareils et services → Ajouter une intégration** et ajoutez **Neural Matrix**.
4. La carte Lovelace est enregistrée automatiquement (videz le cache du navigateur une fois avec **Ctrl+F5**).

---

## Ajouter la carte au tableau de bord
1. Passez votre tableau de bord en mode édition et cliquez sur **Ajouter une carte**.
2. Recherchez **Neural Matrix** et sélectionnez-la.
3. Ajustez la disposition, les couleurs, les FPS, les performances, la transparence ou l'assistant vocal directement dans l'éditeur visuel.

### Reconstruction manuelle du graphe (Service)
Pour recalculer manuellement la topologie après d'importants changements :
```yaml
action: neural_matrix.rebuild_graph
```

---

## Retours, problèmes & licence
* **Bugs ou suggestions :** Ouvrez un [Issue sur GitHub](https://github.com/irohmaniac/ha-neural-matrix/issues).
* **Transparence :** Ce projet a été conçu, développé et documenté à l'aide d'outils de développement assistés par IA. Toutes les fonctionnalités ont été testées dans un environnement Home Assistant réel.
* **Licence :** Publié sous [Licence MIT](LICENSE).
