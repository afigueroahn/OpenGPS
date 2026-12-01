# Si algo no funciona

Lo que suele fallar, dónde mirar, y lo que conviene saber de una instalación.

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
