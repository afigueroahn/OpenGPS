# Mantenimiento

Este módulo lleva el mantenimiento de la flota: avisa cuándo le toca un servicio a cada vehículo y cuándo vence un documento, y guarda las órdenes de trabajo con su costo.

Lo activa para tu cuenta quien opera la plataforma. Con el módulo activo, la lista suma «Mantenimiento», que abre su página con cuatro pestañas: Pendientes, Órdenes, Planes y Catálogos. Todos en la cuenta la ven; cambian lo que hay en ella el dueño, los administradores, los operadores y los roles propios que puedan administrar los vehículos.

## Planes

Un plan de servicio dice cada cuánto toca un trabajo, por kilómetros, horas de motor o días: lo que ocurra primero. Deja vacío lo que no aplique.

Toca «Nuevo plan». Puedes empezar con una plantilla y ajustarla a tu flota:

| Plantilla | Cada | Avisa antes |
| --- | --- | --- |
| Cambio de aceite y filtro | 5000 km, 250 h o 180 días | 500 km, 25 h o 15 días |
| Rotación de llantas | 10 000 km | 1000 km |
| Filtro de aire | 15 000 km, 500 h o 365 días | 1000 km, 50 h o 30 días |
| Revisión de frenos | 20 000 km o 365 días | 1500 km o 30 días |
| Servicio mayor | 40 000 km, 1000 h o 730 días | 2000 km, 50 h o 30 días |

Elige a qué vehículos se aplica. A un vehículo que entra al plan se le cuenta desde hoy, con el odómetro que tiene. Si su último servicio fue antes, corrígelo en «Pendientes».

Los kilómetros y las horas salen del odómetro y las horas de motor de cada vehículo. Si la cuenta tiene [Diagnóstico](./diagnostics.md), ahí se ajustan a lo que marca el tablero.

## Pendientes

- **Servicios programados:** lo que le falta a cada vehículo para su próximo servicio, con lo más urgente primero. Cada uno dice cuándo fue el último, y cuándo toca el siguiente: a qué kilómetros, a qué horas o en qué fecha. Un servicio está al día, próximo (ya entró en su aviso) o vencido.
- **Vencimientos:** el seguro, la revisión técnica, la matrícula, la licencia de conducir, los permisos y lo demás que caduca. «Anotar» registra uno con su fecha y con cuántos días antes avisar. Si la cuenta tiene [Flota](./fleet.md), también aparecen los documentos de la flota que tienen vencimiento.

Cuando un servicio entra en su aviso o ya tocaba, y cuando un documento está por vencer o venció, sale un aviso entre [los eventos](../using/alerts.md), una vez por cada uno. Si después se hace el servicio o se renueva el documento, la cuenta empieza de nuevo. Fuera de la plataforma llega con [un aviso](../using/notifications.md).

## Órdenes de trabajo

Una orden anota un servicio preventivo o una reparación. Toca «Nueva orden» y llena:

- el trabajo, el tipo (preventivo o correctivo) y el servicio programado que cumple, si es uno;
- el taller, y las fechas de apertura y de término;
- el odómetro y las horas de motor al hacerlo;
- los repuestos y materiales, con su cantidad y su costo, y la mano de obra.

La orden suma el total. Pasa por abierta, en proceso y terminada, o anulada. Al guardarla terminada, la cuenta de su servicio programado vuelve a empezar desde esa fecha y ese odómetro. Puedes adjuntarle la factura o fotos del trabajo (JPG, PNG, WebP o PDF).

## Catálogos

- **Talleres y proveedores:** dónde se hacen los trabajos y a quién se le compran los repuestos, con su contacto.
- **Repuestos:** lo que se usa en las órdenes, con su código, su unidad y su costo de referencia. Si anotas las existencias, bajan solas al terminar una orden que use ese repuesto.

En «Avisos» eliges la moneda de los costos que se propone en cada orden.
