# Fuel

This module shows how much fuel is in the tank and how much each vehicle uses, keeps the fill-ups, and alerts about drains and possible fuel theft.

Whoever operates the platform turns it on for your account. With the module on, each vehicle's panel adds its fuel card. The owner, administrators, operators and custom roles that can manage vehicles set up the tank and record fill-ups.

## Set up the tank

On the fuel card, tap “Set up the tank”:

- **Tank capacity,** in liters.
- **Level sensor:** if the GPS device measures fuel, choose which of the values it sends is the level, and how the reading arrives (as a percentage, in liters or as a raw sensor value). A raw sensor value needs a calibration table: for each reading, how many liters there are. You build it by filling the tank in parts and noting the reading at each point.
- **Engine fuel counter:** some devices read from the vehicle's computer how much fuel the engine has used. It is the most accurate value: if you choose it, the real consumption comes from there.
- **Expected consumption:** how many liters per 100 km while driving and how many per hour while idling. It is optional. Without a sensor, consumption is estimated with it; with a sensor, it is compared with what the sensor showed.

It needs the level sensor, the counter or the expected consumption. Without a level sensor, fill-ups and drains cannot be seen.

## The card and consumption

The card shows the liters in the tank and its percentage. “Consumption” opens the detail for a period (today, yesterday, 7 days or 30 days):

- the distance, the real consumption and the expected consumption, and whether it used more or less than expected;
- the efficiency, in liters per 100 km;
- what was filled, what was used idling and what was drained;
- the cost per kilometer and what was paid, with the fill-ups recorded with their total;
- the chart of the tank level, and the list of fill-ups and drains;
- consumption by driver, if the account has [Driver](./drivers.md).

## Fill-ups, drains and theft

With the level sensor, the platform sees sudden changes in the tank. They count from 5 liters, or from 5% of the tank if that is more.

- **Fill-up:** the level goes up. It is noted among the events.
- **Drain:** the level drops suddenly with the vehicle stopped. It alerts.
- **Possible fuel theft:** the level drops with the engine off. It alerts.

The alerts show among [the events](../using/alerts.md), and reach people outside the platform with [a notification](../using/notifications.md), like the others.

## Fill-ups

“Fill-ups” shows the ones in each period, next to the fill-ups the sensor detected:

- **Record:** the date and time, the liters and, if you like, the total paid, the currency, the odometer, the station and a note, such as the voucher number.
- **A detected fill-up that was not recorded** can be recorded from there, with the liters the sensor saw. If other liters are recorded than what the tank went up, the difference shows.
- **Import:** upload a CSV file, like the one a spreadsheet exports or a fuel card provides, for every vehicle in the account at once. It has the vehicle (its name or its plate), the date and the liters, and it can also have the time, the total, the currency, the odometer, the station and a note. “Download a template” brings an example. What was already recorded is not repeated.

In “Account fuel settings” you choose the currency for fill-ups. If the account has [Fleet](./fleet.md), fill-ups with their total go into its expenses on their own.
