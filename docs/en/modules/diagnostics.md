# Diagnostics

This module shows what the GPS device reads from the vehicle's computer, such as engine speed, temperature, battery and fault codes, and alerts when something goes past its limit.

Whoever operates the platform turns it on for your account. Reading this data takes a device with an OBD reader or connected to the vehicle's network (CAN). Each device sends only part of it.

## In the vehicle's panel

The diagnostics card says how many fault codes are active and how many engine hours the vehicle has. “View diagnostics” opens the detail, with five tabs.

## Now

The latest reading of each value over the last seven days. Depending on the device, they can be:

- engine speed, engine load and throttle;
- engine temperature, oil temperature and intake air temperature;
- the vehicle's battery, the control module voltage and the GPS device's battery;
- the speed reported by the vehicle and the time since engine start;
- the fuel level, the fuel in the tank, the current fuel consumption and the fuel used;
- the vehicle's odometer and engine hours.

The device may send other values that arrive with no name. They are shown as they are, in case they help you identify a sensor.

## Charts

Choose a value and a period (today, yesterday, 7 days or 30 days). The chart shows how it changed, with its value at the start and at the end, the minimum, the average and the maximum, and the limit line if it has an alert. For counters, such as the odometer, it says how much it went up in the period.

## Faults

The active fault codes and the resolved ones, each with its explanation, the vehicle system it belongs to and since when it shows. A new fault code always alerts.

## Odometer and engine hours

If the device reads them from the vehicle's computer, those count. If not, the platform adds them up: the odometer with the distance covered, and the hours with the time the engine is on. That is why it is worth adjusting them once to what the dashboard shows, with “Adjust”; from there they keep adding up.

## Alerts

| Value | Alerts if… | By default |
| --- | --- | --- |
| Engine speed | it goes over the limit for a few seconds. | 4500 rpm |
| Engine temperature | it goes over the limit for half a minute. | 105 °C |
| Vehicle battery | it drops below the limit for several minutes. | 11.8 V |

The battery limit is for 12 V: on a 24 V vehicle it is double.

- **The account's** apply to every vehicle that does not have its own. Leave one empty to turn that alert off for the whole account.
- **On each vehicle** you choose the account's, its own, or no alert. What you save applies from the next position.

The alerts show among [the events](../using/alerts.md), and reach people outside the platform with [a notification](../using/notifications.md), like the others.

The account's owner, administrators, operators and custom roles that can manage vehicles adjust the limits, the odometer and the hours.
