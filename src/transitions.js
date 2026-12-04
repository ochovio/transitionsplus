// Biblioteca de transiciones.
// Cada transición dibuja en `ctx` la mezcla de dos fuentes ya ajustadas al lienzo
// (a = clip saliente, b = clip entrante) para un progreso p en [0, 1].

export const ease = {
    inOut: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
    out: (t) => 1 - Math.pow(1 - t, 3),
    in: (t) => t * t * t,
};

const clamp = (v, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));

// Ruido determinista por cuadro para el glitch (misma semilla => mismo resultado)
function rand(seed) {
    const x = Math.sin(seed * 12.9898) * 43758.5453;
    return x - Math.floor(x);
}

function full(ctx, src, w, h, alpha = 1) {
    ctx.globalAlpha = alpha;
    ctx.drawImage(src, 0, 0, w, h);
    ctx.globalAlpha = 1;
}

// `name` es solo de referencia: el panel muestra el nombre traducido de i18n.js (clave "tr.<id>").
export const TRANSITIONS = [
    {
        id: "crossfade",
        name: "Crossfade",
        draw(ctx, a, b, p, w, h) {
            const t = ease.inOut(p);
            full(ctx, a, w, h);
            full(ctx, b, w, h, t);
        },
    },
    {
        id: "dip-black",
        name: "Dip to black",
        draw(ctx, a, b, p, w, h) {
            ctx.fillStyle = "#000";
            ctx.fillRect(0, 0, w, h);
            if (p < 0.5) full(ctx, a, w, h, 1 - ease.inOut(p * 2));
            else full(ctx, b, w, h, ease.inOut((p - 0.5) * 2));
        },
    },
    {
        id: "flash",
        name: "White flash",
        draw(ctx, a, b, p, w, h) {
            full(ctx, p < 0.5 ? a : b, w, h);
            const k = 1 - Math.abs(p - 0.5) * 2; // 0 -> 1 -> 0
            ctx.fillStyle = `rgba(255,255,255,${ease.out(k)})`;
            ctx.fillRect(0, 0, w, h);
        },
    },
    {
        id: "wipe",
        name: "Soft wipe",
        draw(ctx, a, b, p, w, h) {
            const t = ease.inOut(p);
            const soft = w * 0.15;
            const x = -soft + t * (w + soft * 2);
            full(ctx, a, w, h);
            // máscara con borde suave: dibujamos B a través de un degradado
            ctx.save();
            const g = ctx.createLinearGradient(x - soft, 0, x + soft, 0);
            g.addColorStop(0, "rgba(0,0,0,1)");
            g.addColorStop(1, "rgba(0,0,0,0)");
            const m = scratch(w, h, "wipe");
            const mc = m.getContext("2d");
            mc.globalCompositeOperation = "source-over";
            mc.clearRect(0, 0, w, h);
            mc.drawImage(b, 0, 0, w, h);
            mc.globalCompositeOperation = "destination-in";
            mc.fillStyle = g;
            mc.fillRect(0, 0, w, h);
            ctx.drawImage(m, 0, 0);
            ctx.restore();
        },
    },
    {
        id: "push",
        name: "Push",
        draw(ctx, a, b, p, w, h) {
            const t = ease.inOut(p);
            ctx.drawImage(a, -t * w, 0, w, h);
            ctx.drawImage(b, w - t * w, 0, w, h);
        },
    },
    {
        id: "slide-up",
        name: "Slide up",
        draw(ctx, a, b, p, w, h) {
            const t = ease.inOut(p);
            full(ctx, a, w, h);
            ctx.fillStyle = "rgba(0,0,0,0.35)";
            ctx.fillRect(0, 0, w, h * (1 - t) + 0.01);
            ctx.drawImage(b, 0, h - t * h, w, h);
        },
    },
    {
        id: "zoom",
        name: "Zoom",
        draw(ctx, a, b, p, w, h) {
            ctx.fillStyle = "#000";
            ctx.fillRect(0, 0, w, h);
            const t = ease.inOut(p);
            const sa = 1 + t * 1.5; // A se acerca y desaparece
            const sbz = 1 + (1 - t) * 0.8; // B llega desde cerca y se asienta
            ctx.save();
            ctx.globalAlpha = 1 - t;
            ctx.translate(w / 2, h / 2);
            ctx.scale(sa, sa);
            ctx.drawImage(a, -w / 2, -h / 2, w, h);
            ctx.restore();
            ctx.save();
            ctx.globalAlpha = clamp(t * 1.4);
            ctx.translate(w / 2, h / 2);
            ctx.scale(sbz, sbz);
            ctx.drawImage(b, -w / 2, -h / 2, w, h);
            ctx.restore();
        },
    },
    {
        id: "iris",
        name: "Circle",
        draw(ctx, a, b, p, w, h) {
            const t = ease.inOut(p);
            full(ctx, a, w, h);
            const r = Math.hypot(w, h) / 2 * t;
            ctx.save();
            ctx.beginPath();
            ctx.arc(w / 2, h / 2, Math.max(r, 0.01), 0, Math.PI * 2);
            ctx.clip();
            full(ctx, b, w, h);
            ctx.restore();
        },
    },
    {
        id: "blur",
        name: "Blur",
        draw(ctx, a, b, p, w, h) {
            const k = 1 - Math.abs(p - 0.5) * 2;
            const px = Math.round(k * Math.max(w, h) * 0.02);
            ctx.save();
            ctx.filter = px > 0 ? `blur(${px}px)` : "none";
            full(ctx, a, w, h);
            full(ctx, b, w, h, ease.inOut(p));
            ctx.restore();
        },
    },
    {
        id: "spin",
        name: "Quick spin",
        draw(ctx, a, b, p, w, h) {
            ctx.fillStyle = "#000";
            ctx.fillRect(0, 0, w, h);
            const t = ease.inOut(p);
            const src = p < 0.5 ? a : b;
            const ang = (p < 0.5 ? t : t - 1) * Math.PI * 0.5;
            const k = 1 - Math.abs(p - 0.5) * 2;
            const s = 1 + k * 0.6;
            ctx.save();
            ctx.filter = k > 0.05 ? `blur(${Math.round(k * Math.max(w, h) * 0.012)}px)` : "none";
            ctx.translate(w / 2, h / 2);
            ctx.rotate(ang);
            ctx.scale(s, s);
            ctx.drawImage(src, -w / 2, -h / 2, w, h);
            ctx.restore();
        },
    },
    {
        id: "blinds",
        name: "Blinds",
        draw(ctx, a, b, p, w, h) {
            const n = 8;
            full(ctx, a, w, h);
            ctx.save();
            ctx.beginPath();
            const bw = w / n;
            for (let i = 0; i < n; i++) {
                const local = clamp((p * 1.6 - i * (0.6 / n)) / 1);
                const cw = bw * ease.inOut(local);
                ctx.rect(i * bw, 0, cw + 0.5, h);
            }
            ctx.clip();
            full(ctx, b, w, h);
            ctx.restore();
        },
    },
    {
        id: "glitch",
        name: "Glitch",
        draw(ctx, a, b, p, w, h, frame = 0) {
            const k = 1 - Math.abs(p - 0.5) * 2; // intensidad máxima a la mitad
            const src = rand(frame * 3.1 + 7) < p ? b : a;
            full(ctx, src, w, h);
            if (k < 0.05) return;
            const slices = 6 + Math.round(k * 10);
            for (let i = 0; i < slices; i++) {
                const y = rand(frame * 1.7 + i * 9.3) * h;
                const sh = Math.max(2, rand(frame * 2.3 + i) * h * 0.08 * k);
                const dx = (rand(frame + i * 4.4) - 0.5) * w * 0.25 * k;
                const s2 = rand(i * 5.1 + frame) < 0.5 ? a : b;
                ctx.drawImage(s2, 0, y, w, sh, dx, y, w, sh);
            }
            // separación RGB
            ctx.save();
            ctx.globalCompositeOperation = "lighter";
            ctx.globalAlpha = 0.25 * k;
            ctx.fillStyle = "#ff0040";
            ctx.fillRect(w * 0.01 * k, 0, w, h);
            ctx.fillStyle = "#00e5ff";
            ctx.fillRect(-w * 0.01 * k, 0, w, h);
            ctx.restore();
        },
    },
];

const scratchCache = new Map();
function scratch(w, h, key) {
    let c = scratchCache.get(key);
    if (!c) {
        c = document.createElement("canvas");
        scratchCache.set(key, c);
    }
    if (c.width !== w || c.height !== h) {
        c.width = w;
        c.height = h;
    }
    return c;
}

export function getTransition(id) {
    return TRANSITIONS.find((t) => t.id === id) || TRANSITIONS[0];
}
