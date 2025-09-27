
# Ruleta Trainer (PWA)

App web progresiva (PWA) para practicar habilidades de crupier de ruleta. 100% offline, sin backend, lista para GitHub Pages y FormSubmit.

## Estructura

- frontend/: Aplicación web (HTML, CSS, JS, manifest, sw.js)

## Uso

1. Sube el contenido de frontend/src/pages y archivos raíz (manifest.json, sw.js, etc.) a tu repo de GitHub.
2. Activa GitHub Pages en Settings > Pages.
3. Accede a tu app en la URL pública.

## Envío de puntaje

El envío de puntaje se realiza vía FormSubmit (ver código en formsubmit.js). Funciona offline y reintenta cuando hay conexión.

## Sin backend

Puedes borrar la carpeta backend/ y todo funcionará igual.
