/* Okami Here — aplicação (SPA por hash, i18n PT/EN, tema claro/escuro) */
(function () {
  "use strict";
  const S = window.SITE;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = matchMedia("(pointer: fine)").matches;
  const $ = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));

  /* ---------- i18n (toda a interface) ---------- */
  const T = {
    pt: {
      "skip": "Pular para o conteúdo",
      "nav.home": "Início", "nav.projects": "Projetos", "nav.experiments": "Experimentos", "nav.about": "Sobre", "nav.contact": "Contato",
      "hero.eyebrow": "Designer gráfico · Artista 3D",
      "hero.sub": "Designer gráfico e artista 3D. Identidade visual, 3D e peças digitais com energia de crew — feitas para conectar marcas e públicos.",
      "hero.cta1": "Ver os projetos", "hero.cta2": "Solicitar um orçamento",
      "avail.on": "Disponível para novos projetos", "avail.limited": "Agenda reduzida — poucas vagas", "avail.off": "Agenda cheia no momento",
      "reel.title": "Showreel",
      "reel.note": "Reel 2026 — seleção de renders e projetos recentes.",
      "reel.play": "Reproduzir sequência", "reel.pause": "Pausar sequência",
      "reel.prev": "Slide anterior", "reel.next": "Próximo slide",
      "common.demo": "Exemplo — substituir",
      "featured.title": "Projetos em destaque", "featured.all": "Ver todos os projetos →",
      "disciplines.title": "O que eu faço",
      "cta.text": "Tem uma ideia, uma marca ou um mundo para construir?", "cta.btn": "Pedir um orçamento",
      "projects.eyebrow": "Galeria",
      "projects.lead": "Sites e interfaces, front-end, design gráfico e projetos autorais publicados no Behance. Toque numa obra para ver detalhes, ferramentas usadas e o projeto completo.",
      "projects.demoNote": "Projetos publicados em behance.net/okamihere — abra uma obra para ver detalhes e o projeto completo no Behance.",
      "experiments.eyebrow": "Estudos & explorações",
      "experiments.lead": "Um espaço sem cliente e sem pauta: imagens, vídeos e modelos 3D em estado de estudo. Misture, erre, repita.",
      "about.photoCaption": "Recorte do Currículo Criativo publicado no Behance.",
      "about.eyebrow": "Sobre",
      "about.lead": "Olá! Eu sou Okami Here, designer e desenvolvedor front-end. Transformo ideias em visuais impactantes, criando layouts, thumbnails e posts de social media com foco em clareza, engajamento e comunicação visual.",
      "about.body1": "Já desenvolvi identidades visuais, UI/UX (como um player de música) e diversos projetos autorais, feitos especialmente para alimentar meu portfólio — como sites one-page, banners, carrosséis para Instagram e thumbnails para YouTube. Também atuei na Solutudo como desenvolvedor front-end, designer gráfico e suporte técnico web, e sigo trabalhando como freelancer desde 2022.",
      "about.body2": "Meu trabalho é sempre voltado para soluções criativas que conectam marcas e públicos de forma única.",
      "about.experience": "Experiência", "about.languages": "Idiomas", "about.hardSkills": "Habilidades técnicas",
      "about.tools": "Ferramentas", "about.toolsNote": "Lista conforme o Currículo Criativo — ajuste em js/data.js.",
      "contact.eyebrow": "Vamos conversar",
      "contact.intro": "Conte sobre o seu projeto: o que é, para quando, e qualquer referência que ajude. Respondo com próximos passos e, se fizer sentido, um orçamento.",
      "contact.noBackend": "Ao preparar a mensagem, nada é enviado automaticamente: use o botão “Escrever por e-mail” para abrir o seu cliente de e-mail com o texto pronto, ou fale pelos canais abaixo (e-mail, WhatsApp, Behance…).",
      "form.name": "Nome", "form.email": "E-mail", "form.type": "Tipo de projeto", "form.typePlaceholder": "Selecione…",
      "form.t1": "Identidade visual / branding", "form.t2": "Design gráfico", "form.t3": "Social media", "form.t4": "Web design", "form.t5": "Modelagem / render 3D", "form.t6": "Animação 3D", "form.t7": "Outro",
      "form.desc": "Descrição do projeto", "form.send": "Preparar mensagem", "form.mailto": "Escrever por e-mail",
      "err.required": "Preencha este campo.", "err.email": "Informe um e-mail válido.",
      "form.ready": "Mensagem pronta abaixo — nada foi enviado. Use “Escrever por e-mail” para enviar pelo seu cliente de e-mail.",
      "footer.note": "Projetos também publicados em behance.net/okamihere.",
      "modal.tools": "Ferramentas utilizadas", "modal.before": "Antes", "modal.after": "Depois",
      "modal.cmpTitle": "Antes e depois", "modal.cmpHint": "Arraste o controle para comparar o tratamento.",
      "modal.viewer3d": "Visualizador 3D", "modal.viewerHint": "Arraste para girar · role/pinche para aproximar.",
      "modal.loading3d": "Carregando modelo 3D…",
      "modal.close": "Fechar",
      "disc.1": "Identidades visuais & UI/UX", "disc.1d": "Logotipos, marcas e interfaces",
      "disc.2": "Sites one-page & landing pages", "disc.2d": "Do layout no Figma ao front-end publicado",
      "disc.3": "Social media, thumbnails & banners", "disc.3d": "Conteúdo visual para marcas e criadores",
      "disc.4": "Design gráfico & 3D", "disc.4d": "Peças gráficas, templates e estudos em Blender",
      "mascot.hello": "olá!", "mascot.again": "de novo? okami aprova.", "mascot.secret": "uivo secreto: a lua te viu.",
      "pageTitles": { home: "Okami Here — Designer gráfico & artista 3D", projetos: "Projetos — Okami Here", experimentos: "Experimentos — Okami Here", sobre: "Sobre — Okami Here", contato: "Contato — Okami Here" }
    },
    en: {
      "skip": "Skip to content",
      "nav.home": "Home", "nav.projects": "Projects", "nav.experiments": "Experiments", "nav.about": "About", "nav.contact": "Contact",
      "hero.eyebrow": "Graphic designer · 3D artist",
      "hero.sub": "Graphic designer and 3D artist. Visual identity, 3D and digital pieces with crew energy — made to connect brands and audiences.",
      "hero.cta1": "See the projects", "hero.cta2": "Request a quote",
      "avail.on": "Available for new projects", "avail.limited": "Limited availability — few slots", "avail.off": "Currently fully booked",
      "reel.title": "Showreel",
      "reel.note": "2026 reel — selected recent renders and projects.",
      "reel.play": "Play sequence", "reel.pause": "Pause sequence",
      "reel.prev": "Previous slide", "reel.next": "Next slide",
      "common.demo": "Example — replace",
      "featured.title": "Featured projects", "featured.all": "See all projects →",
      "disciplines.title": "What I do",
      "cta.text": "Have an idea, a brand or a world to build?", "cta.btn": "Request a quote",
      "projects.eyebrow": "Gallery",
      "projects.lead": "Websites and interfaces, front-end, graphic design and personal projects published on Behance. Tap a piece to see details, tools used and the full project.",
      "projects.demoNote": "Projects published at behance.net/okamihere — open a piece to see details and the full project on Behance.",
      "experiments.eyebrow": "Studies & explorations",
      "experiments.lead": "A space with no client and no brief: images, videos and 3D models in a state of study. Mix, fail, repeat.",
      "about.photoCaption": "Crop from the Creative Résumé published on Behance.",
      "about.eyebrow": "About",
      "about.lead": "Hi! I'm Okami Here, a designer and front-end developer. I turn ideas into impactful visuals, creating layouts, thumbnails and social media posts focused on clarity, engagement and visual communication.",
      "about.body1": "I've built visual identities, UI/UX (such as a music player) and many personal projects made to feed my portfolio — one-page websites, banners, Instagram carousels and YouTube thumbnails. I also worked at Solutudo as a front-end developer, graphic designer and web technical support, and have been freelancing since 2022.",
      "about.body2": "My work always aims at creative solutions that connect brands and audiences in a unique way.",
      "about.experience": "Experience", "about.languages": "Languages", "about.hardSkills": "Technical skills",
      "about.tools": "Tools", "about.toolsNote": "List from the Creative Résumé — adjust in js/data.js.",
      "contact.eyebrow": "Let's talk",
      "contact.intro": "Tell me about your project: what it is, when it's needed, and any references that help. I'll reply with next steps and, if it makes sense, a quote.",
      "contact.noBackend": "Preparing the message sends nothing automatically: use the “Write by e-mail” button to open your mail client with the text ready, or reach out through the channels below (e-mail, WhatsApp, Behance…).",
      "form.name": "Name", "form.email": "E-mail", "form.type": "Project type", "form.typePlaceholder": "Select…",
      "form.t1": "Visual identity / branding", "form.t2": "Graphic design", "form.t3": "Social media", "form.t4": "Web design", "form.t5": "3D modelling / render", "form.t6": "3D animation", "form.t7": "Other",
      "form.desc": "Project description", "form.send": "Prepare message", "form.mailto": "Write by e-mail",
      "err.required": "Please fill in this field.", "err.email": "Please enter a valid e-mail.",
      "form.ready": "Message ready below — nothing was sent. Use “Write by e-mail” to send it from your mail client.",
      "footer.note": "Projects also published at behance.net/okamihere.",
      "modal.tools": "Tools used", "modal.before": "Before", "modal.after": "After",
      "modal.cmpTitle": "Before and after", "modal.cmpHint": "Drag the control to compare the treatment.",
      "modal.viewer3d": "3D viewer", "modal.viewerHint": "Drag to rotate · scroll/pinch to zoom.",
      "modal.loading3d": "Loading 3D model…",
      "modal.close": "Close",
      "disc.1": "Visual identities & UI/UX", "disc.1d": "Logos, brands and interfaces",
      "disc.2": "One-page websites & landing pages", "disc.2d": "From the Figma layout to a published front-end",
      "disc.3": "Social media, thumbnails & banners", "disc.3d": "Visual content for brands and creators",
      "disc.4": "Graphic design & 3D", "disc.4d": "Graphic pieces, templates and Blender studies",
      "mascot.hello": "hello!", "mascot.again": "again? okami approves.", "mascot.secret": "secret howl: the moon saw you.",
      "pageTitles": { home: "Okami Here — Graphic designer & 3D artist", projetos: "Projects — Okami Here", experimentos: "Experiments — Okami Here", sobre: "About — Okami Here", contato: "Contact — Okami Here" }
    }
  };

  let lang = localStorage.getItem("okami-lang") || ((navigator.language || "pt").startsWith("en") ? "en" : "pt");
  if (!T[lang]) lang = "pt";
  const t = (k) => (T[lang][k] || T.pt[k] || k);
  const L = (obj) => (obj ? (obj[lang] || obj.pt || "") : "");

  function applyI18n() {
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
    $$("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
    $("#langBtn").textContent = lang === "pt" ? "EN" : "PT";
    const rp = $("#reelPrev"), rn = $("#reelNext");
    if (rp) rp.setAttribute("aria-label", t("reel.prev"));
    if (rn) rn.setAttribute("aria-label", t("reel.next"));
    const defs = [[1,1],[2,2],[3,3],[4,4]];
    $("#disciplineList").innerHTML = defs.map(([a,b]) =>
      `<li class="reveal"><span>${t("disc."+a)}</span><span>${t("disc."+b+"d")}</span></li>`).join("");
    $("#toolsList").innerHTML = S.tools.map((x) => `<li>${x}</li>`).join("");
    $("#hardList").innerHTML = (S.hardSkills || []).map((x) => `<li>${x}</li>`).join("");
    $("#languageList").innerHTML = (S.languages || []).map((x) => `<li>${L(x.name)} — ${L(x.level)}</li>`).join("");
    $("#experienceList").innerHTML = (S.experience || []).map((e) =>
      `<li><span class="exp-role">${L(e.role)}</span><span class="exp-meta">${e.company ? e.company + " · " : ""}${e.period}</span><ul>${L(e.bullets) ? e.bullets[lang].map((b) => `<li>${b}</li>`).join("") : ""}</ul></li>`).join("");
    const av = S.availability === "available" ? "avail.on" : S.availability === "limited" ? "avail.limited" : "avail.off";
    const dotCls = S.availability === "available" ? "" : S.availability === "limited" ? " is-limited" : " is-off";
    ["#availTextHome", "#availTextContact"].forEach((s) => { const el = $(s); if (el) el.textContent = t(av); });
    $$(".avail-dot").forEach((d) => { d.className = "avail-dot" + dotCls; });
    renderGalleries(false);
    renderContactLinks();
    route(location.hash.replace("#", "") || "home", false);
    observeReveals();
  }

  /* ---------- Tema ---------- */
  function applyTheme(th) {
    document.documentElement.dataset.theme = th;
    localStorage.setItem("okami-theme", th);
    document.querySelector('meta[name="theme-color"]').setAttribute("content", th === "dark" ? "#14101d" : "#e9e6dc");
  }
  applyTheme(localStorage.getItem("okami-theme") || "light");
  $("#themeBtn").addEventListener("click", () => applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark"));

  /* ---------- Idioma ---------- */
  $("#langBtn").addEventListener("click", () => {
    lang = lang === "pt" ? "en" : "pt";
    localStorage.setItem("okami-lang", lang);
    applyI18n();
  });

  /* ---------- Roteador SPA (hash) ---------- */
  const PAGES = ["home", "projetos", "experimentos", "sobre", "contato"];
  function route(name, scroll = true) {
    if (!PAGES.includes(name)) name = "home";
    $$(".page").forEach((p) => p.classList.toggle("is-active", p.id === "page-" + name));
    $$("[data-nav]").forEach((b) => {
      if (b.dataset.nav === name) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current");
    });
    document.title = t("pageTitles")[name] || t("pageTitles").home;
    if (location.hash !== "#" + name) history.replaceState(null, "", "#" + name);
    closeMenu();
    if (scroll) window.scrollTo({ top: 0, behavior: reduced ? "auto" : "instant" });
    const pg = $("#page-" + name);
    pg.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-in"));
    $("#liveRegion").textContent = t("pageTitles")[name];
  }
  document.addEventListener("click", (e) => {
    const go = e.target.closest("[data-go]");
    if (go) route(go.dataset.go);
  });
  window.addEventListener("hashchange", () => route(location.hash.replace("#", "") || "home"));

  /* ---------- Menu mobile / header ---------- */
  const menuBtn = $("#menuBtn"), mainNav = $("#mainNav");
  function closeMenu() { mainNav.classList.remove("is-open"); menuBtn.setAttribute("aria-expanded", "false"); }
  menuBtn.addEventListener("click", () => {
    const open = mainNav.classList.toggle("is-open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  addEventListener("scroll", () => $("#siteHeader").classList.toggle("is-scrolled", scrollY > 24), { passive: true });

  /* ---------- Galerias ---------- */
  function workCard(p, kind, idx) {
    const demoTag = p.demo ? `<span class="demo-tag">${t("common.demo")}</span>` : "";
    const alt = `${L(p.title)} — ${L(p.category) || L(p.note) || ""}`;
    return `<button class="work-card reveal" data-open="${p.id}" data-kind="${kind}" aria-label="${alt}">
      <span class="work-media">${demoTag}<span class="work-idx">${String((idx || 0) + 1).padStart(2, "0")}</span><img src="${p.image}" alt="${alt}" loading="lazy"><span class="shine"></span></span>
      <span class="work-meta"><span class="work-title">${L(p.title)}</span><span class="work-cat">${L(p.category) || L(p.note) || ""}</span></span>
    </button>`;
  }
  function renderGalleries(animate = true) {
    $("#projectGallery").innerHTML = S.projects.map((p, i) => workCard(p, "project", i)).join("");
    $("#experimentGallery").innerHTML = S.experiments.map((p, i) => workCard(p, "experiment", i)).join("");
    $("#featuredGrid").innerHTML = S.projects.slice(0, 3).map((p, i) => workCard(p, "project", i)).join("");
    if (!animate) $$(".reveal").forEach((el) => { if (el.closest(".page.is-active")) el.classList.add("is-in"); });
    observeReveals();
  }

  /* ---------- Modal acessível (dialog nativo) ---------- */
  const modal = $("#projectModal");
  let viewerCleanup = null;
  function openProject(kind, id) {
    const item = (kind === "project" ? S.projects : S.experiments).find((x) => x.id === id);
    if (!item) return;
    const demoTag = item.demo ? `<span class="demo-tag">${t("common.demo")}</span>` : "";
    let extra = "";
    if (item.hasComparator) {
      extra += `<div class="modal-extra"><h3>${t("modal.cmpTitle")}</h3>
        <div class="comparator" id="comparator" style="--split:50%">
          <img class="cmp-before" src="${item.image}" alt="${t("modal.before")} — ${L(item.title)}">
          <img class="cmp-after" src="${item.image}" alt="${t("modal.after")} — ${L(item.title)}">
          <span class="cmp-tag cmp-tag-l">${t("modal.before")}</span><span class="cmp-tag cmp-tag-r">${t("modal.after")}</span>
          <span class="cmp-handle" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 7l-5 5 5 5M16 7l5 5-5 5"/></svg></span>
        </div>
        <input class="cmp-range" type="range" min="0" max="100" value="50" aria-label="${t("modal.cmpHint")}">
        <p class="viewer3d-hint">${t("modal.cmpHint")}</p></div>`;
    }
    if (item.has3d) {
      extra += `<div class="modal-extra"><h3>${t("modal.viewer3d")}</h3>
        <div class="viewer3d-box"><div class="viewer3d-canvas" id="viewer3d">
          <span class="viewer-loading">${t("modal.loading3d")}</span></div>
        <p class="viewer3d-hint">${t("modal.viewerHint")}</p></div></div>`;
    }
    $("#modalContent").innerHTML = `
      <div class="modal-body">
        <figure class="modal-media framehud" style="margin-top:64px">${demoTag}<img id="modalImg" src="${item.image}" alt="${L(item.title)}"><span class="shine"></span></figure>
        ${(item.images && item.images.length > 1) ? `<div class="modal-thumbs">${item.images.map((src, i) => `<button class="modal-thumb${i === 0 ? " is-on" : ""}" data-src="${src}" aria-label="${L(item.title)} — ${i + 1}"><img src="${src}" alt="" loading="lazy"></button>`).join("")}</div>` : ""}
        <p class="modal-cat">${L(item.category) || ""}</p>
        <h2 class="modal-title" id="modalTitle">${L(item.title)}</h2>
        <p class="modal-desc">${L(item.desc) || L(item.note) || ""}</p>
        ${item.tools ? `<h3 class="sub-title" style="margin-top:22px">${t("modal.tools")}</h3><ul class="modal-tools">${item.tools.map((x) => `<li>${x}</li>`).join("")}</ul>` : ""}
        ${item.behance ? `<p style="margin-top:24px"><a class="btn btn-primary" href="${item.behance}" target="_blank" rel="noopener"><span class="btn-label">${lang === "pt" ? "Ver projeto completo no Behance" : "View full project on Behance"}</span></a></p>` : ""}
        ${item.instagram ? `<p style="margin-top:14px"><a class="btn btn-ghost" href="${item.instagram}" target="_blank" rel="noopener"><span class="btn-label">${lang === "pt" ? "Ver no Instagram" : "View on Instagram"}</span></a></p>` : ""}
        ${extra}
      </div>`;
    $("#modalClose").setAttribute("aria-label", t("modal.close"));
    if (typeof modal.showModal === "function") modal.showModal(); else modal.setAttribute("open", "");
    document.body.style.overflow = "hidden";

    $$(".modal-thumb", modal).forEach((th) => th.addEventListener("click", () => {
      $$(".modal-thumb", modal).forEach((x) => x.classList.remove("is-on"));
      th.classList.add("is-on");
      const main = $("#modalImg", modal); if (main) main.src = th.dataset.src;
    }));
    const range = $(".cmp-range", modal);
    if (range) range.addEventListener("input", () => $("#comparator").style.setProperty("--split", range.value + "%"));

    if (item.has3d) loadViewer3d(item);
  }
  async function loadViewer3d(item) {
    const box = $("#viewer3d");
    if (!box) return;
    try {
      const mod = await import("./viewer3d.js");
      viewerCleanup = await mod.initViewer3d(box, item.model);
    } catch (e) {
      box.innerHTML = `<span class="viewer-loading">${lang === "pt" ? "Não foi possível carregar o visualizador 3D. A imagem acima continua disponível." : "Could not load the 3D viewer. The image above is still available."}</span>`;
    }
  }
  function closeModal() {
    try { if (typeof viewerCleanup === "function") viewerCleanup(); } catch (e) { /* o modal fecha mesmo assim */ }
    viewerCleanup = null;
    if (modal.open) modal.close();
    document.body.style.overflow = "";
  }
  $("#modalClose").addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
  modal.addEventListener("close", () => { document.body.style.overflow = ""; try { if (typeof viewerCleanup === "function") viewerCleanup(); } catch (e) {} viewerCleanup = null; });
  document.addEventListener("click", (e) => {
    const card = e.target.closest("[data-open]");
    if (card) openProject(card.dataset.kind, card.dataset.open);
  });

  /* ---------- Contato: links dinâmicos + formulário sem backend ---------- */
  function renderContactLinks() {
    const c = S.contact, links = [];
    links.push({ label: "E-mail", value: c.email, href: "mailto:" + c.email });
    if (c.whatsapp) links.push({ label: "WhatsApp", value: "+" + c.whatsapp.replace(/^55/, "55 ").replace(/(\d{2})(\d{5})(\d{4})$/, "$1 $2-$3"), href: "https://wa.me/" + c.whatsapp });
    if (c.behance) links.push({ label: "Behance", value: "behance.net/okamihere", href: c.behance });
    if (c.instagram) links.push({ label: "Instagram", value: "@okamihere", href: c.instagram });
    if (c.github) links.push({ label: "GitHub", value: "github.com/OkamiHere", href: c.github });
    if (c.site) links.push({ label: lang === "pt" ? "Site pessoal" : "Personal site", value: "okamihere.neocities.org", href: c.site });
    $("#contactLinks").innerHTML = links.map((l) =>
      `<a href="${l.href}" ${l.href.startsWith("http") ? 'target="_blank" rel="noopener"' : ""}><strong>${l.label}</strong><span>${l.value} →</span></a>`).join("");
  }

  $("#quoteForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("#fName").value.trim(), email = $("#fEmail").value.trim(),
      type = $("#fType").value, desc = $("#fDesc").value.trim();
    let ok = true;
    const setErr = (id, msg) => { const el = $("#" + id); el.hidden = !msg; el.textContent = msg || ""; if (msg) ok = false; };
    setErr("errName", name ? "" : t("err.required"));
    setErr("errEmail", !email ? t("err.required") : (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "" : t("err.email")));
    setErr("errType", type ? "" : t("err.required"));
    setErr("errDesc", desc ? "" : t("err.required"));
    if (!ok) { $("#formStatus").textContent = ""; $("#mailtoBtn").hidden = true; return; }
    const subject = encodeURIComponent(`[${type}] ${lang === "pt" ? "Pedido de orçamento" : "Quote request"} — ${name}`);
    const body = encodeURIComponent(`${lang === "pt" ? "Nome" : "Name"}: ${name}\n${lang === "pt" ? "E-mail" : "E-mail"}: ${email}\n${lang === "pt" ? "Tipo de projeto" : "Project type"}: ${type}\n\n${desc}`);
    const btn = $("#mailtoBtn");
    btn.href = `mailto:${S.contact.email}?subject=${subject}&body=${body}`;
    btn.hidden = false;
    $("#formStatus").textContent = t("form.ready");
  });

  /* ---------- Showreel (player de seleção: segmentos + setas + legenda) ---------- */
  (function showreel() {
    const slides = $$(".reel-slide"), btn = $("#reelBtn");
    if (!slides.length || !btn) return;
    const DUR = 5200;
    let playing = false, idx = 0, elapsed = 0, last = 0, raf = null;
    const segsBox = $("#reelSegments");
    const segs = slides.map((s, i) => {
      const b = document.createElement("button");
      b.className = "seg"; b.type = "button";
      b.setAttribute("aria-label", s.dataset.title || ("Slide " + (i + 1)));
      b.innerHTML = "<span></span>";
      b.addEventListener("click", () => go(i));
      segsBox.appendChild(b);
      return b;
    });
    function paint() {
      segs.forEach((b, i) => {
        b.classList.toggle("is-done", i < idx);
        b.querySelector("span").style.width = i === idx ? (elapsed / DUR * 100) + "%" : i < idx ? "100%" : "0%";
        b.setAttribute("aria-current", i === idx ? "true" : "false");
      });
    }
    function go(n) {
      idx = (n + slides.length) % slides.length;
      elapsed = 0;
      slides.forEach((s, i) => s.classList.toggle("is-on", i === idx));
      const cap = $("#reelCaption");
      $("#reelCapTitle").textContent = slides[idx].dataset.title || "";
      $("#reelCapCat").textContent = "CH " + pad(idx + 1) + " · " + ((lang === "pt" ? slides[idx].dataset.catPt : slides[idx].dataset.catEn) || slides[idx].dataset.catPt || "");
      if (cap) { cap.classList.remove("cap-in"); void cap.offsetWidth; cap.classList.add("cap-in"); }
      paint();
    }
    const pad = (n) => String(n).padStart(2, "0");
    function tick(now) {
      if (!playing) return;
      elapsed += now - last; last = now;
      if (elapsed >= DUR) go(idx + 1);
      const tot = idx * DUR + elapsed;
      const ff = Math.floor(tot / 1000), cs = Math.floor((tot % 1000) / 10);
      const tc = $("#reelTime");
      if (tc) tc.textContent = `${pad(Math.floor(ff / 60))}:${pad(ff % 60)}:${pad(cs)}`;
      paint();
      raf = requestAnimationFrame(tick);
    }
    function setPlaying(on) {
      playing = on;
      btn.setAttribute("aria-pressed", String(playing));
      $("#reelBtnLabel").textContent = playing ? t("reel.pause") : t("reel.play");
      if (playing) { last = performance.now(); raf = requestAnimationFrame(tick); }
      else if (raf) cancelAnimationFrame(raf);
    }
    btn.addEventListener("click", () => setPlaying(!playing));
    $("#reelPrev").addEventListener("click", () => go(idx - 1));
    $("#reelNext").addEventListener("click", () => go(idx + 1));
    go(0);
  })();

  /* ---------- Fundo interativo do hero (luz ambiente) ---------- */
  (function heroBg() {
    const cv = $("#heroCanvas"); if (!cv || reduced) return;
    const ctx = cv.getContext("2d");
    let w, h, mx = .7, my = .3, tx = .7, ty = .3, running = true;
    function size() { w = cv.width = cv.offsetWidth; h = cv.height = cv.offsetHeight; }
    size(); addEventListener("resize", size);
    addEventListener("pointermove", (e) => { tx = e.clientX / innerWidth; ty = e.clientY / innerHeight; }, { passive: true });
    new IntersectionObserver((en) => { running = en[0].isIntersecting; }).observe(cv);
    (function draw() {
      requestAnimationFrame(draw);
      if (!running) return;
      mx += (tx - mx) * .04; my += (ty - my) * .04;
      const dark = document.documentElement.dataset.theme === "dark";
      ctx.clearRect(0, 0, w, h);
      const g = ctx.createRadialGradient(w * mx, h * my, 0, w * mx, h * my, Math.max(w, h) * .55);
      g.addColorStop(0, dark ? "rgba(61,255,124,.18)" : "rgba(16,185,90,.14)");
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    })();
  })();

  /* ---------- Cursor personalizado ---------- */
  if (finePointer && !reduced) {
    document.body.classList.add("has-cursor");
    const dot = $("#cursorDot"), ring = $("#cursorRing");
    let x = -100, y = -100, rx = -100, ry = -100;
    addEventListener("pointermove", (e) => { x = e.clientX; y = e.clientY; }, { passive: true });
    (function loop() {
      rx += (x - rx) * .16; ry += (y - ry) * .16;
      dot.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%)`;
      ring.style.transform = `translate(${rx}px,${ry}px) translate(-50%,-50%)`;
      requestAnimationFrame(loop);
    })();
    document.addEventListener("pointerover", (e) => {
      ring.classList.toggle("is-hover", !!e.target.closest("a,button,input,select,textarea,.work-card"));
    });
  }

  /* ---------- Reveal na rolagem ---------- */
  let io = null;
  function observeReveals() {
    if (reduced || !("IntersectionObserver" in window)) { $$(".reveal").forEach((el) => el.classList.add("is-in")); return; }
    if (!io) io = new IntersectionObserver((ens) => ens.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
    }), { threshold: .12 });
    $$(".reveal:not(.is-in)").forEach((el) => io.observe(el));
  }

  /* ---------- Mascote + easter egg discreto ---------- */
  let taps = 0, typed = "";
  const bubble = $("#mascotBubble");
  function say(txt, hold = 2600) {
    bubble.textContent = txt; bubble.classList.add("is-show");
    clearTimeout(bubble._t); bubble._t = setTimeout(() => bubble.classList.remove("is-show"), hold);
  }
  $("#mascotBtn").addEventListener("click", () => {
    taps++;
    if (taps >= 3) { say(t("mascot.secret")); document.body.classList.add("moonlit"); taps = 0; }
    else say(taps === 1 ? t("mascot.hello") : t("mascot.again"));
  });
  document.addEventListener("keydown", (e) => {
    if (e.target.matches("input,textarea,select")) return;
    typed = (typed + e.key.toLowerCase()).slice(-5);
    if (typed === "okami") { say(t("mascot.secret")); document.body.classList.add("moonlit"); typed = ""; }
  });

  /* ---------- Loader: só até o conteúdo real estar pronto ---------- */
  function hideLoader() { $("#loader").classList.add("done"); }
  if (document.readyState === "complete") hideLoader();
  else { addEventListener("load", hideLoader); setTimeout(hideLoader, 3500); /* failsafe, não é atraso artificial */ }

  /* ---------- Barra de progresso + setas do menu (feel de jogo) ---------- */
  (function scrollProgress() {
    const bar = $("#scrollProgress"); if (!bar) return;
    const label = $("#lvlLabel");
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      const p = max > 0 ? scrollY / max : 0;
      bar.style.transform = `scaleX(${p})`;
      if (label) label.textContent = "LV " + Math.round(p * 100) + "%";
    };
    addEventListener("scroll", onScroll, { passive: true }); onScroll();
  })();
  (function menuArrows() {
    const wrap = $(".hero-actions"); if (!wrap) return;
    const btns = () => $$("button", wrap);
    wrap.addEventListener("keydown", (e) => {
      if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(e.key) || !e.target.closest("button")) return;
      e.preventDefault();
      const list = btns(), i = list.indexOf(e.target.closest("button"));
      const next = e.key === "ArrowDown" ? (i + 1) % list.length
        : e.key === "ArrowUp" ? (i - 1 + list.length) % list.length
        : e.key === "Home" ? 0 : list.length - 1;
      list[next].focus();
    });
  })();

  /* ---------- Parallax em camadas (desligado com movimento reduzido) ---------- */
  (function parallax() {
    if (reduced) return;
    const els = $$("[data-parallax]").map((el) => ({ el, speed: parseFloat(el.dataset.parallax) || 0 }));
    const words = $$(".page[data-word]");
    let ticking = false;
    function update() {
      ticking = false;
      const mid = innerHeight / 2;
      els.forEach(({ el, speed }) => {
        const r = el.getBoundingClientRect();
        if (r.bottom < -80 || r.top > innerHeight + 80) return;
        const off = (r.top + r.height / 2 - mid) * speed;
        el.style.transform = `translate3d(0, ${-off.toFixed(1)}px, 0)`;
      });
      words.forEach((p) => {
        const r = p.getBoundingClientRect();
        if (r.bottom < 0 || r.top > innerHeight) return;
        p.style.setProperty("--wordY", (((r.top + r.height / 2 - mid) * -0.06)).toFixed(1) + "px");
      });
    }
    addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    addEventListener("resize", update);
    update();
  })();

  /* ---------- Boot ---------- */
  $("#year").textContent = new Date().getFullYear();
  renderContactLinks();
  applyI18n();
  route(location.hash.replace("#", "") || "home", false);
})();
