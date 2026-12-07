// Motor de mezcla: reproduce el clip A, cruza al clip B con la transición elegida
// y (opcionalmente) graba el resultado con MediaRecorder. Todo ocurre en tiempo real
// dentro del navegador, sin servidores.

import { getTransition } from "./transitions.js";
import fixWebmDuration from "./vendor/fix-webm-duration.js";
import { t } from "./i18n.js";

export const FPS = 30;
const MAX_LONG_SIDE = 1920;

export const isImageFile = (file) =>
    /^image\//.test(file.type) || /\.(jpe?g|png|webp|gif|bmp|avif)$/i.test(file.name);

// Carga un video o una imagen. Las imágenes se envuelven en StillClip, que imita la
// interfaz de <video> (duration, currentTime, play, pause, ended) para que el motor las
// trate igual que un clip.
export function loadClip(file, stillSeconds = 3) {
    return isImageFile(file) ? loadImage(file, stillSeconds) : loadVideo(file);
}

function loadError(file) {
    const err = new Error(t("err.load", { name: file.name }));
    err.i18n = ["err.load", { name: file.name }]; // para retraducirlo si cambia el idioma
    return err;
}

export function loadVideo(file) {
    return new Promise((resolve, reject) => {
        const v = document.createElement("video");
        v.preload = "auto";
        v.playsInline = true;
        v.crossOrigin = "anonymous";
        v.src = URL.createObjectURL(file);
        v.onloadeddata = () => resolve(v);
        v.onerror = () => reject(loadError(file));
    });
}

export async function loadImage(file, seconds) {
    const img = new Image();
    img.src = URL.createObjectURL(file);
    try {
        await img.decode();
    } catch {
        throw loadError(file);
    }
    if (!img.naturalWidth) throw loadError(file);
    return new StillClip(img, seconds);
}

// Imagen fija con "reloj" propio: avanza en tiempo real mientras está en reproducción.
export class StillClip extends EventTarget {
    constructor(img, seconds) {
        super();
        this.isStill = true;
        this.image = img;
        this.videoWidth = img.naturalWidth;
        this.videoHeight = img.naturalHeight;
        this.duration = seconds;
        this.readyState = 4;
        this.muted = true;
        this._offset = 0;
        this._since = 0;
        this._playing = false;
    }
    get currentTime() {
        const t = this._playing ? this._offset + (performance.now() - this._since) / 1000 : this._offset;
        return Math.min(t, this.duration);
    }
    set currentTime(t) {
        this._offset = Math.max(0, Math.min(t, this.duration));
        this._since = performance.now();
        setTimeout(() => this.dispatchEvent(new Event("seeked")));
    }
    get ended() {
        return this.currentTime >= this.duration;
    }
    play() {
        if (!this._playing) {
            this._since = performance.now();
            this._playing = true;
        }
        return Promise.resolve();
    }
    pause() {
        this._offset = this.currentTime;
        this._playing = false;
    }
}

// Tamaños de salida. "auto" = como el clip A (lado largo máx. 1920 px).
export const SIZES = {
    auto: null,
    "1920x1080": { w: 1920, h: 1080 },
    "1280x720": { w: 1280, h: 720 },
    "1080x1920": { w: 1080, h: 1920 },
    "1080x1350": { w: 1080, h: 1350 },
    "1080x1080": { w: 1080, h: 1080 },
};

export function outputSize(clip, preset = "auto", maxLongSide = MAX_LONG_SIDE) {
    if (SIZES[preset]) return { ...SIZES[preset] };
    let w = clip?.videoWidth || 1280;
    let h = clip?.videoHeight || 720;
    const s = Math.min(1, maxLongSide / Math.max(w, h));
    // los códecs piden dimensiones pares
    w = Math.round((w * s) / 2) * 2;
    h = Math.round((h * s) / 2) * 2;
    return { w, h };
}

// Bitrate proporcional a los píxeles (≈12 Mbps en 1920×1080), mínimo 2 Mbps
export const bitrateFor = (w, h) => Math.max(2_000_000, Math.round(w * h * FPS * 0.19));

// Duración total del resultado en segundos (para mostrar el peso estimado)
export function resultSeconds(a, b, duration, mode, handle) {
    const d = Math.min(duration, a.duration, b.duration);
    if (mode !== "segment") return a.duration + b.duration - d;
    return Math.min(a.duration - d, handle) + Math.min(b.duration, d + handle);
}

// Dibuja la fuente en el lienzo según el ajuste:
//  cover   = llena el cuadro y recorta lo que sobra
//  contain = la muestra entera con barras negras
//  blur    = la muestra entera sobre una copia ampliada y desenfocada (sin barras)
let blurBuf = null;
export function drawFit(ctx, src, w, h, fit = "cover") {
    const img = src.isStill ? src.image : src;
    const sw = src.videoWidth || src.width;
    const sh = src.videoHeight || src.height;
    if (!sw || !sh) return;
    const cover = Math.max(w / sw, h / sh);
    const contain = Math.min(w / sw, h / sh);
    if (fit === "cover" || Math.abs(cover - contain) < 1e-3) {
        ctx.drawImage(img, (w - sw * cover) / 2, (h - sh * cover) / 2, sw * cover, sh * cover);
        return;
    }
    if (fit === "blur") {
        // Desenfoque barato y compatible: reducir a 24 px y volver a ampliar suavizado
        blurBuf ||= Object.assign(document.createElement("canvas"), { width: 24, height: 24 });
        blurBuf.getContext("2d").drawImage(img, 0, 0, 24, 24);
        ctx.save();
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
        ctx.drawImage(blurBuf, -w * 0.05, -h * 0.05, w * 1.1, h * 1.1);
        ctx.fillStyle = "rgba(0,0,0,0.25)";
        ctx.fillRect(0, 0, w, h);
        ctx.restore();
    } else {
        ctx.fillStyle = "#000";
        ctx.fillRect(0, 0, w, h);
    }
    ctx.drawImage(img, (w - sw * contain) / 2, (h - sh * contain) / 2, sw * contain, sh * contain);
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
 *         audio: boolean, fit: "cover" | "contain" | "blur", onProgress(fraction), signal (AbortSignal), bitrate }
 * a y b pueden ser <video> o StillClip (imagen fija).
 * Devuelve un Blob si record = true.
 */
export async function run(opts) {
    const { a, b, canvas, transitionId, mode = "full", handle = 1, record = false, onProgress, signal, fit = "cover" } = opts;
    // Sin audio si ninguno de los dos clips es un video (dos imágenes)
    const audio = opts.audio !== false && !!opts.audioContext && !(a.isStill && b.isStill);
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
        // Una imagen no tiene sonido: su ganancia queda sin fuente (silencio)
        const srcA = a.isStill ? null : getSource(ac, a);
        const srcB = b.isStill ? null : getSource(ac, b);
        gA = ac.createGain();
        gB = ac.createGain();
        gB.gain.value = 0;
        srcA?.connect(gA);
        srcB?.connect(gB);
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
            videoBitsPerSecond: opts.bitrate || bitrateFor(w, h),
            audioBitsPerSecond: 192_000,
        });
        recorder.ondataavailable = (e) => e.data.size && chunks.push(e.data);
    }

    // primer cuadro antes de arrancar para que el video no empiece en negro
    drawFit(ctx, a, w, h, fit);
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
                drawFit(ctx, a, w, h, fit);
            } else if (phase === 2) {
                const p = Math.min(1, b.currentTime / d);
                drawFit(cA, a, w, h, fit);
                drawFit(cB, b, w, h, fit);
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
                drawFit(ctx, b, w, h, fit);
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
