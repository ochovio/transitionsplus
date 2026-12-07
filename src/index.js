import { TRANSITIONS } from "./transitions.js";
import { loadClip, outputSize, run, drawFit, resultSeconds, bitrateFor } from "./engine.js";
import { setLocale, t, num, translatePage } from "./i18n.js";

const SDK_URL = "https://new.express.adobe.com/static/add-on-sdk/sdk.js";

// El SDK sólo existe dentro de Adobe Express. El panel se dibuja primero (en el idioma del
// navegador) y luego se conecta al SDK sin bloquear: si falla o tarda, el add-on sigue
// funcionando y ofrece descargar el video en lugar de insertarlo.
const loadSdk = async () => (await import(SDK_URL)).default;

// ==== PANEL ==== (todo lo que sigue se copia tal cual a playground/iframe.js)

const $ = (id) => document.getElementById(id);

// ---------- Idioma ----------
// Express informa su idioma (p. ej. "es-ES"); fuera de Express se usa el del navegador.
// Mientras no haya SDK se usa el idioma del navegador (inglés si no está traducido).
let addOnUISdk = null;
safe(() => setLocale(navigator.language));

function safe(fn) {
    try {
        return fn();
    } catch (e) {
        console.warn("TransitionsPlus+:", e);
    }
}

// Conecta con Adobe Express. Nunca deja el panel vacío: ante cualquier error se queda
// con el idioma del navegador y el modo de descarga.
async function connectSdk() {
    try {
        const sdk = await loadSdk();
        await Promise.race([
            sdk.ready,
            new Promise((_, reject) => setTimeout(() => reject(new Error("SDK ready timeout")), 15000)),
        ]);
        addOnUISdk = sdk;
        safe(() => setLocale(sdk.app?.ui?.locale || navigator.language));
        safe(() =>
            sdk.app?.on?.("localechange", (data) => {
                safe(() => setLocale(data?.locale || sdk.app?.ui?.locale));
                renderTexts();
            })
        );
    } catch (e) {
        console.warn("TransitionsPlus+: sin SDK de Adobe Express", e);
    }
    renderTexts();
    refresh(true);
}

const state = {
    a: null,
    b: null,
    transition: TRANSITIONS[0].id,
    busy: false,
    abort: null,
    audioContext: null,
    lastUrl: null,
    // Lo último que se mostró, para poder volver a traducirlo si cambia el idioma
    lastStatus: ["st.pick", {}],
    info: { A: null, B: null },
};

// ---------- Selección de clips ----------
function setupDrop(key) {
    const input = $(`file${key}`);
    const drop = $(`drop${key}`);
    const handle = async (file) => {
        if (!file) return;
        setInfo(key, ["clip.loading", {}]);
        try {
            const v = await loadClip(file, +$("still").value);
            state[key.toLowerCase()] = v;
            setInfo(key, [v.isStill ? "clip.image" : "clip.info", { name: file.name, secs: () => num(v.duration) }]);
            drop.classList.add("ready");
            drawStill();
        } catch (e) {
            state[key.toLowerCase()] = null;
            setInfo(key, e.i18n || ["st.failed", { msg: e.message }]);
            drop.classList.remove("ready");
        }
        renderTexts();
        updateEstimate();
        refresh(true);
    };
    input.addEventListener("change", () => handle(input.files[0]));
    drop.addEventListener("dragover", (e) => {
        e.preventDefault();
        drop.classList.add("over");
    });
    drop.addEventListener("dragleave", () => drop.classList.remove("over"));
    drop.addEventListener("drop", (e) => {
        e.preventDefault();
        drop.classList.remove("over");
        handle(e.dataTransfer.files[0]);
    });
}
setupDrop("A");
setupDrop("B");

// [clave, parámetros]; un parámetro puede ser función para formatearlo con el idioma actual
function tr([key, params]) {
    const p = {};
    for (const k in params) p[k] = typeof params[k] === "function" ? params[k]() : params[k];
    return t(key, p);
}

function setInfo(key, msg) {
    state.info[key] = msg;
    renderInfo(key);
}

// ---------- Galería de transiciones con miniaturas animadas ----------
const thumbs = [];
const demoA = demoFrame("#ff7a59", "#ffc15e", "A");
const demoB = demoFrame("#3d5afe", "#00c2d1", "B");

