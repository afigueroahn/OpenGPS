# La app para iPhone y Android

La app de OpenGPS lleva tus vehículos al teléfono: el mapa en vivo, el historial, las alertas y lo que hace falta en la calle, como bloquear el arranque o atender un incidente.

## Descargarla

- **Android:** está en [Google Play](https://play.google.com/store/apps/details?id=dev.opengps.app).
- **iPhone:** llegará a la App Store.

La app es para teléfonos; en el iPad no está disponible.

## Conectarla a tu plataforma

La app sirve con `app.opengps.dev` y con cualquier instalación propia. Al abrirla, pregunta dónde está tu plataforma: escribe la dirección con la que entras en la web, como `app.opengps.dev`, y toca «Continuar». La app comprueba que en esa dirección haya una plataforma OpenGPS con una versión compatible.

Para cambiar de plataforma, toca «Cambiar de plataforma» en la entrada o en «Cuenta».

## Entrar

- **Con tu correo y tu contraseña.** «Olvidé mi contraseña» te envía un enlace para crear otra.
- **Con una passkey:** «Entrar con passkey», con Face ID, la huella o el bloqueo de pantalla.
- **Con otro servicio,** si la plataforma lo tiene, como Google, GitHub, Facebook o Apple. La app abre el navegador del teléfono para entrar, y vuelve sola.

Si todavía no tienes cuenta, la creas desde la app, igual que [en la web](../getting-started/create-account.md).

## Las pestañas

- **Mapa:** tus vehículos en vivo, del color de su estado. «Ver todos» los encuadra a todos.
- **Vehículos:** la lista, que se busca por nombre o placa y se filtra por estado y por grupo. El botón + agrega un GPS con [los mismos pasos que en la web](../getting-started/first-gps.md), para quien puede administrar los vehículos.
- **Alertas:** los eventos de tus vehículos, todos o solo los avisos, del más nuevo al más viejo.
- **Incidentes:** si la cuenta tiene [Antirrobo y comandos](../modules/antitheft.md). Puedes atender, agregar notas y fotos, cerrar o reportar un incidente.
- **Cuenta:** tus datos y preferencias (abajo).

## Un vehículo

Toca un vehículo para ver lo mismo que su panel en la web: la velocidad, el último reporte y la dirección aproximada, el motor, las baterías, la señal y el recorrido de la última hora. Desde ahí:

- abres [el historial](../using/history.md), con sus viajes, sus paradas y el reproductor;
- [compartes la ubicación](../using/share-location.md): «Crear y enviar enlace» lo manda por WhatsApp, correo u otra app del teléfono;
- activas el [modo estacionado](../using/live-map.md#modo-estacionado);
- ves sus últimos eventos;
- cambias su nombre y su grupo, o le quitas el GPS.

Si la cuenta tiene módulos, aparecen sus tarjetas: el bloqueo del arranque y el modo recuperación, el conductor, el combustible y el diagnóstico del motor.

## Lo que se hace desde la web

La app no tiene todo lo de la web. Desde la web se hacen, por ejemplo:

- las geocercas y las alertas;
- los avisos por correo, SMS u otros sistemas;
- exportar o comparar el historial;
- configurar el tanque de combustible y dar de alta conductores;
- las páginas de Flota, Mantenimiento, Reportes, Rutas e Integraciones;
- la administración de la cuenta y de la plataforma.

## Los avisos en el teléfono

La app recibe [los avisos](../using/notifications.md) del canal Push, aunque esté cerrada. Después de entrar, la app explica para qué son y pregunta si los quieres; si dices que no, sigue igual y los activas después en «Cuenta» → «Avisos en este teléfono».

- Te llegan los avisos de tu cuenta que te incluyan con el canal Push, en tu idioma.
- Al tocar uno, la app abre el vehículo del que avisa; un aviso de prueba abre «Alertas».
- Con la app abierta, el aviso aparece igual que con la app cerrada.
- En Android llegan en el canal «Alertas», que puedes ajustar en los ajustes del teléfono.
- Al cerrar sesión o cambiar de plataforma, el teléfono deja de recibirlos. Para apagarlos sin salir, usa los ajustes del teléfono.

Para enviarlos, tu plataforma tiene que tener una versión posterior a la 0.17.0.

## Cuenta

- **Tus datos:** tu nombre, tu foto y tu teléfono para SMS, con su código de país, para recibir por SMS los avisos que te incluyan.
- **Contraseña y passkeys:** cambiar tu contraseña, o crear y borrar passkeys.
- **Cuentas:** si te invitaron a otras, cambias entre ellas.
- **Preferencias:** el idioma (español o inglés) y el tema: claro, oscuro o el del teléfono.
- **Avisos:** si este teléfono recibe los avisos push, y activarlos.
- **Plataforma:** su dirección y su versión, y los términos de uso y la privacidad.
- **Cerrar sesión** o **eliminar tu cuenta.** Eliminarla borra las cuentas de las que eres dueño, con sus vehículos y su historial, y no se puede deshacer.
