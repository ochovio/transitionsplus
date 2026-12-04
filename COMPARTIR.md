# Cómo compartir y publicar TransitionsPlus+

Hay dos formas de compartir el add-on. Las dos se hacen desde Adobe Express con tu cuenta y usan el mismo paquete `dist.zip`.

| | Enlace privado | Publicación en el Marketplace |
|---|---|---|
| Quién lo ve | Solo quien tenga el enlace | Cualquier usuario de Express |
| Revisión de Adobe | No | Sí (calidad, accesibilidad, marca) |
| Qué necesitas | `dist.zip` + icono 144×144 | `dist.zip` + icono, capturas, textos, URLs, perfil de editor |
| Cuándo usarlo | Probar con amigos o clientes ya | Cuando esté pulido y con su marca |

Recomendación: primero el enlace privado (sale en 5 minutos y sirve para probar con otras personas), después la publicación pública cuando tengas la marca lista.

## El paquete

`transitionsplus-1.1.0-dist.zip` (en esta carpeta) ya está listo para subir. Si cambias el código, vuelve a generarlo:

```
npm install
npm run package          # crea dist.zip (pregunta si envías estadísticas a Adobe; da igual la respuesta)
```

El zip trae `manifest.json` en la raíz, pesa menos de 50 MB y no tiene archivos ocultos, como pide Adobe.

**Ojo con el nombre:** el manifiesto solo acepta letras, números y espacios, así que ahí el nombre es `TransitionsPlus` (sin el +). El nombre que ve la gente es el que escribes al crear la ficha en Express (máximo 25 caracteres). Prueba con `TransitionsPlus+`; si Express no acepta el signo +, usa `TransitionsPlus` y deja el + en el logo.

## Opción A: enlace privado (solo tú puedes hacerlo, con tu cuenta)

1. En Adobe Express, en la página de inicio, entra en **Add-ons** (barra izquierda). Tienes que tener activado el modo de desarrollo de add-ons.
2. **Create new**, escribe el nombre (`TransitionsPlus+`) y sal del campo: debe aparecer un check verde.
3. Pestaña **Private link** > **Create private link**.
4. Arrastra `transitionsplus-1.1.0-dist.zip`.
5. Escribe las notas de versión (abajo hay un texto) y sube el icono de 144×144 px (`marca/icono/icono-144.png`).
6. **Save and create private link** > **Copy link and close**. Ese enlace es el que compartes.

Para actualizarlo después: **Manage add-ons** > tu add-on > actualizar el enlace con el nuevo zip. En **Insights** puedes descargar instalaciones y usos por semana.

## Opción B: publicación en el Marketplace

Se hace desde la misma ficha, pestaña **Public listing** > **Create public listing**. Adobe revisa el add-on antes de publicarlo.

### Lo que tienes que tener listo

**Imágenes** (ya están en la carpeta `marca/`):

- Icono 144×144: `marca/icono/icono-144.png` (o `icono-cuadrado-144.png` si prefieres el fondo cuadrado).
- Capturas 1360×800: `marca/ficha/en/` (inglés) y `marca/ficha/es/` (español), 3 de cada una.
- Logo de editor 250×250: `marca/icono/logo-publicador-250.png`.

| Imagen | Tamaño | Formato | ¿Obligatoria? |
|---|---|---|---|
| Icono del add-on | 144 × 144 px | PNG o JPG | Sí (Express lo reduce solo a 64 y 36 px) |
| Captura principal | 1360 × 800 px | PNG o JPG | Sí |
| Capturas extra | 1360 × 800 px | PNG o JPG | Hasta 4 más |
| Logo de editor | 250 × 250 px | PNG o JPG | Solo la primera vez que publicas |

