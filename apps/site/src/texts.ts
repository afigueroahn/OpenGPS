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
    eyebrow: "Rastreo GPS abierto y gratuito",
    heading: "Mira dónde están tus vehículos, en vivo y en su historial.",
    lead: "OpenGPS es una plataforma libre de rastreo GPS vehicular: web, app para iPhone y Android, alertas, reportes y nueve módulos opcionales. Úsala en app.opengps.dev o instálala en tu propio servidor.",
    signUp: "Crear cuenta",
    github: "Ver en GitHub",
  },
  footer: {
    license: "OpenGPS es software libre, con licencia Apache-2.0.",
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
    eyebrow: "Open and free GPS tracking",
    heading: "See where your vehicles are, live and in their history.",
    lead: "OpenGPS is a free and open vehicle GPS tracking platform: web, iPhone and Android app, alerts, reports and nine optional modules. Use it at app.opengps.dev or install it on your own server.",
    signUp: "Create account",
    github: "View on GitHub",
  },
  footer: {
    license: "OpenGPS is free software, licensed under Apache-2.0.",
  },
  notFound: {
    message: "This page does not exist.",
    back: "Go to the home page",
  },
};

export type Texts = typeof es;
export const TEXTS: Record<Language, Texts> = { es, en };
