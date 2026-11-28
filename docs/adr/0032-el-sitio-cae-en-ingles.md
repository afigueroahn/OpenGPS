# ADR-0032: El sitio público cae en inglés

- **Estado:** Aceptada
- **Fecha:** 2026-11-28
- **Decide:** Angel Figueroa (@afigueroahn)

## Contexto

El ADR-0031 decidió que `/` lleve al idioma del navegador y, si no es español ni inglés, al español.
Pero quien llega con otro idioma (portugués, francés, alemán…) suele leer mejor el inglés que el
español (#199).

## Opciones consideradas

- **Español**, como dice el ADR-0031. A favor: es el idioma de referencia del proyecto. En contra:
  quien no lo habla tiene que buscar el cambio de idioma.
- **Inglés.** A favor: lo lee como segunda lengua más gente que el español. En contra: ninguno
  para el sitio; el español sigue a un clic.

## Decisión

- `/` lleva al idioma del navegador si es español o inglés, y si no, al inglés.
- Las páginas que no son de un idioma (`/` y la 404) se marcan en inglés.
- Deja sin efecto ese punto del ADR-0031.
- El español sigue siendo el idioma de referencia de los textos de la plataforma y de los
  documentos.

## Consecuencias

- Quien llega con un navegador en otro idioma ve el sitio en inglés.
- Si se agrega un idioma, `/` lo elige también cuando el navegador lo habla.
