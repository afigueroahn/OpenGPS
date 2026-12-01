# Almacenamiento, copias y actualizaciones

Tres pantallas cuidan la instalación: el almacenamiento externo, las copias de seguridad y las actualizaciones. Están en «Administración», en el grupo «Sistema».

## Almacenamiento externo

Un espacio fuera del servidor, compatible con S3, donde la plataforma guarda archivos. Hoy lo usan las copias de seguridad: si el servidor se pierde, las copias siguen ahí. Conviene tenerlo antes de abrir la plataforma al público.

- **Proveedor:** Amazon S3, Cloudflare R2, DigitalOcean Spaces, Hetzner, Google Cloud Storage y muchos más. Si el tuyo no está, elige «Cualquier otro compatible con S3».
- **Clave de acceso y clave secreta.** La secreta se guarda cifrada.
- **Bucket:** tiene que existir ya, y la clave necesita permiso para leer, escribir y borrar en él.
- **Región**, que puede quedar vacía si el proveedor no usa regiones, y **dirección del servicio**, la del servicio S3 con `https`, no la de su panel. Con Amazon puede quedar vacía.
- **Carpeta:** dentro del bucket, dónde guarda la plataforma lo suyo.
- **Argumentos adicionales**, opcionales: los archivos los mueve rclone, y aquí van los argumentos que se le pasan, uno por línea.

«Probar la conexión» escribe, lee y borra un archivo de prueba con lo que hay escrito. «Restablecer» apaga el almacenamiento y borra sus datos, sin tocar lo que ya está guardado allí.

## Copias de seguridad

Cada copia lleva la base de la plataforma, la del receptor de equipos y los archivos que suben los usuarios.

- **Hacer copias solas:** encendido de fábrica.
- **Frecuencia:** un horario como expresión cron, en UTC. De fábrica, una copia diaria a las 00:00 UTC. La pantalla muestra las próximas en tu hora.
- **Retención:** cuánto se conservan las copias programadas, de 3 a 90 días; de fábrica, 7. Las que se hacen a pedido nunca se borran solas.
- **Enviar también al almacenamiento externo,** si está configurado.

La lista muestra cada copia con su tipo (programada, a pedido, antes de restaurar, antes de actualizar o encontrada en el almacenamiento) y dónde está: en el servidor, en el almacenamiento externo o en los dos. Cada una se puede descargar, restaurar o eliminar. «Hacer una copia ahora» hace una en el momento, y «Buscar en el almacenamiento» trae a la lista las copias del bucket que no salen, como las de otro servidor.

Cómo se restaura, desde aquí o a mano, está en [Copias y restaurar](../install/backups.md).

## Actualizaciones

La pantalla muestra la versión instalada, la última publicada y las notas de sus cambios. La plataforma consulta sola las releases del repositorio de la variable `UPDATE_REPOSITORY` (ver [Las variables](../install/variables.md)), y «Buscar ahora» consulta en el momento. Si GitHub no responde, lo vuelve a intentar sola.

Cuando hay una versión nueva:

- con Docker Compose, «Actualizar a X.Y.Z» la instala desde aquí;
- con Dokploy o Coolify, se instala volviendo a desplegar;
- si la plataforma se construyó desde el código, se actualiza con `git pull` y volviendo a construir.

Los pasos, y qué hace la plataforma si la versión nueva no arranca, están en [Actualizar](../install/update.md).
