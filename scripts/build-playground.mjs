// Genera la versión para Code Playground (playground/) a partir de src/.
// Uso: node scripts/build-playground.mjs   (o npm run playground)
// - iframe.js: junta vendor + i18n + transitions + engine + index, sin import/export,
//   e importa el SDK como las plantillas oficiales; el panel arranca en addOnUISdk.ready.
// - html.html: index.html sin <link> ni <script> (el Playground los inyecta).
// - css.css: copia de styles.css.
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const src = (f) => readFileSync(join(root, "src", f), "utf8");
const out = (f, s) => writeFileSync(join(root, "playground", f), s);

const stripModules = (code) =>
    code
        .replace(/^import .*;\r?\n/gm, "")
        .replace(/^export default \w+;\r?\n?/gm, "")
        .replace(/^export (const|let|function|async function|class) /gm, "$1 ");

const indent = (code) => code.replace(/^(?=.)/gm, "    ");

const index = src("index.js");
const marker = index.indexOf("// ==== PANEL ====");
if (marker < 0) throw new Error("Falta el marcador // ==== PANEL ==== en src/index.js");
const panel = index.slice(index.indexOf("\n", marker) + 1).trim();

const parts = [
    ["vendor/fix-webm-duration.js", stripModules(src("vendor/fix-webm-duration.js"))],
    ["i18n.js", stripModules(src("i18n.js"))],
    ["transitions.js", stripModules(src("transitions.js"))],
    ["engine.js", stripModules(src("engine.js"))],
];

let js = `// TransitionsPlus+: pestaña "Iframe JS" del Code Playground.
// ARCHIVO GENERADO por scripts/build-playground.mjs a partir de src/: no lo edites a mano.
// Junta vendor/fix-webm-duration.js, i18n.js, transitions.js, engine.js e index.js sin
// import/export entre archivos. El panel arranca cuando addOnUISdk está listo.
import addOnUISdk from "https://new.express.adobe.com/static/add-on-sdk/sdk.js";
const loadSdk = async () => addOnUISdk;
`;
for (const [name, code] of parts) js += `\n// ===================== ${name} =====================\n${code.trim()}\n`;
js += `\n// ===================== index.js =====================\naddOnUISdk.ready.then(() => {\n${indent(panel)}\n});\n`;
out("iframe.js", js);

const html = src("index.html")
    .replace(/^\s*<link rel="stylesheet"[^>]*>\r?\n/m, "")
    .replace(/^\s*<script [^>]*><\/script>\r?\n/gm, "");
out("html.html", html);
out("css.css", src("styles.css"));
console.log("playground/ actualizado:", js.split("\n").length, "líneas en iframe.js");
