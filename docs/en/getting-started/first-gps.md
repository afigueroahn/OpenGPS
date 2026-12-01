# Add your first GPS

You need the GPS device, a SIM card with mobile data and a few minutes.

## Before you start

- **A compatible device.** OpenGPS knows hundreds of models from the most used brands, such as Teltonika, Queclink, Concox, Coban and Suntech: they are in [Compatible devices](../devices/compatible.md).
- **A SIM card with data**, active and without a PIN, inside the device, and your carrier's APN at hand.
- **The device's IMEI or identifier.** It is on its label or on its box. The IMEI has 15 digits.

## Step by step

1. On the map, tap “Add my GPS”. If you already have vehicles, tap “Add GPS” in the list.
2. **Your vehicle:** give it a name to recognize it on the map, such as “White van”, and, if you like, its plate.
3. **Your GPS:** search for the brand or the model, for example FMC920, ST-901 or GT06N. If yours is not there, choose “another model” of its brand. Enter the IMEI or the identifier, without spaces, and tap “Add GPS”.
4. **Connection:** the page shows you what to set on your model, with your platform's server and port:
   - prepare the SIM;
   - set the APN;
   - point it to the server;
   - on some models, the identifier or turning on sending over data;
   - turn it on.

   It is almost always set with text messages to the SIM's number, with the commands the page shows. They are the usual ones of each brand: if your model uses others, look in its manual for how to change the server and the port. Each family's steps are also in [Set up the device](../devices/setup.md).

   The page does not change how often the device reports: it keeps the interval it has. If you want another one, your model's manual says how to change it.
5. Connect the device to the vehicle's power and leave it under open sky for a few minutes. When it sends its first position, the page says it is reporting, and you see it on the map.

## If it does not report

The GPS has a time limit to send its first report, and the page tells you how many minutes are left. From the factory it is one hour, and whoever operates the platform can change it.

- If you close with “I'll set it up later”, the GPS keeps waiting while the time lasts. Opening the vehicle shows you the steps again.
- If the time runs out with no signal, the identifier is freed: check the setup and add it again.

## From the app

The iPhone and Android app also adds GPS devices, with the same steps.

With the GPS reporting, go on to [the live map](../using/live-map.md).
