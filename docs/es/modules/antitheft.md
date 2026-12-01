# Antirrobo y comandos

Este módulo ayuda a proteger los vehículos y a recuperarlos: bloquea el arranque a distancia, tiene un modo para cuando roban un vehículo y lleva los incidentes de seguridad.

Lo activa para tu cuenta quien opera la plataforma. Con el módulo activo, el panel de cada vehículo suma su tarjeta de seguridad, y la lista suma «Incidentes».

## Bloquear el arranque

Hace falta un equipo GPS que admita el bloqueo a distancia. Cuando el equipo reporta, el panel dice si lo admite.

1. En el panel del vehículo, toca «Bloquear el arranque».
2. La página muestra la velocidad del vehículo y su última posición.
3. Escribe BLOQUEAR para confirmar, y toca «Bloquear».

Para que sea seguro:

- La orden solo sale con el vehículo a menos de 10 km/h y con una posición de hace menos de 90 segundos. Nunca se corta el motor de un vehículo en marcha.
- Si ahora no es seguro, la orden queda en espera y sale sola en cuanto el vehículo baje de 10 km/h. Si en 30 minutos no ocurre, se cancela. «Cancelar la orden» la retira antes.
- Queda anotado quién dio la orden y cuándo.

Para devolverle el arranque, toca «Desbloquear el arranque» y escribe DESBLOQUEAR.

El panel dice cómo terminó cada orden: si el equipo confirmó que la aplicó, si salió pero el equipo no informa si la aplicó, o si no se completó.

Envían órdenes el dueño de la cuenta, los administradores y los roles propios que tengan ese permiso. Los operadores no.

## Modo recuperación

Si robaron un vehículo, activa el modo recuperación en su panel:

- El equipo reporta cada 10 segundos, si admite cambiar su ritmo de reporte.
- Se crea un enlace para autoridades, que muestra en vivo dónde está el vehículo, sin necesidad de cuenta. Entrégalo a la policía o a quien vaya a recuperarlo. Cópialo en ese momento: por seguridad no se vuelve a mostrar.
- El enlace vale 72 horas, o hasta que apagues el modo.
- Se abre un incidente para el vehículo.

Al apagarlo, el enlace deja de funcionar y el equipo vuelve a reportar cada 30 segundos. Lo activan y lo apagan quienes pueden enviar órdenes.

## Incidentes

Un incidente reúne todo lo que pasa con un vehículo en un caso de seguridad. Ábrelos desde la lista, en «Incidentes», que muestra cuántos hay sin atender.

Se abren solos con:

- el botón de pánico, una manipulación del equipo GPS o un posible inhibidor de señal, que son prioritarios;
- un remolque, la desconexión de la batería o un vehículo estacionado que se mueve.

Con «Reportar» abres uno para lo que el equipo GPS no avisa solo: un robo que te cuentan por teléfono, un choque, una retención.

Un vehículo tiene un solo incidente abierto a la vez: lo que pase después se suma a su línea de tiempo.

- **Atender:** «Atender» lo toma, y queda dicho quién lo atiende.
- **Línea de tiempo:** las alarmas, las órdenes, las notas y las evidencias, en orden. «Agregar una nota» cuenta qué se hizo, y «Adjuntar evidencia» sube fotos (JPG, PNG, WebP) o un PDF de hasta 8 MB, como la denuncia.
- **Cerrar:** «Cerrar incidente» pide cómo terminó (vehículo recuperado, falsa alarma, resuelto u otro) y una nota opcional. Un incidente cerrado ya no admite notas ni evidencias.

Cuando alguien pulsa el botón de pánico, el dueño y los administradores de la cuenta reciben un correo en el momento. Si sigue sin atender, vuelven a recibirlo a los 5 y a los 15 minutos.

Atienden y cierran incidentes el dueño de la cuenta, los administradores, los operadores y los roles propios que tengan ese permiso.
