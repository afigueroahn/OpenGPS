# Public API

The public API lets another system, such as an ERP, a CRM, your accounting system or a tool like n8n or Make, query an account and record things in it, without anyone signing in. It is part of the [Integrations](../modules/integrations.md) module: it only exists for accounts that have it.

## The address and the key

Every route starts with `https://your-domain.com/api/v1`; on `app.opengps.dev`, `https://app.opengps.dev/api/v1`.

Each request carries an account key in the `Authorization` header:

```bash
curl -H "Authorization: Bearer gps_…" https://your-domain.com/api/v1/vehicles
```

Keys are created in Integrations → API, and are shown only once. A key only queries, unless “Can also write” is checked when creating it: then it also creates dispatches and records fill-ups. Removing a key makes it stop working right away.

A key sees the whole account: all its vehicles, without a person's scope.

## The request limit

Each key allows 120 requests per minute. Responses carry `X-RateLimit-Limit` (the limit), `X-RateLimit-Remaining` (what is left) and `X-RateLimit-Reset` (the seconds until it renews). When it is exceeded, the response is 429, with `Retry-After`: the seconds to wait.

## Format and errors

- Everything goes in JSON, in UTF-8.
- Dates go in ISO 8601, in UTC: `2026-11-22T05:47:32.000Z`.
- The texts in a response (errors, labels, the OpenAPI description) come in the language the `X-Language` header asks for: `es` or `en`.

An error always has the same body. `message` is written for a person; `code` does not change with the language.

```json
{ "error": { "code": "not_found", "message": "Not found" } }
```

| Status | When |
| --- | --- |
| 400 | The data sent is not valid. |
| 401 | The key is missing, does not work, or the account no longer has the Integrations module. |
| 403 | The key only queries and the route records. |
| 404 | It does not exist, belongs to another account, or the account does not have that route's module. |
| 429 | The request limit was exceeded. |

## The routes

| Route | Key | Takes | Returns |
| --- | --- | --- | --- |
| `GET /api/v1` | None | | The name, the version and where the documentation is. |
| `GET /api/v1/openapi.json` | None | | The OpenAPI 3 description. |
| `GET /api/v1/vehicles` | Query | | `{ vehicles }`: each vehicle with its device, its status, its last position, its odometer and its engine hours. |
| `GET /api/v1/vehicles/:id` | Query | | `{ vehicle }` |
| `GET /api/v1/vehicles/:id/positions` | Query | `from` and `to` | `{ positions }`: each position in the period, oldest first, with its time, latitude, longitude, speed, heading and engine. |
| `GET /api/v1/vehicles/:id/trips` | Query | `from` and `to` | `{ summary, trips }`: the period's trips, with their summary. |
| `GET /api/v1/events` | Query | `after`, `limit`, `vehicleId`, `type`, `alerts` | `{ events, last }` (below). |
| `GET /api/v1/geofences` | Query | | `{ geofences }` |
| `GET /api/v1/groups` | Query | | `{ groups }` |
| `GET /api/v1/drivers` | Query; [Driver](../modules/drivers.md) module | | `{ drivers }` |
| `GET /api/v1/maintenance/orders` | Query; [Maintenance](../modules/maintenance.md) module | `status`, `vehicleId`, `from`, `to` | `{ orders }` |
| `GET /api/v1/routes/trips` | Query; [Routes](../modules/routes.md) module | `from`, `to` | `{ trips }`: the dispatches. |
| `POST /api/v1/routes/trips` | Write; Routes module | A dispatch | 201 `{ trip }` |
| `POST /api/v1/vehicles/:id/fuel/fills` | Write; [Fuel](../modules/fuel.md) module | A fill-up | 201 `{ fill }` |
| `POST /api/v1/sensors/readings` | The sensor's | A reading, or a list | 201 `{ stored }` (below). |

- A period with `from` and `to` lasts 31 days at most, as in [the history](../using/history.md).
- In maintenance orders, `from` and `to` are days (`2026-11-22`).
- What each response holds, and what a dispatch and a fill-up take, is described field by field in the OpenAPI description. Postman, n8n, Make and code generators read it and build the requests on their own.

## Events, without repeats

`GET /api/v1/events` returns the account's events, oldest first:

- `after`: only the ones after that number. By default, 0: from the start.
- `limit`: how many, from 1 to 500. By default, 100.
- `vehicleId` and `type`: only one vehicle's, or one type's, such as `speeding`.
- `alerts=1`: only alerts, without notes (see [Alerts and events](../using/alerts.md#events)).

The response carries `last`. Send it as `after` in the next request, and only the new ones arrive, without repeating any. To find out right away, without asking, there are [webhooks](./webhooks.md).

## A sensor's readings

A [sensor](../modules/integrations.md#sensors) sends its readings with its own key, which starts with `sns_` and is created with it:

```bash
curl -X POST https://your-domain.com/api/v1/sensors/readings \
  -H "Authorization: Bearer sns_…" \
  -H "Content-Type: application/json" \
  -d '{ "value": 4.5 }'
```

Each reading is `{ value, at }`, with `at` optional: without it, the time it arrives counts. A list of up to 500 readings can also be sent at once.
