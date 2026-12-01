# Las variables

Las variables le dicen a la plataforma su dirección, sus secretos y cómo arrancar. Van en el archivo `.env` de la instalación, junto al `docker-compose.yml`, o en el panel de Dokploy o de Coolify.

Solo hay tres obligatorias. Si falta una, el despliegue se detiene y dice cuál.

| Variable | Qué es |
|---|---|
| `PUBLIC_URL` | La dirección de la web, como la abren las personas: `https://tu-dominio.com` |
| `AUTH_SECRET` | Firma las sesiones y cifra las claves que se guardan en la consola |
| `POSTGRES_PASSWORD` | La contraseña del único usuario de la base. Solo letras y números: va dentro de una dirección |

`generate-env.sh` genera los dos secretos. El usuario, la contraseña y el nombre de la base solo se aplican la primera vez que arranca: cambiarlos después exige cambiarlos también dentro de la base. `AUTH_SECRET` no se cambia una vez en uso: cierra todas las sesiones y obliga a escribir otra vez las claves guardadas en la consola.

Las opcionales:

| Variable | De fábrica | Qué es |
|---|---|---|
| `POSTGRES_USER` | `postgres` | El único usuario de la base, para la plataforma, los equipos y las copias. Letras, números y `_` |
| `POSTGRES_DB` | `opengps` | El nombre de la base de la plataforma; la de los equipos es siempre `traccar` |
| `APP_NAME` | `OpenGPS` | El nombre con que nace la plataforma: en la web, la app, los correos, los avisos y las passkeys. Después se cambia en la consola, en Ajustes. Dokploy no lo pasa, porque escribe ahí el nombre interno del compose |
| `UPDATE_REPOSITORY` | `afigueroahn/OpenGPS` | El repositorio de GitHub cuyas releases son las versiones nuevas: el dueño las ve en Administración → Sistema → Actualizaciones. Vacío, la plataforma no consulta |
| `COMPOSE_PROJECT_NAME` | `opengps` | Solo con Docker Compose: el nombre del grupo de contenedores |
| `WEB_PORT` | `3000` | Solo con `docker-compose/`: el puerto del servidor donde responde la web |
| `CLOUDFLARE_TUNNEL_TOKEN` | | Solo con `cloudflare/`, y ahí es obligatoria: el token del túnel |
| `POSTGRES_TUNE_MEMORY`, `TRACCAR_JAVA_OPTS` | | Para servidores de 2 GB o menos: `768MB` y `-Xmx320m` |

Todo lo demás se configura desde la consola de la plataforma, con la primera cuenta (ver [Configurar desde la consola](https://github.com/afigueroahn/OpenGPS/blob/main/deploy/README.md#configurar-desde-la-consola)).
