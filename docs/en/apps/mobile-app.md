# The iPhone and Android app

The OpenGPS app puts your vehicles on your phone: the live map, the history, the alerts and what you need out in the field, such as locking the engine or handling an incident.

## Download it

- **Android:** it is on [Google Play](https://play.google.com/store/apps/details?id=dev.opengps.app).
- **iPhone:** it will come to the App Store.

The app is for phones; it is not available on the iPad.

## Connect it to your platform

The app works with `app.opengps.dev` and with any installation of your own. When you open it, it asks where your platform is: enter the address you use on the web, such as `app.opengps.dev`, and tap “Continue”. The app checks that there is an OpenGPS platform with a compatible version at that address.

To change platforms, tap “Change platform” on the sign-in screen or in “Account”.

## Sign in

- **With your email and password.** “I forgot my password” sends you a link to create a new one.
- **With a passkey:** “Sign in with a passkey”, with Face ID, your fingerprint or your screen lock.
- **With another service,** if the platform has them, such as Google, GitHub, Facebook or Apple. The app opens the phone's browser to sign in, and comes back on its own.

If you do not have an account yet, you create it from the app, just like [on the web](../getting-started/create-account.md).

## The tabs

- **Map:** your vehicles live, in the color of their status. “Show all” fits them all in view.
- **Vehicles:** the list, which you can search by name or plate and filter by status and group. The + button adds a GPS with [the same steps as on the web](../getting-started/first-gps.md), for whoever can manage vehicles.
- **Alerts:** your vehicles' events, all or only alerts, newest first.
- **Incidents:** if the account has [Anti-theft and commands](../modules/antitheft.md). You can handle an incident, add notes and photos, close it or report one.
- **Account:** your details and preferences (below).

## A vehicle

Tap a vehicle to see the same as its panel on the web: the speed, the last report and the approximate address, the engine, the batteries, the signal and the trip of the last hour. From there you:

- open [the history](../using/history.md), with its trips, its stops and the player;
- [share the location](../using/share-location.md): “Create and send link” sends it by WhatsApp, email or another app on the phone;
- turn on [parked mode](../using/live-map.md#parked-mode);
- see its latest events;
- change its name and its group, or remove its GPS.

If the account has modules, their cards show up: engine lock and recovery mode, the driver, fuel and engine diagnostics.

## What is done on the web

The app does not have everything the web has. On the web you do, for example:

- geofences and alerts;
- notifications by email, text message or to other systems;
- exporting or comparing the history;
- setting up the fuel tank and adding drivers;
- the Fleet, Maintenance, Reports, Routes and Integrations pages;
- managing the account and the platform.

## Notifications on the phone

The app gets [the notifications](../using/notifications.md) of the Push channel, even when it is closed. After you sign in, the app explains what they are for and asks whether you want them; if you say no, it carries on and you turn them on later in “Account” → “Notifications on this phone”.

- You get the notifications of your account that include you on the Push channel, in your language.
- Tapping one opens the vehicle it is about; a test notification opens “Alerts”.
- With the app open, the notification shows the same as with the app closed.
- On Android they arrive in the “Alerts” channel, which you can adjust in the phone's settings.
- When you sign out or change platform, the phone stops getting them. To turn them off without leaving, use the phone's settings.

To send them, your platform needs a version later than 0.17.0.

## Account

- **Your details:** your name, your photo and your phone for text messages, with its country code, to get by text message the notifications that include you.
- **Password and passkeys:** change your password, or create and delete passkeys.
- **Accounts:** if you were invited to others, you switch between them.
- **Preferences:** the language (Spanish or English) and the theme: light, dark or the phone's.
- **Notifications:** whether this phone gets push notifications, and turning them on.
- **Platform:** its address and version, and the terms of use and privacy.
- **Sign out** or **delete your account.** Deleting it erases the accounts you own, with their vehicles and history, and cannot be undone.
