# The variables

The variables tell the platform its address, its secrets and how to start. They go in the installation's `.env` file, next to `docker-compose.yml`, or in the Dokploy or Coolify panel.

Only three are required. If one is missing, the deployment stops and says which.

| Variable | What it is |
|---|---|
| `PUBLIC_URL` | The web's address, as people open it: `https://your-domain.com` |
| `AUTH_SECRET` | Signs the sessions and encrypts the keys saved in the console |
| `POSTGRES_PASSWORD` | The password of the database's only user. Letters and numbers only: it goes inside an address |

`generate-env.sh` generates both secrets. The database's user, password and name only apply the first time it starts: changing them later means changing them inside the database too. `AUTH_SECRET` is not changed once in use: it ends every session and forces you to enter the keys saved in the console again.

The optional ones:

| Variable | Default | What it is |
|---|---|---|
| `POSTGRES_USER` | `postgres` | The database's only user, for the platform, the devices and the backups. Letters, numbers and `_` |
| `POSTGRES_DB` | `opengps` | The name of the platform's database; the devices' one is always `traccar` |
| `APP_NAME` | `OpenGPS` | The name the platform starts with: on the web, the app, emails, notifications and passkeys. It is changed later in the console, in Settings. Dokploy does not pass it, because it writes the compose file's internal name there |
| `UPDATE_REPOSITORY` | `afigueroahn/OpenGPS` | The GitHub repository whose releases are the new versions: the owner sees them in Administration → System → Updates. Empty, the platform does not check |
| `COMPOSE_PROJECT_NAME` | `opengps` | Docker Compose only: the name of the group of containers |
| `WEB_PORT` | `3000` | `docker-compose/` only: the server port where the web answers |
| `CLOUDFLARE_TUNNEL_TOKEN` | | `cloudflare/` only, and required there: the tunnel's token |
| `POSTGRES_TUNE_MEMORY`, `TRACCAR_JAVA_OPTS` | | For servers with 2 GB or less: `768MB` and `-Xmx320m` |

Everything else is set up from the platform's console, with the first account (see [Set up from the console](https://github.com/afigueroahn/OpenGPS/blob/main/deploy/README.md#configurar-desde-la-consola), still in Spanish until it moves here).
