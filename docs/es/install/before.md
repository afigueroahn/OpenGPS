# Antes de instalar

La plataforma se instala con Docker, de la forma que le convenga a cada servidor. Cada forma es una carpeta con su `docker-compose.yml`:

| Carpeta | Para qué servidor | Cómo llega la web |
|---|---|---|
| [`docker-compose/`](https://github.com/afigueroahn/OpenGPS/blob/main/deploy/docker-compose/docker-compose.yml) | Cualquier servidor con Docker | En un puerto del servidor, en HTTP. Si quieres HTTPS, lo pone tu propio proxy |
| [`caddy/`](https://github.com/afigueroahn/OpenGPS/blob/main/deploy/caddy/docker-compose.yml) | Cualquier servidor con Docker y un dominio | Por Caddy, que pone el HTTPS y consigue el certificado solo, en los puertos 80 y 443 |
| [`cloudflare/`](https://github.com/afigueroahn/OpenGPS/blob/main/deploy/cloudflare/docker-compose.yml) | Cualquier servidor con Docker, con el dominio en Cloudflare | Por un túnel de Cloudflare, con HTTPS y sin abrir los puertos 80 y 443 |
| [`dokploy/`](https://github.com/afigueroahn/OpenGPS/blob/main/deploy/dokploy/docker-compose.yml) | Un servidor con [Dokploy](https://dokploy.com) | Por el proxy de Dokploy, que pone el dominio y su certificado |
| [`coolify/`](https://github.com/afigueroahn/OpenGPS/blob/main/deploy/coolify/docker-compose.yml) | Un servidor con [Coolify](https://coolify.io) | Por el proxy de Coolify, que pone el dominio y su certificado |

Esta guía va desde un servidor recién creado hasta la plataforma en marcha, con sus copias de seguridad.

Las acompañan estos archivos:

| Archivo | Para qué |
|---|---|
| [`.env.example`](https://github.com/afigueroahn/OpenGPS/blob/main/deploy/.env.example) | Las variables, con lo que hace cada una |
| [`build.yml`](https://github.com/afigueroahn/OpenGPS/blob/main/deploy/build.yml) | Construir las imágenes desde el código, para desarrollar o probar un cambio antes de publicarlo. Va detrás del compose de cualquiera de las formas con Docker Compose |
| [`generate-env.sh`](https://github.com/afigueroahn/OpenGPS/blob/main/deploy/generate-env.sh) | Escribe las variables con sus secretos ya generados |
| [`opengps.Dockerfile`](https://github.com/afigueroahn/OpenGPS/blob/main/deploy/opengps.Dockerfile) | La plataforma: la imagen con la web dentro |
| [`postgres.Dockerfile`](https://github.com/afigueroahn/OpenGPS/blob/main/deploy/postgres.Dockerfile) | La base de datos, con [`postgres-init.sh`](https://github.com/afigueroahn/OpenGPS/blob/main/deploy/postgres-init.sh), que crea la base `traccar` la primera vez que arranca |
| [`helper.Dockerfile`](https://github.com/afigueroahn/OpenGPS/blob/main/deploy/helper.Dockerfile) | El ayudante de la plataforma, con [`helper.sh`](https://github.com/afigueroahn/OpenGPS/blob/main/deploy/helper.sh): instala una versión nueva cuando se pide desde la consola |

Las formas con Docker Compose levantan cuatro contenedores; Dokploy y Coolify, los tres primeros:

| Contenedor | Qué hace | Puerto |
|---|---|---|
| `opengps` | La plataforma: la web y la API juntas, la sesión, el mapa en vivo, las tareas y las copias | 3000, dentro de la red de Docker. Con `docker-compose/`, además en un puerto del servidor |
| `traccar` | La entrada de los equipos GPS | 5001, 5002, 5004, 5011, 5013, 5015, 5023, 5027 y 5046, por TCP y UDP, publicados en el servidor |
| `postgres` | Las bases `opengps` (la plataforma) y `traccar` (los equipos), con un solo usuario, `postgres` de fábrica | 5432, solo dentro de la red de Docker |
| `helper` | El ayudante de la plataforma, el único con acceso a Docker: instala las versiones nuevas que se piden desde la consola. Dokploy y Coolify no lo llevan, porque allí se actualiza volviendo a desplegar | Ninguno |

Dos formas suman un quinto: `caddy/` trae `caddy`, el proxy con HTTPS, y `cloudflare/` trae `tunnel`, el túnel de Cloudflare.

Las dos bases, por dentro:

| | Plataforma | Equipos GPS |
|---|---|---|
| Motor | PostgreSQL 18 con TimescaleDB | El mismo |
| Base | `POSTGRES_DB` (`opengps` de fábrica) | `traccar`, siempre |
| Usuario y contraseña | `POSTGRES_USER` (`postgres` de fábrica) y `POSTGRES_PASSWORD` | Los mismos |
| Host y puerto, dentro de Docker | `postgres:5432` | Los mismos |
| Esquemas | `gps` (vehículos, posiciones, alertas, módulos, ajustes) y `auth` (personas, sesiones, cuentas e invitaciones); `public` queda vacío | `public`, con las tablas `tc_*` de Traccar |

La web y la API van en el mismo puerto a propósito: si fueran en puertos distintos serían dos sitios para el navegador, y la sesión y las llamadas de la web a la API dejarían de funcionar.

En todas, el servidor publica los puertos de los equipos, y la base no se publica. La web sale en HTTP por el puerto 3000 del contenedor `opengps`. Lo que cambia de una forma a otra es quién la lleva hasta el navegador: un puerto del servidor, Caddy, el túnel de Cloudflare, o el proxy de Dokploy o de Coolify.

Las imágenes vienen ya armadas, para procesadores Intel/AMD y ARM: cada versión las publica en `ghcr.io/afigueroahn/` y el servidor solo las descarga. Cada compose trae escrita la versión que instala: el de la última versión instala la última, sin escribir su número en ninguna parte.

## Lo que necesitas

| Qué | Para qué | Notas |
|---|---|---|
| Un servidor (VPS) con Ubuntu 24.04 o 26.04 recién instalado | Donde corre todo | Una IP pública fija. Para empezar con pocos equipos: 1 vCPU y 2 GB. Para abrir al público: 2 vCPU, 4 GB y 50 GB de disco. Sirve cualquier proveedor (Vultr, DigitalOcean, Hetzner, Linode…), o un servidor con Dokploy |
| Un dominio | La dirección de la web | Con acceso para crear registros DNS. Para el túnel, el dominio tiene que estar en Cloudflare (la cuenta gratuita basta) |
| Una cuenta de correo saliente (SMTP) | Confirmar cuentas, invitaciones, alertas e informes | Servidor, puerto, usuario, contraseña y remitente. Por ejemplo Google Workspace, Microsoft 365, Brevo, Amazon SES o el correo de tu hosting |
| Tu llave SSH | Entrar al servidor | La de tu computadora: `~/.ssh/id_ed25519.pub` |

Opcional, se agrega después desde la consola de la plataforma:

- Un almacenamiento S3 (o compatible) para tener las copias de seguridad también fuera del servidor. Antes de abrir al público hace falta.
- Una cuenta de Twilio, para avisos por SMS.
- Aplicaciones OAuth de Google, GitHub, Facebook o Apple, para entrar con esas cuentas.
