# Design — Okami Here (completo)

Portfólio/galeria (modo *Experience*): o trabalho lidera, o chrome recua.

## Direção (pinada)
**Jet Set Radio / Bomb Rush Cyberfunk** — street art urbana, energia de crew, contornos pretos nítidos, halftone discreto de pontos, HUD de rádio/FM (OKH-FM 99.9), placas/tags inclinadas e stickers controlados. Execução original.

**Não é:** Persona 5/JRPG pontiagudo, cunha serrilhada vermelha/azul, janela azul de SO antigo, sci-fi cromado/azul-gelo.

## Tokens (`css/styles.css`)
- **Papel (claro, padrão)**: `--bg #f4efe4`, `--bg-2 #e9e1cf`, `--surface #ffffff`, `--ink #17130c`, `--muted #6b5f45`, `--line rgba(23,19,12,.20)`, `--hard #16130f`.
- **Noite (escuro)**: `--bg #171310`, `--bg-2 #221c16`, `--surface #2a2118`, `--ink #fff3e2`, `--muted #c9a98c`, `--line rgba(255,243,226,.16)`, `--hard #100e14`.
- **Assinatura (1 cor)**: laranja `--accent #f25c05` (claro) / `#ff7a29` (escuro).
- **Apoio (máx. 1, só estado/hover/foco)**: ciano `--accent-2 #0e94b8` (claro) / `#2fd4f2` (escuro).
- Sombra dura: `10px 10px 0 var(--hard)` (cards) / `12px 12px 0 var(--hard)` (painéis grandes). Nunca sombra suave + borda juntas.
- Contorno: `3px solid var(--hard)` em cards, botões, formulário, modal, deck.
- Raio: 16–18px painéis/cards; 10–12px chips; 0 em tags cortadas.
- Largura: `--max 1240px`, respiro `clamp(20px,4.5vw,56px)`, seção `clamp(64px,9vw,120px)`.
- Motion: `--ease cubic-bezier(.22,.61,.21,1)`; só `transform/opacity`; reveal discreto; `prefers-reduced-motion` zera.

## Tipografia e regras
- **Archivo** (display 900, headline 800, corpo 500, lowercase, tracking -0.025em) + **JetBrains Mono** (HUD, catálogos, labels uppercase, tracking >= .1em, min 12px).
- Sem eyebrow/kicker sobre headings; sem glifos Unicode como ícone (SVG/bordas CSS).
- CTAs = **placa/tag inclinada** (paralelogramo suave), borda hard, sombra dura, indicador `>` discreto. Sem cunha serrilhada, sem aba azul, sem pill genérico.
- HUD/rádio: `OKH-FM 99.9`, REC, EQ, timecode, `OKH—002`/`/001` — linguagem de crew.
- Halftone de pontos discreto no fundo (contido, baixa opacidade). Palavras gigantes vazadas atrás das páginas.

## Acessibilidade / UX
- Contraste >= 4.5:1 (AA) nos dois temas, inclusive metadados.
- Alvos >= 44px; foco visível (ciano de apoio); skip link; dialog nativo; labels/aria.
- Sem cortes acidentais de palavras; `overflow-x: hidden` no root; mobile sem quebra.
- `prefers-reduced-motion` respeitado (animações/loops desativados).

## Higiene de conteúdo
- Sem textos de rascunho/README na UI. Sem typos. Consistência PT/EN nos controles visíveis.
- Dados reais de `js/data.js` (Behance/CV). Sem preços/depoimentos inventados.
