# Las formas de instalar

Cada forma de instalar lleva la web hasta el navegador a su manera. Antes, [prepara el servidor](./server.md) y ten a mano [las variables](./variables.md).

## Con Docker Compose, en un puerto del servidor

La forma más simple: la web responde en un puerto del servidor, en HTTP. Sirve para una red interna, o para poner delante tu propio proxy con HTTPS. En HTTP no hay passkeys: necesitan HTTPS y un dominio.

En el servidor, en la carpeta con los archivos de la versión:

```bash
cd /opt/opengps
sh generate-env.sh http://IP-DEL-SERVIDOR:3000 .env
docker compose up -d
```

La dirección que le das a `generate-env.sh` es la que la gente abre en el navegador: queda en `PUBLIC_URL`. La primera vez tarda unos minutos: lo que se demora en descargar las imágenes. Para ver cómo van: `docker compose ps`. Los contenedores deben decir `Up`, y `postgres`, `traccar` y `opengps` además `(healthy)`.

La web abre en `http://IP-DEL-SERVIDOR:3000`. El puerto se cambia con `WEB_PORT` en `.env`. Si el proveedor tiene un cortafuegos propio, hay que abrirlo ahí.

**Con tu propio proxy y HTTPS.** `PUBLIC_URL` es entonces `https://tu-dominio.com`, y el proxy dirige el dominio a la plataforma:

- Si el proxy está instalado en el servidor, lo dirige a `http://127.0.0.1:3000`. Para que ese puerto no se vea desde fuera, ciérralo en el cortafuegos del proveedor: `ufw` no alcanza a los puertos que publica Docker.
- Si el proxy es otro contenedor (Nginx Proxy Manager, Traefik…), se une a la red de la plataforma, `opengps_default` (`<COMPOSE_PROJECT_NAME>_default` si le cambiaste el nombre), y lo dirige a `http://opengps:3000`. En el compose del proxy, con OpenGPS ya levantado, porque la red se crea con él:

  ```yaml
  services:
    proxy:
      networks: [default, opengps]
  networks:
    opengps:
      name: opengps_default
      external: true
  ```

Para entrar a la base con una herramienta: `docker compose exec postgres psql -U postgres opengps`.

Para ver el registro de la plataforma en vivo: `docker compose logs -f opengps`.

## Con Docker Compose y Caddy

Caddy pone el dominio con HTTPS: pide el certificado él solo la primera vez y lo renueva. Necesita que el dominio ya apunte al servidor y que los puertos 80 y 443 lleguen hasta él.

1. Crea el registro DNS del dominio (tipo A) hacia la IP del servidor. Si el dominio está en Cloudflare, déjalo en «solo DNS» (nube gris): así Caddy puede conseguir el certificado.
2. Abre los puertos 80 y 443 en el cortafuegos del proveedor, si lo hay. En el servidor: `ufw allow 80/tcp` y `ufw allow 443`.
3. Con el compose `docker-compose.caddy.yml` descargado como `docker-compose.yml`:

   ```bash
   cd /opt/opengps
   sh generate-env.sh https://tu-dominio.com .env
   docker compose up -d
   ```

   Aparece el contenedor `caddy`. A los pocos segundos de levantar, `https://tu-dominio.com` abre con su certificado. Si no, `docker compose logs caddy` dice por qué no pudo conseguirlo.

Esta forma pide Docker Compose 2.23.1 o posterior (`docker compose version`), porque la configuración de Caddy va dentro del compose.

## Con Docker Compose y un túnel de Cloudflare

El túnel lleva el dominio con HTTPS hasta la plataforma sin abrir los puertos 80 y 443: el servidor solo deja entrar SSH y los equipos GPS. El contenedor `tunnel` sale hacia Cloudflare, y Cloudflare pone el certificado.

