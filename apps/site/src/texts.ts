// The site's texts, in Spanish and English. The English ones must have the same
// keys as the Spanish ones: TypeScript checks it.
import type { Language } from "@opengps/shared";

const es = {
  title: "OpenGPS: rastreo GPS abierto y gratuito",
  description: "Mira dónde están tus vehículos, en vivo y en su historial, con alertas, reportes y nueve módulos opcionales. Úsalo en app.opengps.dev o instálalo en tu servidor.",
  nav: {
    home: "Inicio de OpenGPS",
    signIn: "Entrar",
    github: "OpenGPS en GitHub",
    language: "Idioma",
  },
  home: {
    heading: { before: "Tus vehículos, ", highlight: "en vivo", after: ", estés donde estés." },
    lead: "Mapa en vivo, el historial de cada viaje, alertas al momento y nueve módulos para tu flota. En la web y en tu teléfono, en app.opengps.dev o en tu propio servidor.",
    signUp: "Crear cuenta gratis",
    install: "Instálalo en tu servidor",
    facts: [
      { value: "3", label: "Formas de verlo: web, iPhone y Android" },
      { value: "9", label: "Módulos opcionales para tu flota" },
      { value: "3", label: "Canales de aviso: correo, SMS y webhook" },
      { value: "100 %", label: "Libre: tus datos, en tu servidor si lo prefieres" },
    ],
    coreTitle: "Todo lo que necesitas para seguir tus vehículos",
    coreLead: "El núcleo viene en cada cuenta, sin activar nada.",
    core: [
      { title: "Mapa en vivo", text: "Cada vehículo en el mapa con su estado: en movimiento, en ralentí, detenido o sin conexión." },
      { title: "Historial y viajes", text: "El recorrido de cualquier día, con sus viajes, paradas, kilómetros y velocidades." },
      { title: "Geocercas", text: "Zonas de paso, prohibidas o autorizadas que avisan cuando un vehículo entra o sale." },
      { title: "Alertas y avisos", text: "Exceso de velocidad, pérdida de señal, remolque y más, por correo, SMS o webhook." },
      { title: "Compartir ubicación", text: "Un enlace que muestra el vehículo en vivo a quien lo espera, y que vence solo." },
      { title: "Usuarios y roles", text: "Invita a tu equipo con su rol y los grupos o vehículos que puede ver." },
    ],
    showcases: [
      {
        eyebrow: "Historial",
        title: "Revive cada viaje, minuto a minuto.",
        text: "Elige un día y míralo de nuevo: el recorrido sobre el mapa, cuánto anduvo y cuánto estuvo detenido.",
        points: ["Viajes y paradas, con su hora y su distancia", "Tiempo en movimiento, detenido, en ralentí y con el motor encendido", "La reproducción a la velocidad que quieras"],
      },
      {
        eyebrow: "Alertas",
        title: "Entérate antes de que sea tarde.",
        text: "OpenGPS vigila tus vehículos y te avisa al momento, por el canal que prefieras.",
        points: ["Exceso de velocidad, encendido fuera de horario y movimiento estando estacionado", "Pérdida de señal y remolque y, si el equipo lo permite, la desconexión de la batería y el botón de pánico", "Avisos por correo, SMS o webhook, y en la app"],
      },
      {
        eyebrow: "Antirrobo",
        title: "Si te lo roban, actúa desde el teléfono.",
        text: "Con el módulo de antirrobo, la ficha de cada vehículo te deja actuar al instante.",
        points: ["Bloquea el arranque a distancia, en los equipos que lo permiten", "Modo recuperación: reporta más seguido y da un enlace para la policía", "Velocidad, motor, baterías, satélites y señal, de un vistazo"],
      },
    ],
    modulesTitle: "Nueve módulos, para cuando los necesites",
    modulesLead: "Se activan por cuenta, sin instalar nada aparte.",
    gpsTitle: "Funciona con tu equipo GPS",
    gpsLead: { before: "OpenGPS habla los protocolos de los equipos más usados y conoce ", after: " modelos, de marcas como estas:" },
    gpsMore: "y muchas más",
    appsTitle: "Tu flota, en el bolsillo",
    appsLead: "Las apps para iPhone y Android llevan lo esencial a tu teléfono, con la misma cuenta que en la web.",
    appsPoints: ["El mapa en vivo y la lista de tus vehículos, con su estado", "Las alertas de tus vehículos, al día", "El historial de cada día y el bloqueo del arranque", "Con app.opengps.dev o con tu propia instalación"],
    screens: {
      vehicles: "La lista de vehículos de la app, con su estado y su velocidad",
      map: "La app con el mapa en vivo y dos vehículos",
      history: "El historial de un día, con su recorrido y sus datos",
      alerts: "La lista de alertas de la app",
      security: "La ficha de un vehículo, con el bloqueo del arranque y el modo recuperación",
    },
  },
  footer: {
    license: "OpenGPS es software libre, con licencia Apache-2.0.",
  },
  stores: {
    appStoreTop: "Descárgala en la",
    googlePlayTop: "Disponible en",
    soon: "Próximamente en",
  },
  notFound: {
    message: "Esta página no existe.",
    back: "Ir al inicio",
  },
};

