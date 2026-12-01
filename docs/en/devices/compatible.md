# Compatible devices

OpenGPS recognizes more than 500 GPS device models, grouped into nine families. A family brings together the devices that speak the same protocol and connect to the same port on the platform. The model list comes from Traccar's list of supported devices, the receiver the platform uses to talk to the devices.

## The families

| Family | Examples | Port | Identified by |
| --- | --- | --- | --- |
| Teltonika FM series | FMC920, FMC130, FMC150, FMC003, FMC650, FMB920 | 5027 | IMEI |
| Concox, Jimi and GT06 compatibles | GT06N, VL103M, VL802, WeTrack2 | 5023 | IMEI |
| SinoTrack, MiCODUS and H02 compatibles | ST-901, ST-906, MV720 | 5013 | The 10-digit ID on its label |
| Coban TK103 and GPS303 | TK103A, TK103B, GPS303F, GPS303G | 5001 | IMEI |
| Generic TK103 and clones | TK103 from other makers, Xexun | 5002 | ID |
| Devices with the JT808 protocol | Jimi VL502 and other Chinese devices with JT/T 808 | 5015 | The terminal ID |
| Queclink GV and GL series | GV58LAU, GV310LAU, GL300 | 5004 | IMEI |
| Suntech ST series | ST8310U, ST4315U, ST310U | 5011 | ID |
| Ruptela Eco and Pro | Eco5, Eco5 Lite, Pro5 | 5046 | IMEI |

Besides the examples, each family has its known models: for example, more than 100 from Concox, Jimi and other GT06-compatible brands, and about 100 from Queclink.

## Find out whether your device works

When you [add a GPS](../getting-started/first-gps.md), search for its brand or model in “Brand or model of your GPS”. If it shows up, it works.

- **If the brand shows up but not the model,** choose “another model” of that brand: devices from the same brand usually speak the same protocol.
- **If you do not know which family it belongs to,** look in its manual for the protocol (such as GT06, H02 or JT808) or the commands it is set up with, and compare them with [each family's](./setup.md).
- **If you choose a family and the device does not report,** it may belong to another one. For example, a TK103 that does not show up usually belongs to the Coban family.
- **If your device is not in any of these families,** the platform does not receive it yet.

## What each device sends

All of them send their position and speed. The rest depends on the device: the engine status, the batteries, the signal, the panic button, remote locking, the driver's key, engine data (OBD or CAN) or a fuel sensor only show up if the device has them and sends them. The modules that use them, such as [Diagnostics](../modules/diagnostics.md) or [Fuel](../modules/fuel.md), say what is needed.