1. El dominio tiene que estar en tu cuenta de Cloudflare.
2. En Cloudflare, **Zero Trust → Networks → Tunnels**, crea un túnel: tipo *Cloudflared*, entorno *Docker*. Copia su token: es el texto largo que va después de `--token` en el comando que muestra Cloudflare. No hace falta ejecutar ese comando.
3. En el túnel, agrega un nombre público (*public hostname*): `tu-dominio.com`, con servicio **HTTP** y dirección **`opengps:3000`**. Cloudflare crea solo su registro DNS. Si ya había un registro con ese nombre, bórralo antes.
4. En el servidor, con el compose `docker-compose.cloudflare.yml` descargado como `docker-compose.yml`, genera las variables:

   ```bash
   cd /opt/opengps
   sh generate-env.sh https://tu-dominio.com .env
   ```

   Después abre `.env` con `nano` y completa el token:

   ```
   CLOUDFLARE_TUNNEL_TOKEN=el-token-del-túnel
   ```

   Escribe el token directamente en el servidor. No lo mandes por correo ni por chat. Guarda con `Ctrl+O`, Enter y `Ctrl+X`.

5. Levanta la plataforma:

   ```bash
   cd /opt/opengps && docker compose up -d
   ```

   Aparece el contenedor `tunnel`, y en Cloudflare el túnel pasa a *Healthy*.

6. Crea el registro `gw` (A, «solo DNS») hacia la IP del servidor, como dice [Apuntar el dominio](./server.md#apuntar-el-dominio).
7. Opcional: para `www`, crea en Cloudflare una regla de redirección (*Rules → Redirect Rules*) de `www.tu-dominio.com` a `https://tu-dominio.com`. El nombre `www` necesita un registro con el proxy de Cloudflare activado: puedes agregarlo también como nombre público del túnel.

## Con Dokploy

1. **Proyecto:** en Dokploy, *Projects → Create Service → Compose*. Como origen, el repositorio `https://github.com/afigueroahn/OpenGPS`, rama `main`. En *Compose Path*: `./deploy/dokploy/docker-compose.yml`.
2. **Variables:** en tu computadora, con `generate-env.sh` y `env.example` de la última versión (ver [Preparar un servidor Ubuntu nuevo](./server.md#preparar-un-servidor-ubuntu-nuevo), paso 9), `sh generate-env.sh https://tu-dominio.com` imprime las variables con los secretos ya generados. Pégalas en la pestaña *Environment*. Los secretos se quedan en Dokploy: no los mandes por correo ni por chat.
3. **Dominio:** en la pestaña *Domains*, agrega `tu-dominio.com` al servicio **`opengps`**, puerto **3000**, con HTTPS y el certificado de Let's Encrypt. El registro DNS del dominio apunta al servidor de Dokploy.
4. **Equipos GPS:** el registro `gw` apunta directo al servidor (en Cloudflare, «solo DNS») y sus puertos se abren en el cortafuegos. No pasan por el proxy de Dokploy: Dokploy los publica tal cual.
5. **Deploy.** La primera vez tarda unos minutos, lo que se demora en descargar las imágenes. Cuando abra `https://tu-dominio.com`, crea tu cuenta enseguida.

Para instalar una versión nueva, pulsa *Deploy*: el compose de `main` dice siempre la última versión publicada.

Las instalaciones anteriores tenían además el servicio `helper`, que ya no se usa: si después de desplegar sigue apareciendo, detenlo y bórralo.

## Con Coolify

1. **Proyecto:** en Coolify, *Projects → New → Public Repository*, con `https://github.com/afigueroahn/OpenGPS` y la rama `main`. En *Build Pack*, **Docker Compose**; en *Base Directory*, `/`; en *Docker Compose Location*, `/deploy/coolify/docker-compose.yml`.
2. **Variables:** no hay que escribir ninguna. Los secretos los genera Coolify, y la dirección de la web es el dominio del paso siguiente.
3. **Dominio:** en el servicio **`opengps`**, en *Domains*, escribe `https://tu-dominio.com:3000`. El `:3000` es el puerto del contenedor al que Coolify dirige el dominio; la web abre en `https://tu-dominio.com`, con su certificado. El registro DNS del dominio apunta al servidor de Coolify.
4. **Equipos GPS:** el registro `gw` apunta directo al servidor (en Cloudflare, «solo DNS») y sus puertos se abren en el cortafuegos. No pasan por el proxy de Coolify: Coolify los publica tal cual.
5. **Deploy.** La primera vez tarda unos minutos, lo que se demora en descargar las imágenes. Cuando abra `https://tu-dominio.com`, crea tu cuenta enseguida.

Para instalar una versión nueva, pulsa *Redeploy*: el compose de `main` dice siempre la última versión publicada.

Las instalaciones anteriores tenían además el servicio `helper`, que ya no se usa: si después de desplegar sigue apareciendo, detenlo y bórralo.
