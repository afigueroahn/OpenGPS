# Flota

Este módulo lleva la administración de cada vehículo: su ficha y sus documentos, si está disponible o en el taller, a quién se le asignó, lo que se gasta en él y cuánto se usa.

Lo activa para tu cuenta quien opera la plataforma. Con el módulo activo, la lista suma «Flota», que abre su página con cuatro pestañas: Vehículos, Uso, Gastos y Grupos. Todos en la cuenta la ven; cambian lo que hay en ella el dueño, los administradores, los operadores y los roles propios que puedan administrar los vehículos.

## Vehículos

Arriba, unos recuadros cuentan cuántos vehículos hay de alta, en ruta, disponibles, en el taller y fuera de servicio, y cuántos documentos vencen en los próximos 30 días. Debajo está la lista, que se busca por nombre, placa, marca o persona, y se filtra por disponibilidad, situación y grupo.

Toca un vehículo para abrir su ficha:

- **Ficha:** la marca, el modelo, el año, el color, el tipo, el número de serie (VIN) y el odómetro. El nombre, la placa y el grupo se cambian desde el mapa.
- **Estado:**
  - la **disponibilidad**: disponible, en el taller o fuera de servicio, con un motivo. «En ruta» no se elige: lo está un vehículo disponible mientras anda;
  - la **situación**: de alta, suspendido o de baja. Un vehículo suspendido o de baja sigue reportando si su GPS está conectado: aquí solo se anota su situación.

  Cada cambio queda anotado, con quién lo hizo.
- **Asignado a:** a quién se le asigna el vehículo y entre qué fechas. Si la cuenta tiene [Conductor](./drivers.md), aquí se ve quién lo condujo y cuándo, y el conductor se cambia desde el mapa.
- **Documentos:** fotos o PDF de la matrícula, el seguro, la revisión técnica, los permisos, las facturas y otros, hasta 40 por vehículo, cada uno con su fecha de vencimiento si la tiene. La que subas como «Foto del vehículo» pasa a ser la de su ficha.
- **Vida útil:** con la fecha y el precio de compra y los años de vida útil, calcula su depreciación en línea recta, su valor en libros, lo gastado, el costo total y, si se sabe el odómetro, el costo por kilómetro.

Si la cuenta también tiene [Mantenimiento](./maintenance.md), los documentos con vencimiento avisan 30 días antes y cuando vencen.

## Uso

Cuánto trabajó cada vehículo en un periodo (este mes, el mes pasado, este año u otras fechas): la distancia, los viajes, el tiempo en viaje y en ralentí, y los días con uso y sin uso. En rojo van los que pasaron sin usarse cuatro de cada cinco días o más.

## Gastos

Lo pagado por cada vehículo en un periodo: el total en cada moneda, por categoría, y la lista de gastos.

Con «Anotar gasto» registras peajes, multas, seguros, impuestos y matrícula, estacionamiento y lo demás, con su monto, su moneda y una nota. Si la cuenta tiene [Combustible](./fuel.md) o [Mantenimiento](./maintenance.md), sus abastecimientos y sus órdenes de trabajo entran aquí solos.

## Grupos

El árbol de grupos ordena la flota en sucursales, zonas, rutas o lo que te sirva. Un grupo puede colgar de otro: por ejemplo, «Zona norte», con «San Pedro Sula» y «La Ceiba» debajo.

Quien tiene permiso sobre un grupo ve también los que cuelgan de él, y las alertas, las geocercas y los reportes de un grupo los incluyen. «Nuevo grupo» crea uno; para renombrarlo o borrarlo, usa «Grupos» en el mapa.
