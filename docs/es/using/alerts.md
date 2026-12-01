# Las alertas y los eventos

Una alerta vigila algo de tus vehículos, como la velocidad, el motor o la señal. Cuando se cumple, deja un evento y te avisa en la plataforma.

Ábrelas desde la lista, en «Alertas». Las crean y las cambian el dueño de la cuenta, los administradores, los operadores y los roles propios que tengan ese permiso.

## Las que trae cada cuenta

Cada cuenta empieza con cuatro alertas encendidas: «Botón de pánico», «Desconexión de la batería», «Remolque» y «Movimiento estando estacionado». Puedes cambiarlas, apagarlas o eliminarlas; si las eliminas, no vuelven.

## Crear una alerta

Toca «Nueva» y elige qué quieres vigilar:

| Alerta | Avisa si… | Qué se ajusta |
| --- | --- | --- |
| Exceso de velocidad | pasa de un límite durante unos segundos. | El límite (de fábrica, 90 km/h), cuántos segundos (20), y si vale en cualquier lugar o solo dentro de una geocerca. |
| Encendido fuera de horario | encienden el motor fuera del horario permitido. | El horario permitido (de fábrica, de lunes a viernes de 8:00 a 18:00). |
| Pérdida de señal | deja de reportar. | Cuántos minutos sin reportar (de fábrica, 30). |
| Movimiento estando estacionado | un vehículo en modo estacionado se aleja de donde quedó. | La distancia (de fábrica, 150 metros). |
| Botón de pánico | alguien pulsa el botón de pánico del equipo. | Nada más. |
| Desconexión de la batería | desconectan el equipo de la batería del vehículo. | Nada más. |
| Remolque | se mueve con el motor apagado. | Nada más. |
| Conducción brusca | hay frenazos, acelerones o giros bruscos. | Nada más. |
| Avisos de geocercas | una geocerca avisa. | De qué geocercas. |
| Personalizada | se cumplen las condiciones que elijas. | Las condiciones. |

- **Pérdida de señal:** con el vehículo apagado, un equipo puede reportar solo cada varios minutos. Deja margen para que no avise de más.
- **Movimiento estando estacionado:** el modo estacionado se enciende en el panel de cada vehículo (ver [el mapa en vivo](./live-map.md)).
- **Botón de pánico, desconexión de la batería y conducción brusca** solo funcionan con equipos que tengan esa función.
- **Avisos de geocercas** no crea avisos nuevos: las geocercas ya avisan solas. Sirve para que [un aviso](./notifications.md) mande solo lo de ciertas geocercas, vehículos u horas.

En todas, salvo «Encendido fuera de horario», eliges también:

- **Cuándo vigila:** siempre, o en un horario.
- **A qué vehículos:** a todos, a ciertos grupos o a ciertos vehículos.

Toca «Crear alerta» para guardarla.

## Alertas personalizadas

Una alerta personalizada avisa cuando se cumplen a la vez todas sus condiciones. Cada condición compara un dato:

- la velocidad, mayor o menor que un valor;
- el motor, encendido o apagado;
- dentro o fuera de una geocerca;
- la batería del vehículo, mayor o menor que un valor;
- la batería del equipo, menor que un valor.

Con «Avisar si se cumplen durante», avisa solo si las condiciones duran esos segundos.

## Apagarlas y eliminarlas

El interruptor de cada alerta la apaga sin borrarla. «Eliminar alerta» la borra, y deja de avisar. Los eventos que ya anotó se conservan.

## Los eventos

Todo lo que pasa queda como un evento:

- un **aviso**, cuando pide atención: las alertas, entrar a una zona prohibida, salir de una zona autorizada, las permanencias y los desvíos de ruta;
- una **anotación**, cuando solo queda registrado, como entrar o salir de una zona de paso, o volver a la ruta.

Dónde se ven:

- **Sobre el mapa,** cuando llega un aviso, en el momento. Tócalo para ver dónde pasó, o ciérralo.
- **En «Eventos»,** en la cabecera de la lista, que muestra cuántos avisos nuevos llegaron. Ahí están todos los eventos, del más nuevo al más viejo. Elige «Todos» o «Solo avisos», toca uno para verlo en el mapa, y «Ver más antiguos» trae los anteriores.
- **En cada geocerca,** con «Ver entradas, salidas y avisos».

Cada persona ve solo los eventos de los vehículos que puede ver. Para que los avisos lleguen también por correo, SMS u otro sistema, crea [un aviso](./notifications.md).
