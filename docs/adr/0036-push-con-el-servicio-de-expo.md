# ADR-0036: Las notificaciones push van por el servicio de Expo

- **Estado:** Aceptada
- **Fecha:** 2026-12-01
- **Decide:** Angel Figueroa (@afigueroahn)

## Contexto

El canal «Push» está en la consola y viene encendido, pero no envía nada: el servidor responde que
todavía no hay a dónde (`pushNotYet`), y la app no puede recibir avisos (#265).

La app oficial (`dev.opengps.app`, ADR-0018) se conecta a `app.opengps.dev` o a cualquier
instalación propia. Para llegar a un iPhone hay que pasar por Apple (APNs), y para Android, por
Google (FCM). Los dos piden claves de quien publica la app, y esas claves no se pueden repartir a
cada instalación. Las apps se compilan y se firman en la Mac del proyecto, sin EAS Build (ADR-0030).

## Opciones consideradas

- **El servicio push de Expo.** Las claves de Apple y de Firebase se suben a Expo una sola vez, y
  cualquier instalación envía con una llamada HTTPS y el token del teléfono, sin claves propias. En
  contra: Expo ve el texto de cada aviso, como Apple y Google, y si Expo falla no llegan los push.
- **Un relé propio**, como `push.opengps.dev`, que guarda las claves y pasa cada aviso a Apple o a
  Google. Da más control, pero es un servicio nuevo que hay que construir, alojar y proteger.
- **Directo a Apple y a Google desde cada servidor.** Sin intermediarios, pero las claves de la app
  vivirían en cada servidor, así que solo `app.opengps.dev`, o una app compilada por cada operador,
  tendría push.

## Decisión

- **El servicio push de Expo.**
  - La app pide un token de Expo con el `projectId` de un proyecto en Expo (cuenta gratuita), que va
    en `app.json` (`extra.eas.projectId`). El proyecto en Expo no cambia cómo se compila la app: sigue
    en la Mac, sin EAS Build (ADR-0030).
  - El servidor envía a la API de Expo por HTTPS, sin un SDK ni una dependencia nueva.
- **Dependencia nueva en la app:** `expo-notifications` (MIT, de Expo, en la misma SDK 55 que el
  resto, ADR-0015). Pide el permiso, entrega el token y abre lo que avisa al tocarlo.
- **Las claves quedan fuera del repositorio.**
  - La clave de APNs (`.p8`) y la cuenta de servicio de FCM se suben a Expo, una sola vez.
  - El `google-services.json` de Firebase, que la app de Android necesita al compilar, se lee de
    una ruta fuera del repositorio, como la clave de subida (ADR-0030). Lleva una clave de Google
    que el escaneo de secretos del CI marca. Sin ese archivo, la app compila sin push en Android.
- **Sin token de acceso de Expo:** la seguridad adicional de Expo queda apagada, para que cualquier
  instalación pueda enviar a la app oficial. Por eso los tokens de los teléfonos son datos
  reservados: los guarda la plataforma y nunca vuelven en una respuesta de la API.
- **Cada teléfono se registra en la plataforma a la que entró:**
  - al iniciar sesión, y cuando su token cambia;
  - se borra al cerrar sesión, al eliminar la cuenta, y cuando Expo responde que ya no sirve.
- **A quién llega:** el canal push manda a los teléfonos de las personas del aviso, con las mismas
  reglas que los demás canales: solo lo de vehículos que pueden ver, y en su idioma.
- **Qué lleva:** el título y el texto del aviso, como los demás canales, y los datos para abrir lo
  que avisa. La plataforma lee los recibos de Expo y anota en la bitácora cómo terminó cada envío.
- **Privacidad:** la política de privacidad nombra a Expo, a Apple y a Google como encargados que
  reciben el texto de los avisos y el token del teléfono.

## Consecuencias

- Angel crea, una sola vez:
  - el proyecto en Expo;
  - el proyecto en Firebase, con la app de Android;
  - la clave de APNs en Apple.

  Después sube a Expo la clave de APNs y la cuenta de servicio de FCM. Nada de eso entra al
  repositorio.
- Las apps salen en una versión nueva en las tiendas. Las que ya están instaladas siguen sin push
  hasta que se actualizan.
- La API suma rutas para registrar y quitar teléfonos. No rompe el contrato: `apiVersion` sigue en 3.
- Si el servicio de Expo falla, no llegan los push; el correo, los SMS y el canal personalizado
  siguen igual.
- Más adelante se pueden mandar avisos que digan menos sin cambiar de servicio.
- Se implementa en un issue para el servidor y otro para la app, cada uno con su documentación.
