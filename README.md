# TransitionsPlus+

![TransitionsPlus+](marca/ficha/en/1-portada.png)

An [Adobe Express](https://www.adobe.com/express/) add-on that joins two video clips with a professional transition and adds the result to your project.

*[Español más abajo](#español)*

## Features

- 12 animated transitions: crossfade, dip to black, white flash, soft wipe, push, slide up, zoom, circle, blur, quick spin, blinds and glitch.
- Adjustable duration (0.2 to 3 s) and optional audio crossfade.
- Output the full video (A + transition + B) or only the transition section.
- Each clip can be a video or a still image (JPG, PNG, WebP) with an adjustable duration (1 to 10 s).
- Choose the output size (same as clip A, 16:9, 9:16, 4:5, 1:1) and how to frame clips that don't match: fill and crop, blurred background or black bars. The panel shows the resulting size, length and estimated file size.
- Everything runs in the browser: videos are never uploaded to a server.
- UI in English, Spanish, Portuguese and French. It follows the Adobe Express language (`addOnUISdk.app.ui.locale`) and updates live on `localechange`. Other languages fall back to English.

### Why it works this way

The Adobe Express add-on APIs do not expose the video editor timeline (you can't read clips, add transitions or trim). They do allow inserting videos (`addOnUISdk.app.document.addVideo`), so the add-on renders the transition itself and inserts the finished clip.

## Run it locally (CLI)

Requires Node 18+.

```bash
npm install
npm run start        # serves https://localhost:5241 (creates an SSL certificate the first time)
```

In Adobe Express, enable add-on development mode, open **Add-ons > Your add-ons > Add-on testing** and connect `https://localhost:5241`.

| Command | What it does |
|---|---|
| `npm run build` | Builds `src/` into `dist/` |
| `npm run package` | Creates `dist.zip`, ready to upload to Adobe Express |
| `npm run playground` | Regenerates the Code Playground version in `playground/` from `src/` |

## Use it in the Code Playground

The `playground/` folder has one file per Playground tab (Add-on mode): `html.html` > HTML, `css.css` > CSS, `iframe.js` > Iframe JS. Leave Document JS empty. See [`playground/README.md`](playground/README.md) (Spanish). These files are generated: edit `src/` and run `npm run playground`.

## Project structure

| Path | Contents |
|---|---|
| `src/index.html`, `src/styles.css`, `src/index.js` | Panel UI |
| `src/i18n.js` | UI strings for each language and locale detection |
| `src/engine.js` | Plays A > transition > B on a canvas and records it with MediaRecorder |
| `src/transitions.js` | The 12 transitions (one drawing function each) |
| `src/vendor/fix-webm-duration.js` | Fixes WebM duration metadata (MIT, third party) |
| `scripts/build-playground.mjs` | Generates `playground/` from `src/` |
| `marca/` | Brand assets: icon, logo, listing images, brand guide |

### Adding a language

Copy the `en` block in `src/i18n.js`, change its key (for example `de`) and translate the strings. Then run `npm run playground`.

### Adding a transition

Add an object with `id`, `name` and `draw(ctx, a, b, p, w, h, frame)` to `TRANSITIONS` in `src/transitions.js`, and add a `tr.<id>` string for each language in `src/i18n.js`.

## Known limitations

- Rendering is real time: it takes as long as the resulting video.
- Output is MP4 (H.264) in recent Chrome, Edge and Safari, and WebM in Firefox.
- 30 fps. "Same as clip A" keeps clip A's proportions with max 1920 px on the long side; presets go up to 1920×1080 / 1080×1920.
- Images have no audio: with two images the video has no sound.
- Outside Express (opening `index.html` directly) the video is downloaded instead of inserted.

## Author

Created by **Octavio Astudillo Reyes** ([ochovio](https://github.com/ochovio)), who came up with the idea and leads the project.

## Support the project

TransitionsPlus+ is free. If it helps you, you can buy me a coffee on [Ko-fi](https://ko-fi.com/ochovio).

## Contributing

Issues and pull requests are welcome. Please keep the UI strings in `src/i18n.js` and regenerate `playground/` before opening a pull request.

## Privacy

TransitionsPlus+ collects no data: videos are processed in your browser and never uploaded. See [PRIVACY.md](PRIVACY.md).

## License

The source code is released under the [MIT License](LICENSE). Third-party code is listed in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

**Name and brand:** the MIT License covers the code only. The name "TransitionsPlus+" and the logo, icon and artwork in `marca/` are not licensed under MIT and remain the property of their owner; you may not use them to identify a fork or derived product. If you publish a fork, please use a different name and icon.

Adobe and Adobe Express are trademarks of Adobe. This project is not affiliated with or endorsed by Adobe.

---

## Español

TransitionsPlus+ es un add-on para Adobe Express que une dos clips de video con una transición profesional y agrega el resultado a tu proyecto.

**Qué hace:** 12 transiciones animadas, duración ajustable (0,2 a 3 s), cruce de audio opcional, y salida como video completo (A + transición + B) o solo el tramo de la transición. Desde la 1.2.0 cada clip puede ser un video o una imagen (JPG, PNG, WebP, de 1 a 10 s), y eliges el tamaño del video resultante (igual que A, 16:9, 9:16, 4:5, 1:1) y el encuadre (llenar, fondo desenfocado o barras negras). Todo se procesa en el navegador; los videos no se suben a ningún servidor. El panel está en español, inglés, portugués y francés y usa el idioma de Adobe Express.

**Probarlo con la CLI** (Node 18+):

```bash
npm install
npm run start        # https://localhost:5241
```

En Adobe Express activa el modo de desarrollo de add-ons, abre **Add-ons > Your add-ons > Add-on testing** y conecta `https://localhost:5241`. `npm run package` crea `dist.zip` para subirlo a Express. Cómo compartirlo o publicarlo: [`COMPARTIR.md`](COMPARTIR.md).

**Code Playground:** pega los archivos de `playground/` en sus pestañas (ver [`playground/README.md`](playground/README.md)). Se generan desde `src/` con `npm run playground`.

**Autor:** creado por **Octavio Astudillo Reyes** (ochovio), autor de la idea.

**Apoya el proyecto:** TransitionsPlus+ es gratis. Si te sirve, puedes invitarme un café en [Ko-fi](https://ko-fi.com/ochovio).

**Privacidad:** no recopila datos; los videos se procesan en tu navegador ([PRIVACY.md](PRIVACY.md)).

**Licencia:** el código es MIT ([LICENSE](LICENSE)). El nombre "TransitionsPlus+" y el logo, ícono e imágenes de `marca/` no están bajo la licencia MIT: si publicas una versión derivada, usa otro nombre y otro ícono. Adobe y Adobe Express son marcas de Adobe; este proyecto no está afiliado ni respaldado por Adobe.
