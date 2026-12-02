# Los avisos

[Las alertas](./alerts.md) y [las geocercas](./geofences.md) avisan en la plataforma. Para que también llegue un mensaje fuera de ella, por correo, por SMS o a otro sistema, la cuenta crea avisos. Mientras no haya ninguno, nadie recibe mensajes.

Los avisos están en «Administración», en el menú de tu cuenta, y luego en «Notificaciones». Los manejan el dueño de la cuenta, los administradores y los roles propios que tengan ese permiso.

## Crear un aviso

Si todavía no hay ninguno, «Avisar por correo a todos de todas las alertas» crea uno listo. Si no, toca «Nuevo aviso»:

1. **Nombre:** para reconocerlo, como «Correo al jefe de flota».
2. **Por qué canal:**
   - **Correo:** al correo de cada persona.
   - **Twilio:** un SMS al teléfono que cada persona tenga en su perfil.
   - **Personalizado:** a otro sistema conectado a la plataforma.
   - **Push:** a cada teléfono donde la persona entró a la [app móvil](../apps/mobile-app.md) y permitió los avisos.
3. **A quién:** a todos los de la cuenta, a ciertos roles o a ciertas personas. Con correo y SMS, también a direcciones escritas a mano, una por línea, hasta 20. Esas direcciones reciben todo lo que abarca el aviso, y solo las cambia quien ve toda la cuenta.
4. **De qué:** todas las alertas, solo ciertos tipos, o solo lo que avisen ciertas alertas.
5. **De qué vehículos:** todos, ciertos grupos o ciertos vehículos.
6. Toca «Guardar».

Una cuenta puede tener hasta 50 avisos. El interruptor de cada uno lo apaga sin borrarlo.

## Qué llega

- Solo los avisos, no las anotaciones: entrar a una zona prohibida llega; entrar a una zona de paso, no.
- Cada persona recibe solo lo que trata de vehículos que puede ver.
- Si dos avisos le llegan a la misma persona por el mismo canal, se le avisa una sola vez.
- El mensaje dice el vehículo, qué pasó y cuándo, en el idioma de cada persona. La hora va en la zona horaria de quien creó el aviso.

## Probarlo y ver los envíos

- «Probar» envía un mensaje de prueba a todos los que nombra el aviso, y muestra cómo salió cada uno.
- La «Bitácora de envíos» muestra los últimos mensajes: a dónde fue cada uno y cómo terminó. Lo que no sale se reintenta varias veces, cada vez con más espera.

## Enviar un mensaje

Para avisar algo que no sale de una alerta, como «Mañana no se usa el camión 3» o «Reunión de choferes a las 8», escribe un mensaje y envíalo en el momento. Está en «Administración» y luego en «Mensajes». Lo envían el dueño de la cuenta, los administradores y los roles propios que tengan ese permiso. La app móvil no envía mensajes.

1. **Título y texto:** hasta 120 y 500 caracteres, lo que cabe en un push. Salen tal cual los escribes, sin traducir; lo que agrega la plataforma, como el botón del correo, va en el idioma de cada persona.
2. **Por qué canales:** uno o más de los que estén conectados. Cada canal llega a quien tiene cómo recibirlo: su correo, el teléfono de su perfil, los teléfonos donde entró a la app móvil o el sistema del canal Personalizado. Por SMS, el título y el texto van juntos y se cortan a 320 caracteres.
3. **A quién:** a todos los de la cuenta, a ciertos roles o a ciertas personas. Solo a personas de la cuenta con su correo confirmado y que no estén desactivadas; no se escriben direcciones a mano.
4. Toca «Enviar».

Antes de enviar, la plataforma revisa todos los canales marcados. Si alguno está apagado, no tiene a quién llegar o pasaría su tope, no sale nada, y el error dice qué canal y por qué.

El mensaje no queda guardado en la plataforma. Al enviarlo, «Mensajes» muestra cómo salió cada envío, como «Probar»; después, cada envío está en la «Bitácora de envíos», y la actividad de la cuenta anota quién lo mandó, el título, los canales y a cuántos destinos.

## Los canales

Los canales los conecta una vez quien opera la plataforma, en «Canales de aviso», y los usan todas las cuentas. Si un canal está apagado, el aviso lo dice y no envía nada hasta que se vuelva a encender o elijas otro.

Para cuidar el servicio, cada cuenta tiene topes que fija quien opera la plataforma. De fábrica son:

- **Correo:** 40 correos por hora.
- **SMS:** 500 mensajes al mes. El aviso muestra cuántos van en el mes.

Al llegar al tope, los mensajes de ese canal dejan de salir hasta que pase la hora o empiece el mes siguiente.
