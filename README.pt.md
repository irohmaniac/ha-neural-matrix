# Neural Matrix para Home Assistant

🇬🇧 [English](README.md) | 🇩🇪 [Deutsch](README.de.md) | 🇪🇸 [Español](README.es.md) | 🇫🇷 [Français](README.fr.md) | 🇵🇹 **Português** | 🇯🇵 [日本語](README.ja.md)

[![Abrir no HACS](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=irohmaniac&repository=ha-neural-matrix&category=integration)

![Pré-visualização do Neural Matrix](docs/images/hero-preview.gif)

**Neural Matrix** é um **cartão de painel 3D** interativo e de alto desempenho para o **Home Assistant** (empacotado como **integração personalizada do HACS**) que dá vida tanto à sua **casa inteligente** como às suas **interações de voz com o Assist** sob a forma de uma rede neural em camadas.

* **Assistente de voz Assist vivo:** Clique ou toque na esfera (**Tap-to-Talk**) para a utilizar diretamente como assistente de voz interativo com núcleo reativo ao áudio e legendas em direto — ou veja-a reagir automaticamente em tempo real sempre que alguém fala com qualquer **satélite de voz do Home Assistant** (`assist_satellite.*`) em casa (a ouvir, a pensar, a responder e temporizadores ativos).
* **A sua casa inteligente como uma rede neural em camadas:** Inspirada numa rede neural, a esfera 3D divide a sua casa em camadas concêntricas (núcleo, lógica, áreas e dispositivos) e mostra **as automações a fluir em direto através dessas camadas** — incluindo gatilhos, árvores de condições e ramificações, scripts, cenas, interruptores, sensores, ajudantes e fluxos de rede como impulsos luminosos acelerados por GPU, otimizada para **tablets de parede, smartphones** e navegadores de computador.

---

## Funcionalidades

### 1. Topologia 3D viva e fluxos de sinal em tempo real
![Fluxos de sinal em tempo real](docs/images/feature-live-pulses.gif)
* **Construtor de grafo no servidor:** Calcula e guarda em cache o layout 3D diretamente no servidor do Home Assistant — reduzindo a carga no cliente *(requer uma conta de administrador do Home Assistant por visualizar automações, scripts e cenas)*.
* **Automações e interruptores:** Suporta gatilhos padrão `entity_id`, gatilhos `device_id` (ex.: interruptores Hue), `zha_event` (Zigbee/Aqara) e `hue_event`/`event.*`.
* **Estados em direto e impulsos:** Os dispositivos ativos brilham suavemente na esfera exterior e emitem impulsos de luz sempre que mudam de estado.
* **Rede, beacons e ambiente:** Visualiza `device_tracker` (beacons Bluetooth e dispositivos do router), atualizações `weather.*` e fluxos ativos de upload/download do router (ex.: FRITZ!Box).

### 2. Integração em direto com o assistente de voz Assist
![Assistente de voz Assist](docs/images/feature-assist-ai.gif)
* **Animações dedicadas para cada fase:** Ativa uma **animação de escuta** assim que um altifalante/satélite começa a ouvir, uma **animação de pensamento** durante o processamento (puxando entidades para o núcleo e enviando impulsos `call_service`) e uma **animação de fala** durante a resposta por voz.
* **Dois modos de utilização:**
  1. **Apenas visualização (satélites externos):** Visualiza altifalantes externos `assist_satellite.*` em tempo real sem exigir permissões de microfone ou áudio no dispositivo do painel.
  2. **Tocar para falar através da esfera:** Opcionalmente, toque ou clique na esfera para que o Assist oiça diretamente através do dispositivo do painel, com núcleo reativo ao áudio e legendas em direto personalizáveis.
* **Nota importante sobre navegador/aplicação no modo Tap-to-Talk:** Consoante o navegador — e mesmo na aplicação oficial do Home Assistant — as permissões de microfone e reprodução de áudio (bem como requisitos de HTTPS) podem ser restritivas. Para utilização fiável em tablets de parede, recomenda-se um **navegador de quiosque** com permissões de microfone e áudio explicitamente concedidas.

### 3. Personalização visual completa no editor do cartão
![Editor visual do cartão](docs/images/feature-editor.png)
Todas as opções podem ser configuradas diretamente no editor visual do Home Assistant, sem necessidade de YAML:
* **2 layouts de esfera:** `compact` e `expanded`
* **4 modos de cor:** `neural` · `areas` · `shells` · `types`
* **5 temas de cor:** `neural_gold` · `copper_ember` · `butler_blue` · `crimson_core` · `white_gold`
* **4 estilos de nó:** `glow` · `star` · `ring` · `crisp`
* **Interface multilingue:** Segue automaticamente o idioma do Home Assistant (português, inglês, alemão, espanhol, francês, japonês) ou pode ser definido por cartão.

### 4. Otimizado para tablets de parede, smartphones e painéis flexíveis
![Ecrã inteiro e modo compacto](docs/images/feature-fullscreen.png)
* **100 % offline:** Inclui Three.js localmente, sem dependências de CDN externas.
* **Ajuste fino de desempenho:** Disponibiliza **3 níveis de desempenho** (`low`, `medium`, `high`) e um **limite de FPS configurável** para adaptar a fluidez de forma ideal a qualquer dispositivo.
* **Ecrã inteiro e modo compacto transparente:** Suporta ecrã inteiro sem margens (vista *Painel*) bem como **fundo transparente**, permitindo colocar uma pequena esfera 3D em qualquer painel como um **botão de assistente de voz** elegante.

---

## Instalação

### Opção A: Via HACS (Recomendado)
1. Abra o **HACS** no Home Assistant → **Integrações**.
2. Procure por **Neural Matrix** e clique em **Transferir** *(ou utilize o botão **Open in HACS** no topo desta página)*.
3. **Reinicie o Home Assistant**.
4. Vá a **Definições → Dispositivos e serviços → Adicionar integração** e adicione **Neural Matrix**.

### Opção B: Instalação manual
1. Copie a pasta `custom_components/neural_matrix/` para `/config/custom_components/neural_matrix/`.
2. **Reinicie o Home Assistant**.
3. Vá a **Definições → Dispositivos e serviços → Adicionar integração** e adicione **Neural Matrix**.
4. O cartão Lovelace é registado automaticamente (limpe a cache do navegador uma vez com **Ctrl+F5**).

---

## Adicionar o cartão ao painel
1. Abra o seu painel em modo de edição e clique em **Adicionar cartão**.
2. Procure por **Neural Matrix** e selecione-o.
3. Ajuste o layout, cores, FPS, desempenho, transparência ou opções do assistente de voz diretamente no editor visual.

### Reconstrução manual do grafo (Serviço)
Para recalcular manualmente a topologia após grandes alterações na casa inteligente:
```yaml
action: neural_matrix.rebuild_graph
```

---

## Feedback, problemas e licença
* **Erros ou sugestões:** Abra um [Issue no GitHub](https://github.com/irohmaniac/ha-neural-matrix/issues).
* **Transparência:** Este projeto foi concebido, desenvolvido e documentado com o apoio de ferramentas de desenvolvimento assistidas por IA. Todas as funcionalidades foram testadas num ambiente real do Home Assistant.
* **Licença:** Publicado sob a [Licença MIT](LICENSE).
