# Publicar TransitionsPlus+ en GitHub (código abierto, MIT)

Todo lo necesario ya está en la carpeta: `LICENSE` (MIT), `THIRD_PARTY_NOTICES.md`, `README.md` en inglés y español, y `.gitignore` (deja fuera `node_modules/`, `dist/`, los `.zip` y archivos de secretos). Revisé el código: no tiene claves, contraseñas, correos ni rutas de tu PC.

## Antes de subir

1. **Autor:** `LICENSE` dice `Copyright (c) 2026 Octavio Astudillo Reyes (ochovio)` y el README te nombra como creador de la idea.
2. **Ko-fi:** ya está puesto (ko-fi.com/ochovio) en el README y en `.github/FUNDING.yml`.
3. **Repositorio:** publicado en https://github.com/ochovio/transitionsplus.
4. **Capturas viejas:** `captura-panel.png` y `muestras-transiciones.png` son de la versión 1.0 (nombre antiguo, solo español). Bórralas o reemplázalas; el README ya usa las imágenes de `marca/ficha/en/`.

## Paso 1: crear el repositorio en GitHub

Si vas a usar GitHub Desktop, sáltate este paso: el botón **Publish repository** lo crea por ti con el nombre y la descripción que elijas.

1. Entra a https://github.com/new con tu cuenta.
2. Nombre sugerido: `transitionsplus` (o `transitionsplus-adobe-express`). **No** uses "Adobe" al principio del nombre.
3. Descripción: `Adobe Express add-on: professional video transitions between two clips. Runs in the browser.`
4. Público.
5. **No** marques "Add a README", ".gitignore" ni "license": ya los tienes y chocarían.
6. **Create repository**. Copia la URL que te da (`https://github.com/TU-USUARIO/transitionsplus.git`).

## Paso 2: subir el código

### Con GitHub Desktop (más fácil en Windows)

1. Instala https://desktop.github.com e inicia sesión.
2. **File > Add local repository** > elige `D:\ADOBEEXPRESS_ADDONS_DEV\transiciones-plus`. Te dirá que no es un repositorio: pulsa **create a repository** (sin README, sin .gitignore, sin licencia) y **Create repository**.
3. Revisa la lista de archivos de la izquierda: no deben aparecer `node_modules`, `dist` ni `.zip`.
4. Escribe el resumen `Initial release 1.1.0` y pulsa **Commit to main**.
5. **Publish repository** > nombre `transitionsplus`, la descripción de arriba, desmarca "Keep this code private" > **Publish repository**.

### Con la terminal (si tienes Git instalado; requiere el paso 1)

```bash
cd D:\ADOBEEXPRESS_ADDONS_DEV\transiciones-plus
git init -b main
git add .
git status            # comprueba que no estén node_modules, dist ni .zip
git commit -m "Initial release 1.1.0"
git remote add origin https://github.com/TU-USUARIO/transitionsplus.git
git push -u origin main
```

## Paso 3: publicar el paquete como Release

Así la gente descarga el add-on listo sin compilar:

1. En la página del repositorio: **Releases > Create a new release**.
2. Tag: `v1.1.0`. Título: `TransitionsPlus+ 1.1.0`.
3. Notas: `First open-source release. 12 transitions, audio crossfade, full video or transition-only output. UI in English, Spanish, Portuguese and French.`
4. Arrastra `transitionsplus-1.1.0-dist.zip` como archivo adjunto.
5. **Publish release**.

## Paso 4 (opcional): dejarlo bonito

- En **About** (engranaje a la derecha) agrega temas: `adobe-express`, `adobe-express-add-on`, `video-transitions`, `canvas`, `mediarecorder`.
- Si publicas en el Marketplace de Adobe, pon la URL del repositorio como **Help URL** de la ficha.
- En el foro de Adobe Express Developers puedes compartir el enlace al repositorio.

## Qué cubre la licencia

- **Código:** MIT. Cualquiera puede usarlo, copiarlo, modificarlo y venderlo, siempre que mantenga el aviso de copyright y la licencia.
- **Nombre y marca:** el README y `marca/README.md` aclaran que el nombre "TransitionsPlus+", el logo, el ícono y las imágenes no están bajo MIT. Quien haga una versión derivada debe usar otro nombre e ícono.
- **fix-webm-duration** (Yury Sitnikov) también es MIT; su aviso está en el archivo y en `THIRD_PARTY_NOTICES.md`.
- No es asesoría legal; para una protección fuerte del nombre, la vía es registrar la marca.
