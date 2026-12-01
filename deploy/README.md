# Instalar OpenGPS

La guía de instalación está en la documentación, en [español](../docs/es/install/before.md) y en [inglés](../docs/en/install/before.md). También se lee en [opengps.dev](https://opengps.dev/es/docs/install/before/).

| Página | Qué trae |
|---|---|
| [Antes de instalar](../docs/es/install/before.md) | Las formas de instalar, los archivos, los contenedores, las bases y lo que necesitas |
| [Preparar el servidor](../docs/es/install/server.md) | Un servidor Ubuntu nuevo y el dominio |
| [Las variables](../docs/es/install/variables.md) | Las obligatorias y las opcionales |
| [Las formas de instalar](../docs/es/install/methods.md) | Con Docker Compose en un puerto del servidor, con Caddy, con un túnel de Cloudflare, con Dokploy o con Coolify |
| [Después de instalar](../docs/es/install/after.md) | La primera cuenta, configurar desde la consola, conectar los GPS y probar sin equipos |
| [Actualizar](../docs/es/install/update.md) | Instalar una versión nueva, construir desde el código y pasar de git a imágenes |
| [Copias y restaurar](../docs/es/install/backups.md) | Las copias de seguridad, y restaurar desde la consola o a mano |
| [Mudar una instalación](../docs/es/install/migrate.md) | Llevar a un servidor nuevo una plataforma que ya funciona |
| [Si algo no funciona](../docs/es/install/troubleshooting.md) | Qué revisar, y lo que conviene saber |

Esta carpeta tiene los archivos de instalación: una carpeta por cada forma de instalar (`docker-compose/`, `caddy/`, `cloudflare/`, `dokploy/` y `coolify/`), las variables (`.env.example`, con `generate-env.sh`) y las recetas de las imágenes.

## Instalar una versión nueva

Está en [Actualizar](../docs/es/install/update.md#instalar-una-versión-nueva) ([en inglés](../docs/en/install/update.md#install-a-new-version)): desde la consola, con Dokploy o Coolify, o a mano.
