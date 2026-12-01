# Qué es OpenGPS

OpenGPS es una plataforma libre de rastreo GPS vehicular. Te muestra en el mapa dónde están tus vehículos, en vivo y en su historial, y te avisa cuando pasa algo importante. Se usa en el navegador y en la app para iPhone y Android.

## Cómo funciona

1. **El equipo GPS** va en el vehículo y envía su posición por internet, con una SIM con datos.
2. **La plataforma** recibe esas señales con Traccar, que entiende el protocolo de cada marca de equipo. Las guarda y, a partir de ellas, calcula los viajes, las paradas y las alertas.
3. **Tú lo ves** en la web y en la app, y recibes los avisos por correo, SMS o webhook.

## Dónde usarlo

- **En `app.opengps.dev`:** creas tu cuenta y empiezas, sin instalar nada.
- **En tu propio servidor:** OpenGPS es software libre, con licencia Apache-2.0, y se instala con Docker. La [guía de instalación](https://github.com/afigueroahn/OpenGPS/blob/main/deploy/README.md) explica las cinco formas de hacerlo.

## Qué trae

Cada cuenta incluye el núcleo:

- el mapa en vivo, con el estado de cada vehículo;
- el historial y los viajes de cualquier día;
- las geocercas;
- las alertas y los avisos;
- compartir la ubicación con un enlace que vence solo;
- los usuarios y los roles.

Además hay nueve módulos opcionales: antirrobo y comandos, conductor, diagnóstico, flota, mantenimiento, combustible, reportes y paneles, rutas y logística, e integraciones. Quien opera la plataforma decide qué módulos tiene cada cuenta.

## La app

La app para Android está en [Google Play](https://play.google.com/store/apps/details?id=dev.opengps.app). La de iPhone llegará a la App Store. Las dos sirven con `app.opengps.dev` y con cualquier instalación propia: al abrirlas, eliges a qué plataforma conectarte. Lo que hace está en [la app para iPhone y Android](../apps/mobile-app.md).

## Idiomas

OpenGPS está en español y en inglés, y cada persona elige el suyo.

## Empezar

Para empezar, [crea una cuenta](./create-account.md) y [agrega el primer GPS](./first-gps.md).
