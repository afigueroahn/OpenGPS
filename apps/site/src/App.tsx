// The site's pages: the same ones the build writes and the browser takes over.
import { LANGUAGES, LANGUAGE_NAME } from "@opengps/shared";
import icon from "@opengps/shared/brand/icon.svg";
import { Check, ChevronDown, Globe, Star } from "lucide-react";
import type { ReactNode } from "react";
import { DocView, DocsIndex } from "./DocPages";
import { Home } from "./Home";
import type { StoreLinks } from "./StoreButtons";
import { APP, CHOOSER, GITHUB, type Route, type View, docsOf, homeOf, routeOf, twinOf } from "./routes";
import { TEXTS } from "./texts";

/** What the build reads from outside: the repo's stars, and the apps' links in the stores. Unknown in development. */
export interface Built {
  stars: number | null;
  apps: StoreLinks;
}

const VIEWS: Record<View, (props: { route: Route; built: Built }) => ReactNode> = {
  home: ({ route, built }) => <Home language={route.language} built={built} />,
  docs: DocsIndex,
  doc: DocView,
};

export function App({ path, built }: { path: string; built: Built }) {
  if (path === CHOOSER) return <Chooser />;
  const route = routeOf(path);
  if (!route) return <NotFound />;
  const Page = VIEWS[route.view];
  return (
    <Layout route={route} stars={built.stars}>
      <Page route={route} built={built} />
    </Layout>
  );
}

/** The icon with the name, as the web app draws it; `dark` for a dark surface, `compact` for just the icon on a phone. */
function Logo({ dark = false, compact = false }: { dark?: boolean; compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <img src={icon} width={28} height={28} alt="" />
      <span className={`text-[16px] font-semibold tracking-tight ${dark ? "text-white" : "text-ink"} ${compact ? "hidden sm:inline" : ""}`}>
        Open<span className={dark ? "text-white/60" : "text-muted"}>GPS</span>
      </span>
    </span>
  );
}

const navLink = "rounded-lg px-2 py-2 text-white/75 hover:bg-white/10 hover:text-white sm:px-3";

function Layout({ route, stars, children }: { route: Route; stars: number | null; children: ReactNode }) {
  const t = TEXTS[route.language];
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="border-b border-white/10 bg-panel">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4 sm:gap-4 sm:px-5">
          <a href={homeOf(route.language)} aria-label={t.nav.home}>
            <Logo dark compact />
          </a>
          <nav className="flex items-center gap-1 text-[14px] font-medium">
            <a href={docsOf(route.language)} className={navLink}>
              {/* On a phone, short: the whole word does not fit beside the rest. */}
              <span className="hidden sm:inline">{t.nav.docs}</span>
              <span className="sm:hidden">Docs</span>
            </a>
            <LanguageMenu route={route} />
            <a href={GITHUB} aria-label={t.nav.github} title={t.nav.github} className={`${navLink} inline-flex items-center gap-1.5`}>
              <GitHubMark />
              {stars !== null && (
                <span className="inline-flex items-center gap-1 tabular-nums">
                  <Star size={14} aria-hidden="true" />
                  {new Intl.NumberFormat(route.language, { notation: "compact", maximumFractionDigits: 1 }).format(stars)}
                </span>
              )}
            </a>
            <a href={`${APP}/login`} className="ml-1 whitespace-nowrap rounded-[10px] bg-white px-3.5 py-2 text-ink hover:bg-white/90">
              {t.nav.signIn}
            </a>
          </nav>
        </div>
      </header>
      <main className="flex-1">{children}</main>
      <Footer route={route} />
    </div>
  );
}

