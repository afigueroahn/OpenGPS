// The pages of the site, where each one is and what goes in its <head>.
import { LANGUAGES, type Language, PROJECT_SITE } from "@opengps/shared";
import { DOC_SECTIONS, docOf, docPath } from "./docs";
import { TEXTS } from "./texts";

export const SITE = PROJECT_SITE;
export const APP = "https://app.opengps.dev";
const REPO = "afigueroahn/OpenGPS";
export const GITHUB = `https://github.com/${REPO}`;
/** How to install it on a server of one's own: the first page of the install guide. */
export const installGuide = (language: Language) => docPath(language, "install", "before");
/** Where the build reads the links of the apps in the stores (ADR-0033). */
export const APP_CONFIG = `${APP}/api/config`;
/** Where the build reads the repo's stars. */
export const GITHUB_API = `https://api.github.com/repos/${REPO}`;

/** The language for a visitor whose browser speaks neither (ADR-0032). */
export const DEFAULT_LANGUAGE: Language = "en";

/** What a page shows. Each one exists once per language. */
export type View = "home" | "docs" | "doc";

export interface Route {
  path: string;
  language: Language;
  view: View;
  /** Which page of the documentation. */
  doc?: { section: string; page: string };
}

/** The documentation's index in a language. */
export const docsOf = (language: Language): string => `/${language}/docs/`;

/** The pages of each language (ADR-0031): the home page, the documentation's index and each of its pages. */
export const ROUTES: Route[] = LANGUAGES.flatMap((language): Route[] => [
  { path: `/${language}/`, language, view: "home" },
  { path: docsOf(language), language, view: "docs" },
  ...DOC_SECTIONS.flatMap((s) => s.pages.map((page): Route => ({ path: docPath(language, s.id, page), language, view: "doc", doc: { section: s.id, page } }))),
]);

/** The page that takes the visitor to their language. */
export const CHOOSER = "/";
/** The one GitHub Pages shows for an address that does not exist. */
export const NOT_FOUND = "/404.html";

/** Every page the build writes. */
export const PATHS = [CHOOSER, NOT_FOUND, ...ROUTES.map((r) => r.path)];

export const routeOf = (path: string): Route | undefined => ROUTES.find((r) => r.path === path);

const same = (a: Route, b: Route) => a.view === b.view && a.doc?.section === b.doc?.section && a.doc?.page === b.doc?.page;

/** The same page in another language. */
export const twinOf = (route: Route, language: Language): Route | undefined => ROUTES.find((r) => r.language === language && same(r, route));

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

const alternatesOf = (route: Route): Head["alternates"] => [
  ...ROUTES.filter((r) => same(r, route)).map((r) => ({ language: r.language, href: `${SITE}${r.path}` })),
  { language: "x-default", href: `${SITE}${CHOOSER}` },
];

/** The title and the description of a page. */
function textsOf(route: Route): { title: string; description: string } {
  const t = TEXTS[route.language];
  if (route.view === "docs") return { title: `${t.docs.title} · OpenGPS`, description: t.docs.lead };
  const doc = route.doc && docOf(route.language, route.doc.section, route.doc.page);
  if (doc) return { title: `${doc.title} · OpenGPS`, description: doc.description || t.docs.lead };
  return { title: t.title, description: t.description };
}

export function headOf(path: string): Head {
  const route = routeOf(path);
  if (route) return { language: route.language, ...textsOf(route), canonical: `${SITE}${route.path}`, alternates: alternatesOf(route), script: null };
  const t = TEXTS[DEFAULT_LANGUAGE];
  const home = ROUTES.find((r) => r.view === "home") as Route;
  if (path === CHOOSER) return { language: DEFAULT_LANGUAGE, title: "OpenGPS", description: t.description, canonical: `${SITE}${CHOOSER}`, alternates: alternatesOf(home), script: GO_TO_LANGUAGE };
  return { language: DEFAULT_LANGUAGE, title: "OpenGPS", description: t.description, canonical: null, alternates: [], script: null };
}
