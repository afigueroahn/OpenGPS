# La API pública

La API pública deja que otro sistema, como un ERP, un CRM, tu sistema contable o una herramienta como n8n o Make, consulte una cuenta y anote cosas en ella, sin que nadie inicie sesión. Es parte del módulo [Integraciones](../modules/integrations.md): solo existe para las cuentas que lo tienen.

## La dirección y la clave

Todas las rutas empiezan por `https://tu-dominio.com/api/v1`; en `app.opengps.dev`, `https://app.opengps.dev/api/v1`.

Cada consulta lleva una clave de la cuenta en la cabecera `Authorization`:

```bash
curl -H "Authorization: Bearer gps_…" https://tu-dominio.com/api/v1/vehicles
```

Las claves se crean en Integraciones → API, y se muestran una sola vez. Una clave solo consulta, salvo que al crearla se marque «También puede anotar»: entonces también crea despachos y anota abastecimientos. Quitar una clave la deja sin servir en el acto.

La clave ve toda la cuenta: todos sus vehículos, sin el alcance de una persona.

## El tope de consultas

Cada clave admite 120 consultas por minuto. Las respuestas traen `X-RateLimit-Limit` (el tope), `X-RateLimit-Remaining` (lo que queda) y `X-RateLimit-Reset` (los segundos hasta que se renueva). Al pasarse, la respuesta es 429, con `Retry-After`: los segundos que hay que esperar.

## Formato y errores

- Todo va en JSON, en UTF-8.
- Las fechas van en ISO 8601, en UTC: `2026-11-22T05:47:32.000Z`.
- Los textos de una respuesta (errores, etiquetas, la descripción OpenAPI) vienen en el idioma que pide la cabecera `X-Language`: `es` o `en`.

Un error trae siempre el mismo cuerpo. `message` está escrito para una persona; `code` no cambia con el idioma.

```json
{ "error": { "code": "not_found", "message": "No encontrado" } }
```

| Estado | Cuándo |
| --- | --- |
| 400 | Los datos enviados no son válidos. |
| 401 | Falta la clave, no sirve, o la cuenta ya no tiene el módulo Integraciones. |
| 403 | La clave solo consulta y la ruta anota. |
| 404 | No existe, es de otra cuenta, o la cuenta no tiene el módulo de esa ruta. |
| 429 | Se pasó el tope de consultas. |

## Las rutas

| Ruta | Clave | Pide | Devuelve |
| --- | --- | --- | --- |
| `GET /api/v1` | Ninguna | | El nombre, la versión y dónde está la documentación. |
| `GET /api/v1/openapi.json` | Ninguna | | La descripción OpenAPI 3. |
| `GET /api/v1/vehicles` | De consulta | | `{ vehicles }`: cada vehículo con su equipo, su estado, su última posición, su odómetro y sus horas de motor. |
| `GET /api/v1/vehicles/:id` | De consulta | | `{ vehicle }` |
| `GET /api/v1/vehicles/:id/positions` | De consulta | `from` y `to` | `{ positions }`: cada posición del periodo, de la más antigua a la más reciente, con su hora, latitud, longitud, velocidad, rumbo y motor. |
| `GET /api/v1/vehicles/:id/trips` | De consulta | `from` y `to` | `{ summary, trips }`: los viajes del periodo, con su resumen. |
| `GET /api/v1/events` | De consulta | `after`, `limit`, `vehicleId`, `type`, `alerts` | `{ events, last }` (abajo). |
| `GET /api/v1/geofences` | De consulta | | `{ geofences }` |
| `GET /api/v1/groups` | De consulta | | `{ groups }` |
| `GET /api/v1/drivers` | De consulta; módulo [Conductor](../modules/drivers.md) | | `{ drivers }` |
| `GET /api/v1/maintenance/orders` | De consulta; módulo [Mantenimiento](../modules/maintenance.md) | `status`, `vehicleId`, `from`, `to` | `{ orders }` |
| `GET /api/v1/routes/trips` | De consulta; módulo [Rutas](../modules/routes.md) | `from`, `to` | `{ trips }`: los despachos. |
| `POST /api/v1/routes/trips` | Que anota; módulo Rutas | Un despacho | 201 `{ trip }` |
| `POST /api/v1/vehicles/:id/fuel/fills` | Que anota; módulo [Combustible](../modules/fuel.md) | Un abastecimiento | 201 `{ fill }` |
| `POST /api/v1/sensors/readings` | La del sensor | Una lectura, o una lista | 201 `{ stored }` (abajo). |

- Un periodo con `from` y `to` dura como máximo 31 días, como en [el historial](../using/history.md).
- En las órdenes de mantenimiento, `from` y `to` son días (`2026-11-22`).
- Lo que lleva cada respuesta, y lo que piden un despacho y un abastecimiento, está campo por campo en la descripción OpenAPI. Postman, n8n, Make y los generadores de código la leen y arman las consultas solos.

## Los eventos, sin repetir

`GET /api/v1/events` devuelve los eventos de la cuenta, del más antiguo al más reciente:

- `after`: solo los que vienen después de ese número. De fábrica, 0: desde el principio.
- `limit`: cuántos, de 1 a 500. De fábrica, 100.
- `vehicleId` y `type`: solo los de un vehículo, o de un tipo, como `speeding`.
- `alerts=1`: solo los avisos, sin las anotaciones (ver [Las alertas y los eventos](../using/alerts.md#los-eventos)).

La respuesta trae `last`. Envíalo como `after` en la siguiente consulta, y llegarán solo los nuevos, sin repetir ninguno. Para enterarse en el momento, sin preguntar, están [los webhooks](./webhooks.md).

## Las lecturas de un sensor

Un [sensor](../modules/integrations.md#sensores) envía sus lecturas con su propia clave, que empieza por `sns_` y se crea con él:

```bash
curl -X POST https://tu-dominio.com/api/v1/sensors/readings \
  -H "Authorization: Bearer sns_…" \
  -H "Content-Type: application/json" \
  -d '{ "value": 4.5 }'
```

Cada lectura es `{ value, at }`, con `at` opcional: sin él, cuenta la hora en que llega. También se envía una lista de hasta 500 lecturas a la vez.
