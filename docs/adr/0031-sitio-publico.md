# ADR-0031: Sitio público en `apps/site`, con Vite + React y GitHub Pages

- **Estado:** Aceptada. Superseded by ADR-0032 en un punto: si el navegador no habla español ni
  inglés, `/` lleva al inglés
- **Fecha:** 2026-11-28
- **Decide:** Angel Figueroa (@afigueroahn)

## Contexto

OpenGPS no tiene sitio público. `opengps.dev` pasa por Cloudflare y responde 404, y la plataforma
vive en `app.opengps.dev`. Se quiere un sitio que presente el proyecto y sus módulos, con una
documentación completa en español y en inglés (#189).

Hoy la documentación es poca y solo está en español:

- `deploy/README.md`: instalar, actualizar, copias y restaurar.
- `docs/API.md`: el contrato de la API para la web y las apps.

No hay un manual de uso.

El sitio no es parte de la plataforma. Cada instalación lleva su propia web (`apps/web`), con sus
textos legales y su titular, pero el sitio es solo del proyecto.

## Opciones consideradas

### Dónde vive el código

- **`apps/site` en este repo.** A favor:
  - reusa sin copiar los textos de los módulos (`packages/shared`), el logo, los colores y las
    capturas de las tiendas (`apps/mobile/store/`);
  - vale el mismo CI y la misma forma de trabajo.

  En contra: cambiar un texto del sitio pasa por issue, PR y CI, como el código.
- **Un repo aparte**, como Dokploy (`dokploy/website`, con el sitio y la documentación juntos).
  A favor: ritmo y licencia propios. En contra: hay que copiar textos y logo, que se desincronizan,
  y repetir la gobernanza y el CI.

### Con qué se hace

- **Vite + React, como la web**, generando el HTML de cada página al compilar. A favor: sin
  dependencias nuevas para el sitio, porque Vite, React, React Router, i18next y Tailwind ya están
  en la web. Vite también compila para el servidor, y `react-dom/server` genera el HTML. En contra:
  el paso que escribe el HTML de cada página es código propio.
- **Astro u otro generador de sitios estáticos.** A favor: hecho para sitios de contenido. En
  contra: dependencias nuevas y una forma de trabajar distinta a la de la web.

### Dónde se publica

- **GitHub Pages**, con el dominio `opengps.dev`. A favor: gratis para un repo público y se publica
  desde una Action. En contra: no hay redirecciones ni elección de idioma en el servidor.
- **Cloudflare Pages.** Parecido y con más control, pero conecta otra cuenta al repo.
- **El servidor, con Caddy.** No agrega servicios, pero carga el servidor de la plataforma y su
  mantenimiento.

### Dónde viven los archivos de la documentación

- **Todo en `docs/es/` y `docs/en/`.** Una sola fuente, que también se lee en GitHub. La guía de
  instalación se muda ahí. En contra: cambian AGENTS.md §5 y §12, y hay que mudar la guía.
- **El manual en `docs/`, y la instalación en `deploy/README.md`** con su versión en inglés. No
  mueve la guía, pero la documentación queda en dos lugares, con formatos distintos.
- **Todo dentro de `apps/site/`.** El sitio es dueño de su contenido, pero la documentación queda
  dentro de una app, donde quien lee en GitHub no la busca.

## Decisión

### El sitio

- **Código:** en `apps/site` (`@opengps/site`), dentro del workspace de pnpm.
- **Stack:** Vite + React y Tailwind, en las mismas versiones que la web.
  - Al compilar, Vite genera la versión del navegador y la de Node.
  - Un script escribe el HTML de cada página con la de Node.
  - Cada página llega con su contenido, para los buscadores y sin esperar a nada.
  - Las páginas no llevan JavaScript: no muestran nada que reaccione. React solo las dibuja en el
    navegador en desarrollo. Si una página llega a necesitarlo, se le agrega solo a ella.
  - Sin React Router ni i18next: las rutas son una tabla, y los textos, un objeto por idioma con
    las mismas claves, que TypeScript comprueba.
- **Idiomas:** español en `/es/` e inglés en `/en/`.
  - Cada página enlaza a su versión en el otro idioma.
  - `/` lleva al idioma del navegador, o al español si no es ninguno de los dos. También muestra
    los dos enlaces, para quien no tiene JavaScript.
- **Páginas:**
  - el inicio;
  - los módulos, que salen de `packages/shared`;
  - la documentación.

  «Crear cuenta» lleva a `app.opengps.dev`.
- **Sin copiar** (AGENTS.md §8): lo que el sitio comparta con la web (logo, colores, letras) se
  mueve a un lugar común en el issue que lo necesite.

### La documentación

- **Fuente:** toda la documentación pública vive en Markdown en `docs/es/` y `docs/en/`.
  - Las dos carpetas tienen las mismas páginas, con el mismo nombre de archivo.
  - El sitio no compila si a una página le falta su versión en el otro idioma.
- **Es completa:** cubre todo lo que una persona puede hacer con OpenGPS.
  1. **Primeros pasos:** qué es, crear una cuenta y agregar el primer GPS.
  2. **Usar la plataforma:** el mapa en vivo, el historial, las geocercas, las alertas y los
     eventos, compartir la ubicación y los avisos.
  3. **Los módulos:** una página para cada uno de los nueve.
  4. **Las apps** para iPhone y Android.
  5. **Administrar una cuenta:** usuarios, roles, grupos, avisos, actividad y perfil.
  6. **Los equipos GPS:** cuáles sirven y cómo configurarlos.
  7. **Instalar en un servidor propio:**
     - preparar el servidor y elegir la forma de instalar;
     - las variables;
     - actualizar, las copias y restaurar;
     - mudar una instalación;
     - qué hacer si algo no funciona.
  8. **Administrar la plataforma:** la consola de quien opera la instalación.
  9. **La API pública y los webhooks** (`/api/v1`), para integrar otros sistemas.
- **La guía de instalación se muda** de `deploy/README.md` a la sección 7.
  - `deploy/README.md` queda como una página corta que lleva a esa sección.
  - Conserva el título «Instalar una versión nueva», porque las versiones ya instaladas enlazan a
    él desde la consola.
- **`docs/API.md` sigue siendo el contrato interno** entre la plataforma, la web y las apps, y no
  se publica. Su parte de la API pública pasa a la sección 9.

### Cómo se publica

- **GitHub Pages**, desde `.github/workflows/site.yml`.
  - Usa las Actions oficiales de GitHub Pages, fijadas por SHA como las demás.
  - Publica al hacer merge a `main` de cambios en `apps/site/`, `docs/es/`, `docs/en/` o
    `packages/shared/`, y también a mano.
  - Dominio `opengps.dev`; `www.opengps.dev` lleva al mismo sitio.
- **Fuera de la plataforma:**
  - el sitio no entra en la imagen de la plataforma, ni en `deploy/`, ni en las releases (ADR-0003);
  - no tiene versión propia;
  - `lint`, `typecheck` y `build` del CI lo revisan como a las demás partes del workspace.

## Consecuencias

- **Un cambio que altera lo que describe la documentación la actualiza en el mismo PR, en los dos
  idiomas.** Se agrega a la Definition of Done (AGENTS.md §4 y la plantilla de PR).
- **AGENTS.md cambia en el PR que vuelve verdad cada punto:**
  - §10 suma `apps/site/` y `docs/{es,en}/`;
  - §5 y §12 apuntan a la guía en `docs/` cuando se mude.
- **Para leer el Markdown de la documentación** (tablas, código, enlaces, imágenes) hará falta una
  librería o un lector propio. Se decide en su issue, con sus opciones (AGENTS.md §7).
- **Los pasos de Angel, una sola vez:**
  - en GitHub, Settings → Pages → Source «GitHub Actions», dominio `opengps.dev` y «Enforce HTTPS».
    Conviene verificar el dominio en la cuenta, para que nadie más lo use en GitHub Pages;
  - en Cloudflare, `opengps.dev` y `www` pasan a un CNAME a `afigueroahn.github.io`, en «DNS only»,
    para que GitHub pueda emitir el certificado.
- **La documentación sale de `main`:** entre un cambio y su release, puede describir algo que
  todavía no está publicado.
- **Si el sitio crece** (blog, precios, gente que no programa editándolo), puede mudarse a un repo
  propio: es estático y va aparte.
- **Se construye en partes de hasta 400 líneas**, cada una con su issue:
  1. `apps/site` con `/`, `/es/` y `/en/` y la página de inicio, publicada en `opengps.dev`;
  2. la página de módulos;
  3. el lector de la documentación (con la decisión del Markdown) y la sección 1;
  4. la mudanza de la guía de instalación y su versión en inglés;
  5. una parte por cada una de las demás secciones, en los dos idiomas a la vez.
