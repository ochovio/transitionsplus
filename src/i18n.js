// Textos de la interfaz en varios idiomas.
// El idioma se toma de Adobe Express (addOnUISdk.app.ui.locale, p. ej. "es-ES") y cambia
// en vivo con el evento "localechange". Si el idioma no está traducido se usa inglés.
// Para agregar un idioma: copia el bloque "en", cambia la clave (p. ej. "de") y traduce.

export const MESSAGES = {
    en: {
        "meta.description": "Join two clips with a professional transition and add them to Adobe Express",
        tagline: "Join two clips with a transition and add them to your project.",
        "h.clips": "1. Clips",
        "h.transition": "2. Transition",
        "h.settings": "3. Settings",
        "clip.a": "Outgoing clip",
        "clip.b": "Incoming clip",
        "clip.loading": "Loading…",
        "clip.info": "{name} · {secs} s",
        "aria.transition": "Transition",
        "aria.preview": "Preview",
        duration: "Duration",
        result: "Output",
        "mode.full": "Full video (A + transition + B)",
        "mode.segment": "Transition section only",
        handle: "Margin",
        audio: "Crossfade the audio too",
        "btn.preview": "Preview",
        "btn.insert": "Create and insert",
        "btn.create": "Create video",
        "btn.cancel": "Cancel",
        "btn.download": "Download the video",
        note: "The video is processed in your browser in real time: it takes as long as the result lasts. Keep the panel open meanwhile.",
        "st.pick": "Choose both clips to start.",
        "st.ready": "Ready. Watch the preview or create the video.",
        "st.readyTest": "Ready (test mode outside Express: the video will be downloaded).",
        "st.creating": "Creating the video… (real time)",
        "st.previewing": "Playing preview…",
        "st.cancelled": "Cancelled.",
        "st.previewDone": "Preview finished.",
        "st.failed": "Something went wrong: {msg}",
        "st.created": "Video created ({mb} MB).",
        "st.inserting": "Inserting into your project…",
        "st.inserted": "Done! The video was added to your project.",
        "st.rejected": "Express did not accept the video ({msg}). You can download it and upload it manually.",
        "err.load": "Couldn't read \"{name}\". Try MP4 (H.264) or WebM.",
        "tr.crossfade": "Crossfade",
        "tr.dip-black": "Dip to black",
        "tr.flash": "White flash",
        "tr.wipe": "Soft wipe",
        "tr.push": "Push",
        "tr.slide-up": "Slide up",
        "tr.zoom": "Zoom",
        "tr.iris": "Circle",
        "tr.blur": "Blur",
        "tr.spin": "Quick spin",
        "tr.blinds": "Blinds",
        "tr.glitch": "Glitch",
    },
    es: {
        "meta.description": "Une dos clips con transiciones profesionales e insértalos en Adobe Express",
        tagline: "Une dos clips con una transición y agrégalos a tu proyecto.",
        "h.clips": "1. Clips",
        "h.transition": "2. Transición",
        "h.settings": "3. Ajustes",
        "clip.a": "Clip saliente",
        "clip.b": "Clip entrante",
        "clip.loading": "Cargando…",
        "clip.info": "{name} · {secs} s",
        "aria.transition": "Transición",
        "aria.preview": "Vista previa",
        duration: "Duración",
        result: "Resultado",
        "mode.full": "Video completo (A + transición + B)",
        "mode.segment": "Solo el tramo de la transición",
        handle: "Margen",
        audio: "Cruzar también el audio",
        "btn.preview": "Vista previa",
        "btn.insert": "Crear e insertar",
        "btn.create": "Crear video",
        "btn.cancel": "Cancelar",
        "btn.download": "Descargar el video",
        note: "El video se procesa en tu navegador en tiempo real: tarda lo mismo que dura el resultado. Mantén el panel abierto mientras tanto.",
        "st.pick": "Elige los dos clips para empezar.",
        "st.ready": "Listo. Mira la vista previa o crea el video.",
        "st.readyTest": "Listo (modo prueba fuera de Express: el video se descargará).",
        "st.creating": "Creando el video… (tiempo real)",
        "st.previewing": "Reproduciendo vista previa…",
        "st.cancelled": "Cancelado.",
        "st.previewDone": "Vista previa terminada.",
        "st.failed": "Algo falló: {msg}",
        "st.created": "Video creado ({mb} MB).",
        "st.inserting": "Insertando en tu proyecto…",
        "st.inserted": "¡Listo! El video se agregó a tu proyecto.",
        "st.rejected": "Express no aceptó el video ({msg}). Puedes descargarlo y subirlo a mano.",
        "err.load": "No se pudo leer \"{name}\". Prueba con MP4 (H.264) o WebM.",
        "tr.crossfade": "Fundido cruzado",
        "tr.dip-black": "Fundido a negro",
        "tr.flash": "Destello blanco",
        "tr.wipe": "Barrido suave",
        "tr.push": "Empujar",
        "tr.slide-up": "Deslizar arriba",
        "tr.zoom": "Zoom",
        "tr.iris": "Círculo",
        "tr.blur": "Desenfoque",
        "tr.spin": "Giro rápido",
        "tr.blinds": "Persianas",
        "tr.glitch": "Glitch",
    },
    pt: {
        "meta.description": "Una dois clipes com transições profissionais e insira-os no Adobe Express",
        tagline: "Una dois clipes com uma transição e adicione-os ao seu projeto.",
        "h.clips": "1. Clipes",
        "h.transition": "2. Transição",
        "h.settings": "3. Ajustes",
        "clip.a": "Clipe de saída",
        "clip.b": "Clipe de entrada",
        "clip.loading": "Carregando…",
        "clip.info": "{name} · {secs} s",
        "aria.transition": "Transição",
        "aria.preview": "Pré-visualização",
        duration: "Duração",
        result: "Resultado",
        "mode.full": "Vídeo completo (A + transição + B)",
        "mode.segment": "Só o trecho da transição",
        handle: "Margem",
        audio: "Cruzar também o áudio",
        "btn.preview": "Pré-visualizar",
        "btn.insert": "Criar e inserir",
        "btn.create": "Criar vídeo",
        "btn.cancel": "Cancelar",
        "btn.download": "Baixar o vídeo",
        note: "O vídeo é processado no seu navegador em tempo real: leva o mesmo tempo que a duração do resultado. Mantenha o painel aberto enquanto isso.",
        "st.pick": "Escolha os dois clipes para começar.",
        "st.ready": "Pronto. Veja a pré-visualização ou crie o vídeo.",
        "st.readyTest": "Pronto (modo de teste fora do Express: o vídeo será baixado).",
        "st.creating": "Criando o vídeo… (tempo real)",
        "st.previewing": "Reproduzindo a pré-visualização…",
        "st.cancelled": "Cancelado.",
        "st.previewDone": "Pré-visualização concluída.",
        "st.failed": "Algo deu errado: {msg}",
        "st.created": "Vídeo criado ({mb} MB).",
        "st.inserting": "Inserindo no seu projeto…",
        "st.inserted": "Pronto! O vídeo foi adicionado ao seu projeto.",
        "st.rejected": "O Express não aceitou o vídeo ({msg}). Você pode baixá-lo e enviá-lo manualmente.",
        "err.load": "Não foi possível ler \"{name}\". Tente MP4 (H.264) ou WebM.",
        "tr.crossfade": "Fusão cruzada",
        "tr.dip-black": "Fusão para preto",
        "tr.flash": "Flash branco",
        "tr.wipe": "Cortina suave",
        "tr.push": "Empurrar",
        "tr.slide-up": "Deslizar para cima",
        "tr.zoom": "Zoom",
        "tr.iris": "Círculo",
        "tr.blur": "Desfoque",
        "tr.spin": "Giro rápido",
        "tr.blinds": "Persianas",
        "tr.glitch": "Glitch",
    },
    fr: {
        "meta.description": "Reliez deux clips avec des transitions professionnelles et insérez-les dans Adobe Express",
        tagline: "Reliez deux clips avec une transition et ajoutez-les à votre projet.",
        "h.clips": "1. Clips",
        "h.transition": "2. Transition",
        "h.settings": "3. Réglages",
        "clip.a": "Clip sortant",
        "clip.b": "Clip entrant",
        "clip.loading": "Chargement…",
        "clip.info": "{name} · {secs} s",
        "aria.transition": "Transition",
        "aria.preview": "Aperçu",
        duration: "Durée",
        result: "Résultat",
        "mode.full": "Vidéo complète (A + transition + B)",
        "mode.segment": "Seulement la transition",
        handle: "Marge",
        audio: "Fondre aussi l'audio",
        "btn.preview": "Aperçu",
        "btn.insert": "Créer et insérer",
        "btn.create": "Créer la vidéo",
        "btn.cancel": "Annuler",
        "btn.download": "Télécharger la vidéo",
        note: "La vidéo est traitée dans votre navigateur en temps réel : cela prend autant de temps que la durée du résultat. Gardez le panneau ouvert pendant ce temps.",
        "st.pick": "Choisissez les deux clips pour commencer.",
        "st.ready": "Prêt. Regardez l'aperçu ou créez la vidéo.",
        "st.readyTest": "Prêt (mode test hors d'Express : la vidéo sera téléchargée).",
        "st.creating": "Création de la vidéo… (temps réel)",
        "st.previewing": "Lecture de l'aperçu…",
        "st.cancelled": "Annulé.",
        "st.previewDone": "Aperçu terminé.",
        "st.failed": "Une erreur s'est produite : {msg}",
        "st.created": "Vidéo créée ({mb} Mo).",
        "st.inserting": "Insertion dans votre projet…",
        "st.inserted": "C'est fait ! La vidéo a été ajoutée à votre projet.",
        "st.rejected": "Express n'a pas accepté la vidéo ({msg}). Vous pouvez la télécharger et l'importer manuellement.",
        "err.load": "Impossible de lire « {name} ». Essayez MP4 (H.264) ou WebM.",
        "tr.crossfade": "Fondu enchaîné",
        "tr.dip-black": "Fondu au noir",
        "tr.flash": "Flash blanc",
        "tr.wipe": "Volet doux",
        "tr.push": "Pousser",
        "tr.slide-up": "Glisser vers le haut",
        "tr.zoom": "Zoom",
        "tr.iris": "Cercle",
        "tr.blur": "Flou",
        "tr.spin": "Rotation rapide",
        "tr.blinds": "Stores",
        "tr.glitch": "Glitch",
    },
};

