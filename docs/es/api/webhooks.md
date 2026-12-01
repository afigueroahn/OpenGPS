# Los webhooks

Un webhook le avisa a otro sistema en el momento en que pasa algo en la cuenta, sin que tenga que preguntar. Se crean en el módulo [Integraciones](../modules/integrations.md#webhooks), con la dirección a la que se avisa, los eventos que le interesan y, si el otro sistema las pide, cabeceras propias.

## Qué llega

Un `POST` a la dirección del webhook, con un cuerpo JSON:

```json
{
  "id": 1042,
  "type": "speeding",
  "label": "Exceso de velocidad",
  "createdAt": "2026-11-22T05:47:32.000Z",
  "event": {
    "id": 88213,
    "at": "2026-11-22T05:47:32.000Z",
    "vehicleId": "5f0c…",
    "vehicleName": "Camión 12",
    "geofenceName": null,
    "ruleName": "Exceso de velocidad",
    "lat": 15.5042,
    "lon": -88.0251,
    "speedKmh": 112,
    "summary": "iba a 112 km/h con un límite de 90 km/h",
    "detail": { "speedKmh": 112, "limitKmh": 90 }
  }
}
```

- `id` es el número del envío.
- `type` es el tipo de evento, como `speeding`, `geofence_enter` o `sos`; `label`, lo mismo en palabras.
- `event` trae el vehículo, el momento, el lugar y la velocidad, la geocerca o la alerta de donde salió, si las hay, `summary`, el detalle en palabras, y `detail`, los datos propios de cada tipo de evento.
- En un aviso de prueba, `type` es `test` y `event` es `null`.

Con él llegan estas cabeceras:

| Cabecera | Qué lleva |
| --- | --- |
| `X-OpenGPS-Event` | El tipo de evento. |
| `X-OpenGPS-Delivery` | El número del envío. |
| `X-OpenGPS-Timestamp` | Cuándo se envió, en segundos desde 1970. |
| `X-OpenGPS-Signature` | `t=<segundos>,v1=<firma>` |

## Comprobar la firma

Cada aviso va firmado con el secreto del webhook, que se muestra una sola vez al crearlo. Así tu sistema sabe que el aviso viene de la plataforma y no de otro. La firma es el HMAC-SHA256, en hexadecimal, de `<segundos>.<cuerpo>`, con el cuerpo tal como llegó. En Node.js:

```js
const crypto = require("node:crypto");
const [, t, v1] = req.headers["x-opengps-signature"].match(/^t=(\d+),v1=(\w+)$/);
const firma = crypto.createHmac("sha256", SECRETO).update(t + "." + cuerpo).digest("hex");
const esNuestro = crypto.timingSafeEqual(Buffer.from(firma), Buffer.from(v1));
```

«Secreto nuevo» cambia el secreto, y el anterior deja de valer.

## Entregas y reintentos

- Si tu sistema responde con un código 2xx, el aviso se da por entregado.
- Si no, se reintenta al minuto, a los 5 y a los 30 minutos, y a las 2 y a las 6 horas.
- La dirección tiene que empezar por `https://`, y nunca se envía a direcciones internas del servidor.
- «Enviar una prueba» manda un aviso de ejemplo, y «Últimos envíos» muestra los últimos 50, con su resultado y sus intentos.

Una [automatización](../modules/integrations.md#automatizaciones) también puede avisar a un webhook, aunque ese webhook no haya elegido ese tipo de evento.
