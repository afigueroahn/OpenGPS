# ADR-0034: Los enlaces de las apps oficiales vienen de fábrica

- **Estado:** Aceptada
- **Fecha:** 2026-11-28
- **Decide:** Angel Figueroa (@afigueroahn)

## Contexto

El ADR-0033 dejó los enlaces de las apps en la consola, vacíos de fábrica: cada instalación
mostraba «Próximamente» hasta que su dueño los escribiera. La app para Android ya está en Google
Play (`https://play.google.com/store/apps/details?id=dev.opengps.app`), y es la misma para todas
las instalaciones, porque al abrirla se elige a qué plataforma conectarse (#212).

## Opciones consideradas

- **Seguir vacíos de fábrica**, como dice el ADR-0033. En contra: cada dueño tiene que buscar y
  escribir el enlace de una app que es la misma para todos.
- **Llenos con los de las apps oficiales**, y la consola los puede cambiar o vaciar. A favor: todas
  las instalaciones los muestran sin hacer nada. En contra: un cambio en una tienda pide una
  versión nueva para el valor de fábrica, aunque la consola puede corregirlo antes.

## Decisión

- Los enlaces de las apps oficiales están en `OFFICIAL_APPS`, en `packages/shared`.
  - Por ahora: Google Play con la dirección de arriba, y la App Store vacía hasta que Apple publique
    la app.
- La plataforma empieza con ellos. Ajustes → General → «Apps móviles» los muestra ya escritos, y el
  dueño los puede cambiar o vaciar. «Restablecer» los devuelve.
- Sin enlace, el botón sigue diciendo «Próximamente». Con enlace, lleva a la tienda.
- El sitio usa estos enlaces de fábrica si `app.opengps.dev` no responde, o si todavía no manda
  `apps`.
- Deja sin efecto el punto del ADR-0033 según el cual una instalación muestra «Próximamente» hasta
  que su dueño escriba los enlaces.

## Consecuencias

- Cuando Apple publique la app, se agrega su enlace a `OFFICIAL_APPS` en un PR, y las instalaciones
  lo reciben con la versión siguiente. Mientras tanto, cada dueño puede escribirlo en la consola.
- Una instalación que haya guardado los ajustes generales con un enlace vacío lo conserva vacío:
  lo guardado manda sobre lo de fábrica.
