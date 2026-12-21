# Product

<!-- impeccable:product-schema 1 -->

> Fatos marcados **(inferido)** foram derivados do Behance/CV e das decisões registradas
> nas sessões de construção (2026), sem entrevista formal — conferir e ajustar se algo não bater.

## Platform

web

## Users

- **Primário (inferido):** cliente potencial (negócio, marca ou criador de conteúdo) que
  chegou pelo Behance/Instagram e avalia contratar Okami Here como freelancer ou CLT.
  Situação: comparando portfólios em minutos, no celular ou no desktop.
  Trabalho a fazer: julgar em segundos se o estilo e as provas servem ao projeto dele
  e iniciar contato sem fricção.
- **Secundário (inferido):** designers/colaboradores vendo o portfólio como referência.

## Product Purpose

Apresentar as obras reais de Okami Here (design gráfico, UI/UX, front-end, social
media/banners e estudos 3D) e converter visitantes em contato qualificado —
WhatsApp, e-mail ou pedido de orçamento. Sucesso = visitante abre projetos, confere
o Behance e inicia contato; hoje **sem analytics instalado** (decisão aberta).

## Positioning

Portfólio onde cada afirmação é rastreável a uma prova pública: páginas de projeto no
Behance e o Currículo Criativo publicado. Um concorrente não pode copiar a posição
porque as obras, a experiência (Solutudo + Freelancer) e os contatos são os dele —
a camada de jogo/HUD é linguagem de apresentação, nunca substituta de prova.

## Operating Context

- Site estático sem build (`index.html`, `css/`, `js/`), servido localmente por
  `node server.mjs` (porta 5173) e publicável em qualquer hospedagem estática.
- Conteúdo editável em `js/data.js` (obras, contatos, disponibilidade, experiência);
  textos de interface PT/EN em `js/app.js`.
- Capas dos projetos baixadas das páginas públicas do Behance para `assets/projects/`
  (otimizadas em JPG); Three.js (CDN pinado) só carrega sob demanda no visualizador 3D.
- Formulário sem backend: valida, monta a mensagem e abre o cliente de e-mail (`mailto:`).

## Capabilities and Constraints

- Cinco telas em SPA por hash (Início, Projetos, Experimentos, Sobre, Contato),
  PT/EN completos com seletor, temas claro/escuro persistidos, modal acessível por projeto.
- **Não publicar preços** no site (apesar de existirem no Behance) — decisão do briefing.
- **Não inventar** clientes, depoimentos, resultados, experiências ou contatos.
- Sem currículo para download; sem painel administrativo; sem páginas por projeto.
- Showreel hoje é sequência de capas com controles; vídeo real pendente (`assets/showreel.mp4`).
- Comparador antes/depois e visualizador 3D existem como capacidade, mas só devem ser
  ligados quando houver arquivos reais (imagem de rascunho / `.glb` do autor).
- **Em aberto**: serviço de envio do formulário (Formspree etc.), analytics, domínio próprio.

## Brand Commitments

- Assinatura tipográfica "Okami Here" — **sem logotipo**; mascote oficial é o
  **coelhinho autoral da própria artista** (personagem que ela criou, usado como avatar
  do Instagram), nunca à frente das obras.
- Voz (do CV, literal): transformar ideias em visuais impactantes com clareza,
  engajamento e comunicação visual; soluções criativas que conectam marcas e públicos.
- Referências visuais escolhidas pelo cliente e vinculantes: street art urbana estilo
  Jet Set Radio / Bomb Rush Cyberfunk (cel-shading, halftone, HUD de rádio crew,
  deck de rádio no showreel) sobre base clara off-white/papel, tinta preta dura e
  laranja como cor de assinatura (ciano como único apoio). Execução sempre original.
  Conceitos anteriores (Persona 5/JRPG, adesivo, feed CAM/CCTV, janela XP) foram
  substituídos/removidos a pedido do cliente; fotos usam moldura limpa com brilho.

## Evidence on Hand

- Behance público `behance.net/okamihere`: perfil "Available for Freelance & Fulltime",
  7 projetos (Currículo Criativo, ECHOTERA, Music Player 2021, Evolui Contabilidade,
  templates Shinobu Kochō/Omori/Okami) — capas em `assets/projects/*.jpg`, links no modal.
- Renders pessoais em Blender (pasta de projetos da artista; publicados também no
  Instagram `@okamihere`), selecionados e otimizados para `assets/projects/`:
  Água-mar (coelhinho), Camada Perdida (TV — com `.glb` real em `assets/modelo-tv.glb`,
  girável no visualizador), Bottons do Ace, texto "okami" cromado e logo do Discord.
- Currículo Criativo publicado no Behance: `assets/projects/cv.jpg` e retrato recortado
  em `assets/retrato.jpg`; experiência, softwares, hard skills, idiomas e contatos
  transcritos para `js/data.js`.
- **Ausências que não devem ser fabricadas:** clientes/depoimentos, números de resultado,
  preços exibidos no site, vídeo de showreel, modelos 3D próprios publicados.

## Product Principles

1. **Trabalho real primeiro** — toda afirmação aponta para uma prova pública (Behance/CV).
2. **Decisão em segundos** — o que é, para quem e o próximo passo visíveis na primeira tela.
3. **Contato sem fricção** — orçamento/WhatsApp/e-mail a um clique de qualquer tela.
4. **Jogo como linguagem, não como ruído** — HUD, menus e feed emolduram as obras sem competir com elas.
5. **Acessível nos dois idiomas e temas** — teclado, foco visível, contraste e movimento reduzido sempre.

## Accessibility & Inclusion

Compromisso registrado desde o briefing: navegação por teclado com foco visível,
modais acessíveis (`<dialog>` nativo), alvos ≥44px, contraste ≥4.5:1 em texto pequeno,
respeito a `prefers-reduced-motion`, cursor customizado desligado em telas de toque
e alternativas estáticas para showreel/3D.
