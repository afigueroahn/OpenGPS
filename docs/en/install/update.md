# Updating

How to install a new version, build the images from the code, or move an installation made with git to images.

## Install a new version

Each version is in [the repository's releases](https://github.com/afigueroahn/OpenGPS/releases), with its changes. Its notes say whether it needs something more, such as a new variable. The console lets the owner know when one comes out.

**From the console**, with any of the Docker Compose ways: in Administration → System → Updates, press “Update to X.Y.Z”.
1. The platform first makes a backup of everything, of the “Before updating” kind.
2. The helper downloads the version and installs it. The platform is out of service for a few seconds.
3. If the new version does not start, it goes back to the previous one on its own, and if the previous one does not start either, it restores that backup.
4. It leaves `docker-compose.yml.previous` and `.env.previous` with what there was.

The installation keeps its way: the helper takes the compose file from the same folder (`docker-compose/`, `caddy/` or `cloudflare/`) in the new version. A 0.1.x installation, from before there were several ways, does not update with the button: it answers that the installation's files could not be prepared, and nothing changes. It is updated once by hand, with the steps below: its compose file is `docker-compose.cloudflare.yml` if it used the tunnel and, if not, `docker-compose.yml`, which publishes the web on port 3000 of the server. From then on it updates with the button again.

With Dokploy and Coolify the button does not show, because they would undo the change: there it is enough to deploy again. Right after a version is published, its images take a few minutes to be ready: if the deployment does not find them, deploy again when the version shows in the releases.

**By hand**, replace `X.Y.Z` with its number:

```bash
cd /opt/opengps
V=X.Y.Z
F=docker-compose.yml
curl -fsSL -o docker-compose.yml "https://github.com/afigueroahn/OpenGPS/releases/download/v$V/$F"
docker compose up -d --remove-orphans
```

With Caddy, `F=docker-compose.caddy.yml`. With the Cloudflare tunnel, `F=docker-compose.cloudflare.yml`.

The compose file has its version written in it. Database migrations apply on their own when the platform starts. `--remove-orphans` removes the services the new version no longer has, so no old containers are left running. If `.env` still has an `OPENGPS_VERSION` line, from when the version went there, or `COMPOSE_PROFILES`, from a 0.1.x, they can be deleted: they are no longer read.

## Build from the code

To develop, or to test a change before it is published, the images are built from the repository instead of downloaded:

```bash
git clone https://github.com/afigueroahn/OpenGPS /opt/opengps-dev && cd /opt/opengps-dev
sh deploy/generate-env.sh https://your-domain.com deploy/docker-compose/.env
docker compose -f deploy/docker-compose/docker-compose.yml -f deploy/build.yml up -d --build
```

`build.yml` goes after the compose file of any of the Docker Compose ways; it does not work with Dokploy or Coolify, which do not have the helper that also builds. The first build takes 10 to 20 minutes and needs about 2 GB of memory. The platform shows the repository's version with `-dev`.

## Move an installation made with git to images

An installation made before the releases, with `git clone` and `--build`, moves to the images once. Its data is in the Docker volumes and stays as it is:

```bash
cd /opt
mv opengps opengps-git
mkdir opengps && cd opengps
B=https://github.com/afigueroahn/OpenGPS/releases/latest/download
curl -fsSL -o docker-compose.yml "$B/docker-compose.yml"
cp /opt/opengps-git/deploy/docker-compose/.env .env
docker compose up -d --remove-orphans
```

If the installation used the Cloudflare tunnel, the compose file is `docker-compose.cloudflare.yml`, and the `COMPOSE_PROFILES` line of `.env` is not needed. If it did not use it, the web starts answering on port 3000 of the server.

`.env` keeps its secrets, its tunnel and the group's name (`COMPOSE_PROJECT_NAME`), so the containers are replaced on the same volumes. `--remove-orphans` removes the old helper, `restorer`. When the web opens again with everything in place, `/opt/opengps-git` can be deleted.
