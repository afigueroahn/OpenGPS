# Los avisos del sistema

Los avisos del sistema le cuentan a quien opera la plataforma lo que le pasa a ella: una copia que falla, un disco que se llena o un canal que deja de entregar. Están en «Administración», grupo «Sistema», «Avisos del sistema».

Mientras no haya ninguno, una copia que falla, el disco que se llena, las posiciones que dejan de llegar y un canal que falla van al correo de avisos de [Los ajustes](./settings.md#avisos-de-operacion). Con avisos del sistema creados, mandan ellos.

## Crear un aviso

Cada aviso es un destino y las cosas de las que quiere enterarse:

1. **Nombre:** para reconocerlo, como «Guardia por correo».
2. **Canal:** correo, SMS o personalizado, de [los canales de aviso](./channels.md).
3. **A dónde:** un correo o un teléfono. En personalizado es opcional, y llena las variables de quien recibe el aviso.
4. **De qué avisa:**

| Cosa | Cuándo avisa |
| --- | --- |
| Una copia de seguridad terminó bien | Al terminar bien cada copia. |
| Una copia de seguridad falló | Cuando una copia no se pudo hacer, o no se pudo subir al almacenamiento externo. |
| Terminó una restauración | Al volver la plataforma después de restaurar una copia. |
| El disco del servidor se está llenando | Cuando el disco pasa del aviso de disco de los ajustes, 70 % de fábrica. Como mucho, una vez al día. |
| Dejaron de llegar posiciones de los GPS | Cuando la lectura de posiciones lleva 10 minutos fallando: los vehículos dejan de moverse en todos los mapas. Avisa una vez, y otra solo después de recuperarse. |
| Un canal de aviso está fallando | Cuando un canal falla 3 veces en una hora al entregar los mensajes de las cuentas. Como mucho, una vez al día por canal. |
| Se creó una cuenta nueva | Cada vez que alguien crea una cuenta. |

Una plataforma puede tener hasta 20 avisos del sistema. Cada uno se enciende o se apaga, muestra cómo salió su último mensaje, y «Probar» envía uno de prueba.
