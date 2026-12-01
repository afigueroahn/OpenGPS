# Actualizar

Cómo instalar una versión nueva, construir las imágenes desde el código, o pasar a imágenes una instalación hecha con git.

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
