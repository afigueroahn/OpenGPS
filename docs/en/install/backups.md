# Backups and restoring

The platform makes its own backups, and with them you restore from the console or by hand.

## Backups

The platform makes them, as you schedule them in Administration → System → Backups, and they are kept in the `backups-data` volume (`/data/backups` inside the `opengps` container). They are downloaded from the console, and with external storage (S3) they are also kept outside the server: it is worth having it before opening to the public.

## Restore a backup

Restoring takes the whole platform (accounts, vehicles, history, settings and uploaded files) back to the moment of the backup. What happened afterwards is lost. The platform stops answering for a moment, while it swaps the databases; the devices keep what they report during that time and send it later.

### From the console

In Administration → System → Backups, each full backup has the **Restore** button. It asks you to type RESTORE to confirm, and then:

1. The platform makes a backup of how everything is now, of the “Before restoring” kind: with it the restore can be undone, by restoring it the same way.
2. If the chosen backup is no longer on the server but is in external storage, it downloads it first.
3. The platform restores the databases and the files on the side and checks them, without stopping service. If the backup cannot be read whole, it stops there and changes nothing.
4. It restarts, swaps the databases and the files for the backup's, and restarts the device entry point. If it does not start with the backup, or the device entry point does not come back, it returns to what there was.
5. The console shows how it is going and how it ended. Since the session may not exist in the backup, sometimes you have to sign in again to see it.

The keys entered in the console (email, storage, notification channels, sign-in) are kept: if the backup comes from another server with another `AUTH_SECRET`, this server's stay.

The platform does it itself, without the helper (ADR-0009): what happens goes into its log, `logs opengps`.

### By hand

It is used to restore, on a freshly installed server, the files of a backup you have on your computer.

Before you start:

- Make a backup of how everything is now (“Back up now”) and download its three files, in case you have to go back.
- The backup has to come from the same PostgreSQL and TimescaleDB versions that `deploy/postgres.Dockerfile` pins.
- If you changed `POSTGRES_USER` or `POSTGRES_DB`, write yours where the commands say `postgres` (after `-U`) and `opengps`.
- If a command gives an error, do not go on to the next one.

Each backup is three files with the same date, such as `20261124_080000`:

| File | What it is | Where it goes |
|---|---|---|
| `gps_<date>.dump` | The platform's database | The `opengps` database |
| `traccar_<date>.dump` | The devices' database | The `traccar` database |
| `files_<date>.tar.gz` | The files people upload | `/data/files`, inside the `opengps` container |

These steps are for Docker Compose. With Dokploy and Coolify they are the same, on their containers: `docker ps` says what they are called.

1. **Gather the three files in a folder on the server.** Go into the installation's folder and write the backup's date. If you close the session halfway, type these lines again:

   ```bash
   cd /opt/opengps
   STAMP=20261124_080000
   mkdir -p /root/restore
   ```

   If the backup is on this server, in the `backups-data` volume:

   ```bash
   for f in gps_$STAMP.dump traccar_$STAMP.dump files_$STAMP.tar.gz; do docker compose cp opengps:/data/backups/$f /root/restore/; done
   ```

   If you downloaded it from the console, send it from your computer:

   ```bash
   scp gps_<date>.dump traccar_<date>.dump files_<date>.tar.gz root@SERVER-IP:/root/restore/
   ```

2. **Stop the platform and the device entry point.** The database stays on.

   ```bash
   docker compose stop opengps traccar
   ```

3. **Restore the platform's database.** It deletes the `opengps` database and creates it empty, tells TimescaleDB before loading the backup, loads it and tells it when done.

   ```bash
   docker compose exec -T postgres psql -U postgres -d postgres -v ON_ERROR_STOP=1 -c 'DROP DATABASE IF EXISTS opengps WITH (FORCE)' -c 'CREATE DATABASE opengps'
   docker compose exec -T postgres psql -U postgres -d opengps -v ON_ERROR_STOP=1 -c 'CREATE EXTENSION IF NOT EXISTS timescaledb' -c 'SELECT timescaledb_pre_restore()'
   docker compose exec -T postgres pg_restore -U postgres -d opengps --no-owner --no-privileges --exit-on-error < /root/restore/gps_$STAMP.dump
   docker compose exec -T postgres psql -U postgres -d opengps -v ON_ERROR_STOP=1 -c 'SELECT timescaledb_post_restore()'
   ```

4. **Restore the devices' database**, the same way, in the `traccar` database:

   ```bash
   docker compose exec -T postgres psql -U postgres -d postgres -v ON_ERROR_STOP=1 -c 'DROP DATABASE IF EXISTS traccar WITH (FORCE)' -c 'CREATE DATABASE traccar'
   docker compose exec -T postgres psql -U postgres -d traccar -v ON_ERROR_STOP=1 -c 'CREATE EXTENSION IF NOT EXISTS timescaledb' -c 'SELECT timescaledb_pre_restore()'
   docker compose exec -T postgres pg_restore -U postgres -d traccar --no-owner --no-privileges --exit-on-error < /root/restore/traccar_$STAMP.dump
   docker compose exec -T postgres psql -U postgres -d traccar -v ON_ERROR_STOP=1 -c 'SELECT timescaledb_post_restore()'
   ```

5. **Start the platform and the device entry point:**

   ```bash
   docker compose up -d
   ```

6. **Restore the uploaded files.** It deletes the ones in `/data/files` and puts in the backup's:

   ```bash
   docker compose exec -T opengps sh -c 'find /data/files -mindepth 1 -delete && tar -xzf - -C /data/files' < /root/restore/files_$STAMP.tar.gz
   ```

7. **Check.** `docker compose ps`: `postgres`, `traccar` and `opengps` say `(healthy)`. Sign in to the web with an account from the backup and check that its vehicles and history are there. Then delete the working folder: `rm -rf /root/restore`.

After restoring:

- Whoever signed in after the backup has to sign in again.
- The console's list of backups does not go back: on start, the platform puts back the one it keeps in the backups volume (`backups.json`).
- The keys saved in the console (email, storage, notification channels, sign-in) are encrypted with `AUTH_SECRET`. If the backup comes from another server with another `AUTH_SECRET`, they cannot be read: enter them again in the console, or use that server's `AUTH_SECRET` on this one (see [Move an installation](./migrate.md)).
