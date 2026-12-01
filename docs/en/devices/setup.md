# Set up the device

When you [add a GPS](../getting-started/first-gps.md), the wizard shows its family's steps with your platform's server already in place. Here are the same steps, to keep them at hand or check them before buying a device.

In the commands:

- **YOUR_SERVER** and **IP** are your platform's server address, by name or by IP, as the wizard shows it.
- **YOUR_APN**, **USER** and **PASSWORD** are your carrier's mobile data settings.
- Text messages are sent to the number of the SIM inside the device.

The commands are the usual ones for each family. If your model uses others, look in its manual for how to change the server and the port.

## For all of them

1. **Get the SIM ready:** with active mobile data and no PIN. Have your carrier's APN at hand.
2. **Set up the device** with its family's steps (below).
3. **Turn it on:** connect it to the vehicle's power and leave it under open sky for a few minutes. When it sends its first position, you see it on the map.

## Teltonika FM series

Port 5027. Identified by its IMEI.

- **APN:** with Teltonika Configurator (USB or Bluetooth), or with this text message. The message starts with two spaces when the device has no SMS user or password.

  ```
    setparam 2001:YOUR_APN;2002:USER;2003:PASSWORD
  ```

- **Server:** domain YOUR_SERVER, port 5027, TCP protocol. By text message:

  ```
    setparam 2004:YOUR_SERVER;2005:5027;2006:0
  ```

## Concox, Jimi and GT06 compatibles

Port 5023. Identified by its IMEI.

- **APN:**

  ```
  APN,YOUR_APN#
  ```

- **Server:** the 1 means the server goes by name.

  ```
  SERVER,1,YOUR_SERVER,5023,0#
  ```

  With an IP it would be `SERVER,0,IP,5023,0#`.

## SinoTrack, MiCODUS and H02 compatibles

Port 5013. Identified by the 10-digit ID on its label, not by the IMEI.

- **APN:** 0000 is the factory password.

  ```
  8030000 YOUR_APN
  ```

- **Server:** on SinoTrack, `8040000 IP 5013`. On MiCODUS, `adminip123456 IP 5013`.

## Coban TK103 and GPS303

Port 5001. Identified by its IMEI. 123456 is the factory password.

- **APN:** `apn123456 YOUR_APN`
- **Server:** `adminip123456 IP 5001`
- **Sending over data:** `gprs123456`

## Generic TK103 and clones

Port 5002. Identified by its ID. 123456 is the factory password.

- **APN:** `apn123456 YOUR_APN`
- **Server:** `adminip123456 IP 5002`

If the device does not show up within a few minutes, it belongs to the Coban family: add it with that family.

## Devices with the JT808 protocol

Port 5015. Identified by the terminal ID.

- **Server:** YOUR_SERVER (or IP), port 5015, TCP. On Jimi devices it is done with `SERVER,1,YOUR_SERVER,5015,0#`; for other brands, check their manual.
- **Identifier:** use the terminal number the device reports, usually 12 digits. If it does not connect with the IMEI, try that number.

## Queclink GV and GL series

Port 5004. Identified by its IMEI.

- **Server:** with Queclink's Manage Tool, TCP report mode, main server YOUR_SERVER (or IP), port 5004 and your carrier's APN.

## Suntech ST series

Port 5011. Identified by its ID.

- **Server:** with Suntech's SyncTrak, in the network parameters, server YOUR_SERVER (or IP), port 5011, TCP and your carrier's APN.
- **Identifier:** the device ID that SyncTrak or its label shows.

## Ruptela Eco and Pro

Port 5046. Identified by its IMEI.

- **Server:** with Ruptela's Device Center, in the connection, server YOUR_SERVER (or IP), port 5046, TCP protocol and your carrier's APN.

## If it does not report

Check that the SIM has data and that the device has the right server and port. The time limit for the first report, and what happens if it runs out, is in [Add your first GPS](../getting-started/first-gps.md#if-it-does-not-report).
