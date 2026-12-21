# Okami Here — Portfólio

Portfólio completo de **Okami Here** (designer gráfico e artista 3D): galeria editorial cinematográfica, temas claro/escuro, PT/EN, modal acessível por projeto, comparador antes/depois, visualizador 3D interativo sob demanda, showreel, formulário de orçamento (sem backend inventado), cursor personalizado, fundo interativo e mascote provisório.

**Stack (decisão):** site estático em HTML/CSS/JS puro, sem etapa de build e sem dependências de `node_modules`. Motivo: a pasta estava vazia; essa é a opção mais simples de publicar em qualquer hospedagem estática, carrega rápido e mantém tudo editável em arquivos únicos (`js/data.js`). O único recurso externo é o Three.js (CDN, versão pinada `0.170.0`), importado **somente quando** um projeto com 3D é aberto; fontes do Google Fonts têm fallback de sistema.

> **Fonte dos dados:** Behance do autor ([behance.net/okamihere](https://www.behance.net/okamihere)) e o “Currículo Criativo” publicado lá. As capas dos projetos (`assets/projects/*.jpg`, otimizadas) vieram das páginas públicas dos projetos no Behance; cada modal liga para o projeto completo. Preços dos serviços do Behance **não** são exibidos aqui, conforme o briefing.

## Como rodar

Pré-requisito: Node 18+ (só para o servidor local e os testes; o site em si é estático).

```bash
npm install   # opcional — não há dependências; serve para validar o ambiente
npm run dev   # http://localhost:5173
npm test      # verificações automatizadas (estrutura, i18n, temas, arquivos, sintaxe)
```

Sem Node, basta abrir `index.html` num navegador moderno (o visualizador 3D e o `fetch` de modelo pedem servidor http; o restante funciona via `file://`).

## Publicar

Qualquer hospedagem estática: Netlify, Vercel, GitHub Pages ou qualquer servidor de arquivos.

- **Netlify/Vercel:** arraste a pasta do projeto; build command vazio, publish directory = raiz.
- **GitHub Pages:** publique a raiz do repositório em `/docs` ou aponte a branch para esta pasta.
- Lembre de trocar o e-mail `.example` em `js/data.js` antes de divulgar o domínio (o site não tem backend de envio — ver “Contato”).

## Como trocar os materiais

| O quê | Onde |
|---|---|
| **Obras da galeria** | `js/data.js` → `projects[]` (título PT/EN, categoria, descrição, ferramentas, `image`, `images[]`, `demo:false` quando for obra real). Coloque os arquivos em `assets/` (JPG/PNG/WebP otimizados; caminhos relativos em `image`) |
| **Experimentos** | `js/data.js` → `experiments[]` |
| **Showreel (vídeo)** | Salve o vídeo final em `assets/showreel.mp4`. No `index.html`, dentro de `<figure id="showreel">`, substitua as `<img class="reel-slide">` por `<video controls poster="assets/projects/echotera.jpg" src="assets/showreel.mp4"></video>` e remova/oculte o botão de sequência |
| **Modelo 3D interativo** | Coloque o seu `.glb` em `assets/modelo.glb` (o viewer tenta carregar esse arquivo; se não existir, usa a escultura provisória de primitivas). Para outro caminho, ajuste `model` no projeto em `data.js` |
| **Foto/retrato** | `assets/retrato.jpg` (recorte do CV). Troque o arquivo mantendo o nome, ou ajuste o `src` no `index.html` |
| **Mascote** | SVG inline em `index.html` (`.mascot-btn`). Troque por outro SVG/imagem mantendo a classe `mascot` para preservar o piscar. É um lobo geométrico provisório, de fácil substituição |
| **Textos (bio, etc.)** | `js/app.js` → dicionários `T.pt` / `T.en` (chaves `about.*`, `hero.*`…). Textos de projetos ficam em `data.js` |
| **Disponibilidade** | `js/data.js` → `availability`: `"available"`, `"limited"` ou `"unavailable"` |
| **Contatos** | `js/data.js` → `contact`: `email`, `whatsapp` (só dígitos com DDI, ex. `5511999999999`), `instagram`, `behance`, `artstation`, `linkedin`. Campo vazio = link oculto |
| **Ferramentas** | `js/data.js` → `tools[]` |

O comparador antes/depois usa a mesma imagem com tratamento “antes” (escala de cinza) — para um antes/depois real, troque o `src` de `.cmp-before` no modal (em `js/app.js`, função `openProject`) pela imagem de rascunho.

## Contato e formulário (honesto)

Não há serviço de envio configurado e **nada é enviado** ao clicar em “Preparar mensagem”: o formulário valida os campos, monta a mensagem e oferece o botão **“Escrever por e-mail”** (`mailto:` para o e-mail de `data.js`) — o aviso está visível na própria página. Para envio real depois, ligue o formulário a um serviço (ex.: Formspree/Netlify Forms) trocando o handler em `js/app.js` pelo `fetch` correspondente.

## Recursos implementados

- 5 telas em SPA por hash (`#home #projetos #experimentos #sobre #contato`) com transições, sem páginas individuais de projeto e sem filtros.
- Home: showreel com play/pause e pausa manual, apresentação, projetos em destaque, disponibilidade e caminho direto ao orçamento.
- Modal acessível (`<dialog>` nativo): foco preso pelo navegador, `Esc`/clique fora fecha, descrição + ferramentas; comparador antes/depois e visualizador 3D quando o projeto tem `hasComparator`/`has3d:true`.
- Visualizador 3D: Three.js sob demanda com `OrbitControls`, ambiente `RoomEnvironment`, ACES, pausa fora da tela, cleanup (`dispose`) ao fechar, cena estática em `prefers-reduced-motion` e fallback de imagem se o WebGL/CDN falhar.
- PT/EN com seletor (traduz toda a interface, inclusive modal, erros do formulário e títulos de página); tema claro/escuro persistidos em `localStorage`.
- Cursor personalizado (ponto+anel) apenas com `pointer: fine` e sem movimento reduzido; fundo interativo de luz no hero; animações de rolagem via `IntersectionObserver`; loader apenas enquanto a página carrega de verdade (sem atraso artificial, com failsafe).
- Mascote lobo geométrico com piscar; easter eggs discretos: 3 cliques no mascote (ou digitar `okami`) fazem o “uivo da lua”.
- Acessibilidade: skip link, foco visível, navegação por teclado, `aria-current`, alvos de toque ≥ 44px, contraste nos dois temas.
- Imagens demo em SVG (leves); obras reais devem ser JPG/WebP otimizados (≤ ~1600px) e o showreel/modelo carregam sob demanda.

## O que já está com dados reais (Behance/CV)

- Projetos **ECHOTERA**, **Evolui Contabilidade**, **Music Player (2021)** e **Currículo Criativo** na galeria; templates de banner **Shinobu Kochō**, **Omori** e **Okami** em Experimentos — todos com capa, ferramentas reais e link para o Behance.
- Sobre com retrato (recorte do CV), apresentação, experiência (Solutudo + Freelancer), ferramentas, habilidades e idiomas vindos do Currículo Criativo.
- Contato com e-mail, WhatsApp, Behance, Instagram, GitHub e site pessoal do CV; disponibilidade “Available for Freelance & Fulltime” do perfil.

## O que ainda depende de você

1. **Showreel** em vídeo (`assets/showreel.mp4`) — hoje é uma sequência das capas reais com controles play/pause.
2. **Mais imagens por projeto**: só a capa (1400px) de cada projeto foi baixada do Behance e otimizada. Para exibir galerias completas, baixe as demais imagens de cada projeto e adicione caminhos — o campo `images[]` já existe em `data.js` (o modal exibe `image` como capa).
3. **Modelo 3D real** em `assets/modelo.glb` e ligue `has3d:true` num projeto 3D (ex.: o template Shinobu usa Blender, mas não há modelo publicado); o comparador antes/depois segue o mesmo princípio (`hasComparator:true` + imagem de rascunho).
4. (Opcional) Serviço de envio do formulário (Formspree etc.) para dispensar o `mailto:`.
5. (Opcional) Domínio próprio para publicar (o e-mail atual é o do Outlook do CV).

## Estrutura

```
index.html          páginas, cabeçalho, rodapé, modal
css/styles.css      sistema visual (paleta, temas, layout, motion)
js/data.js          ★ projetos, experimentos, contatos, disponibilidade, ferramentas
js/app.js           ★ textos PT/EN, roteador, modal, galerias, formulário, interações
js/viewer3d.js      visualizador 3D (Three.js lazy, fallback, cleanup)
assets/projects/    capas reais dos projetos do Behance (otimizadas)
assets/retrato.jpg  retrato recortado do Currículo Criativo
server.mjs          servidor estático local (sem dependências)
tests/check.mjs     verificações automatizadas
```
