# Changelog

Todos los cambios notables de este proyecto se documentan en este archivo.

El formato se basa en [Keep a Changelog](https://keepachangelog.com/).

## [Sin publicar]

## [0.19.0] - 2026-12-21

### Agregado

- Página de ayuda en `/support`, en español y en inglés, que se abre sin cuenta: el correo para pedir
  soporte, lo que más se pregunta con su guía, y dónde reportar un error. El correo es el de contacto
  de «Datos legales»; sin él, la página dice a quién preguntar. La entrada y el registro la enlazan, y
  es la dirección de soporte de la ficha de la App Store (#283).

### Cambiado

- La app de iPhone se llama en la App Store «OpenGPS: rastreo vehicular» en español y
  «OpenGPS: vehicle tracking» en inglés, porque «OpenGPS» ya es el nombre de otra app en la
  tienda. En la pantalla del teléfono sigue diciendo «OpenGPS». Los subtítulos y las palabras
  clave ya no repiten las palabras del nombre: los subtítulos son «Mapa en vivo, viajes y
  alertas» y «Live map, trips and alerts».

### Seguridad

- `css-what` sube a 8.1.0, `semver` a 7.8.6 y `minimatch` a 11.0.19, que corrigen cinco avisos
  nuevos de la auditoría: tres de `css-what` (GHSA-4x64-245j-54h4, GHSA-2xp8-p559-r942 y
  GHSA-9j36-46c5-8qff), uno de `semver` (GHSA-rfgr-cjwv-66j6) y uno de `minimatch`
  (GHSA-3924-r96c-gp9w). Solo los usa la app móvil, y `css-what` ni siquiera llega a ella (#279).
- `plist` sube a 5.2.2, que corrige una recursión sin límite al leer listas de propiedades binarias
  (GHSA-rwwr-mcmf-whxp). Solo lo usan las herramientas que generan el proyecto de iPhone (#281).

## [0.18.0] - 2026-12-02

### Agregado

- «Administración» → «Mensajes»: quien tiene el permiso nuevo `messages.send` («Mensajes») escribe un
  título y un texto y los envía en el momento, tal cual, por uno o más canales (correo, SMS, push y
  personalizado), a todos, a ciertos roles o a ciertas personas de la cuenta, con el selector de los
  avisos. Antes de enviar se revisan todos los canales: si alguno está apagado, no tiene a quién
  llegar o pasaría su tope, no sale nada y el error dice qué canal y por qué. El mensaje no se
  guarda: cada envío queda en la bitácora con el origen `message` y la actividad anota quién lo
  mandó. El dueño y los administradores tienen el permiso; Operador y Lector, no. Rutas
  `GET /api/messages` y `POST /api/messages` (#273).
- El canal push ya envía: cada aviso llega a los teléfonos donde la persona entró a la app y
  permitió los avisos, por el servicio de notificaciones de Expo, que lo pasa a Apple o a Google.
  La app registra su teléfono con `PUT /api/me/push` y lo quita con `DELETE /api/me/push`; el
  teléfono queda atado a la sesión, así que cerrarla, o borrar a la persona, lo quita. Un teléfono
  del que Apple o Google dicen que ya no tiene la app se olvida solo, al enviar o al leer los
  recibos cada 15 minutos. La bitácora nombra a la persona y su teléfono, nunca el identificador.
  «Probar» un aviso push llega a los teléfonos de sus personas. Un aviso para un grupo sale junto:
  un mensaje por idioma con todos sus teléfonos, en peticiones de hasta 100 teléfonos, y cada uno
  conserva su línea en la bitácora y sus reintentos (#270). La política de privacidad nombra a Expo,
  Apple y Google (ADR-0036, #266).
- La app recibe los avisos push. Después de entrar explica para qué son y pide el permiso; si la
  persona dice que no, sigue igual y los activa después en «Cuenta» → «Avisos en este teléfono».
  Registra el teléfono en la plataforma al entrar y cuando su token cambia, lo quita al cerrar
  sesión o cambiar de plataforma, y sin red lo intenta después. Con la app abierta el aviso se
  muestra igual; al tocarlo abre el vehículo del que avisa, o «Alertas» si es una prueba. En Android
  llegan al canal «Alertas», con el ícono de OpenGPS. La app de Android lee el `google-services.json`
  de Firebase de fuera del repositorio (`OPENGPS_GOOGLE_SERVICES_FILE`); sin él, compila sin push
  (ADR-0036, #267).

## [0.17.0] - 2026-12-01

### Agregado

- El sitio público tiene documentación, en `/es/docs/` y `/en/docs/`: un índice y, por ahora, «Qué
  es OpenGPS». Se escribe en Markdown en `docs/es/` y `docs/en/`, y el sitio la pasa a HTML al
  compilar con `marked`. El build falla si a una página le falta su versión en el otro idioma.
  La cabecera y el pie del sitio llevan a ella (ADR-0035, #219).
- La documentación suma, en «Primeros pasos», «Crear una cuenta» y «Agregar el primer GPS»
  (#221).
- La documentación suma la sección «Usar la plataforma», con «El mapa en vivo», «El historial» y
  «Compartir la ubicación» (#227), y luego «Las geocercas», «Las alertas y los eventos» y «Los
  avisos» (#229).
- La documentación suma la sección «Los módulos», con «Antirrobo y comandos», «Conductor» y
  «Diagnóstico» (#233), luego «Flota», «Mantenimiento» y «Combustible» (#239), y al final «Reportes y
  paneles», «Rutas y logística» e «Integraciones» (#241).
- La documentación suma la sección «Las apps», con «La app para iPhone y Android» (#243).
- La documentación suma la sección «Administrar una cuenta», con «Usuarios e invitaciones», «Roles y
  permisos» y «Grupos de vehículos» (#245), y luego «La actividad» y «Tu perfil». La tabla de
  permisos ya cabe en el teléfono (#247).
- La documentación suma la sección «Los equipos GPS», con «Equipos compatibles» y «Configurar el
  equipo» (#249).
- La guía de instalación empieza a mudarse a la documentación, en español e inglés: «Antes de
  instalar», «Preparar el servidor» y «Las variables» (#251), y luego «Las formas de instalar» y
  «Después de instalar» (#253), y al final «Actualizar», «Copias y restaurar», «Mudar una
  instalación» y «Si algo no funciona» (#255). `deploy/README.md` queda como una página corta que
  lleva a la guía. El sitio, la consola (Actualizaciones), el `README.md` y el AGENTS.md apuntan a
  la documentación.
- La documentación suma la sección «Administrar la plataforma», con «Las cuentas», «Los ajustes» y
  «El inicio de sesión» (#257), y luego «Los canales de aviso», «Los avisos del sistema»,
  «Almacenamiento, copias y actualizaciones» y «El simulador y los registros» (#259).
- La documentación suma la sección «La API pública», con «La API pública» y «Los webhooks», en
  español e inglés. `docs/API.md` sigue siendo el contrato, con la lista de sus rutas, y lleva a
  ellas para lo demás (#261).

### Cambiado

- El pie del sitio público dice «Rastreo GPS en vivo», y en inglés «Live GPS tracking» (#216).
- En teléfonos y tabletas (por debajo de 1024 px), el menú de la documentación llega plegado:
  muestra la sección y el título de la página, y se abre al tocarlo. Antes iba completo encima del
  artículo. En escritorio sigue abierto al lado. Es un `<details>`, sin JavaScript (#235).
- En escritorio, cuando el menú de la documentación es más alto que la ventana, se desplaza por
  sí solo, y sus últimos enlaces se alcanzan sin bajar hasta el final de la página. Sigue fijo al
  lado del artículo, sin JavaScript (#237).

### Corregido

- En la web, la nota bajo la lista de Alertas decía que las que llevan un sobre también llegan
  por correo, pero la lista no muestra ningún sobre y una alerta no manda correos por sí sola.
  Ahora dice que todas avisan en la plataforma y que los mensajes fuera de ella (correo, SMS o
  personalizado), y a quién llegan, se configuran en Administración → Notificaciones, con un
  enlace a esa sección (#231).

### Seguridad

- `cross-spawn` sube a 7.1.2, que corrige la ejecución de comandos al lanzar archivos `.bat` en
  Windows (GHSA-ghv9-86vm-4v8m). Solo lo usan las herramientas de la app móvil (#225).

## [0.16.0] - 2026-11-28

### Agregado

- La consola tiene, en Ajustes → General, los enlaces de la app en la App Store y en Google Play.
  Las páginas de entrar y de crear cuenta muestran los dos botones, que dicen «Próximamente»
  mientras no haya enlace. `GET /api/config` los devuelve en `apps` (ADR-0033, #206).
- El enlace de la app en Google Play viene puesto de fábrica, y la consola lo puede cambiar o
  vaciar. El de la App Store se agrega cuando Apple publique la app. El sitio usa estos enlaces
  si `app.opengps.dev` no responde o todavía no los manda (ADR-0034, #212).
- El sitio público muestra los botones de App Store y Google Play en la portada y en la sección de
  apps. Toma los enlaces de `app.opengps.dev` al compilar; sin ellos, dicen «Próximamente». La
  portada ya no tiene la etiqueta «Libre y gratuito · Apache-2.0» (ADR-0033, #207).
- En las páginas de entrar y de crear cuenta, el logo lleva a `opengps.dev`, los botones de las
  apps van sin título y los enlaces de términos y privacidad, centrados. El idioma se elige con
  las banderas de España y de Estados Unidos (#210).
- El sitio público `opengps.dev`, en `apps/site`, en español (`/es/`) e inglés (`/en/`). Por
  ahora tiene la cabecera del inicio, con los botones para crear una cuenta y verlo en GitHub.
  Cada página se escribe en HTML al compilar, sin JavaScript. No es parte de la plataforma ni de
  sus releases (ADR-0031, #192).
- El sitio público se publica en GitHub Pages al hacer merge a `main` de un cambio que se ve en
  él, y también a mano. Las direcciones que no existen muestran su propia página, en los dos
  idiomas (#196).

### Cambiado

- La cabecera del sitio público cambia el idioma con un desplegable, que funciona sin
  JavaScript, y muestra el ícono de GitHub con las estrellas del proyecto. Las estrellas se leen
  al compilar, y el sitio se vuelve a publicar una vez al día. Si el navegador no habla español
  ni inglés, el sitio se abre en inglés (ADR-0032, #199).
- El inicio del sitio público tiene una portada oscura con capturas reales de la app y los datos
  clave: lo que trae el núcleo en una cuadrícula, y el historial, las alertas y el antirrobo, cada
  uno con su captura. La cabecera pasa a oscuro, como la portada (#195).
- El inicio del sitio público muestra además los nueve módulos, cada uno con una línea que dice
  para qué sirve; con qué equipos GPS funciona (los 522 modelos que conoce la plataforma y sus
  marcas principales); y las apps para iPhone y Android. La lista de modelos pasa de la plataforma
  a `packages/shared` para que el sitio la lea sin copiarla (#200).
- El inicio del sitio público cierra con cómo instalarlo en un servidor propio (las cinco formas,
  la actualización y las copias desde la consola), seis preguntas frecuentes que se abren sin
  JavaScript, una franja para empezar y un pie con los enlaces del producto, del proyecto y de la
  plataforma (#201).

## [0.15.1] - 2026-11-28

### Corregido

- En la web, «Eliminar» borraba al primer clic en los diálogos de automatizaciones, sensores,
  talleres, repuestos, planes de ruta, puntos de interés y tableros. Ahora pregunta antes, en
  la misma franja roja que ya usaban los webhooks, las órdenes y los despachos, y dice qué se
  pierde (#183).
- En la web, varias listas borraban al primer clic: quitar a una persona, retirar una
  invitación, borrar un rol o un grupo, revocar un enlace compartido, quitar una asignación o
  un documento de la ficha de flota, borrar un archivo de una orden o un vencimiento, y quitar
  la foto o el teléfono del perfil. Ahora preguntan antes y dicen qué se pierde, igual que
  «Salir de esta cuenta», que dejaba sin acceso sin avisar (#184).

## [0.15.0] - 2026-11-27

### Agregado

- Las apps se compilan y se firman para Google Play y la App Store en la Mac del proyecto:
  `store:android` genera el `.aab` con la clave de subida, que queda fuera del repo, y
  `store:ios` archiva la app de iPhone con el equipo de pago. La app sale como 1.0.0 y declara
  que solo usa el cifrado del sistema (ADR-0030, #175).
- Las fichas de las apps en Google Play y la App Store, en español e inglés, en
  `apps/mobile/store/`: textos, capturas de iPhone y Android, el ícono y el gráfico destacado
  de Google Play, las notas para la revisión y las respuestas sobre los datos de la app
  (ADR-0030, #176).

### Cambiado

- La app para iPhone y Android abre con su propia pantalla de arranque: el logo de OpenGPS
  sobre su azul, en lugar de la pantalla blanca de ejemplo de Expo. Sigue a la vista hasta que
  la app tiene qué mostrar, sin pasar por la pantalla de la ruedita, salvo que la plataforma
  tarde más de 4 segundos en responder (ADR-0029, #171).

### Corregido

- La consola deja escribir el titular de la plataforma y su país en Ajustes → General →
  «Datos legales». Los términos de uso y la política de privacidad ya los usaban, pero no había
  campos para escribirlos (#179).
- En la app, cuando no logra conectar con la plataforma, el botón «Cambiar de plataforma» se
  veía vacío en modo claro: su texto era del mismo azul que el fondo (#173).

## [0.14.0] - 2026-11-27

### Agregado

- Un correo avisa a la persona cuando su contraseña cambia, desde su perfil o con el enlace
  de «Olvidé mi contraseña»: cuándo, en UTC, y cómo elegir otra si no fue ella. Sale en su
  idioma y se puede reescribir en la consola como los demás correos (#164).
- Cambiar la contraseña desde el perfil de la web, con la actual y la nueva, que cumple la
  política de la plataforma. «Cerrar la sesión en los demás dispositivos», marcada de entrada,
  cierra las otras sesiones y deja abierta la de esa pestaña. Quien entra con otro servicio o
  con una passkey recibe en su correo el enlace para crear una (ADR-0028, #162).
- Lo mismo en la app para iPhone y Android: en Cuenta, «Contraseña» abre una pantalla para
  cambiarla, con «Cerrar la sesión en los demás dispositivos» encendido de entrada; la app
  sigue dentro con la sesión nueva. Quien no tiene contraseña pide ahí el enlace (#163).

## [0.13.0] - 2026-11-27

### Agregado

- La app para Android: la misma app que la de iPhone, con el paquete `dev.opengps.app`, el
  ícono adaptado a Android y solo los permisos que usa (sin la ubicación que pedía el mapa).
  Entra también a una plataforma con `http://`, como la de iPhone a una IP (ADR-0026, #153).
- En Android, elegir de una lista (el grupo, el conductor, el vehículo de un incidente, el
  formato de exportación, la foto o la evidencia) abre una hoja desde abajo, y la foto de
  perfil ofrece también la cámara. Los textos de passkeys nombran la huella y el gestor de
  contraseñas de Google en lugar de Face ID y el llavero (#154).
- Exportar el historial y abrir las evidencias de un incidente comparten el archivo con la
  hoja del sistema también en Android, con `expo-sharing` (ADR-0027, #156).

### Cambiado

- Al confirmar «Volver a la app», la plataforma borra la cookie de la sesión en ese navegador,
  sin cerrar la sesión, que pasa a la app. En Android la ventana de inicio de sesión comparte
  cookies con Chrome, y la sesión ya no queda abierta ahí. «Entrar con passkey» desde la app pide
  siempre la passkey, aunque el navegador ya tenga una sesión de la web (ADR-0025, #150).

## [0.12.0] - 2026-11-27

### Agregado

- La app para iPhone tiene «Passkeys» en Cuenta, como el perfil de la web: muestra cada passkey
  con su nombre y su fecha, se renombra en su fila y se borra con una confirmación. «Crear
  passkey» sigue en la misma sección. Renombrar y borrar usan la sesión de la app; crear sigue
  pidiendo entrar otra vez (ADR-0024, #145).

## [0.11.0] - 2026-11-27

### Agregado

- La app para iPhone crea passkeys: «Crear passkey» en Cuenta abre la plataforma en la
  ventana de inicio de sesión del sistema. Ahí se vuelve a entrar, se crea la passkey con
  Face ID y se vuelve a la app, que dice si se creó. La sesión de la app no cambia. Solo se
  ofrece donde la plataforma lo permite: `GET /api/config` suma `passkeysFromApp` (ADR-0023, #141).

## [0.10.1] - 2026-11-27

### Cambiado

- El nombre de la plataforma se cambia en la consola, en Ajustes, y vale desde que se guarda: en
  la web, la app, los correos, los avisos y las passkeys nuevas. Nace con `APP_NAME`, u
  «OpenGPS». Con Dokploy salía el nombre interno del compose (`opengps-opengps-…`): su compose
  ya no pasa `APP_NAME`, y al actualizar la plataforma se llama «OpenGPS» hasta que el dueño
  la renombre (ADR-0022, #133).
- En la consola, el logo de arriba de la barra lateral lleva al inicio (#134).
- El avatar con foto ya no lleva el aro blanco: se ve solo la foto, y si tiene fondo
  transparente deja ver lo que hay detrás, en la web y en la app (#131).

## [0.10.0] - 2026-11-27

### Agregado

- La app para iPhone entra con passkeys: «Entrar con passkey» abre la plataforma en la
  ventana de inicio de sesión del sistema, que pide Face ID o el código QR de otro teléfono,
  y vuelve a la app con la sesión. Sirven las passkeys creadas en la web. El bloqueo de la
  app con Face ID, que no llegó a publicarse, se quita: lo reemplazan las passkeys, y la app
  ya no pide el permiso de Face ID (ADR-0021, #125).
- En la web, cada persona crea, nombra y borra sus passkeys en su perfil, y entra con una
  desde el inicio de sesión: con «Entrar con passkey» o eligiéndola entre las sugerencias del
  navegador en el campo de correo. La consola tiene el interruptor de las passkeys en
  «Inicio de sesión»; si la dirección no tiene HTTPS y un dominio, no se puede encender y dice
  por qué. `GET /api/config` suma `passkeysSupported` (#124).
- La plataforma acepta passkeys (FIDO2/WebAuthn): registrar varias por persona, entrar con
  ellas sin contraseña, y nombrarlas y borrarlas. Cada una pide Face ID, huella o PIN, y la
  sesión que abren es la de siempre. Solo funcionan con HTTPS y un dominio, y la consola las
  puede apagar (ADR-0020, #123).

### Corregido

- Una foto de perfil PNG o WebP con fondo transparente conserva la transparencia, en la web
  y en la app para iPhone: se sube como PNG, y las demás fotos siguen subiendo como JPEG.
  Antes ambas la convertían a JPEG y el fondo salía blanco. El avatar con foto ya no lleva
  relleno de color y tiene un aro blanco alrededor; el de las iniciales no cambia. Las
  fotos ya guardadas no cambian: para la transparencia hay que subirlas de nuevo (#117).

## [0.9.0] - 2026-11-26

### Agregado

- La app para iPhone entra al repositorio, en `apps/mobile/`: elegir la plataforma, entrar y
  registrarse, el mapa en vivo, los vehículos, el historial, las alertas, los incidentes y
  la cuenta, en español e inglés. Se compila con Expo SDK 55 en el simulador, y `pnpm lint`,
  `pnpm typecheck` y `pnpm test` la revisan también. Todavía no está en la App Store
  (ADR-0015, ADR-0016, ADR-0017, ADR-0018, #111).

### Corregido

- En una instalación nueva, el remitente del servidor de correo viene vacío y el canal
  Correo, apagado. Antes el remitente traía el nombre de la plataforma con
  `no-reply@localhost` (en Dokploy, el nombre interno del compose) y Correo aparecía
  encendido sin un servidor con qué enviar. Mientras nadie lo encienda ni lo apague en la
  consola, Correo sigue al servidor de correo, así que una instalación que ya envía
  correos los sigue enviando. El ejemplo del remitente pasa a ser
  `OpenGPS <no-reply@opengps.dev>` (#112).

### Seguridad

- La auditoría de dependencias fuerza las versiones corregidas de `zod`, `glob` y
  `minimatch` que traen las herramientas de Expo 55, y excluye los dos avisos de
  `decode-uri-component` de `expo-router`, que no tienen arreglo en Expo 55 (ADR-0015).

## [0.8.0] - 2026-11-26

### Agregado

- La app móvil puede entrar y registrarse con los servicios que tenga la plataforma
  (Google, GitHub, Facebook, Apple u OpenID Connect). La app abre el servicio en la ventana
  de inicio de sesión del sistema y la plataforma le devuelve un pase de un solo uso, que
  dura un minuto, para cambiarlo por la sesión: `GET /api/app/oauth/start`,
  `GET /api/app/oauth` y `POST /api/auth/one-time-token/verify` (ADR-0013, #101).
- Antes de volver a la app, la persona confirma en una página de la plataforma con qué
  cuenta entra, y solo entonces se crea el pase (`POST /api/app/oauth`). Así, una página
  ajena que empiece esa entrada en el navegador no puede llevarse la sesión a otra app
  (ADR-0014, #103).

## [0.7.1] - 2026-11-26

### Corregido

- Una orden de bloqueo o desbloqueo del arranque llega al equipo una sola vez. Si la
  petición y la siguiente posición del vehículo intentaban enviarla al mismo tiempo, el
  equipo recibía el corte dos veces y quedaban dos eventos «Arranque bloqueado» con sus
  avisos (#95).
- El historial de la web ya no vuelve al inicio mientras se reproduce un periodo que
  llega hasta ahora, como «Hoy». Cada minuto, al llegar los puntos nuevos, la
  reproducción se detenía, volvía a la velocidad inicial y el cursor regresaba al
  principio del día (#96).

## [0.7.0] - 2026-11-25

### Eliminado

- `api.<dominio>` ya no hace falta: la web y las apps usan una sola dirección, la de
  `PUBLIC_URL`, y la API para las apps es `https://<dominio>/api`. `deploy/caddy/` deja de
  atender `api.` bajo el dominio, y la guía ya no lo pide como registro DNS ni como nombre
  del túnel de Cloudflare. Quien lo haya creado puede borrarlo (ADR-0012, #91).

## [0.6.0] - 2026-11-25

### Cambiado

- Lo que se ajusta en la consola de administración ya no se puede dar con variables de
  entorno: el correo saliente, el mapa, los servicios de direcciones y de rutas, los
  plazos y la retención de equipos e historial, los avisos al dueño y los datos de los
  textos legales. Ninguna forma de instalar pasaba esas variables, así que una
  instalación hecha con la guía no cambia; quien las pasara por su cuenta escribe esos
  valores en la consola. En el servidor de correo, «apagado» dice ahora lo que pasa: la
  plataforma no envía correos (ADR-0010, #79).
- Una instalación 0.1.x ya no se actualiza con el botón de la consola: responde que no
  pudo preparar los archivos y no cambia nada. Se actualiza una vez a mano, con los pasos
  de la guía de instalación, y desde ahí vuelve a usar el botón. Las instalaciones 0.2.0
  en adelante no cambian (ADR-0011, #76).

## [0.5.2] - 2026-11-25

### Cambiado

- La web tiene un icono nuevo, cuadrado, con el marcador más grande y un verde más vivo:
  en la pestaña del navegador, en el logo de todas las pantallas y al guardarla en la
  pantalla de inicio de un iPhone (#72).

### Corregido

- La documentación vuelve a decir lo que hace la plataforma: el simulador no tiene tope
  de equipos, `build.yml` vale con las formas de Docker Compose, las copias y las
  actualizaciones están en Administración → Sistema, y `SECURITY.md` dice qué versión
  tiene soporte. `AGENTS.md` y los ADR 0004, 0005 y 0008 recogen lo que cambió con
  ADR-0009 (#74).

## [0.5.1] - 2026-11-25

### Cambiado

- El icono de la web ya no lleva el cuadro oscuro de fondo: en la pestaña del navegador y
  en el logo de todas las pantallas queda solo el marcador con su órbita. El icono al
  guardarla en la pantalla de inicio de un iPhone no cambia (#68).

## [0.5.0] - 2026-11-25

### Cambiado

- Si una versión nueva no arranca y la anterior tampoco, el ayudante pide restaurar la
  copia sacada antes de actualizar con el mismo pedido que deja la consola, en lugar de
  restaurarla por su cuenta. El resultado es el mismo, y la prueba de punta a punta de
  las actualizaciones ahora cubre ese caso (#60).
- Restaurar una copia ya no necesita al ayudante: la plataforma la restaura sola.
  Restaura aparte sin dejar de servir, se reinicia un momento para cambiar las bases,
  reinicia la entrada de los equipos y vuelve a lo que había si no arranca con la copia.
  El botón «Restaurar» aparece siempre que la plataforma tiene acceso a las bases. El
  ayudante queda solo para instalar versiones y ya no ve la carpeta de archivos
  (ADR-0009, #61).
- Dokploy y Coolify ya no llevan el ayudante ni su acceso a Docker: allí solo
  restauraba copias, y ahora lo hace la plataforma. Si después de volver a desplegar
  sigue apareciendo el contenedor `helper`, se puede detener y borrar (#62).

### Corregido

- El botón «Actualizar» de la consola vuelve a funcionar en una instalación en
  `/opt/opengps`, la carpeta de la guía. Las versiones 0.2.0 a 0.4.0 no se podían
  instalar ahí: el ayudante respondía «No se pudieron preparar los archivos» y no
  cambiaba nada. La versión con el arreglo se instala con el botón desde cualquier
  versión anterior (#58).

## [0.4.0] - 2026-11-25

### Cambiado

- Una instalación nueva queda en la última versión sin escribir su número: cada compose
  de `deploy/` trae escrita la versión de sus imágenes, y la variable `OPENGPS_VERSION`
  deja de existir. Con Coolify ya no hay variables que escribir, y con Dokploy y Coolify
  actualizar es volver a desplegar. Una instalación existente sigue funcionando: su
  `OPENGPS_VERSION` ya no se lee, y el ayudante la quita del `.env` en la siguiente
  actualización (ADR-0008, #54).

## [0.3.0] - 2026-11-25

### Cambiado

- La plataforma acepta entrar y guardar cambios desde cualquier dirección por la que se
  abra (una IP, otro dominio), sin configurar nada, y sigue rechazando a las páginas
  ajenas (ADR-0006, #44).
- Los equipos GPS apuntan siempre a `gw.` + el dominio, o a la misma IP cuando la
  plataforma se abre por una IP. La IP que se muestra a quien configura un equipo sale
  del registro DNS de ese nombre (#44).
- `deploy/caddy/` atiende la dirección de `PUBLIC_URL` y `api.` bajo su dominio, cada
  una con su certificado (#44).
- `deploy/docker-compose/` publica la web siempre hacia toda la red. Una instalación
  0.1.x sin túnel que se actualiza pasa a publicar el puerto 3000 (#44).
- El simulador de la consola ya no tiene tope de equipos a la vez (#44).
- `AGENTS.md` y `CONTRIBUTING.md` describen la plataforma como es: se instala con
  `deploy/`, se trabaja con los scripts de pnpm y la CI corre los checks que se piden.
  Se quitan las reglas que no hacían falta (ADR-0007, #50).
- La web usa el icono oficial de la plataforma, el marcador con su órbita: en la pestaña
  del navegador, en el logo de todas las pantallas y al guardarla en la pantalla de
  inicio de un iPhone (#46).
- La sección de versión de la consola dice menos: la frase bajo su título queda en
  «Versión actual, última disponible y novedades.» y la tarjeta ya no muestra con qué
  repositorio se compara ni cuándo se consultó (#48).

### Eliminado

- Las variables `WEB_BIND`, `CADDY_SITES`, `DEVICE_GATEWAY_HOST`, `DEVICE_GATEWAY_IP`,
  `TRUSTED_ORIGINS` y `SIMULATOR_MAX_DEVICES`. Quien las tenga en su `.env` puede
  borrarlas: ya no se leen (ADR-0006, #44).

## [0.2.0] - 2026-11-25

### Añadido

- `deploy/cloudflare/`: instalar con Docker Compose y un túnel de Cloudflare es una
  forma propia, con su compose (ADR-0005, #36).
- `deploy/caddy/`: instalar con Docker Compose y Caddy, que pone el dominio con HTTPS y
  consigue el certificado solo. `CADDY_SITES` suma otros nombres, como `api.`. Se
  actualiza desde la consola y cada release adjunta `docker-compose.caddy.yml` (#38).
- `deploy/coolify/`: instalar en Coolify, que genera los secretos y pone el dominio.
  Solo pide `OPENGPS_VERSION` (#38).
- `TRUSTED_ORIGINS` y `SIMULATOR_MAX_DEVICES` se pueden fijar en una instalación: los
  cinco compose se las pasan a la plataforma (#40).

### Cambiado

- `deploy/docker-compose/` publica la web en un puerto del servidor (`WEB_PORT`, 3000;
  `WEB_BIND`) y ya no trae el túnel de Cloudflare como perfil opcional:
  `COMPOSE_PROFILES` deja de usarse (#36).
- El ayudante conserva la forma de instalar al actualizar: cada compose lleva su marca
  y la imagen del ayudante trae el de cada forma. Una instalación 0.1.x queda sola en
  la suya: `cloudflare` si usaba el túnel, y si no `docker-compose` con
  `WEB_BIND=127.0.0.1` (#36).
- Cada release adjunta también `docker-compose.cloudflare.yml`.
- `deploy/docker-compose/build.yml` pasa a `deploy/build.yml` y sirve para cualquier
  forma.
- `deploy/.env.example` queda ordenado por forma de instalar, y la CI comprueba con
  `.github/scripts/env-check.sh` que explica las variables que leen los compose, y
  ninguna otra (#40).

## [0.1.2] - 2026-11-25

### Cambiado

- La confirmación de «Actualizar a X.Y.Z» dice solo que la plataforma podría estar
  fuera de servicio unos segundos y que se restablecerá sola (#32).
- Después de actualizar desde la consola, Actualizaciones muestra un solo mensaje, «La
  plataforma se actualizó a la versión X.Y.Z», durante una hora, en lugar de ese más
  «Esta instalación tiene la última versión» para siempre. Un fallo se muestra mientras
  esa versión siga siendo la que se ofrece (#32).

## [0.1.1] - 2026-11-25

### Cambiado

- La confirmación de «Actualizar a X.Y.Z» usa el botón principal en lugar del rojo de
  las acciones que borran: instalar una versión no borra nada y vuelve atrás sola si
  falla (#30).

## [0.1.0] - 2026-11-25

### Añadido

- Forma de trabajo del proyecto en `AGENTS.md` y `CLAUDE.md`.
- Gobernanza del repositorio: licencia Apache-2.0 (ADR-0001), `README.md`,
  `CONTRIBUTING.md`, `SECURITY.md`, `CODEOWNERS`, plantillas de issues y de PR,
  `.gitignore` y `.editorconfig` (#1).
- Archivo `NOTICE` con la atribución del proyecto (#3).
- La plataforma: núcleo (mapa en vivo, historial, alertas, avisos, reportes, cuentas y
  administración), nueve módulos opcionales, simulador de equipos e instalación con
  Docker Compose o Dokploy, importada del repositorio donde se construyó (ADR-0002).
- CI en GitHub Actions para cada PR y cada cambio en `main`: estilo, tipos,
  compilación, auditoría de dependencias, pruebas contra PostgreSQL con TimescaleDB,
  construcción de las imágenes de Docker y escaneo de secretos (#9).
- La plataforma conoce su versión: la de su release cuando la imagen se arma para
  publicarla, o la del repositorio con `-dev` cuando se construye desde el código. La
  devuelven `GET /api/config` y `GET /api/health`, y la web la muestra en lugar de
  «x.x.x» (ADR-0003, #12).
- Flujo `Release`: cuando `main` trae una versión nueva con su sección en este archivo,
  publica las imágenes para amd64 y arm64 en `ghcr.io/afigueroahn/` y después crea el
  tag y la release de GitHub (#14).
- Aviso de versión nueva para el dueño de la plataforma: el servidor compara la
  versión instalada con la última release de `UPDATE_REPOSITORY`, como mucho una vez
  por hora, y el dueño ve «Versión nueva» en el menú de su cuenta y al pie de
  Administración. La sección Sistema → Actualizaciones muestra las dos versiones, las
  notas de la nueva y cómo instalarla (#20).
- El ayudante instala versiones nuevas cuando se le piden: descarga sus imágenes, toma
  el `docker-compose.yml` de la versión nueva, la levanta y vuelve a la anterior si no
  responde, o restaura la copia sacada antes si ni esa arranca. Una prueba de punta a
  punta lo comprueba con Docker en la CI (ADR-0004, #22).
- Botón «Actualizar a X.Y.Z» en Sistema → Actualizaciones: hace antes una copia de todo
  («Antes de actualizar»), deja el pedido al ayudante y muestra en qué va; la página se
  recarga sola con la versión nueva, o dice por qué no se instaló. Con Dokploy muestra
  los pasos a mano (#24).

### Cambiado

- La instalación descarga las imágenes publicadas en lugar de construirlas: los
  compose usan `ghcr.io/afigueroahn/` con el tag de `OPENGPS_VERSION`, una variable
  obligatoria nueva que `generate-env.sh` pone sola. Cada release adjunta los archivos
  para instalar sin el código, y `deploy/docker-compose/build.yml` construye desde el
  código. La guía explica cómo pasar una instalación hecha con git a imágenes (#18).
- El ayudante `restorer` pasa a llamarse `helper`, con `deploy/helper.sh` y
  `deploy/helper.Dockerfile`, porque además de restaurar va a actualizar la
  plataforma. Su señal de vida es `helper.alive`. Al actualizar una instalación con
  Docker Compose, `--remove-orphans` quita el servicio viejo (#16).
- El menú de Administración ya no muestra «Gestión GPS» bajo el logo, y a su pie
  queda solo la versión, sin los datos de la persona.
- El §7 de `AGENTS.md` exige que las dependencias nuevas tengan licencia compatible con
  Apache-2.0 (#3).
- El §10 de `AGENTS.md` lista `NOTICE` en la estructura del repositorio (#5).

### Corregido

- El flujo `Release` unía bajo el tag de `opengps` también los digests de
  `opengps-postgres` y `opengps-helper`, y fallaba al publicar (#28).
