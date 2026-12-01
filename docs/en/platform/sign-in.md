# Sign-in

Besides their email and password, people can sign in with a passkey or with other services. It is chosen in “Administration”, in the “System” group, and then in “Sign-in”.

## Passkeys

Passkeys let people sign in without a password, with Face ID, a fingerprint, Windows Hello or a security key. They come turned on, and each person creates theirs in [their profile](../account/profile.md#passkeys).

They only work with HTTPS and a domain: not over HTTP or with an IP. They belong to the platform's domain, so if the domain changes, each person's stop working.

## Other services

Each service turned on shows as a button when signing in and creating an account, on the web and in the app. Whoever has no account creates it by continuing with the service, accepting the terms shown next to the button. Whoever already has an account signs in with the service if it confirms the email is theirs.

For each one:

1. Create an app in the service, as the table below says.
2. Paste into it the return address the console shows, such as `https://your-domain.com/api/auth/callback/google`.
3. Enter its details in the console, turn it on and save.

The secret is stored encrypted and is not shown again. Turned off, its button does not show and nobody signs in with it.

| Service | Where the app is created | What details it asks for |
| --- | --- | --- |
| Google | At console.cloud.google.com, in “APIs & Services”: set up the consent screen and create, in “Credentials”, an “OAuth client ID” of the “Web application” type. The return address goes in “Authorized redirect URIs”. | The client ID, which ends in `.apps.googleusercontent.com`, and the client secret. |
| GitHub | At github.com/settings/developers, an “OAuth App”. The return address goes in “Authorization callback URL”; once saved, generate a secret. | The Client ID and the Client secret. |
| Facebook | At developers.facebook.com, an app with “Facebook Login” and the email permission. The return address goes in “Valid OAuth Redirect URIs”. The details are in “App settings” → “Basic”. | The App ID and its app secret. |
| Apple | At developer.apple.com, in “Certificates, IDs & Profiles”: a “Services ID” with “Sign in with Apple”, your domain registered and the return address in “Return URLs”. Then, a “Key” with “Sign in with Apple”, whose `.p8` file can only be downloaded once. | The Services ID, the Team ID, the Key ID and the private key (`.p8`). |
| Other | Any service that speaks OpenID Connect, such as Microsoft, Keycloak, Auth0, Okta or your company's: register a web app with the return address. | The button's name, the issuer address, the client ID, the secret and the scopes it asks for, which include at least `openid` and `email`. |
