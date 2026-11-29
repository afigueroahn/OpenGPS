# ADR-0035: La documentación se lee con `marked`

- **Estado:** Aceptada
- **Fecha:** 2026-11-29
- **Decide:** Angel Figueroa (@afigueroahn)

## Contexto

El ADR-0031 dejó la documentación en Markdown, en `docs/es/` y `docs/en/`, para que el sitio la
escriba en HTML al compilar. La guía de instalación, que se mudará ahí, ya usa títulos, listas,
tablas, bloques de código y enlaces, y el manual sumará imágenes. El lector que tiene la web para
los textos legales solo entiende títulos, párrafos, listas y negritas (#218).

## Opciones consideradas

- **`marked`** (MIT, sin dependencias, al día). Entiende el Markdown de GitHub, tablas incluidas, y
  deja cambiar cómo escribe cada parte.
- **`markdown-it`** (MIT, 6 dependencias). Parecido, con más dependencias y complementos para lo
  demás.
- **`unified` con `remark` y `rehype`** (MIT). El más flexible, con decenas de dependencias.
- **Un lector propio**, sin dependencias, pero con tablas, código, enlaces e imágenes que escribir y
  mantener.

## Decisión

- **`marked`**, solo en `apps/site` y solo al compilar: no llega al navegador ni a la web.
- **Ubicación:** cada página está en `docs/<idioma>/<sección>/<página>.md`, y el sitio la escribe en
  `/<idioma>/docs/<sección>/<página>/`. El menú (`apps/site/src/docs.ts`) dice qué secciones y
  páginas hay, y en qué orden. El título de cada página es su primer `#`.
- **El build falla** si a una página le falta su versión en el otro idioma, o si hay un archivo que
  el menú no nombra.
- **Títulos y enlaces:** cada título lleva un ancla. Un enlace a otra página escrito como archivo
  (`./otra.md`) lleva a su página del sitio, y en GitHub sigue funcionando.
- **El HTML va tal cual a la página,** porque el Markdown es del repo y no de quien visita.

## Consecuencias

- Una página nueva es un archivo en cada idioma y una línea en el menú.
- Una actualización de `marked` puede cambiar cómo sale el HTML. El build del CI y una mirada a la
  documentación compilada lo muestran.
- Las imágenes dentro de la documentación todavía no se resuelven. Se agregan cuando una página las
  necesite.
