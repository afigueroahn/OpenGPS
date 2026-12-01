# Anti-theft and commands

This module helps protect vehicles and get them back: it locks the engine remotely, has a mode for when a vehicle is stolen, and keeps track of security incidents.

Whoever operates the platform turns it on for your account. With the module on, each vehicle's panel adds its security card, and the list adds “Incidents”.

## Lock the engine

It takes a GPS device that supports remote locking. When the device reports, the panel says whether it supports it.

1. In the vehicle's panel, tap “Lock the engine”.
2. The page shows the vehicle's speed and its last position.
3. Type LOCK to confirm, and tap “Lock”.

To keep it safe:

- The command only goes out with the vehicle under 10 km/h and with a position less than 90 seconds old. The engine of a moving vehicle is never cut.
- If it is not safe right now, the command waits and goes out on its own as soon as the vehicle drops below 10 km/h. If that does not happen within 30 minutes, it is cancelled. “Cancel the command” withdraws it earlier.
- Who gave the command, and when, is recorded.

To give the engine back, tap “Unlock the engine” and type UNLOCK.

The panel says how each command ended: whether the device confirmed it applied it, whether it went out but the device does not report whether it applied it, or whether it did not complete.

The account's owner, administrators and custom roles given that permission send commands. Operators do not.

## Recovery mode

If a vehicle was stolen, turn on recovery mode in its panel:

- The device reports every 10 seconds, if it supports changing how often it reports.
- A link for the authorities is created, which shows live where the vehicle is, with no account needed. Give it to the police or to whoever will recover it. Copy it right then: for security it is not shown again.
- The link lasts 72 hours, or until you turn the mode off.
- An incident is opened for the vehicle.

When you turn it off, the link stops working and the device goes back to reporting every 30 seconds. Whoever can send commands turns it on and off.

## Incidents

An incident gathers everything that happens with a vehicle in a security case. Open them from the list, in “Incidents”, which shows how many are unattended.

They open on their own with:

- the panic button, GPS device tampering or a possible signal jammer, which are a priority;
- towing, the battery being disconnected or a parked vehicle that moves.

With “Report” you open one for what the GPS device does not report on its own: a theft someone tells you about on the phone, a crash, a holdup.

A vehicle has only one open incident at a time: whatever happens next is added to its timeline.

- **Handle:** “Handle” takes it, and it shows who is handling it.
- **Timeline:** the alarms, the commands, the notes and the evidence, in order. “Add a note” says what was done, and “Attach evidence” uploads photos (JPG, PNG, WebP) or a PDF of up to 8 MB, such as the police report.
- **Close:** “Close incident” asks how it ended (vehicle recovered, false alarm, resolved or other) and for an optional note. A closed incident no longer takes notes or evidence.

When someone presses the panic button, the account's owner and administrators get an email right away. If it stays unattended, they get it again at 5 and at 15 minutes.

The account's owner, administrators, operators and custom roles given that permission handle and close incidents.
