# Instalar OpenGPS

La guía de instalación se está mudando a la documentación, en español y en inglés (ADR-0031). Estas partes ya están allí:

- [Antes de instalar](../docs/es/install/before.md): las formas de instalar, los archivos, los contenedores, las bases y lo que necesitas.
- [Preparar el servidor](../docs/es/install/server.md): un servidor Ubuntu nuevo y el dominio.
- [Las variables](../docs/es/install/variables.md).
- [Las formas de instalar](../docs/es/install/methods.md): con Docker Compose en un puerto del servidor, con Caddy, con un túnel de Cloudflare, con Dokploy o con Coolify.
- [Después de instalar](../docs/es/install/after.md): la primera cuenta, configurar desde la consola, conectar los GPS y probar sin equipos.

En inglés están en [docs/en/install](../docs/en/install/before.md), y las dos versiones se leen también en [opengps.dev](https://opengps.dev/es/docs/install/before/). Lo demás sigue aquí.

## Instalar una versión nueva

Cada versión está en [las releases del repositorio](https://github.com/afigueroahn/OpenGPS/releases), con sus cambios. Sus notas dicen si pide algo más, como una variable nueva. La consola avisa al dueño cuando sale una.

**Desde la consola**, con cualquiera de las formas de Docker Compose: en Administración → Sistema → Actualizaciones, pulsa «Actualizar a X.Y.Z».
1. La plataforma hace antes una copia de todo, de tipo «Antes de actualizar».
2. El ayudante descarga la versión y la instala. La plataforma queda sin servicio unos segundos.
3. Si la versión nueva no arranca, vuelve sola a la anterior, y si tampoco arranca la anterior, restaura esa copia.
4. Deja `docker-compose.yml.previous` y `.env.previous` con lo que había.

La instalación conserva su forma: el ayudante toma el compose de la misma carpeta (`docker-compose/`, `caddy/` o `cloudflare/`) en la versión nueva. Una instalación 0.1.x, de antes de que hubiera varias formas, no se actualiza con el botón: responde «No se pudieron preparar los archivos de la instalación» y no cambia nada. Se actualiza una vez a mano, con los pasos de abajo: su compose es `docker-compose.cloudflare.yml` si usaba el túnel y, si no, `docker-compose.yml`, que publica la web en el puerto 3000 del servidor. Desde ahí vuelve a actualizarse con el botón.

Con Dokploy y con Coolify el botón no aparece, porque ellos desharían el cambio: allí basta con volver a desplegar. Justo después de publicarse una versión, sus imágenes tardan unos minutos en estar: si el despliegue no las encuentra, vuelve a desplegar cuando la versión aparezca en las releases.

**A mano**, cambia `X.Y.Z` por su número:

```bash
cd /opt/opengps
V=X.Y.Z
F=docker-compose.yml
curl -fsSL -o docker-compose.yml "https://github.com/afigueroahn/OpenGPS/releases/download/v$V/$F"
docker compose up -d --remove-orphans
```

Con Caddy, `F=docker-compose.caddy.yml`. Con el túnel de Cloudflare, `F=docker-compose.cloudflare.yml`.

El compose trae escrita su versión. Las migraciones de la base se aplican solas al arrancar la plataforma. `--remove-orphans` quita los servicios que la versión nueva ya no tiene, para que no queden contenedores viejos en marcha. Si `.env` todavía tiene una línea `OPENGPS_VERSION`, de cuando la versión iba ahí, o `COMPOSE_PROFILES`, de una 0.1.x, se pueden borrar: ya no se leen.

## Construir desde el código

Para desarrollar, o para probar un cambio antes de que se publique, las imágenes se construyen desde el repositorio en lugar de descargarse:

```bash
git clone https://github.com/afigueroahn/OpenGPS /opt/opengps-dev && cd /opt/opengps-dev
sh deploy/generate-env.sh https://tu-dominio.com deploy/docker-compose/.env
docker compose -f deploy/docker-compose/docker-compose.yml -f deploy/build.yml up -d --build
```

`build.yml` va detrás del compose de cualquiera de las formas con Docker Compose; no vale con Dokploy ni con Coolify, que no llevan el ayudante que también construye. La primera construcción tarda de 10 a 20 minutos y pide unos 2 GB de memoria. La plataforma muestra la versión del repositorio con `-dev`.

## Pasar una instalación con git a imágenes

Una instalación hecha antes de las releases, con `git clone` y `--build`, pasa a las imágenes una sola vez. Sus datos están en los volúmenes de Docker y se quedan como están:

```bash
cd /opt
mv opengps opengps-git
mkdir opengps && cd opengps
B=https://github.com/afigueroahn/OpenGPS/releases/latest/download
curl -fsSL -o docker-compose.yml "$B/docker-compose.yml"
cp /opt/opengps-git/deploy/docker-compose/.env .env
docker compose up -d --remove-orphans
```

Si la instalación usaba el túnel de Cloudflare, el compose es `docker-compose.cloudflare.yml`, y sobra la línea `COMPOSE_PROFILES` de `.env`. Si no lo usaba, la web pasa a responder en el puerto 3000 del servidor.

`.env` conserva sus secretos, su túnel y el nombre del grupo (`COMPOSE_PROJECT_NAME`), así que los contenedores se reemplazan sobre los mismos volúmenes. `--remove-orphans` quita el ayudante viejo, `restorer`. Cuando la web vuelva a abrir con todo en su lugar, `/opt/opengps-git` se puede borrar.

## Copias de seguridad

Las hace la plataforma, como las programes en Administración → Sistema → Copias de seguridad, y se guardan en el volumen `backups-data` (`/data/backups` dentro del contenedor `opengps`). Desde la consola se descargan, y con el almacenamiento externo (S3) se guardan también fuera del servidor: conviene tenerlo antes de abrir al público.

## Restaurar una copia

Restaurar devuelve toda la plataforma (cuentas, vehículos, historial, ajustes y archivos subidos) al momento de la copia. Lo que pasó después se pierde. La plataforma deja de responder un momento, mientras cambia las bases; los equipos guardan lo que reportan en ese rato y lo envían después.

### Desde la consola

En Administración → Sistema → Copias de seguridad, cada copia completa tiene el botón **Restaurar**. Pide escribir RESTAURAR para confirmar, y después:

1. La plataforma hace una copia de cómo está todo ahora, de tipo «Antes de restaurar»: con ella se puede deshacer la restauración, restaurándola igual.
2. Si la copia elegida ya no está en el servidor pero sí en el almacenamiento externo, la baja primero.
3. La plataforma restaura las bases y los archivos aparte y los comprueba, sin dejar de servir. Si la copia no se puede leer entera, se detiene ahí y no cambia nada.
4. Se reinicia, cambia las bases y los archivos por los de la copia y reinicia la entrada de los equipos. Si no arranca con la copia, o la entrada de los equipos no vuelve, regresa a lo que había.
5. La consola muestra en qué va y cómo terminó. Como la sesión puede no existir en la copia, a veces hay que volver a entrar para verlo.

Las claves que se escriben en la consola (correo, almacenamiento, canales de aviso, inicio de sesión) se conservan: si la copia viene de otro servidor con otro `AUTH_SECRET`, quedan las de este.

Lo hace la propia plataforma, sin el ayudante (ADR-0009): lo que pasa queda en su registro, `logs opengps`.

### A mano

Sirve para restaurar en un servidor recién instalado los archivos de una copia que tienes en tu computadora.

Antes de empezar:

- Haz una copia de cómo está todo ahora («Hacer una copia ahora») y descarga sus tres archivos, por si hay que volver atrás.
- La copia tiene que venir de las mismas versiones de PostgreSQL y TimescaleDB que fija `deploy/postgres.Dockerfile`.
- Si cambiaste `POSTGRES_USER` o `POSTGRES_DB`, escribe los tuyos donde los comandos dicen `postgres` (después de `-U`) y `opengps`.
- Si un comando da error, no sigas con el siguiente.

Cada copia son tres archivos con la misma fecha, como `20261124_080000`:

| Archivo | Qué es | A dónde va |
|---|---|---|
| `gps_<fecha>.dump` | La base de la plataforma | La base `opengps` |
| `traccar_<fecha>.dump` | La base de los equipos | La base `traccar` |
| `files_<fecha>.tar.gz` | Los archivos que suben las personas | `/data/files`, dentro del contenedor `opengps` |

Estos pasos son para Docker Compose. Con Dokploy y con Coolify son los mismos, sobre sus contenedores: `docker ps` dice cómo se llaman.

1. **Junta los tres archivos en una carpeta del servidor.** Entra a la carpeta de la instalación y escribe la fecha de la copia. Si cierras la sesión a mitad de camino, vuelve a escribir estas líneas:

   ```bash
   cd /opt/opengps
   STAMP=20261124_080000
   mkdir -p /root/restore
   ```

   Si la copia está en este servidor, en el volumen `backups-data`:

   ```bash
   for f in gps_$STAMP.dump traccar_$STAMP.dump files_$STAMP.tar.gz; do docker compose cp opengps:/data/backups/$f /root/restore/; done
   ```

   Si la descargaste desde la consola, pásala desde tu computadora:

   ```bash
   scp gps_<fecha>.dump traccar_<fecha>.dump files_<fecha>.tar.gz root@IP-DEL-SERVIDOR:/root/restore/
   ```

2. **Detén la plataforma y la entrada de los equipos.** La base sigue encendida.

   ```bash
   docker compose stop opengps traccar
   ```

3. **Restaura la base de la plataforma.** Borra la base `opengps` y la crea vacía, avisa a TimescaleDB antes de cargar la copia, la carga y le avisa al terminar.

   ```bash
   docker compose exec -T postgres psql -U postgres -d postgres -v ON_ERROR_STOP=1 -c 'DROP DATABASE IF EXISTS opengps WITH (FORCE)' -c 'CREATE DATABASE opengps'
   docker compose exec -T postgres psql -U postgres -d opengps -v ON_ERROR_STOP=1 -c 'CREATE EXTENSION IF NOT EXISTS timescaledb' -c 'SELECT timescaledb_pre_restore()'
   docker compose exec -T postgres pg_restore -U postgres -d opengps --no-owner --no-privileges --exit-on-error < /root/restore/gps_$STAMP.dump
   docker compose exec -T postgres psql -U postgres -d opengps -v ON_ERROR_STOP=1 -c 'SELECT timescaledb_post_restore()'
   ```

4. **Restaura la base de los equipos**, igual, en la base `traccar`:

   ```bash
   docker compose exec -T postgres psql -U postgres -d postgres -v ON_ERROR_STOP=1 -c 'DROP DATABASE IF EXISTS traccar WITH (FORCE)' -c 'CREATE DATABASE traccar'
   docker compose exec -T postgres psql -U postgres -d traccar -v ON_ERROR_STOP=1 -c 'CREATE EXTENSION IF NOT EXISTS timescaledb' -c 'SELECT timescaledb_pre_restore()'
   docker compose exec -T postgres pg_restore -U postgres -d traccar --no-owner --no-privileges --exit-on-error < /root/restore/traccar_$STAMP.dump
   docker compose exec -T postgres psql -U postgres -d traccar -v ON_ERROR_STOP=1 -c 'SELECT timescaledb_post_restore()'
   ```

5. **Levanta la plataforma y la entrada de los equipos:**

   ```bash
   docker compose up -d
   ```

6. **Restaura los archivos subidos.** Borra los que hay en `/data/files` y pone los de la copia:

   ```bash
   docker compose exec -T opengps sh -c 'find /data/files -mindepth 1 -delete && tar -xzf - -C /data/files' < /root/restore/files_$STAMP.tar.gz
   ```

7. **Comprueba.** `docker compose ps`: `postgres`, `traccar` y `opengps` dicen `(healthy)`. Entra a la web con una cuenta de la copia y mira que estén sus vehículos y su historial. Después borra la carpeta de trabajo: `rm -rf /root/restore`.

Después de restaurar:

- Quien inició sesión después de la copia tiene que entrar otra vez.
- La lista de copias de la consola no retrocede: al arrancar, la plataforma la repone con la que guarda en el volumen de copias (`backups.json`).
- Las claves que se guardan en la consola (correo, almacenamiento, canales de aviso, inicio de sesión) van cifradas con `AUTH_SECRET`. Si la copia viene de otro servidor con otro `AUTH_SECRET`, no se pueden leer: escríbelas otra vez en la consola, o usa en este servidor el `AUTH_SECRET` de aquel (ver «Mudar una instalación que ya existe»).

## Mudar una instalación que ya existe

Para llevar a un servidor nuevo una plataforma que ya funciona, con sus cuentas, vehículos e historial:

1. **En el servidor de siempre**, haz una copia desde la consola («Hacer una copia ahora») y descarga sus tres archivos. Con el almacenamiento externo, quedan también en el bucket.
2. **Copia el `AUTH_SECRET`** del `.env` del servidor de siempre (`/opt/opengps/.env`) (en Dokploy, de la pestaña *Environment*). Así las claves guardadas en la consola se siguen leyendo y, si el dominio es el mismo, las sesiones abiertas siguen valiendo. Pásalo de servidor a servidor por SSH; nunca por correo ni por chat.
3. **En el servidor nuevo**, instala desde cero con esta guía. Antes del primer `up`, cambia en su `.env` el `AUTH_SECRET` generado por el del servidor de siempre.
4. **Crea la primera cuenta** en cuanto la web abra, aunque sea provisional: desaparece al restaurar.
5. **Restaura la copia.** Con el almacenamiento externo, desde la consola del servidor nuevo: en Almacenamiento, escribe los datos del mismo bucket y la misma carpeta; en Copias de seguridad, pulsa «Buscar en el almacenamiento» y luego «Restaurar» en la copia. Si tienes sus tres archivos en tu computadora, sigue «Restaurar una copia» → «A mano».
6. **Mueve el tráfico.** Con el túnel: quita los nombres públicos del túnel del servidor de siempre y agrégalos al del nuevo. Con otro proxy: cambia los registros del dominio y de `api` a la IP nueva. En los dos casos, cambia `gw` a la IP nueva: los equipos configurados con `gw.tu-dominio.com` llegan solos al servidor nuevo en cuanto el cambio se propaga; los configurados con la IP antigua hay que cambiarlos uno por uno.
7. Si además cambia el dominio, actualiza `PUBLIC_URL` y la dirección de regreso en cada aplicación de inicio de sesión (Google, GitHub…). Los enlaces ya enviados con el dominio anterior dejan de abrir.
8. Deja encendido el servidor de siempre un par de días, por si hay que volver, y después apágalo.

## Si algo no funciona

| Qué pasa | Qué revisar |
|---|---|
| La web no abre o Cloudflare muestra un error | `docker compose ps`. Con el túnel: que `tunnel` esté `Up`, su registro (`logs tunnel`), el token en `.env` y que los nombres públicos apunten a HTTP `opengps:3000`. Con Caddy: su registro (`logs caddy`), que el dominio apunte al servidor y que los puertos 80 y 443 estén abiertos. Con otro proxy: que esté unido a la red `opengps_default` y los puertos 80 y 443 abiertos |
| No llega el correo de confirmación | Canales de aviso → Correo y «Enviar prueba»; la carpeta de no deseado; el registro con `logs opengps` |
| Los equipos no se conectan | `gw` con el proxy de Cloudflare desactivado; los puertos de los equipos abiertos por TCP y UDP en el cortafuegos del proveedor y en `ufw` |
| El servidor se queda sin memoria | `POSTGRES_TUNE_MEMORY` y `TRACCAR_JAVA_OPTS`, la memoria de intercambio, o un plan con más memoria |

## A tener en cuenta

- **El ayudante de la plataforma tiene acceso a Docker** (monta `/var/run/docker.sock`) para instalar las versiones nuevas que se piden desde la consola, y ve la carpeta de la instalación (`docker-compose.yml` y `.env`). Solo está en las formas con Docker Compose. Es el único servicio con ese acceso y no abre ningún puerto. Si no lo quieres, quita el servicio `helper` del Compose: las versiones se instalan a mano, y las copias se siguen haciendo y restaurando desde la consola.
- **Una instalación por servidor recibe equipos.** Los puertos de los equipos son fijos: dos instalaciones en el mismo servidor no pueden usarlos a la vez.
- **La IP de quien visita** la toma la plataforma de lo que escribe el proxy de delante, si ese proxy está en una red privada (como el de Dokploy). Detrás de Cloudflare y de Dokploy a la vez se ve la de Cloudflare, salvo que el proxy de Dokploy esté configurado para confiar en Cloudflare. Solo afecta al registro y a los límites de intentos.
- **Los textos legales** no nombran a un titular ni a un país: dicen «quien presta el servicio en» tu dominio, y dan el correo de contacto que pongas en Ajustes. Las leyes de privacidad suelen pedir que se identifique al responsable: revísalo con quien te asesore en lo legal.
