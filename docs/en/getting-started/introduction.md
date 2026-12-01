# What OpenGPS is

OpenGPS is a free and open vehicle GPS tracking platform. It shows you on the map where your vehicles are, live and in their history, and warns you when something important happens. You use it in the browser and in the iPhone and Android app.

## How it works

1. **The GPS device** goes in the vehicle and sends its position over the internet, with a SIM card with data.
2. **The platform** receives those signals with Traccar, which understands the protocol of each device brand. It stores them and, from them, works out the trips, the stops and the alerts.
3. **You see it** on the web and in the app, and you get the notifications by email, SMS or webhook.

## Where to use it

- **At `app.opengps.dev`:** you create your account and start, with nothing to install.
- **On your own server:** OpenGPS is free software, licensed under Apache-2.0, and it installs with Docker. The [installation guide](https://github.com/afigueroahn/OpenGPS/blob/main/deploy/README.md), in Spanish for now, explains the five ways to do it.

## What it comes with

Every account includes the core:

- the live map, with each vehicle's state;
- the history and the trips of any day;
- geofences;
- alerts and notifications;
- sharing the location with a link that expires on its own;
- users and roles.

There are also nine optional modules: anti-theft and commands, driver, diagnostics, fleet, maintenance, fuel, reports and dashboards, routes and logistics, and integrations. Whoever operates the platform decides which modules each account has.

## The app

The Android app is on [Google Play](https://play.google.com/store/apps/details?id=dev.opengps.app). The iPhone one will come to the App Store. Both work with `app.opengps.dev` and with any installation of your own: when you open them, you choose which platform to connect to. What it does is in [the iPhone and Android app](../apps/mobile-app.md).

## Languages

OpenGPS is in Spanish and English, and each person chooses their own.

## Getting started

To begin, [create an account](./create-account.md) and [add your first GPS](./first-gps.md).
