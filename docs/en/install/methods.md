# The ways to install

Each way to install carries the web to the browser in its own way. First, [prepare the server](./server.md) and have [the variables](./variables.md) at hand.

## With Docker Compose, on a port of the server

The simplest way: the web answers on a port of the server, over HTTP. It suits an internal network, or putting your own proxy with HTTPS in front. Over HTTP there are no passkeys: they need HTTPS and a domain.

On the server, in the folder with the version's files:

```bash
cd /opt/opengps
sh generate-env.sh http://SERVER-IP:3000 .env
docker compose up -d
```

The address you give `generate-env.sh` is the one people open in the browser: it goes into `PUBLIC_URL`. The first time takes a few minutes: as long as downloading the images takes. To see how it is going: `docker compose ps`. The containers should say `Up`, and `postgres`, `traccar` and `opengps` also `(healthy)`.

The web opens at `http://SERVER-IP:3000`. The port is changed with `WEB_PORT` in `.env`. If the provider has its own firewall, it has to be opened there.

**With your own proxy and HTTPS.** `PUBLIC_URL` is then `https://your-domain.com`, and the proxy sends the domain to the platform:

- If the proxy is installed on the server, it sends it to `http://127.0.0.1:3000`. So that port cannot be seen from outside, close it in the provider's firewall: `ufw` does not reach the ports Docker publishes.
- If the proxy is another container (Nginx Proxy Manager, Traefik…), it joins the platform's network, `opengps_default` (`<COMPOSE_PROJECT_NAME>_default` if you changed the name), and sends it to `http://opengps:3000`. In the proxy's compose file, with OpenGPS already up, because the network is created with it:

  ```yaml
  services:
    proxy:
      networks: [default, opengps]
  networks:
    opengps:
      name: opengps_default
      external: true
  ```

To get into the database with a tool: `docker compose exec postgres psql -U postgres opengps`.

To watch the platform's log live: `docker compose logs -f opengps`.

## With Docker Compose and Caddy

Caddy sets up the domain with HTTPS: it requests the certificate on its own the first time and renews it. It needs the domain to already point to the server and ports 80 and 443 to reach it.

1. Create the domain's DNS record (type A) to the server's IP. If the domain is on Cloudflare, leave it as “DNS only” (gray cloud): that way Caddy can get the certificate.
2. Open ports 80 and 443 in the provider's firewall, if there is one. On the server: `ufw allow 80/tcp` and `ufw allow 443`.
3. With the `docker-compose.caddy.yml` compose file downloaded as `docker-compose.yml`:

   ```bash
   cd /opt/opengps
   sh generate-env.sh https://your-domain.com .env
   docker compose up -d
   ```

   The `caddy` container shows up. A few seconds after it starts, `https://your-domain.com` opens with its certificate. If not, `docker compose logs caddy` says why it could not get it.

This way requires Docker Compose 2.23.1 or later (`docker compose version`), because Caddy's configuration goes inside the compose file.

## With Docker Compose and a Cloudflare tunnel

The tunnel carries the domain with HTTPS to the platform without opening ports 80 and 443: the server only lets in SSH and the GPS devices. The `tunnel` container goes out to Cloudflare, and Cloudflare provides the certificate.

1. The domain has to be in your Cloudflare account.
2. In Cloudflare, **Zero Trust → Networks → Tunnels**, create a tunnel: type *Cloudflared*, environment *Docker*. Copy its token: it is the long text after `--token` in the command Cloudflare shows. There is no need to run that command.
3. In the tunnel, add a *public hostname*: `your-domain.com`, with service **HTTP** and address **`opengps:3000`**. Cloudflare creates its DNS record on its own. If there was already a record with that name, delete it first.
4. On the server, with the `docker-compose.cloudflare.yml` compose file downloaded as `docker-compose.yml`, generate the variables:

   ```bash
   cd /opt/opengps
   sh generate-env.sh https://your-domain.com .env
   ```

   Then open `.env` with `nano` and fill in the token:

   ```
   CLOUDFLARE_TUNNEL_TOKEN=the-tunnel-token
   ```

   Type the token directly on the server. Do not send it by email or chat. Save with `Ctrl+O`, Enter and `Ctrl+X`.

5. Start the platform:

   ```bash
   cd /opt/opengps && docker compose up -d
   ```

   The `tunnel` container shows up, and in Cloudflare the tunnel turns *Healthy*.

6. Create the `gw` record (A, “DNS only”) to the server's IP, as [Point the domain](./server.md#point-the-domain) says.
7. Optional: for `www`, create a redirect rule in Cloudflare (*Rules → Redirect Rules*) from `www.your-domain.com` to `https://your-domain.com`. The `www` name needs a record with Cloudflare's proxy turned on: you can also add it as a public hostname of the tunnel.

## With Dokploy

1. **Project:** in Dokploy, *Projects → Create Service → Compose*. As the source, the repository `https://github.com/afigueroahn/OpenGPS`, branch `main`. In *Compose Path*: `./deploy/dokploy/docker-compose.yml`.
2. **Variables:** on your computer, with `generate-env.sh` and `env.example` from the latest version (see [Prepare a new Ubuntu server](./server.md#prepare-a-new-ubuntu-server), step 9), `sh generate-env.sh https://your-domain.com` prints the variables with the secrets already generated. Paste them in the *Environment* tab. The secrets stay in Dokploy: do not send them by email or chat.
3. **Domain:** in the *Domains* tab, add `your-domain.com` to the **`opengps`** service, port **3000**, with HTTPS and the Let's Encrypt certificate. The domain's DNS record points to the Dokploy server.
4. **GPS devices:** the `gw` record points straight to the server (on Cloudflare, “DNS only”) and their ports are opened in the firewall. They do not go through Dokploy's proxy: Dokploy publishes them as they are.
5. **Deploy.** The first time takes a few minutes, as long as downloading the images takes. When `https://your-domain.com` opens, create your account right away.

To install a new version, press *Deploy*: the `main` compose file always names the latest published version.

Earlier installations also had the `helper` service, which is no longer used: if it still shows up after deploying, stop it and delete it.

## With Coolify

1. **Project:** in Coolify, *Projects → New → Public Repository*, with `https://github.com/afigueroahn/OpenGPS` and the `main` branch. In *Build Pack*, **Docker Compose**; in *Base Directory*, `/`; in *Docker Compose Location*, `/deploy/coolify/docker-compose.yml`.
2. **Variables:** there are none to write. Coolify generates the secrets, and the web's address is the domain from the next step.
3. **Domain:** in the **`opengps`** service, in *Domains*, enter `https://your-domain.com:3000`. The `:3000` is the container port Coolify sends the domain to; the web opens at `https://your-domain.com`, with its certificate. The domain's DNS record points to the Coolify server.
4. **GPS devices:** the `gw` record points straight to the server (on Cloudflare, “DNS only”) and their ports are opened in the firewall. They do not go through Coolify's proxy: Coolify publishes them as they are.
5. **Deploy.** The first time takes a few minutes, as long as downloading the images takes. When `https://your-domain.com` opens, create your account right away.

To install a new version, press *Redeploy*: the `main` compose file always names the latest published version.

Earlier installations also had the `helper` service, which is no longer used: if it still shows up after deploying, stop it and delete it.
