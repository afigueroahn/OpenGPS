# Alerts and events

An alert watches something about your vehicles, such as the speed, the engine or the signal. When it is met, it leaves an event and lets you know in the platform.

Open them from the list, in “Alerts”. The account's owner, administrators, operators and custom roles given that permission create and change them.

## The ones every account has

Every account starts with four alerts turned on: “Panic button”, “Battery disconnected”, “Towing” and “Movement while parked”. You can change them, turn them off or delete them; if you delete them, they do not come back.

## Create an alert

Tap “New” and choose what you want to watch:

| Alert | Alerts if… | What you set |
| --- | --- | --- |
| Speeding | it goes over a limit for a few seconds. | The limit (by default, 90 km/h), how many seconds (20), and whether it applies anywhere or only inside a geofence. |
| Engine on outside allowed hours | the engine is started outside the allowed hours. | The allowed hours (by default, Monday to Friday from 8:00 to 18:00). |
| Signal loss | it stops reporting. | How many minutes without reporting (by default, 30). |
| Movement while parked | a vehicle in parked mode moves away from where it was left. | The distance (by default, 150 meters). |
| Panic button | someone presses the device's panic button. | Nothing else. |
| Battery disconnected | the device is disconnected from the vehicle's battery. | Nothing else. |
| Towing | it moves with the engine off. | Nothing else. |
| Harsh driving | there is hard braking, hard acceleration or sharp turning. | Nothing else. |
| Geofence notifications | a geofence alerts. | Which geofences. |
| Custom | the conditions you choose are met. | The conditions. |

- **Signal loss:** with the vehicle off, a device may report only every several minutes. Leave some margin so it does not alert too much.
- **Movement while parked:** parked mode is turned on in each vehicle's panel (see [the live map](./live-map.md)).
- **Panic button, battery disconnected and harsh driving** only work with devices that have that function.
- **Geofence notifications** does not create new alerts: geofences already alert on their own. It lets [a notification](./notifications.md) send only what concerns certain geofences, vehicles or hours.

In all of them, except “Engine on outside allowed hours”, you also choose:

- **When it watches:** always, or on a schedule.
- **Which vehicles:** all, certain groups or certain vehicles.

Tap “Create alert” to save it.

## Custom alerts

A custom alert goes off when all its conditions are met at once. Each condition compares a value:

- the speed, greater or less than a value;
- the engine, on or off;
- inside or outside a geofence;
- the vehicle's battery, greater or less than a value;
- the device's battery, less than a value.

With “Alert if they hold for”, it alerts only if the conditions last that many seconds.

## Turn them off and delete them

Each alert's switch turns it off without deleting it. “Delete alert” deletes it, and it stops alerting. The events it already noted are kept.

## Events

Everything that happens is kept as an event:

- an **alert**, when it calls for attention: the alerts, entering a restricted zone, leaving an authorized zone, stays and route deviations;
- a **note**, when it is only recorded, such as entering or leaving a transit zone, or coming back to the route.

Where you see them:

- **Over the map,** when an alert arrives, right away. Tap it to see where it happened, or close it.
- **In “Events”,** in the list's header, which shows how many new alerts arrived. All the events are there, newest first. Choose “All” or “Alerts only”, tap one to see it on the map, and “Show older” brings the earlier ones.
- **In each geofence,** with “See entries, exits and alerts”.

Each person sees only the events of the vehicles they can see. To also get alerts by email, text message or another system, create [a notification](./notifications.md).
