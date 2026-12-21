---
name: Okami Here — Portfólio
description: JSR/BRC street art crew — off-white paper + dot grid, hard black ink, orange signature, OKH-FM radio HUD.
colors:
  paper-bg: "#f4efe4"
  paper-bg-2: "#e9e1cf"
  paper-surface: "#ffffff"
  paper-ink: "#17130c"
  paper-muted: "#6b5f45"
  paper-line: "rgba(23,19,12,.20)"
  night-bg: "#171310"
  night-bg-2: "#221c16"
  night-surface: "#2a2118"
  night-ink: "#fff3e2"
  night-muted: "#c9a98c"
  night-line: "rgba(255,243,226,.16)"
  accent-orange: "#f25c05"
  accent-orange-night: "#ff7a29"
  support-cyan: "#0e94b8"
  support-cyan-night: "#2fd4f2"
  hard: "#16130f"
  hard-night: "#100e14"
  focus: "#2fd4f2"
typography:
  display:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(58px,10.5vw,128px)"
    fontWeight: 900
    lineHeight: 0.92
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(32px,4.6vw,52px)"
    fontWeight: 800
    lineHeight: 0.98
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 500
    lineHeight: 1.6
  label:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "12px"
    fontWeight: 700
    letterSpacing: "0.14em"
rounded:
  sm: "12px"
  md: "16px"
  lg: "18px"
spacing:
  gutter: "clamp(20px, 4.5vw, 56px)"
  section-y: "clamp(64px, 9vw, 120px)"
  max-width: "1240px"
components:
  button-primary:
    backgroundColor: "{colors.accent-orange}"
    textColor: "{colors.paper-ink}"
    border: "3px solid {colors.hard}"
    shadow: "6px 6px 0 {colors.hard}"
    rounded: "0 (cut tag / skewed plate)"
    padding: "17px 36px 17px 48px"
  button-primary-hover:
    backgroundColor: "{colors.hard}"
    textColor: "{colors.accent-orange}"
  button-ghost:
    backgroundColor: "{colors.paper-surface}"
    textColor: "{colors.paper-ink}"
    border: "3px solid {colors.hard}"
    shadow: "6px 6px 0 {colors.hard}"
  button-ghost-hover:
    backgroundColor: "{colors.accent-orange}"
    textColor: "{colors.paper-ink}"
  tag:
    backgroundColor: "{colors.hard}"
    textColor: "#ffffff"
    border: "3px solid {colors.hard}"
    shadow: "4px 4px 0 {colors.accent-orange}"
---

# Design — Okami Here (sistema visual)

<!-- impeccable:design-map -->
Map: css/styles.css → js/data.js → js/app.js → Full (pré-compactação): .impeccable/design-full.md

## Overview

Portfólio/galeria (modo *Experience*): o trabalho lidera, o chrome recua.
Direção visual: **Jet Set Radio / Bomb Rush Cyberfunk** — street art urbana, energia de crew, contornos pretos nítidos, halftone discreto de pontos, HUD de rádio/FM (OKH-FM 99.9), placas/tags inclinadas e stickers controlados. Execução original — nenhuma arte de referência é copiada.

**Não é:** Persona 5/JRPG pontiagudo, menu serrilhado vermelho/azul, janela azul de SO antigo, sci-fi cromado/azul-gelo, editorial quente genérico.

## Colors

- **Papel (claro, padrão, `[data-theme="light"]`)**: fundo `#f4efe4`, fundo-2 `#e9e1cf`, superfície `#ffffff`, tinta `#17130c`, muted `#6b5f45`, linha `rgba(23,19,12,.20)`.
- **Noite (escuro, `:root` / `[data-theme="dark"]`)**: fundo `#171310`, fundo-2 `#221c16`, superfície `#2a2118`, tinta `#fff3e2`, muted `#c9a98c`, linha `rgba(255,243,226,.16)`.
- **Assinatura**: laranja `#f25c05` (claro) / `#ff7a29` (escuro) — cor principal de marca, CTAs, destaques, indicadores.
- **Apoio (máx. 1)**: ciano `#0e94b8` (claro) / `#2fd4f2` (escuro) — **apenas** estados ativos/hover, foco e detalhes de apoio (EQ, progresso). Nunca compete com o laranja.
- **Tinta dura**: `--hard #16130f` (claro) / `#100e14` (escuro) — contornos, sombras duras, texto em tags.
- Texto pequeno usa mistura acento+tinta para contraste ≥ 4.5:1 nos dois temas. Nada de texto cinza-claro sobre fundo claro.

## Typography

- **Archivo** em tudo: display 900 lowercase, tracking -0.025em (hero ~128px); headlines 800; corpo 500 em 1.6; botões 800 uppercase/label.
- **JetBrains Mono**: labels de HUD, catálogos (`OKH—002`, `/001`), timecode, metadados — sempre uppercase com tracking aberto (≥ .1em), tamanho mínimo legível 12px.
- Títulos com `text-wrap: balance`; leading de display 0.92–0.98.

## Layout

