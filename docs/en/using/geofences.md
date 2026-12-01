# Geofences

A geofence is a place you mark on the map: a yard, a customer, an area that must not be entered, or a route. The platform notes each time a vehicle goes in or out, and lets you know when something goes off plan.

Open them from the list, in “Geofences”. The account's owner, administrators, operators and custom roles given that permission create and change them.

## Draw a geofence

1. Tap “New”.
2. Choose the shape and mark it on the map:
   - **Circle:** tap the map to place the center, and drag the square point to change the radius.
   - **Zone:** tap the map at each corner. You can drag the points to adjust it.
   - **Route:** tap the map point by point along the road, and choose the width. The width is the total margin: half on each side of the line.

   “Remove the last one” and “Clear drawing” fix the drawing.
3. Give it a name.
4. For a circle or a zone, choose what it does (below).
5. If needed, set the stay, the schedule and the vehicles.
6. Tap “Create geofence”.

## What it does

| Type | Color | What it does |
| --- | --- | --- |
| Transit zone | blue | Notes each entry and each exit. |
| Restricted zone | red | Alerts when a vehicle goes in. |
| Authorized zone | green | Alerts when a vehicle goes out. |
| Route | violet | Alerts when a vehicle leaves the route, and notes when it comes back. |

To count as out, the vehicle has to move 15 meters away from the edge. That way, GPS inaccuracy does not make it go in and out when it is right on the border.

## Stay

It is optional. The geofence alerts if a vehicle stays less than a certain time, or longer. It is useful, for example, to know whether a delivery was too short or whether a vehicle has been at a customer for hours.

## When it applies

- **Always**, which is the default.
- **On a schedule:** choose the days and the hours, in the time zone the page shows. If the end time is earlier than the start time, the span ends the next day.

Outside the schedule, the geofence only notes entries and exits, without alerting. If the schedule starts with a vehicle inside a restricted zone, or outside its authorized zone, it alerts at that moment.

## Which vehicles it applies to

By default, to every vehicle in the account. You can also choose groups, or vehicles one by one.

## See and change them

- Each geofence says how many vehicles are inside right now.
- “See entries, exits and alerts” shows its events.
- With “Geofence on” you turn it off without deleting it.
- “Delete geofence” deletes it and it stops alerting. The events it already noted are kept.

## Get the alert outside the platform

Geofence alerts show in the platform, like those of [alerts](./alerts.md). To also get them by email, text message or another system, create [a notification](./notifications.md).

If you want a notification to send only what concerns certain geofences, vehicles or hours, create the “Geofence notifications” alert and choose it in the notification.
