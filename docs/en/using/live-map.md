# The live map

When you sign in you see the map with your vehicles and, beside it, their list. Positions arrive on their own, without reloading the page.

## Vehicles on the map

- Each vehicle is a dot in the color of its status, with its name and an arrow pointing where it is heading.
- When you zoom out, nearby vehicles gather in a circle that says how many they are. Tap it to zoom in.
- In the list's header, “Live” says positions are arriving. If it says “Reconnecting”, the connection with the server was lost, and the page tries again on its own.

## Statuses

| Status | Color | When |
| --- | --- | --- |
| Moving | green | It goes at 3 km/h or more, or the device says it is moving. |
| Idling | amber | Its engine is on and it is not moving. |
| Stopped | blue | Its engine is off and it is not moving. |
| Offline | gray | It has not reported for more than 5 minutes if it was moving or had its engine on, or for more than 2 hours if it was stopped. |
| Waiting for signal | violet | It was added and has not sent its first report yet. |
| No GPS | gray | It has no device connected. |

With the engine off, many devices report only now and then: that is why a stopped vehicle takes longer to become “Offline”.

## The list

- At the top it says how many vehicles there are and how many are moving.
- Search by name or by plate.
- Filter by group and by status. The map shows the same vehicles as the list, and “Clear filters” shows them all again.

## A vehicle's panel

Tap a vehicle on the map or in the list. The map follows it while it moves and draws its trip of the last hour. If you move the map by hand, it stops following it; tap the vehicle again to follow it again.

The panel shows what the device reports:

- the speed;
- the last report, and the approximate address (“Near”);
- the heading;
- the engine, on or off. If the device does not report it, it is estimated from the voltage, and the panel says so;
- when the position was taken;
- the vehicle's battery and the device's battery;
- the GPS satellites and the cell signal;
- the coordinates.

From the panel you open [the history](./history.md) and [share the location](./share-location.md). If the account has modules, such as security, drivers, fuel or diagnostics, the panel adds their cards.

## Parked mode

With parked mode, the platform lets you know if the vehicle moves from where it is. Whoever can manage the vehicles turns it on in the panel.

The notice comes from the “Movement while parked” [alert](./alerts.md), which every account has from the start and which goes off when the vehicle moves 150 meters away. The distance is changed in that alert.

## On a phone

On a narrow screen, the list goes in a panel at the bottom, over the map. The iPhone and Android app shows the same map.
