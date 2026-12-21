/* Verificações do portfólio — node tests/check.mjs (sem dependências) */
import { readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";

const root = new URL("..", import.meta.url);
let fails = 0;
const ok = (cond, msg) => { console.log((cond ? "✓ " : "✗ ") + msg); if (!cond) fails++; };

const html = await readFile(new URL("index.html", root), "utf8");
const css = await readFile(new URL("css/styles.css", root), "utf8");
const app = await readFile(new URL("js/app.js", root), "utf8");
const data = await readFile(new URL("js/data.js", root), "utf8");
const viewer = await readFile(new URL("js/viewer3d.js", root), "utf8");

// Estrutura e acessibilidade
ok(html.includes('lang="pt-BR"'), "html lang inicial");
ok(html.includes('class="skip-link"'), "skip link");
ok(html.includes("<dialog") && html.includes('aria-labelledby="modalTitle"'), "modal dialog acessível");
ok(html.includes('aria-expanded="false"'), "botão de menu com estado");
ok(!/tabindex="[1-9]"/.test(html), "sem tabindex positivo");
for (const id of ["fName", "fEmail", "fType", "fDesc"]) ok(html.includes(`for="${id}"`), `label para ${id}`);
ok(html.includes('id="page-home"') && html.includes('id="page-projetos"') && html.includes('id="page-experimentos"') && html.includes('id="page-sobre"') && html.includes('id="page-contato"'), "5 páginas (home/projetos/experimentos/sobre/contato)");

// i18n e temas
ok((app.match(/"nav\.projects"/g) || []).length >= 2, "dicionários PT e EN");
ok(app.includes("okami-lang") && app.includes("okami-theme"), "persistência de idioma e tema");
ok(css.includes('[data-theme="light"]'), "tema claro definido");
ok(css.includes("prefers-reduced-motion"), "respeito a movimento reduzido");
ok(app.includes('matchMedia("(pointer: fine)")'), "cursor desativado em toque");

// Honestidade / sem invenções
ok(!/precio|preço|R\$|depoimento|testimonial/i.test(html + app), "sem preços nem depoimentos");
ok(data.includes("okamihere@outlook.com") && data.includes("behance.net/okamihere"), "contato real do CV/Behance");
ok(data.includes("5514997514876"), "WhatsApp real do CV");
ok(existsSync(fileURLToPath(new URL("assets/retrato.jpg", root))), "retrato real existe (recorte do CV)");
ok(app.includes("nada é enviado") || app.includes("nothing is sent"), "formulário declara ausência de backend");

// Dados referenciados existem
const refs = [...data.matchAll(/"(assets\/[^"]+)"/g)].map((m) => m[1]);
for (const r of [...new Set(refs)]) {
  if (r.endsWith("modelo.glb") || r.endsWith("showreel.mp4")) { console.log(`• opcional (substituível): ${r} ${existsSync(fileURLToPath(new URL(r, root))) ? "existe" : "ausente — fallback ativo"}`); continue; }
  ok(existsSync(fileURLToPath(new URL(r, root))), `arquivo existe: ${r}`);
}

// Viewer 3D: limpeza e fallback
ok(viewer.includes("placeholderSculpture") && viewer.includes("tryLoadModel"), "viewer3d com fallback e GLB opcional");
ok(viewer.includes("dispose()") && app.includes("viewerCleanup"), "cleanup do WebGL ao fechar modal");

// JS sintaxe
for (const f of ["js/app.js", "js/data.js", "js/viewer3d.js", "server.mjs"]) {
  try { const src = await readFile(new URL(f, root), "utf8"); new Function(src.replace(/^\s*import[\s\S]*?;\s*$/gm, "").replace(/export\s+/, "").replaceAll("import.meta.url", '"."' )); ok(true, `sintaxe ok: ${f}`); }
  catch (e) { ok(false, `sintaxe ${f}: ${e.message}`); }
}

console.log(fails ? `\n${fails} verificação(ões) falharam.` : "\nTodas as verificações passaram.");
process.exit(fails ? 1 : 0);
