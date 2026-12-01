# Integrations

This module connects your account with other systems: an ERP, a CRM, your accounting system, or tools such as n8n, Make or Zapier. It gives them access to your data, tells them when something happens, acts on its own on certain events, receives sensor readings, and loads or downloads data in files.

Whoever operates the platform turns it on for your account. With the module on, the list adds “Integrations”, which opens its page with five tabs: API, Webhooks, Automations, Sensors and Data.

The first three, and importing data, are run by the account's owner, administrators and custom roles given the permission to manage integrations. Operators are not. Everyone in the account sees Sensors and Data.

## API

The API lets another system query your account. Each system has its own key, so one can be removed without touching the others.

1. Tap “New key” and write which system it is for.
2. Check “Can also write” if it should create dispatches and record fill-ups. Unchecked, the key only queries.
3. Copy the key right then: it is not shown again. If you lose it, create another one.

With it you can ask for the vehicles with their last position, odometer and engine hours; the positions and trips of a period; events and alerts; geofences and groups; and what the account's modules hold. Each key allows 120 requests per minute, and an account can have up to 20. The tab shows an example and a link to the full description in OpenAPI format, which Postman, n8n, Make and code generators read. How to use it, route by route, is in [Public API](../api/public-api.md).

Removing a key makes it stop working right away.

## Webhooks

A webhook tells another system the moment something happens in your account, without it having to ask. Tap “New webhook”:

- the address to notify, which starts with `https://`;
- which events it cares about: all or only some;
- if the other system asks for them, custom headers, such as its key.

Each notice is a POST with the event in JSON, signed with a secret that is shown only once. The other system uses it to check that the notice comes from the platform; the tab has an example in Node.js. If it answers with a 2xx code, the notice counts as delivered. If not, it is retried after one minute, after 5 and 30 minutes, and after 2 and 6 hours.

“Send a test” sends a sample notice, “Latest deliveries” shows how each one went, and “New secret” changes the secret. What arrives and how to check the signature is in [Webhooks](../api/webhooks.md). An account can have up to 20 webhooks.

## Automations

An automation acts on its own: when this happens, on these vehicles and at these hours, do this other thing. Tap “New automation”:

1. **When:** one or more events that trigger it, such as an engine fault code or entering a restricted zone.
2. **On which vehicles:** all, the ones in a group with its subgroups, or the ones you pick. If you like, only on certain days and hours.
3. **What it does:**
   - notify by email, text message or custom, to up to five destinations;
   - notify one of the webhooks;
   - open a corrective work order in [Maintenance](./maintenance.md), if the account has it.
4. **How long it waits before repeating** for the same vehicle, from 0 to 1,440 minutes. With 0, it acts every time.

Each automation shows how many times it acted and the latest times. An account can have up to 50.

## Sensors

Sensors are temperature, humidity, door and level probes, scales and other devices that send their readings over the internet, each one with its key. Tap “New sensor” and choose what it measures, its range (minimum and maximum) and its unit, and whether it goes in a vehicle or in a fixed place.

The tab shows the chart of its readings over 24 hours, 7 days or 30 days. If it goes in a vehicle, a reading out of range becomes an alert for that vehicle and can trigger an automation. An account can have up to 100 sensors.

## Data

- **Export:** the vehicles, the geofences and, if the account has [Driver](./drivers.md), the drivers, in CSV or Excel, to open them in a spreadsheet or move them to another system.
- **Import:** load vehicles, geofences or drivers from a CSV file, up to 2,000 rows at a time. The first line has the column titles. What already exists is left as it is. The easiest way is to export first, fill in the file with the same format and save it as CSV.

An imported vehicle waits for its device's first report, like one [added by hand](../getting-started/first-gps.md).
