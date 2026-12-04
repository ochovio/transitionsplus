// Motor de mezcla: reproduce el clip A, cruza al clip B con la transición elegida
// y (opcionalmente) graba el resultado con MediaRecorder. Todo ocurre en tiempo real
// dentro del navegador, sin servidores.

import { getTransition } from "./transitions.js";
import fixWebmDuration from "./vendor/fix-webm-duration.js";
import { t } from "./i18n.js";

export const FPS = 30;
const MAX_LONG_SIDE = 1920;

export function loadVideo(file) {
    return new Promise((resolve, reject) => {
        const v = document.createElement("video");
        v.preload = "auto";
        v.playsInline = true;
        v.crossOrigin = "anonymous";
        v.src = URL.createObjectURL(file);
        v.onloadeddata = () => resolve(v);
        v.onerror = () => {
            const err = new Error(t("err.load", { name: file.name }));
            err.i18n = ["err.load", { name: file.name }]; // para retraducirlo si cambia el idioma
            reject(err);
        };
    });
}

export function outputSize(video, maxLongSide = MAX_LONG_SIDE) {
    let w = video.videoWidth || 1280;
    let h = video.videoHeight || 720;
    const s = Math.min(1, maxLongSide / Math.max(w, h));
    // los códecs piden dimensiones pares
    w = Math.round((w * s) / 2) * 2;
    h = Math.round((h * s) / 2) * 2;
    return { w, h };
}

// Dibuja la fuente cubriendo todo el lienzo (como "object-fit: cover")
function drawCover(ctx, src, w, h) {
    const sw = src.videoWidth || src.width;
    const sh = src.videoHeight || src.height;
    if (!sw || !sh) return;
    const s = Math.max(w / sw, h / sh);
    const dw = sw * s;
    const dh = sh * s;
    ctx.drawImage(src, (w - dw) / 2, (h - dh) / 2, dw, dh);
}

export function pickMimeType() {
    const candidates = [
        "video/mp4;codecs=avc1.640028,mp4a.40.2",
        "video/mp4;codecs=avc1,mp4a",
        "video/webm;codecs=vp9,opus",
        "video/webm;codecs=vp8,opus",
        "video/webm",
    ];
    return candidates.find((m) => window.MediaRecorder && MediaRecorder.isTypeSupported(m)) || "";
}

function seek(v, t) {
    return new Promise((resolve) => {
        if (Math.abs(v.currentTime - t) < 0.001 && v.readyState >= 2) return resolve();
        v.addEventListener("seeked", () => resolve(), { once: true });
        v.currentTime = t;
    });
}

/**
 * Reproduce (y opcionalmente graba) A -> transición -> B.
 * opts: { a, b, canvas, transitionId, duration, mode: "full" | "segment", handle, record,
 *         audio: boolean, onProgress(fraction), signal (AbortSignal), bitrate }
 * Devuelve un Blob si record = true.
 */
