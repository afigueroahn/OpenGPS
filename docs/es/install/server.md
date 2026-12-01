# Preparar el servidor

Estos pasos dejan listo un servidor Ubuntu 24.04 o 26.04 recién creado: con Docker, con su cortafuegos, con los archivos de la última versión y con el dominio apuntando a él. Antes, elige [la forma de instalar](./before.md).

## Preparar un servidor Ubuntu nuevo

Con Dokploy o con Coolify, prepara el servidor como digan ellos y sigue en [Apuntar el dominio](#apuntar-el-dominio).

1. En el panel del proveedor, crea el servidor con Ubuntu, en la región más cercana a tus usuarios, y agrega tu llave SSH. Anota su IP pública.
2. Si el proveedor tiene un cortafuegos propio (lo suelen llamar *firewall*), abre en él:
   - 22, por TCP, para entrar por SSH;
   - 5001, 5002, 5004, 5011, 5013, 5015, 5023, 5027 y 5046, por TCP y por UDP: por ahí llegan los equipos GPS;
   - 80 y 443, por TCP, solo si el HTTPS lo pone un proxy en el servidor, como con `caddy/`. Con el túnel de Cloudflare no hacen falta.
3. Entra al servidor desde tu computadora:

   ```bash
   ssh root@IP-DEL-SERVIDOR
   ```

4. Pon el sistema al día, con la hora en UTC:

   ```bash
   apt-get update && apt-get -y upgrade
   apt-get -y install ca-certificates curl git ufw unattended-upgrades
   timedatectl set-timezone UTC
   ```

5. Instala Docker con el script oficial de Docker. Trae Docker Compose:

   ```bash
   curl -fsSL https://get.docker.com | sh
   docker compose version
   ```

6. En servidores de 2 GB o menos, crea 2 GB de memoria de intercambio (si `swapon --show` no muestra ninguna):

   ```bash
   fallocate -l 2G /swapfile && chmod 600 /swapfile && mkswap /swapfile && swapon /swapfile
   echo '/swapfile none swap sw 0 0' >> /etc/fstab
   ```

7. Configura el cortafuegos del servidor: SSH y los puertos de los equipos, nada más.

   ```bash
   ufw default deny incoming
   ufw default allow outgoing
   ufw allow 22/tcp
   for p in 5001 5002 5004 5011 5013 5015 5023 5027 5046; do ufw allow $p; done
   ufw --force enable
   ```

   Si el HTTPS lo pone un proxy en el servidor, abre también `ufw allow 80/tcp` y `ufw allow 443/tcp`. Docker publica sus puertos por encima de `ufw`: los de los equipos y, con `docker-compose/`, el de la web quedan abiertos aunque `ufw` no los liste.

8. Deja el acceso por SSH solo con llave. Antes, comprueba que entras con tu llave: si no, te quedas fuera del servidor.

   ```bash
   printf 'PasswordAuthentication no\nKbdInteractiveAuthentication no\nPermitRootLogin prohibit-password\n' > /etc/ssh/sshd_config.d/10-opengps.conf
   sshd -t && systemctl reload ssh
   ```

   El nombre empieza por 10 para que mande sobre el archivo que deja el proveedor. Desde ahí la contraseña de root ya no sirve para entrar.

9. Descarga los archivos de la última versión. El compose es el de la forma que elegiste:

   ```bash
   mkdir -p /opt/opengps && cd /opt/opengps
   B=https://github.com/afigueroahn/OpenGPS/releases/latest/download
   curl -fsSLO "$B/generate-env.sh"
   curl -fsSLO "$B/env.example"
   curl -fsSL -o docker-compose.yml "$B/docker-compose.yml"
   ```

   | Forma | Archivo de la última línea |
   |---|---|
   | En un puerto del servidor | `docker-compose.yml` |
   | Con Caddy | `docker-compose.caddy.yml` |
   | Con el túnel de Cloudflare | `docker-compose.cloudflare.yml` |

   Siempre se guarda como `docker-compose.yml`. No hace falta descargar el código.

## Apuntar el dominio

| Nombre | Para qué | Cómo |
|---|---|---|
| `tu-dominio.com` | La web y la API que usan las apps (`https://tu-dominio.com/api`) | Con el túnel, lo crea Cloudflare al agregarlo como nombre público del túnel. Con otro proxy, un registro A hacia la IP del servidor |
| `gw.tu-dominio.com` | La entrada de los equipos GPS | Siempre un registro A **directo** a la IP del servidor: en Cloudflare, «solo DNS» (nube gris). Cloudflare no transporta las conexiones de los equipos |
| `www.tu-dominio.com` | Opcional: redirige al dominio | En Cloudflare, una regla de redirección hacia `https://tu-dominio.com` |

Los cambios de DNS pueden tardar unos minutos en verse.

A quien configura un equipo, la plataforma le muestra el nombre `gw.tu-dominio.com` y la IP a la que apunta ese registro: no hay que escribirlos en ninguna parte. Si la plataforma se abre por una IP en lugar de un dominio, los equipos apuntan a esa misma IP.
