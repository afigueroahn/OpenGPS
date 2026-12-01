# Copias y restaurar

La plataforma hace sus propias copias de seguridad, y con ellas se restaura desde la consola o a mano.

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
- Las claves que se guardan en la consola (correo, almacenamiento, canales de aviso, inicio de sesión) van cifradas con `AUTH_SECRET`. Si la copia viene de otro servidor con otro `AUTH_SECRET`, no se pueden leer: escríbelas otra vez en la consola, o usa en este servidor el `AUTH_SECRET` de aquel (ver [Mudar una instalación](./migrate.md)).
