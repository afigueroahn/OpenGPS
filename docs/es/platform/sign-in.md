# El inicio de sesión

Además de su correo y su contraseña, las personas pueden entrar con una passkey o con otros servicios. Se elige en «Administración», en el grupo «Sistema», y luego en «Inicio de sesión».

## Passkeys

Las passkeys dejan entrar sin contraseña, con Face ID, la huella, Windows Hello o una llave de seguridad. Vienen encendidas, y cada persona crea las suyas en [su perfil](../account/profile.md#passkeys).

Solo funcionan con HTTPS y un dominio: no en HTTP ni con una IP. Son del dominio de la plataforma, así que si el dominio cambia, las de cada persona dejan de servir.

## Otros servicios

Cada servicio encendido aparece como un botón en la entrada y al crear una cuenta, en la web y en la app. Quien no tiene cuenta la crea al continuar con el servicio, y con eso acepta los términos que se muestran junto al botón. Quien ya tiene cuenta entra con el servicio si este confirma que el correo es suyo.

Para cada uno:

1. Crea en el servicio una aplicación, como dice la tabla de abajo.
2. Pega en ella la dirección de regreso que muestra la consola, como `https://tu-dominio.com/api/auth/callback/google`.
3. Escribe en la consola sus datos, enciéndelo y guarda.

El secreto se guarda cifrado y no se vuelve a mostrar. Apagado, su botón no aparece y nadie entra con él.

| Servicio | Dónde se crea la aplicación | Qué datos pide |
| --- | --- | --- |
| Google | En console.cloud.google.com, en «APIs y servicios»: configura la pantalla de consentimiento y crea en «Credenciales» un «ID de cliente de OAuth» de tipo «Aplicación web». La dirección de regreso va en «URI de redireccionamiento autorizados». | El ID de cliente, que termina en `.apps.googleusercontent.com`, y el secreto del cliente. |
| GitHub | En github.com/settings/developers, una «OAuth App». La dirección de regreso va en «Authorization callback URL»; al guardarla, genera un secreto. | El Client ID y el Client secret. |
| Facebook | En developers.facebook.com, una app con «Inicio de sesión con Facebook» y el permiso de correo. La dirección de regreso va en «URI de redireccionamiento de OAuth válidos». Los datos están en «Configuración de la app» → «Básica». | El identificador de la app (App ID) y su clave secreta. |
| Apple | En developer.apple.com, en «Certificates, IDs & Profiles»: un «Services ID» con «Sign in with Apple», tu dominio registrado y la dirección de regreso en «Return URLs». Después, una «Key» con «Sign in with Apple», cuyo archivo `.p8` solo se descarga una vez. | El Services ID, el Team ID, el Key ID y la clave privada (`.p8`). |
| Otro | Cualquier servicio que hable OpenID Connect, como Microsoft, Keycloak, Auth0, Okta o el de tu empresa: registra una aplicación web con la dirección de regreso. | El nombre del botón, la dirección del emisor (issuer), el ID de cliente, el secreto y los permisos que pide, que llevan al menos `openid` y `email`. |