El icono tiene que ser original y cumplir las [guías de marca para desarrolladores de Adobe](https://github.com/AdobeDocs/express-add-ons-docs/blob/43823fa0592f4aab3b54a06f6b4db89e25f2658c/static/pdf/Adobe_Express_Developer_Program_brand_guide_100625.pdf): no puedes usar el logo de Adobe ni iconos de sus productos. Las capturas deben mostrar el add-on real.

**Textos** (sin emojis, Express no los permite; tampoco se puede usar la palabra "Premium"):

| Campo | Límite | Propuesta |
|---|---|---|
| Nombre* | 25 | TransitionsPlus+ |
| Resumen* | 50 | Pro video transitions between two clips |
| Descripción* | 1000 | Ver abajo |
| Help URL* | URL | Una página tuya con instrucciones (puede ser este README publicado) |
| Email de soporte* | | Tu email (los usuarios no lo ven) |
| Aviso de privacidad | URL | Recomendado; ver nota abajo |
| EULA | URL | Opcional |
| Palabras clave | 100 | video transitions, transition, crossfade, fade, wipe, zoom, glitch, video editor, clips, montage |
| Notas de versión | 1000 | Ver abajo |

\* obligatorio.

**Otros datos que pide el formulario:**
- **Idiomas soportados** (al subir el zip): marca inglés, español, portugués y francés.
- **Uso de IA**: el add-on no usa IA generativa; respóndelo así.
- **Monetización**: **Free** (salvo que quieras cobrar).
- **Perfil de editor** (solo la primera vez): nombre, descripción, logo 250×250 y sitio web. Tu dominio no puede incluir marcas de Adobe (sí `tusitio.com/addon-para-express`, no `tusitioparaadobeexpress.com`).
- **Datos de comerciante (UE)**: si quieres que esté disponible en la Unión Europea, Adobe pide email y teléfono comercial, dirección, ciudad, región, código postal y país. Si no los das, no aparece para usuarios de la UE.
- **Notas para el revisor**: explica que el render es en tiempo real (tarda lo que dura el video) y que hay que mantener el panel abierto.

**Aviso de privacidad:** el add-on no envía nada a ningún servidor (todo pasa en el navegador). Con una página corta que diga eso alcanza.

### Textos propuestos

**Descripción (inglés, 785 caracteres):**

> TransitionsPlus+ joins two video clips with a professional transition and adds the result to your Adobe Express project.
>
> Pick an outgoing clip and an incoming clip, choose one of 12 animated transitions (crossfade, dip to black, white flash, soft wipe, push, slide up, zoom, circle, blur, quick spin, blinds and glitch), set the duration and click Create and insert. The audio can be crossfaded too.
>
> Export the full video (A + transition + B) or only the transition section, ready to place wherever you want in your timeline.
>
> Everything is processed in your browser: your videos are never uploaded to any server. Rendering happens in real time, so it takes as long as the resulting video.
>
> Available in English, Spanish, Portuguese and French; it follows the Adobe Express language.

**Descripción (español, 818 caracteres), por si la ficha permite otro idioma o para tu web:**

> TransitionsPlus+ une dos clips de video con una transición profesional y agrega el resultado a tu proyecto de Adobe Express.
>
> Elige un clip saliente y uno entrante, escoge una de 12 transiciones animadas (fundido cruzado, fundido a negro, destello blanco, barrido suave, empujar, deslizar arriba, zoom, círculo, desenfoque, giro rápido, persianas y glitch), ajusta la duración y pulsa Crear e insertar. También puede cruzar el audio.
>
> Exporta el video completo (A + transición + B) o solo el tramo de la transición, listo para ubicarlo donde quieras en tu línea de tiempo.
>
> Todo se procesa en tu navegador: tus videos nunca se suben a ningún servidor. El render es en tiempo real, así que tarda lo mismo que dura el video resultante.
>
> Disponible en español, inglés, portugués y francés; usa el idioma de Adobe Express.

Resumen en español (47): `Transiciones de video profesionales entre clips`

**Notas de versión 1.1.0:**

> Now available in English, Spanish, Portuguese and French (follows the Adobe Express language). 12 transitions, audio crossfade, full video or transition-only output.

### Enviar

Completa todo, revisa la vista previa de la derecha y pulsa **Submit for review**. Cuando Adobe lo apruebe aparece en el [Marketplace de add-ons](https://express.adobe.com/add-ons).

## Fuentes

- [Code Playground](https://developer.adobe.com/express/add-ons/docs/guides/getting-started/code-playground) y [descarga del código](https://developer.adobe.com/express/add-ons/docs/guides/getting-started/code-playground-workflow)
- [Idioma y tema (`addOnUISdk.app.ui.locale`)](https://developer.adobe.com/express/add-ons/docs/guides/learn/how-to/theme-locale)
- [Enlace privado](https://developer.adobe.com/express/add-ons/docs/guides/build/distribute/private-dist)
- [Publicación pública](https://developer.adobe.com/express/add-ons/docs/guides/build/distribute/public-dist)
- [Guía de la ficha](https://developer.adobe.com/express/add-ons/docs/guides/build/distribute/guidelines/general/listing)
