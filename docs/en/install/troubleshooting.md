# If something does not work

What usually fails, where to look, and what is worth knowing about an installation.

| What happens | What to check |
|---|---|
| The web does not open or Cloudflare shows an error | `docker compose ps`. With the tunnel: that `tunnel` is `Up`, its log (`logs tunnel`), the token in `.env` and that the public hostnames point to HTTP `opengps:3000`. With Caddy: its log (`logs caddy`), that the domain points to the server and that ports 80 and 443 are open. With another proxy: that it has joined the `opengps_default` network and ports 80 and 443 are open |
| The confirmation email does not arrive | Notification channels → Email and “Send test”; the spam folder; the log with `logs opengps` |
| The devices do not connect | `gw` with Cloudflare's proxy turned off; the device ports open over TCP and UDP in the provider's firewall and in `ufw` |
| The server runs out of memory | `POSTGRES_TUNE_MEMORY` and `TRACCAR_JAVA_OPTS`, swap, or a plan with more memory |

## Worth knowing

- **The platform's helper has access to Docker** (it mounts `/var/run/docker.sock`) to install the new versions requested from the console, and it sees the installation's folder (`docker-compose.yml` and `.env`). It is only in the Docker Compose ways. It is the only service with that access and it opens no port. If you do not want it, remove the `helper` service from the Compose file: versions are then installed by hand, and backups are still made and restored from the console.
- **One installation per server receives devices.** The device ports are fixed: two installations on the same server cannot use them at once.
- **The visitor's IP** is taken by the platform from what the proxy in front writes, if that proxy is on a private network (like Dokploy's). Behind Cloudflare and Dokploy at once, Cloudflare's shows, unless Dokploy's proxy is set up to trust Cloudflare. It only affects the log and the attempt limits.
- **The legal texts** do not name an owner or a country: they say “whoever provides the service at” your domain, and give the contact email you set in Settings. Privacy laws often require identifying who is responsible: check it with whoever advises you on legal matters.
