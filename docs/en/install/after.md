# After installing

With the platform running, create the first account, set it up from the console and connect the GPS devices.

## The first account

**As soon as the web opens, create your account.** While the platform has no owner and no email set up, the first account gets in without confirming its email and becomes the **platform owner**: it sees the “System” group in Administration and its account cannot be deleted. That is why it should be you, before anyone else. Then, in Notification channels → Email, set up outgoing email: from then on, new accounts confirm their email as usual.

## Set up from the console

On the web, your profile's menu → **Administration**, **System** group. Each screen is explained in [Running the platform](../platform/accounts.md).

1. **Notification channels → Email:** the outgoing mail server (server, port, security, user, password and sender). Test it with “Send test”. The sender should be from a domain whose email has SPF and DKIM, or the messages land in spam. If you have Twilio, enter its details; if you have another system (for example an SMS gateway), set it up in Custom.
2. **Settings:**
   - the platform's name, open sign-up or invitation only, default language and password policy;
   - passkeys (Face ID, fingerprint, Windows Hello or a physical key), on by default. They only work with HTTPS and a domain, not over HTTP or with an IP. They belong to the platform's domain: if it changes, each person's stop working;
   - quotas and modules for new accounts;
   - the map style and the address service (address, identification and wait between requests), which comes on with OpenStreetMap's free public one: one request per second. Empty turns it off;
   - the routing service, which traces the simulator's routes along streets and comes on with OSRM's public one on OpenStreetMap data: one request per second and no availability guarantee. Empty turns it off, and routes are traced with straight lines;
   - time limits: first report, GPS devices waiting, history and Traccar's copy;
   - the alert email and the disk limit;
   - the contact email of the legal texts.
3. **Sign-in** (optional): create the app in Google, GitHub, Facebook or Apple with the *redirect address* each window shows (`https://your-domain.com/api/auth/callback/…`) and enter its keys here.
4. **Storage:** your S3 details and “Test the connection”.
5. **Backups:** how often and how many days they are kept, and “Back up now” to check it works.
6. **System notifications:** who to notify about a failed backup, a full disk or devices that stop reporting.

## Connect the GPS devices

Each account adds its devices with “Add GPS”: it chooses the brand or model and the platform shows which server and port to point it to (`gw.your-domain.com`, or the IP if the device only accepts numbers) and the messages to set it up. The device needs a SIM card with data. The device families and their steps are in [GPS devices](../devices/compatible.md).

| Family | Port |
|---|---|
| Coban | 5001 |
| Generic TK103 and clones | 5002 |
| Queclink | 5004 |
| Suntech | 5011 |
| SinoTrack / MiCODUS | 5013 |
| JT808 | 5015 |
| Concox / Jimi | 5023 |
| Teltonika | 5027 |
| Ruptela | 5046 |

### Test without devices

In **Administration → System → Simulator** the platform owner creates simulated devices, which connect to the receiver like a real GPS and drive along a route. It is useful to check a new installation end to end: add a GPS with “Add GPS” using the identifier the simulator gives, start it and watch it move on the map. For now it speaks Teltonika and SinoTrack / MiCODUS. Its routes are built in the “Routes” tab: from one address to another along streets, or by marking points on the map.
