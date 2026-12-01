# Driver

This module keeps a profile for each driver, knows who drives each vehicle and measures how they drive, with a score and their time behind the wheel.

Whoever operates the platform turns it on for your account. With the module on, the list adds “Drivers”, and each vehicle's panel, its driver.

## Drivers

In “Drivers”, tap “New” and enter their name. The rest is optional: the license, the phone, the ID key and notes.

- **Inactive:** they are no longer assigned vehicles, and their history stays in the reports. It is the right choice when someone stops working at the company.
- **Delete the profile:** what they drove stays in the reports as driven with no assigned driver.

The account's owner, administrators, operators and custom roles given that permission add drivers, assign them and change how driving is measured.

## Who drives each vehicle

- **By hand:** in the vehicle's panel, choose the driver in “Vehicle's driver”.
- **With their key:** if the GPS device has a reader, using their key or card makes them that vehicle's driver. If the device reads a key that belongs to nobody, the panel shows it with “Add the driver of this key”.

What a vehicle covers with no driver does not count for anyone.

## The score

In “Ranking” you see who drives best in a period (today, yesterday, 7 days or 30 days), and you can filter by group.

The score goes from 0 to 100. It starts at 100 and drops with each event, according to how many there were per 100 km driven:

| Event | Points it takes off |
| --- | --- |
| Hard acceleration | 3 |
| Hard braking | 4 |
| Sharp turn | 3 |
| Speeding | 5 |

For example, one hard brake in 100 km leaves the score at 96. With less than 10 km driven there is no score, because the sample is too small. Hard acceleration, hard braking and sharp turns are reported by the GPS device, if it detects them. Speeding counts when it goes over 100 km/h for 10 seconds.

Tap a driver to see their detail: the distance, the time behind the wheel, the longest stretch without a rest, the shifts that went over the maximum, what took points off, each shift and its events.

## Time behind the wheel

The platform alerts if a driver has been driving too long:

- more than 4 hours straight;
- more than 10 hours in the shift.

A pause of 30 minutes or more counts as a rest, and a shift ends with a rest of 8 hours or more. These alerts show among [the events](../using/alerts.md), and reach people outside the platform with [a notification](../using/notifications.md), like the others.

## How driving is measured

In “Drivers”, the settings button opens “How driving is measured”, which applies to the whole account:

- the top speed, and how many seconds speeding has to last to count;
- the most continuous driving, and from how long a pause counts as a rest;
- the most driving per shift.
