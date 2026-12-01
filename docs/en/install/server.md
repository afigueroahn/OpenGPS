# Prepare the server

These steps get a freshly created Ubuntu 24.04 or 26.04 server ready: with Docker, with its firewall, with the latest version's files and with the domain pointing to it. First, choose [the way to install](./before.md).

## Prepare a new Ubuntu server

With Dokploy or with Coolify, prepare the server the way they say and continue at [Point the domain](#point-the-domain).

1. In the provider's panel, create the server with Ubuntu, in the region closest to your users, and add your SSH key. Write down its public IP.
2. If the provider has its own firewall, open in it:
   - 22, over TCP, to get in through SSH;
   - 5001, 5002, 5004, 5011, 5013, 5015, 5023, 5027 and 5046, over TCP and UDP: that is where the GPS devices come in;
   - 80 and 443, over TCP, only if HTTPS is added by a proxy on the server, as with `caddy/`. With the Cloudflare tunnel they are not needed.
3. Get into the server from your computer:

   ```bash
   ssh root@SERVER-IP
   ```

4. Bring the system up to date, with the time in UTC:

   ```bash
   apt-get update && apt-get -y upgrade
   apt-get -y install ca-certificates curl git ufw unattended-upgrades
   timedatectl set-timezone UTC
   ```

5. Install Docker with Docker's official script. It brings Docker Compose:

   ```bash
   curl -fsSL https://get.docker.com | sh
   docker compose version
   ```

6. On servers with 2 GB or less, create 2 GB of swap (if `swapon --show` shows none):

   ```bash
   fallocate -l 2G /swapfile && chmod 600 /swapfile && mkswap /swapfile && swapon /swapfile
   echo '/swapfile none swap sw 0 0' >> /etc/fstab
   ```

7. Set up the server's firewall: SSH and the device ports, nothing else.

   ```bash
   ufw default deny incoming
   ufw default allow outgoing
   ufw allow 22/tcp
   for p in 5001 5002 5004 5011 5013 5015 5023 5027 5046; do ufw allow $p; done
   ufw --force enable
   ```

   If HTTPS is added by a proxy on the server, also open `ufw allow 80/tcp` and `ufw allow 443/tcp`. Docker publishes its ports on top of `ufw`: the device ports and, with `docker-compose/`, the web's port stay open even if `ufw` does not list them.

8. Leave SSH access with a key only. First, check that you get in with your key: if not, you get locked out of the server.

   ```bash
   printf 'PasswordAuthentication no\nKbdInteractiveAuthentication no\nPermitRootLogin prohibit-password\n' > /etc/ssh/sshd_config.d/10-opengps.conf
   sshd -t && systemctl reload ssh
   ```

   The name starts with 10 so it takes precedence over the file the provider leaves. From then on, the root password no longer gets you in.

9. Download the latest version's files. The compose file is the one for the way you chose:

   ```bash
   mkdir -p /opt/opengps && cd /opt/opengps
   B=https://github.com/afigueroahn/OpenGPS/releases/latest/download
   curl -fsSLO "$B/generate-env.sh"
   curl -fsSLO "$B/env.example"
   curl -fsSL -o docker-compose.yml "$B/docker-compose.yml"
   ```

   | Way | File in the last line |
   |---|---|
   | On a port of the server | `docker-compose.yml` |
   | With Caddy | `docker-compose.caddy.yml` |
   | With the Cloudflare tunnel | `docker-compose.cloudflare.yml` |

   It is always saved as `docker-compose.yml`. There is no need to download the code.

## Point the domain

| Name | What for | How |
|---|---|---|
| `your-domain.com` | The web and the API the apps use (`https://your-domain.com/api`) | With the tunnel, Cloudflare creates it when you add it as the tunnel's public hostname. With another proxy, an A record to the server's IP |
| `gw.your-domain.com` | The entry point for GPS devices | Always an A record **straight** to the server's IP: on Cloudflare, “DNS only” (gray cloud). Cloudflare does not carry the devices' connections |
| `www.your-domain.com` | Optional: redirects to the domain | On Cloudflare, a redirect rule to `https://your-domain.com` |

DNS changes may take a few minutes to show.

Whoever sets up a device is shown the name `gw.your-domain.com` and the IP that record points to by the platform: there is no need to write them anywhere. If the platform is opened by an IP instead of a domain, the devices point to that same IP.
