# Integraciones

Este módulo conecta tu cuenta con otros sistemas: un ERP, un CRM, tu sistema contable, o herramientas como n8n, Make o Zapier. Les da acceso a tus datos, les avisa cuando pasa algo, actúa solo ante ciertos eventos, recibe lecturas de sensores y carga o descarga datos en archivos.

Lo activa para tu cuenta quien opera la plataforma. Con el módulo activo, la lista suma «Integraciones», que abre su página con cinco pestañas: API, Webhooks, Automatizaciones, Sensores y Datos.

Las tres primeras, e importar datos, las manejan el dueño de la cuenta, los administradores y los roles propios que tengan el permiso de administrar integraciones. Los operadores no. Sensores y Datos los ven todos en la cuenta.

## API

La API deja que otro sistema consulte tu cuenta. Cada sistema lleva su propia clave, así se puede quitar una sin tocar las demás.

1. Toca «Nueva clave» y escribe para qué sistema es.
2. Marca «También puede anotar» si debe crear despachos y anotar abastecimientos. Sin marcar, la clave solo consulta.
3. Copia la clave en ese momento: no se vuelve a mostrar. Si la pierdes, crea otra.

Con ella se piden los vehículos con su última posición, odómetro y horas de motor; las posiciones y los viajes de un periodo; los eventos y las alertas; las geocercas y los grupos; y lo de los módulos que tenga la cuenta. Cada clave admite 120 consultas por minuto, y una cuenta puede tener hasta 20. La pestaña muestra un ejemplo y un enlace a la descripción completa en formato OpenAPI, que leen Postman, n8n, Make y los generadores de código. Cómo se usa, ruta por ruta, está en [La API pública](../api/public-api.md).

Quitar una clave la deja sin servir en el acto.

## Webhooks

Un webhook le avisa a otro sistema en el momento en que pasa algo en tu cuenta, sin que tenga que preguntar. Toca «Nuevo webhook»:

- la dirección a la que se avisa, que empieza por `https://`;
- qué eventos le interesan: todos o solo algunos;
- si el otro sistema lo pide, cabeceras propias, como su clave.

Cada aviso es un POST con el evento en JSON, firmado con un secreto que se muestra una sola vez. El otro sistema lo usa para comprobar que el aviso es de la plataforma; la pestaña trae un ejemplo en Node.js. Si responde con un código 2xx, el aviso se da por entregado. Si no, se reintenta al minuto, a los 5 y a los 30 minutos, y a las 2 y a las 6 horas.

«Enviar una prueba» manda un aviso de ejemplo, «Últimos envíos» muestra cómo salió cada uno, y «Secreto nuevo» cambia el secreto. Qué llega y cómo se comprueba la firma está en [Los webhooks](../api/webhooks.md). Una cuenta puede tener hasta 20 webhooks.

## Automatizaciones

Una automatización actúa sola: cuando pasa esto, en estos vehículos y a estas horas, hace esto otro. Toca «Nueva automatización»:

1. **Cuándo:** uno o más eventos que la disparan, como un código de falla del motor o la entrada a una zona prohibida.
2. **En qué vehículos:** todos, los de un grupo con sus subgrupos, o los que elijas. Si quieres, solo ciertos días y horas.
3. **Qué hace:**
   - avisar por correo, SMS o personalizado, hasta a cinco destinos;
   - avisar a uno de los webhooks;
   - abrir una orden de trabajo correctiva en [Mantenimiento](./maintenance.md), si la cuenta lo tiene.
4. **Cuánto espera antes de repetir** por el mismo vehículo, de 0 a 1440 minutos. Con 0, actúa cada vez.

Cada automatización muestra cuántas veces actuó y las últimas veces. Una cuenta puede tener hasta 50.

## Sensores

Los sensores son sondas de temperatura, de humedad, de puertas, de nivel, básculas y otros equipos que envían sus lecturas por internet, cada uno con su clave. Toca «Nuevo sensor» y elige qué mide, su rango (mínimo y máximo) y su unidad, y si va en un vehículo o en un lugar fijo.

La pestaña muestra la gráfica de sus lecturas en 24 horas, 7 días o 30 días. Si va en un vehículo, una lectura fuera de rango queda como alerta de ese vehículo y puede disparar una automatización. Una cuenta puede tener hasta 100 sensores.

## Datos

- **Exportar:** los vehículos, las geocercas y, si la cuenta tiene [Conductor](./drivers.md), los conductores, en CSV o Excel, para abrirlos en una hoja de cálculo o pasarlos a otro sistema.
- **Importar:** carga vehículos, geocercas o conductores desde un archivo CSV, hasta 2000 filas a la vez. La primera línea lleva los títulos de las columnas. Lo que ya existe se deja como está. La forma más fácil es exportar primero, llenar el archivo con el mismo formato y guardarlo como CSV.

Un vehículo importado queda esperando el primer reporte de su equipo, como uno [agregado a mano](../getting-started/first-gps.md).