const en: typeof es = {
  title: "OpenGPS: open and free GPS tracking",
  description: "See where your vehicles are, live and in their history, with alerts, reports and nine optional modules. Use it at app.opengps.dev or install it on your server.",
  nav: {
    home: "OpenGPS home",
    signIn: "Sign in",
    github: "OpenGPS on GitHub",
    language: "Language",
  },
  home: {
    heading: { before: "Your vehicles, ", highlight: "live", after: ", wherever you are." },
    lead: "Live map, the history of every trip, instant alerts and nine modules for your fleet. On the web and on your phone, at app.opengps.dev or on your own server.",
    signUp: "Create a free account",
    install: "Install it on your server",
    facts: [
      { value: "3", label: "Ways to see it: web, iPhone and Android" },
      { value: "9", label: "Optional modules for your fleet" },
      { value: "3", label: "Notification channels: email, SMS and webhook" },
      { value: "100%", label: "Free and open: your data, on your own server if you prefer" },
    ],
    coreTitle: "Everything you need to follow your vehicles",
    coreLead: "The core comes with every account, nothing to turn on.",
    core: [
      { title: "Live map", text: "Every vehicle on the map with its state: moving, idling, stopped or offline." },
      { title: "History and trips", text: "The route of any day, with its trips, stops, distance and speeds." },
      { title: "Geofences", text: "Pass-through, forbidden or authorized zones that warn when a vehicle enters or leaves." },
      { title: "Alerts and notifications", text: "Speeding, signal loss, towing and more, by email, SMS or webhook." },
      { title: "Location sharing", text: "A link that shows the vehicle live to whoever is waiting, and expires on its own." },
      { title: "Users and roles", text: "Invite your team with their role and the groups or vehicles they can see." },
    ],
    showcases: [
      {
        eyebrow: "History",
        title: "Relive every trip, minute by minute.",
        text: "Pick a day and watch it again: the route on the map, how far it went and how long it stopped.",
        points: ["Trips and stops, with their time and distance", "Time moving, stopped, idling and with the engine on", "Playback at the speed you want"],
      },
      {
        eyebrow: "Alerts",
        title: "Find out before it is too late.",
        text: "OpenGPS watches your vehicles and tells you right away, through the channel you prefer.",
        points: ["Speeding, ignition outside hours and movement while parked", "Signal loss and towing and, if the device supports them, battery disconnection and the panic button", "Notifications by email, SMS or webhook, and in the app"],
      },
      {
        eyebrow: "Anti-theft",
        title: "If it gets stolen, act from your phone.",
        text: "With the anti-theft module, each vehicle's card lets you act right away.",
        points: ["Block the ignition remotely, on devices that support it", "Recovery mode: it reports more often and gives a link for the police", "Speed, engine, batteries, satellites and signal at a glance"],
      },
    ],
    modulesTitle: "Nine modules, for when you need them",
    modulesLead: "They are turned on per account, with nothing else to install.",
    gpsTitle: "It works with your GPS device",
    gpsLead: { before: "OpenGPS speaks the protocols of the most used devices and knows ", after: " models, from brands like these:" },
    gpsMore: "and many more",
    appsTitle: "Your fleet, in your pocket",
    appsLead: "The iPhone and Android apps bring the essentials to your phone, with the same account as on the web.",
    appsPoints: ["The live map and the list of your vehicles, with their state", "Your vehicles' alerts, up to date", "Each day's history and the ignition lock", "With app.opengps.dev or with your own installation"],
    screens: {
      vehicles: "The app's list of vehicles, with their state and speed",
      map: "The app with the live map and two vehicles",
      history: "The history of a day, with its route and its figures",
      alerts: "The app's list of alerts",
      security: "A vehicle's card, with the ignition lock and the recovery mode",
    },
  },
  footer: {
    license: "OpenGPS is free software, licensed under Apache-2.0.",
  },
  stores: {
    appStoreTop: "Download on the",
    googlePlayTop: "Get it on",
    soon: "Coming soon to",
  },
  notFound: {
    message: "This page does not exist.",
    back: "Go to the home page",
  },
};

export type Texts = typeof es;
export const TEXTS: Record<Language, Texts> = { es, en };