export async function run(opts) {
    const { a, b, canvas, transitionId, mode = "full", handle = 1, record = false, audio = true, onProgress, signal } = opts;
    const tr = getTransition(transitionId);
    const d = Math.min(opts.duration, a.duration, b.duration);
    const w = canvas.width;
    const h = canvas.height;
    const ctx = canvas.getContext("2d");

    const aOut = a.duration;
    const tCross = aOut - d; // momento (en tiempo de A) en que arranca B
    const aIn = mode === "segment" ? Math.max(0, tCross - handle) : 0;
    const bOut = mode === "segment" ? Math.min(b.duration, d + handle) : b.duration;
    const total = aOut - aIn + (bOut - d);

    // Búferes del tamaño de salida: las transiciones trabajan con estos lienzos
    const bufA = Object.assign(document.createElement("canvas"), { width: w, height: h });
    const bufB = Object.assign(document.createElement("canvas"), { width: w, height: h });
    const cA = bufA.getContext("2d");
    const cB = bufB.getContext("2d");

    await Promise.all([seek(a, aIn), seek(b, 0)]);
    a.pause();
    b.pause();

    // --- Audio: cruce de volumen con WebAudio ---
    let ac, gA, gB, dest;
    if (audio) {
        ac = opts.audioContext;
        const srcA = getSource(ac, a);
        const srcB = getSource(ac, b);
        gA = ac.createGain();
        gB = ac.createGain();
        gB.gain.value = 0;
        srcA.connect(gA);
        srcB.connect(gB);
        if (record) {
            dest = ac.createMediaStreamDestination();
            gA.connect(dest);
            gB.connect(dest);
        } else {
            gA.connect(ac.destination);
            gB.connect(ac.destination);
        }
        if (ac.state === "suspended") await ac.resume();
    }
    a.muted = !audio;
    b.muted = !audio;

    // --- Grabación ---
    let recorder;
    const chunks = [];
    const mimeType = pickMimeType();
    if (record) {
        const stream = canvas.captureStream(FPS);
        if (dest) dest.stream.getAudioTracks().forEach((t) => stream.addTrack(t));
        recorder = new MediaRecorder(stream, {
            mimeType: mimeType || undefined,
            videoBitsPerSecond: opts.bitrate || 12_000_000,
            audioBitsPerSecond: 192_000,
        });
        recorder.ondataavailable = (e) => e.data.size && chunks.push(e.data);
    }

    // primer cuadro antes de arrancar para que el video no empiece en negro
    drawCover(ctx, a, w, h);
    if (recorder) recorder.start(250);
    await a.play();

    let phase = 1; // 1 = sólo A, 2 = transición, 3 = sólo B
    let frame = 0;
    let bStarted = false;

    await new Promise((resolve, reject) => {
        const tick = () => {
            if (signal?.aborted) return finish();
            frame++;
            if (phase === 1 && a.currentTime >= tCross) {
                phase = 2;
            }
            if (phase >= 2 && !bStarted) {
                bStarted = true;
                b.play().catch(reject);
            }
            if (phase === 1) {
                drawCover(ctx, a, w, h);
            } else if (phase === 2) {
                const p = Math.min(1, b.currentTime / d);
                drawCover(cA, a, w, h);
                drawCover(cB, b, w, h);
                ctx.save();
                ctx.clearRect(0, 0, w, h);
                tr.draw(ctx, bufA, bufB, p, w, h, frame);
                ctx.restore();
                if (gA) {
                    gA.gain.value = Math.cos((p * Math.PI) / 2); // cruce de igual potencia
                    gB.gain.value = Math.sin((p * Math.PI) / 2);
                }
                if (p >= 1 || a.ended) {
                    phase = 3;
                    a.pause();
                    if (gA) {
                        gA.gain.value = 0;
                        gB.gain.value = 1;
                    }
                }
            } else {
                drawCover(ctx, b, w, h);
                if (b.currentTime >= bOut || b.ended) return finish();
            }
            const elapsed = phase === 1 ? a.currentTime - aIn : aOut - aIn - d + b.currentTime;
            onProgress?.(Math.min(1, elapsed / total));
            schedule(tick);
        };
        const finish = () => {
            a.pause();
            b.pause();
            resolve();
        };
        schedule(tick);
    });

    if (gA) {
        gA.disconnect();
        gB.disconnect();
    }

    if (!recorder) return null;
    const blob = await new Promise((resolve) => {
        recorder.onstop = () => resolve(new Blob(chunks, { type: (mimeType || "video/webm").split(";")[0] }));
        recorder.stop();
    });
    // MediaRecorder no escribe la duración en los WebM; la añadimos para que los editores la lean bien
    if (blob.type === "video/webm") return fixWebmDuration(blob, total * 1000, { logger: false });
    return blob;
}

// requestAnimationFrame se congela si el panel queda oculto; usamos un temporizador de respaldo
function schedule(fn) {
    if (document.visibilityState === "visible") requestAnimationFrame(fn);
    else setTimeout(fn, 1000 / FPS);
}

// Un <video> sólo admite un MediaElementSource en toda su vida: lo reutilizamos
const sources = new WeakMap();
function getSource(ac, v) {
    let s = sources.get(v);
    if (!s) {
        s = ac.createMediaElementSource(v);
        sources.set(v, s);
    }
    return s;
}