export const FALLBACK = "en";
let current = FALLBACK;
let currentLocale = "en-US";

// "es-ES" -> "es", "pt-BR" -> "pt", "zh-Hans-CN" -> "zh" (sin traducir => inglés)
export function setLocale(locale) {
    currentLocale = typeof locale === "string" && locale ? locale : "en-US";
    const lang = currentLocale.split("-")[0].toLowerCase();
    current = MESSAGES[lang] ? lang : FALLBACK;
    document.documentElement.lang = current;
    return current;
}

export function getLang() {
    return current;
}

export function t(key, params = {}) {
    const text = MESSAGES[current][key] ?? MESSAGES[FALLBACK][key] ?? key;
    return text.replace(/\{(\w+)\}/g, (_, k) => (k in params ? String(params[k]) : `{${k}}`));
}

// Números con el separador decimal del idioma (0,8 en español, 0.8 en inglés)
export function num(n, digits = 1) {
    const opts = { minimumFractionDigits: digits, maximumFractionDigits: digits };
    try {
        return new Intl.NumberFormat(currentLocale, opts).format(n);
    } catch {
        return new Intl.NumberFormat(current, opts).format(n);
    }
}

// Traduce todo el HTML marcado con data-i18n (texto) y data-i18n-aria (aria-label)
export function translatePage(root = document) {
    root.querySelectorAll("[data-i18n]").forEach((el) => (el.textContent = t(el.dataset.i18n)));
    root.querySelectorAll("[data-i18n-aria]").forEach((el) => el.setAttribute("aria-label", t(el.dataset.i18nAria)));
    const meta = root.querySelector('meta[name="description"]');
    if (meta) meta.content = t("meta.description");
}
