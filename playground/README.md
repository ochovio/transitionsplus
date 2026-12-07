# TransitionsPlus+: versión para Code Playground

Tres archivos, uno por pestaña del Playground (modo **Add-on**):

| Archivo | Pestaña |
|---|---|
| `html.html` | HTML |
| `css.css` | CSS |
| `iframe.js` | Iframe JS |
| (nada) | Document JS: déjala vacía, este add-on no la usa |

Versión 1.2.0 (clips de video o imagen, tamaño de salida y ajuste). Estos archivos se generan desde `../src` con `npm run playground` (o `node scripts/build-playground.mjs`). Si cambias algo, hazlo en `src/` y regenera.

## Idiomas
El panel sale en el idioma de Adobe Express (inglés, español, portugués o francés; otro idioma = inglés). Para probarlo, cambia el idioma en la configuración de Adobe Express: el panel cambia sin recargar.

## Pasos
Si el panel sale en blanco, prueba primero `../../playground-prueba/` (un botón que crea un rectángulo) para descartar un problema del Playground.

1. En Adobe Express abre el Code Playground y cambia el interruptor de arriba a la izquierda de **Script** a **Add-on**.
2. Borra el código de ejemplo de cada pestaña y pega el archivo que le toca. Vacía la pestaña Document JS.
3. Para que funcione "Descargar el video", abre las propiedades del manifiesto (icono de propiedades) y agrega el permiso de descargas **dentro del punto de entrada del panel** (`entryPoints`), no en la raíz del manifiesto:
   ```json
   "entryPoints": [
       {
           "type": "panel",
           "id": "panel1",
           "main": "index.html",
           "permissions": { "sandbox": ["allow-downloads"] }
       }
   ]
   ```
   Si el editor solo muestra algunas propiedades, pon `"permissions": { "sandbox": ["allow-downloads"] }` en la parte del panel. Sin este permiso el enlace no hace nada (el navegador bloquea la descarga en silencio). Insertar en el proyecto funciona igual.
4. Pulsa **Run Code** (Ctrl/Cmd+Shift+Enter) y guarda con Ctrl/Cmd+Shift+S.

## Diferencias con el original
- `html.html` es un documento HTML completo (con `<head>` y `<body>`), como el `index.html` de un add-on.
- `iframe.js` empieza con `import addOnUISdk from "https://new.express.adobe.com/static/add-on-sdk/sdk.js";` y arranca dentro de `addOnUISdk.ready.then(...)`, igual que las plantillas oficiales.
- `iframe.js` junta `vendor/fix-webm-duration.js` (MIT, se conserva el aviso), `i18n.js`, `transitions.js`, `engine.js` e `index.js` sin `import`/`export` entre archivos. La librería de WebM va dentro del archivo, no desde un CDN.
- El comportamiento es el mismo que el original.

## Si algo falla
Abre la consola del navegador (F12 > Console), escribe `Playground` en el filtro y copia los mensajes en rojo.

## Limitaciones
- Las mismas del original: el render es en tiempo real, máximo 1920 px y 30 fps, MP4 en Chrome/Edge/Safari y WebM en Firefox.
- El archivo `iframe.js` es largo (unas 1.780 líneas); pégalo completo.
- Las sesiones del Playground pasan a inactivas a los 60 días y se archivan a los 90. Para conservar el add-on, usa el proyecto completo en `../src`.
