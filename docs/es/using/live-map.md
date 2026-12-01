# El mapa en vivo

Al entrar ves el mapa con tus vehículos y, a un lado, su lista. Las posiciones llegan solas, sin recargar la página.

## Los vehículos en el mapa

- Cada vehículo es un punto del color de su estado, con su nombre y una flecha hacia donde va.
- Al alejar el mapa, los vehículos cercanos se juntan en un círculo con cuántos son. Tócalo para acercarte.
- En la cabecera de la lista, «En vivo» dice que las posiciones están llegando. Si dice «Reconectando», se perdió la conexión con el servidor, y la página vuelve a intentarlo sola.

## Los estados

| Estado | Color | Cuándo |
| --- | --- | --- |
| En movimiento | verde | Va a 3 km/h o más, o el equipo dice que se mueve. |
| Ralentí | ámbar | Tiene el motor encendido y no se mueve. |
| Detenido | azul | Tiene el motor apagado y no se mueve. |
| Sin conexión | gris | No reporta hace más de 5 minutos si se movía o tenía el motor encendido, o hace más de 2 horas si estaba detenido. |
| Esperando señal | violeta | Se agregó y todavía no envía su primer reporte. |
| Sin GPS | gris | No tiene un equipo conectado. |

Con el motor apagado, muchos equipos reportan pocas veces: por eso un vehículo detenido tarda más en pasar a «Sin conexión».

## La lista

- Arriba dice cuántos vehículos hay y cuántos están en movimiento.
- Busca por nombre o por placa.
- Filtra por grupo y por estado. El mapa muestra los mismos vehículos que la lista, y «Quitar filtros» vuelve a mostrarlos todos.

## El panel de un vehículo

Toca un vehículo en el mapa o en la lista. El mapa lo sigue mientras se mueve y dibuja su recorrido de la última hora. Si mueves el mapa con la mano, deja de seguirlo; tócalo otra vez para volver a seguirlo.

El panel muestra lo que el equipo reporta:

- la velocidad;
- el último reporte, y la dirección aproximada («Cerca de»);
- el rumbo;
- el motor, encendido o apagado. Si el equipo no lo reporta, se estima por el voltaje, y el panel lo dice;
- cuándo se tomó la posición;
- la batería del vehículo y la del equipo;
- los satélites GPS y la señal celular;
- las coordenadas.

Desde el panel abres [el historial](./history.md) y [compartes la ubicación](./share-location.md). Si la cuenta tiene módulos, como seguridad, conductores, combustible o diagnóstico, el panel suma sus tarjetas.

## Modo estacionado

Con el modo estacionado, la plataforma te avisa si el vehículo se mueve de donde está. Lo activa en el panel quien puede administrar los vehículos.

El aviso sale de [la alerta](./alerts.md) «Movimiento estando estacionado», que cada cuenta trae de fábrica y que avisa cuando el vehículo se aleja 150 metros. La distancia se cambia en esa alerta.

## En el teléfono

En una pantalla angosta, la lista va en un panel en la parte de abajo, sobre el mapa. La app para iPhone y Android muestra el mismo mapa.
