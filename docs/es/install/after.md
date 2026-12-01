# Después de instalar

Con la plataforma en marcha, crea la primera cuenta, configúrala desde la consola y conecta los GPS.

## La primera cuenta

**En cuanto la web abra, crea tu cuenta.** Mientras la plataforma no tiene dueño ni correo configurado, la primera cuenta entra sin confirmar su correo y queda como **dueña de la plataforma**: ve el grupo «Sistema» en Administración y su cuenta no se puede borrar. Por eso conviene que seas tú, antes que nadie. Después, en Canales de aviso → Correo, configura el correo saliente: desde ese momento las cuentas nuevas confirman su correo como siempre.

## Configurar desde la consola

En la web, menú de tu perfil → **Administración**, grupo **Sistema**. Cada pantalla está explicada en [Administrar la plataforma](../platform/accounts.md).

1. **Canales de aviso → Correo:** el servidor de correo saliente (servidor, puerto, seguridad, usuario, contraseña y remitente). Pruébalo con «Enviar prueba». El remitente conviene que sea de un dominio cuyo correo tenga SPF y DKIM, o los mensajes caen en no deseado. Si tienes Twilio, escribe sus datos; si tienes otro sistema (por ejemplo una pasarela de SMS), configúralo en Personalizado.
2. **Ajustes:**
   - el nombre de la plataforma, registro abierto o solo por invitación, idioma por defecto y política de contraseñas;
   - las passkeys (Face ID, huella, Windows Hello o una llave física), encendidas de fábrica. Solo funcionan con HTTPS y un dominio, no en HTTP ni con una IP. Son del dominio de la plataforma: si cambia, las de cada persona dejan de servir;
   - cuotas y módulos de las cuentas nuevas;
   - el estilo del mapa y el servicio de direcciones (dirección, identificación y espera entre consultas), que viene encendido con el público y gratuito de OpenStreetMap: una consulta por segundo. Vacío lo apaga;
   - el servicio de rutas, que traza por calles las rutas del simulador y viene encendido con el público de OSRM sobre datos de OpenStreetMap: una consulta por segundo y sin garantía de disponibilidad. Vacío lo apaga, y las rutas se trazan con líneas rectas;
   - plazos: primer reporte, GPS esperando, historial y copia de Traccar;
   - el correo de avisos y el límite de disco;
   - el correo de contacto de los textos legales.
3. **Inicio de sesión** (opcional): crea en Google, GitHub, Facebook o Apple su aplicación con la *dirección de regreso* que muestra cada ventana (`https://tu-dominio.com/api/auth/callback/…`) y escribe aquí sus claves.
4. **Almacenamiento:** los datos de tu S3 y «Probar la conexión».
5. **Copias de seguridad:** la frecuencia y cuántos días se guardan, y «Hacer una copia ahora» para comprobar que funciona.
6. **Avisos del sistema:** a quién avisar de una copia fallida, un disco lleno o equipos que dejan de reportar.

## Conectar los GPS

Cada cuenta agrega sus equipos con «Agregar GPS»: elige la marca o el modelo y la plataforma le muestra a qué servidor y puerto apuntarlo (`gw.tu-dominio.com`, o la IP si el equipo solo acepta números) y los mensajes para configurarlo. El equipo necesita una SIM con datos. Las familias de equipos y sus pasos están en [Los equipos GPS](../devices/compatible.md).

| Familia | Puerto |
|---|---|
| Coban | 5001 |
| TK103 genérico y clones | 5002 |
| Queclink | 5004 |
| Suntech | 5011 |
| SinoTrack / MiCODUS | 5013 |
| JT808 | 5015 |
| Concox / Jimi | 5023 |
| Teltonika | 5027 |
| Ruptela | 5046 |

### Probar sin equipos

En **Administración → Sistema → Simulador** el dueño de la plataforma crea equipos simulados, que se conectan al receptor como un GPS real y recorren una ruta. Sirve para comprobar una instalación nueva de punta a punta: agrega un GPS con «Agregar GPS» usando el identificador que da el simulador, inícialo y míralo moverse en el mapa. Por ahora habla Teltonika y SinoTrack / MiCODUS. Sus rutas se arman en la pestaña «Rutas»: de una dirección a otra por calles, o marcando puntos en el mapa.
