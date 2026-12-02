# Los canales de aviso

Los canales son las vías por las que la plataforma avisa: el correo, los SMS por Twilio, un sistema propio (personalizado) y la app. Se conectan una vez, en «Administración», grupo «Sistema», «Canales de aviso», y los usan todas las cuentas en [sus avisos](../using/notifications.md) y la plataforma en [los avisos del sistema](./system-notifications.md).

Cada canal se enciende o se apaga. Apagado, las cuentas no pueden usarlo. Las claves se guardan cifradas y no vuelven a mostrarse: déjalas vacías para conservar las que ya están. «Enviar prueba» manda un mensaje al destino que escribas.

## Correo

Por el correo salen las confirmaciones de cuenta, las invitaciones, los cambios de contraseña, las alertas y los informes. Mientras no tenga servidor, la plataforma no envía correos.

- **Servidor y puerto:** los da tu proveedor de correo. Lo habitual es el puerto 587 con STARTTLS.
- **Cifrado:** STARTTLS, SSL o ninguno.
- **Usuario y clave.**
- **Remitente:** quién aparece como autor, como `OpenGPS <no-reply@tu-dominio.com>`. El dominio tiene que estar autorizado en tu proveedor, y conviene que tenga SPF y DKIM, o los mensajes caen en no deseado.

«Restablecer» deja de usar el servidor y borra sus datos y su clave.

El tope de correos de alerta de cada cuenta está en [Los ajustes](./settings.md#avisos-de-operacion).

### Plantillas de correo

Puedes cambiar las palabras de cada correo que escribe la plataforma, en cada idioma: el asunto, el título, el texto y el botón. Lo que no cambies sale como viene. Las variables, como el nombre de la plataforma o el de quien invita, las rellena la plataforma al enviar, y la vista previa muestra cómo queda. «Volver al original» recupera el texto de fábrica.

Las plantillas son: confirmación de correo, cambio de contraseña, contraseña cambiada, cuenta ya existente, invitación a una cuenta, botón de pánico, botón de pánico sin atender, informe programado y correo de prueba.

## SMS por Twilio

- **Cuenta:** el «Account SID» de Twilio, y su clave.
- **Remitente:** el número de Twilio que envía, con su código de país, o el identificador de un servicio de mensajería, que empieza por MG.
- **Tope mensual por cuenta:** cuántos SMS puede enviar cada cuenta al mes. De fábrica son 500; vacío es sin tope. Lo que pasa del tope no se envía y queda en la bitácora de la cuenta.

## Personalizado

Llama a otro sistema, como una pasarela de SMS o de WhatsApp. Tú escribes el método, la dirección, las cabeceras y el cuerpo, con variables que llena cada aviso:

| Variable | Qué lleva |
| --- | --- |
| `type` | Qué pasó, como dato: `speeding`, `sos`, `backup_failed`, `test` |
| `event` | Qué pasó, en palabras: «Exceso de velocidad» |
| `title`, `body`, `message` | La primera línea, el detalle, y los dos en una sola línea para un SMS o un chat |
| `vehicle`, `time`, `latitude`, `longitude`, `speed` | El vehículo, cuándo pasó (ISO 8601), dónde y a qué velocidad |
| `link`, `app` | El enlace a la plataforma y su nombre |
| `name`, `email`, `phone`, `phone_digits`, `language` | De quien recibe el aviso: su nombre, su correo, su teléfono con código de país o solo con los dígitos, y su idioma |

- Si usas alguna variable de quien recibe el aviso, se envía un mensaje por cada persona del aviso; si no, uno solo para todos.
- Las variables van en la ruta o en los parámetros de la dirección, no en el servidor. También sirven en el valor de las cabeceras.
- Sin cuerpo, se envían todas las variables como JSON.

## Push

Las notificaciones en la app móvil. El canal viene encendido y no hay nada que conectar: la plataforma entrega cada aviso al servicio de notificaciones de Expo, que lo pasa a Apple o a Google, y ellos al teléfono.

- Llega a cada teléfono donde la persona entró a la app y permitió los avisos. Si entró en dos teléfonos, llega a los dos.
- Un aviso para un grupo sale junto: un solo mensaje por idioma con todos sus teléfonos, en envíos de hasta 100 teléfonos. Cada teléfono tiene su línea en la bitácora y sus propios reintentos.
- Al cerrar sesión en la app, o si se cierra desde otro lado, ese teléfono deja de recibir.
- Si Apple o Google dicen que la app ya no está en un teléfono, la plataforma lo olvida sola.
- El mensaje lleva el vehículo y qué pasó. Expo, Apple y Google lo ven al entregarlo.
- Este canal no se prueba desde aquí: se prueba desde un aviso de una cuenta, con «Probar».

## Lo que se envió

Los últimos mensajes de la plataforma, a dónde fue cada uno y cómo terminó, están en [Registros y métricas](./simulator.md#registros-y-metricas). Los de cada cuenta, en la bitácora de sus avisos.
