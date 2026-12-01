# Mudar una instalación

Para llevar a un servidor nuevo una plataforma que ya funciona, con sus cuentas, vehículos e historial:

1. **En el servidor de siempre**, haz una copia desde la consola («Hacer una copia ahora») y descarga sus tres archivos. Con el almacenamiento externo, quedan también en el bucket.
2. **Copia el `AUTH_SECRET`** del `.env` del servidor de siempre (`/opt/opengps/.env`) (en Dokploy, de la pestaña *Environment*). Así las claves guardadas en la consola se siguen leyendo y, si el dominio es el mismo, las sesiones abiertas siguen valiendo. Pásalo de servidor a servidor por SSH; nunca por correo ni por chat.
3. **En el servidor nuevo**, instala desde cero con [esta guía](./before.md). Antes del primer `up`, cambia en su `.env` el `AUTH_SECRET` generado por el del servidor de siempre.
4. **Crea la primera cuenta** en cuanto la web abra, aunque sea provisional: desaparece al restaurar.
5. **Restaura la copia.** Con el almacenamiento externo, desde la consola del servidor nuevo: en Almacenamiento, escribe los datos del mismo bucket y la misma carpeta; en Copias de seguridad, pulsa «Buscar en el almacenamiento» y luego «Restaurar» en la copia. Si tienes sus tres archivos en tu computadora, sigue [Restaurar una copia a mano](./backups.md#a-mano).
6. **Mueve el tráfico.** Con el túnel: quita los nombres públicos del túnel del servidor de siempre y agrégalos al del nuevo. Con otro proxy: cambia los registros del dominio y de `api` a la IP nueva. En los dos casos, cambia `gw` a la IP nueva: los equipos configurados con `gw.tu-dominio.com` llegan solos al servidor nuevo en cuanto el cambio se propaga; los configurados con la IP antigua hay que cambiarlos uno por uno.
7. Si además cambia el dominio, actualiza `PUBLIC_URL` y la dirección de regreso en cada aplicación de inicio de sesión (Google, GitHub…). Los enlaces ya enviados con el dominio anterior dejan de abrir.
8. Deja encendido el servidor de siempre un par de días, por si hay que volver, y después apágalo.
