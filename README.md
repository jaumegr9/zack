# Zack

App web (PWA) para aprender alemán desde el español, de un nivel A1 inicial hasta B1. HTML, CSS y JavaScript sin dependencias. Funciona sin conexión.

Dirección: https://jaumegr9.github.io/zack/

## Cómo está hecho
- `data/s1.js` … `s12.js`: 12 líneas de 5 estaciones. El formato está en `tools/CONTENIDO.md`.
- `data/verbs.js`: verbos básicos y nombres propios. Se carga antes que las líneas.
- `js/core.js`: lee el contenido y corrige respuestas. `js/store.js`: progreso, repasos y racha. `js/lesson.js`: monta las sesiones. `js/player.js`: las muestra. `js/ui.js`: pantallas. `js/fx.js`: Zack, gestos y movimiento.
- `sw.js`: copia para usarla sin conexión.

## Reglas para cambiar algo sin perder progreso
1. **Los `id` de línea (`s3`) y de estación (`u14`) son permanentes.** El progreso se guarda con ellos. Se puede mover, cambiar o insertar una estación, pero nunca reutilizar ni cambiar un `id`. Para una estación nueva: `python3 tools/ids.py`.
2. **Una palabra o frase se reconoce por su texto alemán.** Si solo corriges una errata, añade el cambio a `Z.renamed` (`{ 'w:viejo': 'w:nuevo' }`) para que conserve su historial de repasos. Las traducciones, pistas y explicaciones se pueden cambiar libremente.
3. **No cambies las claves `zack.progreso` y `zack.sesion`.** Si hace falta otro formato, sube `v` en `store.js` y añade el paso en `migrate()`: solo se añade, nunca se borra.
4. **Antes de cada publicación:** `python3 tools/version.py`. Sin eso, el iPhone no recibe la actualización.
5. Publicar es subir a `main`. La app avisa y se actualiza sola al volver a abrirla con conexión.

## Comprobaciones
- `node tools/valida.js`: formato, repetidos y datos que falten.
- `node tools/pruebas/e2e.js 0 60`: hace todas las lecciones, controles y entrenadores de principio a fin.
- `node tools/pruebas/persist.js`: cierre a medias, copia, racha, sin conexión y actualización con progreso.
- `node tools/pruebas/gest.js`: arrastrar, lanzar y deslizar.
- Usan Playwright con Chromium.
