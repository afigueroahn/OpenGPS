# ADR-0031: Sitio público en `apps/site`, con Vite + React y GitHub Pages

- **Estado:** Aceptada
- **Fecha:** 2026-11-28
- **Decide:** Angel Figueroa (@afigueroahn)

## Contexto

OpenGPS no tiene sitio público. `opengps.dev` pasa por Cloudflare y responde 404, y la plataforma
vive en `app.opengps.dev`. Se quiere un sitio que presente el proyecto, sus módulos y su
documentación (#189).

Ese sitio no es parte de la plataforma. Cada instalación lleva su propia web (`apps/web`), con sus
textos legales y su titular, pero el sitio es solo del proyecto.

## Opciones consideradas

### Dónde vive el código

- **`apps/site` en este repo.** A favor: reusa sin copiar los textos de los módulos
  (`packages/shared`), el logo, los colores y las capturas de las tiendas (`apps/mobile/store/`).
  También lee `deploy/README.md` y `docs/API.md` al compilar. Vale el mismo CI y la misma forma de
  trabajo. En contra: cambiar un texto del sitio pasa por issue, PR y CI, como el código.
- **Un repo aparte**, como Dokploy (`dokploy/website`, con el sitio y la documentación juntos).
  A favor: ritmo y licencia propios. En contra: hay que copiar textos y logo, que se desincronizan,
  y repetir la gobernanza y el CI. InsForge hizo lo contrario con su documentación: archivó el repo
  aparte y la metió en el del producto.

### Con qué se hace

- **Vite + React, como la web**, generando el HTML de cada página al compilar. A favor: sin
  dependencias nuevas, porque Vite, React, React Router, i18next y Tailwind ya están en la web.
  Vite también compila para el servidor, y `react-dom/server` genera el HTML. En contra: el paso que
  escribe el HTML de cada página es código propio.
- **Astro u otro generador de sitios estáticos.** A favor: hecho para sitios de contenido. En
  contra: dependencias nuevas y una forma de trabajar distinta a la de la web.

### Dónde se publica

- **GitHub Pages**, con el dominio `opengps.dev`. A favor: gratis para un repo público y se publica
  desde una Action. En contra: no hay redirecciones ni negociación de idioma en el servidor.
- **Cloudflare Pages.** Parecido y con más control, pero conecta otra cuenta al repo.
- **El servidor, con Caddy.** No agrega servicios, pero carga el servidor de la plataforma y su
  mantenimiento.

## Decisión

- **Código:** en `apps/site` (`@opengps/site`), dentro del workspace de pnpm.
- **Stack:** Vite + React, con React Router, i18next y Tailwind, en las mismas versiones que la web
  y sin dependencias nuevas.
  - Al compilar, Vite genera la versión del navegador y la del servidor.
  - Un script escribe el HTML de cada página (`dist/<página>/index.html`), y el navegador lo retoma.
  - Así cada página llega con su contenido, para los buscadores y sin esperar a JavaScript.
- **Páginas:** inicio, módulos y documentación.
  - El sitio está en español y en inglés, como la web. El español va en `/` y el inglés en `/en/`,
    porque GitHub Pages no elige el idioma en el servidor.
  - La documentación es `deploy/README.md` (instalar) y `docs/API.md` (la API), leídos al compilar.
    Va en español, el único idioma en que existe.
  - «Crear cuenta» lleva a `app.opengps.dev`.
- **Sin copiar** (AGENTS.md §8):
  - los módulos salen de `packages/shared`;
  - lo que el sitio comparta con la web (logo, colores, letras) se mueve a un lugar común en el
    issue que lo necesite.
- **Publicación:** en GitHub Pages, desde `.github/workflows/site.yml`.
  - Usa las Actions oficiales `configure-pages`, `upload-pages-artifact` y `deploy-pages`, fijadas
    por SHA como las demás.
  - Publica al hacer merge a `main` de cambios en `apps/site/`, `packages/shared/`,
    `deploy/README.md` o `docs/API.md`, y también a mano.
  - Dominio `opengps.dev`; `www.opengps.dev` lleva al mismo sitio.
- **Fuera de la plataforma:**
  - el sitio no entra en la imagen de la plataforma, ni en `deploy/`, ni en las releases (ADR-0003);
  - no tiene versión propia;
  - `lint`, `typecheck` y `build` del CI lo revisan como a las demás partes del workspace.

## Consecuencias

- **Pasos de Angel, una sola vez:**
  - en GitHub, Settings → Pages → Source «GitHub Actions», dominio `opengps.dev` y «Enforce HTTPS».
    Conviene verificar el dominio en la cuenta, para que nadie más lo use en GitHub Pages;
  - en Cloudflare, `opengps.dev` y `www` pasan a un CNAME a `afigueroahn.github.io`, en «DNS only»,
    para que GitHub pueda emitir el certificado.
- La documentación del sitio sale de `main`: entre un cambio y su release, puede describir algo que
  todavía no está publicado.
- Cambiar un texto del sitio sigue la forma de trabajo de AGENTS.md: issue, PR y CI.
- Si el sitio crece (blog, precios, gente que no programa editándolo), puede mudarse a un repo
  propio: es estático y va aparte.
- Se construye en tres issues:
  1. `apps/site` con la página de inicio, publicada en `opengps.dev`;
  2. la página de módulos;
  3. la de documentación.
