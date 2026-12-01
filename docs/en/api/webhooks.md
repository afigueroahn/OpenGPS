# Webhooks

A webhook tells another system the moment something happens in the account, without it having to ask. They are created in the [Integrations](../modules/integrations.md#webhooks) module, with the address to notify, the events it cares about and, if the other system asks for them, custom headers.

## What arrives

A `POST` to the webhook's address, with a JSON body:

```json
{
  "id": 1042,
  "type": "speeding",
  "label": "Speeding",
  "createdAt": "2026-11-22T05:47:32.000Z",
  "event": {
    "id": 88213,
    "at": "2026-11-22T05:47:32.000Z",
    "vehicleId": "5f0c…",
    "vehicleName": "Truck 12",
    "geofenceName": null,
    "ruleName": "Speeding",
    "lat": 15.5042,
    "lon": -88.0251,
    "speedKmh": 112,
    "summary": "was going 112 km/h with a limit of 90 km/h",
    "detail": { "speedKmh": 112, "limitKmh": 90 }
  }
}
```

- `id` is the delivery's number.
- `type` is the event type, such as `speeding`, `geofence_enter` or `sos`; `label`, the same in words.
- `event` has the vehicle, the moment, the place and the speed, the geofence or alert it came from, if any, `summary`, the detail in words, and `detail`, the data specific to each event type.
- In a test notice, `type` is `test` and `event` is `null`.

These headers come with it:

| Header | What it holds |
| --- | --- |
| `X-OpenGPS-Event` | The event type. |
| `X-OpenGPS-Delivery` | The delivery's number. |
| `X-OpenGPS-Timestamp` | When it was sent, in seconds since 1970. |
| `X-OpenGPS-Signature` | `t=<seconds>,v1=<signature>` |

## Check the signature

Each notice is signed with the webhook's secret, which is shown only once when it is created. That way your system knows the notice comes from the platform and not from someone else. The signature is the HMAC-SHA256, in hexadecimal, of `<seconds>.<body>`, with the body exactly as it arrived. In Node.js:

```js
const crypto = require("node:crypto");
const [, t, v1] = req.headers["x-opengps-signature"].match(/^t=(\d+),v1=(\w+)$/);
const signature = crypto.createHmac("sha256", SECRET).update(t + "." + body).digest("hex");
const isOurs = crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(v1));
```

“New secret” changes the secret, and the previous one stops working.

## Deliveries and retries

- If your system answers with a 2xx code, the notice counts as delivered.
- If not, it is retried after one minute, after 5 and 30 minutes, and after 2 and 6 hours.
- The address has to start with `https://`, and nothing is ever sent to the server's internal addresses.
- “Send a test” sends a sample notice, and “Latest deliveries” shows the last 50, with their result and their attempts.

An [automation](../modules/integrations.md#automations) can also notify a webhook, even if that webhook did not choose that event type.
