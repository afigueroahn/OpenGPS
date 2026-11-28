// The pages of the site, where each one is and what goes in its <head>.
import { LANGUAGES, type Language, PROJECT_SITE } from "@opengps/shared";
import { TEXTS } from "./texts";

export const SITE = PROJECT_SITE;
export const APP = "https://app.opengps.dev";
const REPO = "afigueroahn/OpenGPS";
export const GITHUB = `https://github.com/${REPO}`;
/** How to install it on a server of one's own, until the site has its documentation. */
export const INSTALL_GUIDE = `https://github.com/${REPO}/blob/main/deploy/README.md`;
/** Where the build reads the links of the apps in the stores (ADR-0033). */
export const APP_CONFIG = `${APP}/api/config`;
/** Where the build reads the repo's stars. */
export const GITHUB_API = `https://api.github.com/repos/${REPO}`;

/** The language for a visitor whose browser speaks neither (ADR-0032). */
export const DEFAULT_LANGUAGE: Language = "en";

/** What a page shows. Each one exists once per language. */
export type View = "home";

export interface Route {
  path: string;
  language: Language;
  view: View;
}

/** The pages of each language: /es/ and /en/ (ADR-0031). */
export const ROUTES: Route[] = LANGUAGES.map((language) => ({ path: `/${language}/`, language, view: "home" }));

/** The page that takes the visitor to their language. */
export const CHOOSER = "/";
/** The one GitHub Pages shows for an address that does not exist. */
export const NOT_FOUND = "/404.html";

/** Every page the build writes. */
export const PATHS = [CHOOSER, NOT_FOUND, ...ROUTES.map((r) => r.path)];

export const routeOf = (path: string): Route | undefined => ROUTES.find((r) => r.path === path);

/** The same page in another language. */
export const twinOf = (route: Route, language: Language): Route | undefined => ROUTES.find((r) => r.view === route.view && r.language === language);

/** The home page of a language. */
export const homeOf = (language: Language): string => `/${language}/`;

export interface Head {
  language: Language;
  title: string;
  description: string;
  /** Its address, for the search engines. */
  canonical: string | null;
  /** Its versions in each language, and `/` for anyone else. */
  alternates: { language: Language | "x-default"; href: string }[];
  /** Runs before the page is drawn. */
  script: string | null;
}

/** On `/`: goes to the browser's language, or to the default one if it is neither. */
const GO_TO_LANGUAGE = `var k=${JSON.stringify(LANGUAGES)},l=(navigator.languages||[navigator.language||""]).map(function(x){return String(x).slice(0,2)}).filter(function(x){return k.indexOf(x)>=0})[0]||${JSON.stringify(DEFAULT_LANGUAGE)};location.replace("/"+l+"/");`;

const alternatesOf = (view: View): Head["alternates"] => [
  ...ROUTES.filter((r) => r.view === view).map((r) => ({ language: r.language, href: `${SITE}${r.path}` })),
  { language: "x-default", href: `${SITE}${CHOOSER}` },
];

export function headOf(path: string): Head {
  const route = routeOf(path);
  if (route) {
    const t = TEXTS[route.language];
    return { language: route.language, title: t.title, description: t.description, canonical: `${SITE}${route.path}`, alternates: alternatesOf(route.view), script: null };
  }
  const t = TEXTS[DEFAULT_LANGUAGE];
  if (path === CHOOSER) return { language: DEFAULT_LANGUAGE, title: "OpenGPS", description: t.description, canonical: `${SITE}${CHOOSER}`, alternates: alternatesOf("home"), script: GO_TO_LANGUAGE };
  return { language: DEFAULT_LANGUAGE, title: "OpenGPS", description: t.description, canonical: null, alternates: [], script: null };
}
