# Diagnóstico

Este módulo muestra lo que el equipo GPS lee de la computadora del vehículo, como las revoluciones, la temperatura, la batería y los códigos de falla, y avisa cuando algo se sale de su límite.

Lo activa para tu cuenta quien opera la plataforma. Para leer estos datos hace falta un equipo con lector OBD o conectado a la red del vehículo (CAN). Cada equipo envía solo una parte de ellos.

## En el panel del vehículo

La tarjeta de diagnóstico dice cuántos códigos de falla hay activos y cuántas horas de motor lleva el vehículo. «Ver diagnóstico» abre el detalle, con cinco pestañas.

## Ahora

La última lectura de cada dato en los últimos siete días. Según el equipo, pueden ser:

- las revoluciones, la carga del motor y el acelerador;
- la temperatura del motor, la del aceite y la del aire de admisión;
- la batería del vehículo, el voltaje de la computadora y la batería del equipo GPS;
- la velocidad que marca el vehículo y el tiempo desde el arranque;
- el nivel de combustible, el combustible en el tanque, el consumo del momento y el combustible gastado;
- el odómetro y las horas de motor del vehículo.

El equipo puede enviar otros datos que llegan sin nombre. Se muestran tal cual, por si te sirven para identificar un sensor.

## Gráficas

Elige un dato y un periodo (hoy, ayer, 7 días o 30 días). La gráfica muestra cómo cambió, con su valor al empezar y al terminar, el mínimo, el promedio y el máximo, y la línea del límite si tiene aviso. En los contadores, como el odómetro, dice cuánto avanzó en el periodo.

## Fallas

Los códigos de falla activos y los resueltos, cada uno con su explicación, el sistema del vehículo al que pertenece y desde cuándo aparece. Un código de falla nuevo avisa siempre.

## Odómetro y horas de motor

Si el equipo los lee de la computadora del vehículo, valen esos. Si no, la plataforma los suma: el odómetro con lo recorrido, y las horas con el tiempo de motor encendido. Por eso conviene ajustarlos una vez a lo que marca el tablero, con «Ajustar»; desde ahí siguen sumando.

## Avisos

| Dato | Avisa si… | De fábrica |
| --- | --- | --- |
| Revoluciones | pasa del límite unos segundos. | 4500 rpm |
| Temperatura del motor | pasa del límite medio minuto. | 105 °C |
| Batería del vehículo | baja del límite varios minutos. | 11,8 V |

El límite de la batería es para 12 V: en un vehículo de 24 V vale el doble.

- **Los de la cuenta** valen para todos los vehículos que no tengan uno propio. Deja uno vacío para apagar ese aviso en toda la cuenta.
- **En cada vehículo** eliges el de la cuenta, uno propio o ningún aviso. Lo que guardes vale desde la próxima posición.

Los avisos aparecen entre [los eventos](../using/alerts.md), y llegan fuera de la plataforma con [un aviso](../using/notifications.md), como los demás.

Ajustan los límites, el odómetro y las horas el dueño de la cuenta, los administradores, los operadores y los roles propios que puedan administrar los vehículos.