TRANSITIONS.forEach((t, i) => {
    const tile = document.createElement("button");
    tile.className = "tile";
    tile.type = "button";
    tile.setAttribute("role", "radio");
    tile.setAttribute("aria-checked", String(i === 0));
    tile.tabIndex = i === 0 ? 0 : -1;
    const c = Object.assign(document.createElement("canvas"), { width: 160, height: 90 });
    const label = document.createElement("span");
    label.dataset.i18n = `tr.${t.id}`;
    tile.append(c, label);
    tile.addEventListener("click", () => select(t.id));
    tile.addEventListener("keydown", (e) => {
        const dir = { ArrowRight: 1, ArrowDown: 3, ArrowLeft: -1, ArrowUp: -3 }[e.key];
        if (!dir) return;
        e.preventDefault();
        const next = TRANSITIONS[(i + dir + TRANSITIONS.length) % TRANSITIONS.length];
        select(next.id);
        thumbs.find((x) => x.id === next.id).tile.focus();
    });
    $("grid").append(tile);
    thumbs.push({ id: t.id, tile, ctx: c.getContext("2d"), t });
});

function select(id) {
    state.transition = id;
    thumbs.forEach((x) => {
        x.tile.setAttribute("aria-checked", String(x.id === id));
        x.tile.tabIndex = x.id === id ? 0 : -1;
    });
}

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let thumbFrame = 0;
function animateThumbs(now) {
    thumbFrame++;
    const cycle = 2200;
    const ph = (now % cycle) / cycle; // 0..1
    const p = reduceMotion ? 0.5 : Math.min(1, Math.max(0, (ph - 0.2) / 0.6));
    for (const x of thumbs) {
        x.ctx.save();
        x.ctx.clearRect(0, 0, 160, 90);
        x.t.draw(x.ctx, demoA, demoB, p, 160, 90, Math.floor(thumbFrame / 2));
        x.ctx.restore();
    }
    if (!reduceMotion) requestAnimationFrame(animateThumbs);
}
requestAnimationFrame(animateThumbs);

function demoFrame(c1, c2, label) {
    const c = Object.assign(document.createElement("canvas"), { width: 160, height: 90 });
    const g = c.getContext("2d");
    const grad = g.createLinearGradient(0, 0, 160, 90);
    grad.addColorStop(0, c1);
    grad.addColorStop(1, c2);
    g.fillStyle = grad;
    g.fillRect(0, 0, 160, 90);
    g.fillStyle = "rgba(255,255,255,0.9)";
    g.font = "bold 40px sans-serif";
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText(label, 80, 47);
    return c;
}

// ---------- Ajustes ----------
const mode = () => document.querySelector('input[name="mode"]:checked').value;
const showSeconds = (id) => ($(`${id}Out`).textContent = `${num(+$(id).value)} s`);
$("duration").addEventListener("input", () => showSeconds("duration"));
$("handle").addEventListener("input", () => showSeconds("handle"));
// Duración de las imágenes fijas: se aplica en vivo a los clips que sean imagen
$("still").addEventListener("input", () => {
    showSeconds("still");
    for (const k of ["A", "B"]) {
        const c = state[k.toLowerCase()];
        if (c?.isStill) {
            c.duration = +$("still").value;
            renderInfo(k);
        }
    }
    updateEstimate();
});
for (const id of ["duration", "handle", "size", "fit"]) $(id).addEventListener("input", () => {
    updateEstimate();
    if (id === "size" || id === "fit") drawStill();
});
document.querySelectorAll('input[name="mode"]').forEach((r) =>
    r.addEventListener("change", () => {
        $("handleRow").hidden = mode() !== "segment";
        updateEstimate();
    })
);

// Muestra el tamaño, la duración y el peso aproximado del video que se va a crear
function updateEstimate() {
    const { a, b } = state;
    const anyStill = a?.isStill || b?.isStill;
    $("stillRow").hidden = !anyStill;
    $("audioRow").hidden = !!(a?.isStill && b?.isStill);
    if (!a || !b) {
        $("estimate").textContent = "";
        return;
    }
    const { w, h } = outputSize(a, $("size").value);
    const secs = resultSeconds(a, b, +$("duration").value, mode(), +$("handle").value);
    const mb = (bitrateFor(w, h) * secs) / 8e6;
    $("estimate").textContent = t("estimate", { w, h, secs: num(secs), mb: num(Math.max(0.1, mb)) });
}

