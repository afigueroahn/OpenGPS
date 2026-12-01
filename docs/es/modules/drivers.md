# Conductor

Este módulo lleva la ficha de cada conductor, sabe quién maneja cada vehículo y mide cómo conduce, con un puntaje y su tiempo al volante.

Lo activa para tu cuenta quien opera la plataforma. Con el módulo activo, la lista suma «Conductores», y el panel de cada vehículo, su conductor.

## Los conductores

En «Conductores», toca «Nuevo» y escribe su nombre. Lo demás es opcional: la licencia, el teléfono, la llave de identificación y notas.

- **Dado de baja:** ya no se le asignan vehículos, y su historial sigue en los reportes. Es lo indicado cuando alguien deja de trabajar en la empresa.
- **Borrar la ficha:** lo que condujo queda en los reportes como conducido sin conductor asignado.

Dan de alta conductores, los asignan y cambian cómo se mide la conducción el dueño de la cuenta, los administradores, los operadores y los roles propios que tengan ese permiso.

## Quién maneja cada vehículo

- **A mano:** en el panel del vehículo, elige el conductor en «Conductor del vehículo».
- **Con su llave:** si el equipo GPS tiene lector, al usar su llave o tarjeta queda como conductor de ese vehículo. Si el equipo lee una llave que no es de nadie, el panel la muestra con «Dar de alta al conductor de esta llave».

Lo que recorra un vehículo sin conductor no cuenta para nadie.

## El puntaje

En «Clasificación» ves quién conduce mejor en un periodo (hoy, ayer, 7 días o 30 días), y puedes filtrar por grupo.

El puntaje va de 0 a 100. Empieza en 100 y baja por cada evento, según cuántos hubo por cada 100 km recorridos:

| Evento | Puntos que resta |
| --- | --- |
| Acelerón | 3 |
| Frenazo | 4 |
| Giro brusco | 3 |
| Exceso de velocidad | 5 |

Por ejemplo, un frenazo en 100 km deja el puntaje en 96. Con menos de 10 km recorridos no hay puntaje, porque la muestra es muy chica. Los acelerones, los frenazos y los giros bruscos los informa el equipo GPS, si los detecta. Un exceso de velocidad cuenta cuando pasa de 100 km/h durante 10 segundos.

Toca un conductor para ver su detalle: la distancia, el tiempo al volante, el tramo más largo sin descanso, las jornadas que pasaron del máximo, lo que le restó puntos, cada jornada y sus eventos.

## El tiempo al volante

La plataforma avisa si un conductor lleva demasiado tiempo manejando:

- más de 4 horas seguidas;
- más de 10 horas en la jornada.

Una pausa de 30 minutos o más cuenta como descanso, y una jornada termina con un descanso de 8 horas o más. Estos avisos aparecen entre [los eventos](../using/alerts.md), y llegan fuera de la plataforma con [un aviso](../using/notifications.md), como los demás.

## Cómo se mide la conducción

En «Conductores», el botón de ajustes abre «Cómo se mide la conducción», que vale para toda la cuenta:

- la velocidad máxima y cuántos segundos tiene que durar un exceso para contar;
- la conducción seguida máxima, y desde cuánto una pausa cuenta como descanso;
- la conducción máxima por jornada.
