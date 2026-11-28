# ADR-0033: Enlaces a las apps en las tiendas

- **Estado:** Aceptada. Superseded by ADR-0034 en un punto: los enlaces de las apps oficiales vienen
  de fábrica
- **Fecha:** 2026-11-28
- **Decide:** Angel Figueroa (@afigueroahn)

## Contexto

Las apps para iPhone y Android están listas para las tiendas (ADR-0030), pero ni la web ni el
sitio público dicen que existen ni dónde bajarlas. Sus enlaces solo se conocen cuando cada tienda
publica la app, y tienen que poder ponerse sin cambiar el código (#206, #207).

## Opciones consideradas

### Dónde se escriben los enlaces

- **En la consola** (Ajustes → General), como los datos legales. A favor: se cambian sin un PR ni
  una versión nueva. En contra: cada instalación los pone por su cuenta.
- **En el código.** A favor: valen para todas las instalaciones. En contra: cambiarlos pide un PR
  y una versión.

### Dónde se muestran en la web

- **Al entrar y al crear una cuenta**: ahí llega quien todavía no tiene la app.
- **En el menú de la cuenta o en el perfil**: lo ve quien ya usa la web.

### De dónde los toma el sitio

- **De `app.opengps.dev`**, al compilar: los mismos que se escriben en su consola. En contra: el
  sitio depende de que la plataforma responda.
- **Fijos en el código del sitio.** En contra: un PR cada vez que cambian.

### Qué se muestra sin enlace

- **Los botones con «Próximamente»**, sin enlace: anuncian las apps desde ya.
- **Nada**, hasta que haya enlace.

## Decisión

- **Consola:** Ajustes → General tiene la tarjeta «Apps móviles», con el enlace en la App Store
  (`appStoreUrl`) y el enlace en Google Play (`googlePlayUrl`).
  - Son opcionales.
  - Solo aceptan direcciones `https` de `apps.apple.com` y de `play.google.com`, respectivamente.
- **Configuración pública:** `GET /api/config` los devuelve en `apps: { appStore, googlePlay }`, con
  `null` donde no hay enlace. Una plataforma anterior no manda `apps`.
- **Web:** las páginas de entrar y de crear cuenta muestran los botones de App Store y Google Play,
  bajo el formulario.
- **Sitio:** al compilar, toma los enlaces de `app.opengps.dev/api/config`, como toma las estrellas
  de GitHub, y se actualizan con la publicación diaria. Muestra los botones en la portada y en la
  sección de apps.
- **Sin enlace,** el botón dice «Próximamente» y no lleva a ningún lado. En el sitio pasa lo mismo
  si la plataforma no responde, y el build no falla.

## Consecuencias

- Cuando una tienda publique la app, basta escribir su enlace en la consola de `app.opengps.dev`:
  la web lo muestra al momento, y el sitio, en su publicación siguiente.
- Una instalación propia muestra «Próximamente» hasta que su dueño escriba los enlaces de las apps,
  que son las mismas para todas las instalaciones.
- Los logos de las tiendas viven en `packages/shared/brand/`, para que la web y el sitio los usen
  sin copiarlos.
