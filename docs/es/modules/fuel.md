# Combustible

Este módulo muestra cuánto combustible hay en el tanque y cuánto gasta cada vehículo, guarda los abastecimientos y avisa de las descargas y de los posibles robos de combustible.

Lo activa para tu cuenta quien opera la plataforma. Con el módulo activo, el panel de cada vehículo suma su tarjeta de combustible. Configuran el tanque y anotan los abastecimientos el dueño, los administradores, los operadores y los roles propios que puedan administrar los vehículos.

## Configurar el tanque

En la tarjeta de combustible, toca «Configurar el tanque»:

- **Capacidad del tanque,** en litros.
- **Sensor de nivel:** si el equipo GPS mide el combustible, elige cuál de los datos que envía es el nivel, y cómo llega la lectura (en porcentaje, en litros o como un valor del sensor). Con un valor del sensor hace falta una tabla de calibración: a cada lectura, cuántos litros hay. Se arma llenando el tanque por partes y anotando la lectura en cada punto.
- **Contador de combustible del motor:** algunos equipos leen de la computadora del vehículo cuánto ha gastado el motor. Es el dato más exacto: si lo eliges, el consumo real sale de ahí.
- **Norma de consumo:** cuántos litros cada 100 km en marcha y cuántos por hora en ralentí. Es opcional. Sin sensor, el consumo se estima con ella; con sensor, se compara con lo que marcó.

Hace falta el sensor de nivel, el contador o la norma. Sin sensor de nivel no se ven las cargas ni las descargas.

## La tarjeta y el consumo

La tarjeta muestra los litros en el tanque y su porcentaje. «Consumo» abre el detalle de un periodo (hoy, ayer, 7 días o 30 días):

- el recorrido, el consumo real y el consumo por norma, y si gastó más o menos de lo que marca la norma;
- el rendimiento, en litros cada 100 km;
- lo cargado, lo gastado en ralentí y lo descargado;
- el costo por kilómetro y lo pagado, con los abastecimientos anotados con su total;
- la gráfica del nivel del tanque, y la lista de cargas y descargas;
- el consumo por conductor, si la cuenta tiene [Conductor](./drivers.md).

## Cargas, descargas y robos

Con el sensor de nivel, la plataforma ve los cambios bruscos del tanque. Cuentan desde 5 litros, o desde el 5 % del tanque si es más.

- **Carga:** el nivel sube. Queda anotada entre los eventos.
- **Descarga:** el nivel baja de golpe con el vehículo detenido. Avisa.
- **Posible robo de combustible:** el nivel baja con el motor apagado. Avisa.

Los avisos aparecen entre [los eventos](../using/alerts.md), y llegan fuera de la plataforma con [un aviso](../using/notifications.md), como los demás.

## Abastecimientos

«Abastecimientos» muestra los de cada periodo, junto a las cargas que detectó el sensor:

- **Anotar:** la fecha y la hora, los litros y, si quieres, el total pagado, la moneda, el odómetro, la estación y una nota, como el número del vale.
- **Una carga detectada sin anotar** se puede anotar desde ahí, con los litros que vio el sensor. Si se anotan otros litros de los que subió el tanque, la diferencia queda a la vista.
- **Importar:** sube un archivo CSV, como el que exporta una hoja de cálculo o entrega la tarjeta de combustible, para todos los vehículos de la cuenta a la vez. Lleva el vehículo (su nombre o su placa), la fecha y los litros, y también puede llevar la hora, el total, la moneda, el odómetro, la estación y una nota. «Descargar una plantilla» trae un ejemplo. Lo que ya estaba anotado no se repite.

En «Ajustes de combustible de la cuenta» eliges la moneda de los abastecimientos. Si la cuenta tiene [Flota](./fleet.md), los abastecimientos con su total entran solos a sus gastos.