/** What the site has, the project and the platform, in columns of links. */
function Footer({ route }: { route: Route }) {
  const t = TEXTS[route.language];
  const home = homeOf(route.language);
  const columns: { title: string; links: [string, string][] }[] = [
    {
      title: t.footer.product,
      links: [
        [t.footer.modules, `${home}#modules`],
        [t.footer.devices, `${home}#devices`],
        [t.footer.apps, `${home}#apps`],
        [t.footer.install, `${home}#install`],
        [t.footer.faq, `${home}#faq`],
        [t.docs.title, docsOf(route.language)],
      ],
    },
    {
      title: t.footer.project,
      links: [
        ["GitHub", GITHUB],
        [t.footer.licenseLink, `${GITHUB}/blob/main/LICENSE`],
        [t.footer.releases, `${GITHUB}/releases`],
        [t.footer.contribute, `${GITHUB}/blob/main/CONTRIBUTING.md`],
      ],
    },
    {
      title: t.footer.platform,
      links: [
        [t.nav.signIn, `${APP}/login`],
        [t.footer.signUp, `${APP}/signup`],
        [t.footer.terms, `${APP}/terms`],
        [t.footer.privacy, `${APP}/privacy`],
      ],
    },
  ];
  return (
    <footer className="border-t border-white/10 bg-panel text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo dark />
          <p className="mt-4 max-w-[34ch] text-[14px] leading-relaxed text-white/55">{t.footer.tagline}</p>
        </div>
        {columns.map((column) => (
          <nav key={column.title} aria-label={column.title}>
            <h2 className="text-[13px] font-semibold uppercase tracking-wider text-white/45">{column.title}</h2>
            <ul className="mt-4 space-y-2.5">
              {column.links.map(([label, href]) => (
                <li key={href}>
                  <a href={href} className="text-[14.5px] text-white/75 hover:text-white">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
    </footer>
  );
}

/**
 * The language in use, and the list to change it: a <details>, so that it opens without
 * JavaScript. Each one leads to this same page in that language.
 */
function LanguageMenu({ route }: { route: Route }) {
  return (
    <details className="relative">
      <summary aria-label={TEXTS[route.language].nav.language} className={`${navLink} flex cursor-pointer list-none items-center gap-1.5 [&::-webkit-details-marker]:hidden`}>
        <Globe size={16} aria-hidden="true" />
        {/* On a phone, its code: the whole name does not fit beside the rest. */}
        <span className="hidden sm:inline">{LANGUAGE_NAME[route.language]}</span>
        <span className="uppercase sm:hidden">{route.language}</span>
        <ChevronDown size={14} aria-hidden="true" />
      </summary>
      <ul className="absolute right-0 z-20 mt-2 min-w-44 rounded-xl border border-line bg-surface p-1 shadow-lg">
        {LANGUAGES.map((language) => {
          const twin = twinOf(route, language);
          if (!twin) return null;
          const current = language === route.language;
          return (
            <li key={language}>
              <a href={twin.path} hrefLang={language} lang={language} aria-current={current ? "page" : undefined} className="flex items-center justify-between gap-3 rounded-lg px-3 py-2 text-ink hover:bg-canvas">
                {LANGUAGE_NAME[language]}
                {current && <Check size={15} aria-hidden="true" className="text-signal-ink" />}
              </a>
            </li>
          );
        })}
      </ul>
    </details>
  );
}

/** GitHub's mark, which lucide no longer carries. */
function GitHubMark() {
  return (
    <svg width={18} height={18} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

/** `/`: its script already went to the visitor's language; this is for anyone without JavaScript. */
function Chooser() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-6 bg-canvas px-5">
      <Logo />
      <ul className="flex gap-3">
        {LANGUAGES.map((language) => (
          <li key={language}>
            <a href={homeOf(language)} hrefLang={language} lang={language} className="inline-flex h-11 items-center rounded-[10px] border border-line bg-surface px-5 text-[15px] font-semibold text-ink hover:bg-canvas">
              {LANGUAGE_NAME[language]}
            </a>
          </li>
        ))}
      </ul>
    </main>
  );
}

/** For an address that does not exist, in both languages. */
function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-6 bg-canvas px-5 text-center">
      <Logo />
      {LANGUAGES.map((language) => (
        <p key={language} lang={language} className="text-[15px] text-ink-3">
          {TEXTS[language].notFound.message}{" "}
          <a href={homeOf(language)} className="font-semibold text-ink underline underline-offset-2">
            {TEXTS[language].notFound.back}
          </a>
        </p>
      ))}
    </main>
  );
}