function renderInfo(key) {
    const msg = state.info[key];
    $(`info${key}`).textContent = msg ? tr(msg) : t(key === "A" ? "clip.a" : "clip.b");
}

function refresh(updateStatus = false) {
    const ready = state.a && state.b && !state.busy;
    $("previewBtn").disabled = !ready;
    $("insertBtn").disabled = !ready;
    $("cancelBtn").hidden = !state.busy;
    if (!state.busy && updateStatus) {
        if (!state.a || !state.b) status("st.pick");
        else status(addOnUISdk ? "st.ready" : "st.readyTest");
    }
    $("insertBtn").textContent = t(addOnUISdk ? "btn.insert" : "btn.create");
}

function status(key, params = {}) {
    state.lastStatus = [key, params];
    $("status").textContent = tr(state.lastStatus);
}

// Pone todos los textos en el idioma actual (al abrir y cuando Express cambia de idioma)
function renderTexts() {
    translatePage();
    setInfo("A", state.info.A);
    setInfo("B", state.info.B);
    showSeconds("duration");
    showSeconds("handle");
    showSeconds("still");
    updateEstimate();
    status(...state.lastStatus);
    refresh();
}

function sizeCanvas() {
    const { w, h } = outputSize(state.a, $("size").value);
    const c = $("preview");
    if (c.width !== w || c.height !== h) {
        c.width = w;
        c.height = h;
    }
}

function drawStill() {
    if (!state.a) return;
    sizeCanvas();
    const c = $("preview");
    const g = c.getContext("2d");
    g.clearRect(0, 0, c.width, c.height);
    drawFit(g, state.a, c.width, c.height, $("fit").value);
}

function audioCtx() {
    if (!state.audioContext) state.audioContext = new AudioContext();
    return state.audioContext;
}

async function go(record) {
    state.busy = true;
    state.abort = new AbortController();
    refresh();
    sizeCanvas();
    $("progressWrap").hidden = false;
    $("progressBar").style.width = "0%";
    $("downloadLink").hidden = true;
    const audio = $("audio").checked;
    status(record ? "st.creating" : "st.previewing");
    try {
        const blob = await run({
            a: state.a,
            b: state.b,
            canvas: $("preview"),
            transitionId: state.transition,
            fit: $("fit").value,
            duration: +$("duration").value,
            mode: record ? mode() : "segment",
            handle: record ? +$("handle").value : 1,
            record,
            audio,
            audioContext: audio ? audioCtx() : null,
            signal: state.abort.signal,
            onProgress: (f) => ($("progressBar").style.width = `${Math.round(f * 100)}%`),
        });
        if (state.abort.signal.aborted) {
            status("st.cancelled");
        } else if (record && blob) {
            await deliver(blob);
        } else {
            status("st.previewDone");
        }
    } catch (e) {
        console.error(e);
        status("st.failed", { msg: e.message || e });
    } finally {
        state.busy = false;
        $("progressWrap").hidden = true;
        refresh();
    }
}

async function deliver(blob) {
    const ext = blob.type.includes("mp4") ? "mp4" : "webm";
    const name = `TransitionsPlus-${state.transition}.${ext}`;
    if (state.lastUrl) URL.revokeObjectURL(state.lastUrl);
    state.lastUrl = URL.createObjectURL(blob);
    const link = $("downloadLink");
    link.href = state.lastUrl;
    link.download = name;
    link.hidden = false;

    if (!addOnUISdk) {
        status("st.created", { mb: () => num(blob.size / 1e6) });
        link.click();
        return;
    }
    status("st.inserting");
    try {
        await addOnUISdk.app.document.addVideo(blob, { title: name });
        status("st.inserted");
    } catch (e) {
        console.error(e);
        status("st.rejected", { msg: e.message || e });
    }
}

$("previewBtn").addEventListener("click", () => go(false));
$("insertBtn").addEventListener("click", () => go(true));
$("cancelBtn").addEventListener("click", () => state.abort?.abort());

renderTexts();
refresh(true);
connectSdk();