- Largura máxima 1240px; respiro lateral `clamp(20px,4.5vw,56px)`; seções `clamp(64px,9vw,120px)`.
- Hero = tela de título centralizada (nome, descrição, disponibilidade, CTAs de placa/tag, `PRESS START`) com disco de crew à direita.
- Galeria editorial em 2 colunas com deslocamento vertical alternado (margem, não transform); featured 1.35fr/1fr.
- Palavras gigantes vazadas atrás de cada página como textura de mundo (decorativo, aria-hidden).
- `overflow-x: hidden` no html/body; nada corta acidentalmente no mobile. Breakpoints: 1180px, 900px, 760px.

## Elevation & Depth

- **Sombra dura deslocada** (`10px 10px 0 var(--hard)` / `12px 12px 0 var(--hard)` para painéis grandes) — elevação oficial. Nunca sombra suave + borda juntas.
- Contorno preto nítido consistente: **3px solid var(--hard)** em cards, formulário, modal, showreel/deck, botões-tag, chips.
- Fundos: papel/off-white com **halftone de pontos discreto** (radial-gradient pequeno, baixa opacidade) contido ao fundo; sem gradiente sci-fi.

## Shapes & Geometry (coerência obrigatória)

- **Uma família de forma**: placa/tag inclinada (paralelogramo suave) para botões, nav ativa e tags de seção — mesma borda, mesma sombra, mesmo raio de corte.
- Chips/ferramentas: retângulo arredondado pequeno (radius 10–12px) com borda 2.5px hard + sombra dura 3–4px.
- Cards de projeto: mídia 4/3 com borda 3px hard + sombra dura 10px, radius 16px.
- Modal/deck/formulário: painel com borda 3px hard + sombra dura 12px, radius 16–18px.
- Cantos HUD nos cards (aparecem no hover) e brilho/shine discreto no hover — mesma linguagem em galeria e modal.
- **Proibido**: cunha serrilhada Persona 5, aba azul de seleção, hexágono/burst como ação principal, janela azul de SO, botões pill genéricos sem sistema.

## Components

- **Botão primário (tag laranja)**: fundo laranja, texto tinta, borda 3px hard, sombra dura (camada deslocada na cor de apoio ciano). Hover/foco: inverte para placa preta com texto laranja; desloca levemente (transform). Cursor/indicador `>` discreto.
- **Botão ghost**: fundo superfície, borda 3px hard, sombra dura ciano. Hover: preenche laranja.
- **Nav**: item ativo = tag laranja com texto tinta; hover = tag hard.
- **HUD/rádio**: labels mono, `OKH-FM 99.9`, REC dot, EQ bars, timecode — decorativo quando sem função (aria-hidden), real quando informa.
- **Card de projeto**: imagem limpa 4/3, índice `01`, título lowercase, categoria mono legível, cantos HUD + shine no hover.
- **Modal** (`<dialog>` nativo): imagem com frame HUD, thumbs, título, descrição, chips de ferramentas, ação Behance/Instagram. Comparador e viewer 3D sob demanda.
- **Showreel/deck**: moldura de deck de rádio (head/bar/screen), play/pause, prev/next, segmentos, timecode ao vivo.
- **Formulário**: painel com borda+sombra duras, labels mono, campos com borda hard e foco visível, botão de largura total; `mailto:` honesto (sem backend simulado).
- **Mascote**: coelhinho autoral (avatar) em moldura circular com borda hard + sombra laranja; 3 cliques/`okami` = easter egg.

## Motion

- Entrada discreta na rolagem (reveal opacity/translate). Hover = translate/scale pequeno + shine. Disco gira devagar; EQ/REC pulsam.
- **Só `transform` e `opacity`** em loops/hover. Zero animação dependente de layout.
- `prefers-reduced-motion: reduce`: desativa animações/loops/transições, revela conteúdo, para cursor custom.

## UX & Accessibility

- Contraste de texto ≥ 4.5:1 (AA) nos dois temas, inclusive metadados/labels.
- Alvos de toque ≥ 44px. Foco visível sempre (outline ciano de apoio).
- Skip link, landmarks, labels de formulário, `aria-current`, modal com foco (dialog nativo), `aria-label` em controles de ícone.
- Sem cortes acidentais de palavras no disco/anel; `overflow-wrap`/`hyphens` onde couber, sem quebrar layout.
- `overflow-x: hidden` no root sem quebrar posição sticky/fixed.
- Imagens com `alt` real; decorativos `aria-hidden`.

## Content & Hygiene

- Sem textos de rascunho/README na UI. Sem "demo note" enganosa quando os projetos são reais.
- Sem typos nos textos visíveis; consistência PT/EN nos controles visíveis (botões, labels, aria).
- Dados reais vêm de `js/data.js` (Behance/CV). Nada inventado (sem preços/depoimentos).

## Do's and Don'ts

- **Faça**: laranja como assinatura, ciano só como apoio; mesma geometria em tudo; halftone contido; HUD de rádio com função clara; motion em transform/opacity; copiar real.
- **Não faça**: Persona 5 vermelho/azul serrilhado; janela de SO azul; gradiente sci-fi; mais de 2 cores de acento; sombra suave + borda juntas; texto com contraste baixo; quebrar mobile com overflow.
