# Before installing

The platform installs with Docker, in whatever way suits each server. Each way is a folder with its own `docker-compose.yml`:

| Folder | For which server | How the web gets there |
|---|---|---|
| [`docker-compose/`](https://github.com/afigueroahn/OpenGPS/blob/main/deploy/docker-compose/docker-compose.yml) | Any server with Docker | On a port of the server, over HTTP. If you want HTTPS, your own proxy adds it |
| [`caddy/`](https://github.com/afigueroahn/OpenGPS/blob/main/deploy/caddy/docker-compose.yml) | Any server with Docker and a domain | Through Caddy, which adds HTTPS and gets the certificate on its own, on ports 80 and 443 |
| [`cloudflare/`](https://github.com/afigueroahn/OpenGPS/blob/main/deploy/cloudflare/docker-compose.yml) | Any server with Docker, with the domain on Cloudflare | Through a Cloudflare tunnel, with HTTPS and without opening ports 80 and 443 |
| [`dokploy/`](https://github.com/afigueroahn/OpenGPS/blob/main/deploy/dokploy/docker-compose.yml) | A server with [Dokploy](https://dokploy.com) | Through Dokploy's proxy, which sets the domain and its certificate |
| [`coolify/`](https://github.com/afigueroahn/OpenGPS/blob/main/deploy/coolify/docker-compose.yml) | A server with [Coolify](https://coolify.io) | Through Coolify's proxy, which sets the domain and its certificate |

This guide goes from a freshly created server to the platform up and running, with its backups.

These files come with them:

| File | What for |
|---|---|
| [`.env.example`](https://github.com/afigueroahn/OpenGPS/blob/main/deploy/.env.example) | The variables, with what each one does |
| [`build.yml`](https://github.com/afigueroahn/OpenGPS/blob/main/deploy/build.yml) | Build the images from the code, to develop or test a change before publishing it. It goes after the compose file of any of the Docker Compose ways |
| [`generate-env.sh`](https://github.com/afigueroahn/OpenGPS/blob/main/deploy/generate-env.sh) | Writes the variables with their secrets already generated |
| [`opengps.Dockerfile`](https://github.com/afigueroahn/OpenGPS/blob/main/deploy/opengps.Dockerfile) | The platform: the image with the web inside |
| [`postgres.Dockerfile`](https://github.com/afigueroahn/OpenGPS/blob/main/deploy/postgres.Dockerfile) | The database, with [`postgres-init.sh`](https://github.com/afigueroahn/OpenGPS/blob/main/deploy/postgres-init.sh), which creates the `traccar` database the first time it starts |
| [`helper.Dockerfile`](https://github.com/afigueroahn/OpenGPS/blob/main/deploy/helper.Dockerfile) | The platform's helper, with [`helper.sh`](https://github.com/afigueroahn/OpenGPS/blob/main/deploy/helper.sh): it installs a new version when one is requested from the console |

The Docker Compose ways start four containers; Dokploy and Coolify, the first three:

| Container | What it does | Port |
|---|---|---|
| `opengps` | The platform: the web and the API together, the session, the live map, the tasks and the backups | 3000, inside the Docker network. With `docker-compose/`, also on a port of the server |
| `traccar` | The entry point for GPS devices | 5001, 5002, 5004, 5011, 5013, 5015, 5023, 5027 and 5046, over TCP and UDP, published on the server |
| `postgres` | The `opengps` (the platform) and `traccar` (the devices) databases, with a single user, `postgres` by default | 5432, only inside the Docker network |
| `helper` | The platform's helper, the only one with access to Docker: it installs the new versions requested from the console. Dokploy and Coolify do not have it, because there you update by deploying again | None |

Two ways add a fifth: `caddy/` brings `caddy`, the proxy with HTTPS, and `cloudflare/` brings `tunnel`, the Cloudflare tunnel.

The two databases, inside:

| | Platform | GPS devices |
|---|---|---|
| Engine | PostgreSQL 18 with TimescaleDB | The same |
| Database | `POSTGRES_DB` (`opengps` by default) | `traccar`, always |
| User and password | `POSTGRES_USER` (`postgres` by default) and `POSTGRES_PASSWORD` | The same |
| Host and port, inside Docker | `postgres:5432` | The same |
| Schemas | `gps` (vehicles, positions, alerts, modules, settings) and `auth` (people, sessions, accounts and invitations); `public` stays empty | `public`, with Traccar's `tc_*` tables |

The web and the API go on the same port on purpose: on different ports they would be two sites for the browser, and the session and the web's calls to the API would stop working.

In all of them, the server publishes the device ports, and the database is not published. The web comes out over HTTP on port 3000 of the `opengps` container. What changes from one way to another is who carries it to the browser: a port of the server, Caddy, the Cloudflare tunnel, or the Dokploy or Coolify proxy.

The images come already built, for Intel/AMD and ARM processors: each version publishes them on `ghcr.io/afigueroahn/` and the server only downloads them. Each compose file has the version it installs written in it: the latest version's installs the latest, without writing its number anywhere.

## What you need

| What | What for | Notes |
|---|---|---|
| A server (VPS) with a fresh Ubuntu 24.04 or 26.04 | Where everything runs | A fixed public IP. To start with a few devices: 1 vCPU and 2 GB. To open to the public: 2 vCPU, 4 GB and 50 GB of disk. Any provider works (Vultr, DigitalOcean, Hetzner, Linode…), or a server with Dokploy |
| A domain | The web's address | With access to create DNS records. For the tunnel, the domain has to be on Cloudflare (the free account is enough) |
| An outgoing email account (SMTP) | Confirming accounts, invitations, alerts and reports | Server, port, user, password and sender. For example Google Workspace, Microsoft 365, Brevo, Amazon SES or your hosting's email |
| Your SSH key | Getting into the server | Your computer's: `~/.ssh/id_ed25519.pub` |

Optional, added later from the platform's console:

- S3 (or compatible) storage, to also keep the backups outside the server. It is needed before opening to the public.
- A Twilio account, for text message notifications.
- OAuth apps from Google, GitHub, Facebook or Apple, to sign in with those accounts.
