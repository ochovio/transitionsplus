# Marca TransitionsPlus+

Dirección elegida: **A · Barrido** (corte diagonal Índigo → Coral → Ámbar con un + blanco).

## Contenido
- `icono/` · ícono para la ficha de Adobe: `icono-36.png`, `icono-64.png`, `icono-144.png` (los 3 tamaños que pide Adobe, PNG).
  También `icono-512.png`, versiones `icono-cuadrado-*` (sin esquinas redondeadas, por si Express ya las redondea) y `icono.svg`.
- `icono/logo-publicador-250.png` · logo de publicador 250×250 px (solo hace falta la primera vez que publicas; si prefieres uno tuyo personal, reemplázalo).
- `logo/` · logo horizontal para fondo claro y oscuro (SVG y PNG).
- `ficha/es/` y `ficha/en/` · 3 imágenes promocionales de 1360 × 800 px (tamaño recomendado por Adobe): portada, las 12 transiciones y cómo funciona.
- `guia/guia-de-marca.png` · colores, tipografía y uso del logo.
- `tema-panel-propuesto.css` · propuesta de colores para el panel (no aplicada al código).
- `direcciones-logo.png` · las 3 direcciones que se evaluaron.
- `fuente/` · script que genera todo (`python3 build.py` con `DIR=A`, requiere Playwright).

## Colores
| Nombre | Hex | Uso |
|---|---|---|
| Índigo | #4B4FE0 | principal, botones |
| Coral | #FF4F7B | degradado |
| Ámbar | #FFB547 | final del degradado |
| Tinta | #14152B | texto, fondos oscuros |
| Papel | #F6F6FB | fondos claros |

Tipografía: Inter Display ExtraBold (logo y títulos) e Inter (textos), ambas gratuitas (OFL). En el panel se mantiene adobe-clean.

## Requisitos de Adobe (developer.adobe.com, revisado 2026-12-03)
- Ícono: 36×36, 64×64 y 144×144 px, PNG o JPG, original.
- Imágenes promocionales: al menos 1; recomendado 1360×800 px, PNG o JPG; deben mostrar fielmente el add-on.
- Logo de publicador (solo la primera vez): 250×250 px. Es el de tu perfil, no el del add-on.
- No usar logos ni íconos de Adobe sin licencia; sin emojis en los textos de la ficha.

## Capturas del panel
`ficha/es/` usa una captura del panel en español y `ficha/en/` una en inglés (`fuente/shot.js`, abre src/index.html con locale es-CL / en-US).

## Nombre
En el manifest el nombre es "TransitionsPlus" (la CLI no acepta "+"); el nombre visible y la marca siguen siendo "TransitionsPlus+".

## Licencia de la marca
Estos archivos **no** están bajo la licencia MIT del código. El nombre TransitionsPlus+, el logo, el ícono y las imágenes de esta carpeta son de su autor; todos los derechos reservados. Se incluyen en el repositorio solo como referencia del proyecto oficial.
