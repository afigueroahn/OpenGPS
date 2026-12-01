# Move an installation

To take a platform that already works, with its accounts, vehicles and history, to a new server:

1. **On the current server**, make a backup from the console (“Back up now”) and download its three files. With external storage, they are also in the bucket.
2. **Copy the `AUTH_SECRET`** from the current server's `.env` (`/opt/opengps/.env`) (in Dokploy, from the *Environment* tab). That way the keys saved in the console can still be read and, if the domain is the same, open sessions stay valid. Pass it from server to server over SSH; never by email or chat.
3. **On the new server**, install from scratch with [this guide](./before.md). Before the first `up`, replace the generated `AUTH_SECRET` in its `.env` with the current server's.
4. **Create the first account** as soon as the web opens, even if it is temporary: it disappears when restoring.
5. **Restore the backup.** With external storage, from the new server's console: in Storage, enter the details of the same bucket and the same folder; in Backups, press “Search storage” and then “Restore” on the backup. If you have its three files on your computer, follow [Restore a backup by hand](./backups.md#by-hand).
6. **Move the traffic.** With the tunnel: remove the public hostnames from the current server's tunnel and add them to the new one's. With another proxy: change the domain and `api` records to the new IP. In both cases, change `gw` to the new IP: devices set up with `gw.your-domain.com` reach the new server on their own as soon as the change propagates; those set up with the old IP have to be changed one by one.
7. If the domain also changes, update `PUBLIC_URL` and the redirect address in each sign-in app (Google, GitHub…). Links already sent with the previous domain stop opening.
8. Leave the current server on for a couple of days, in case you need to go back, and then turn it off.
