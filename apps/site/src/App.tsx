// The site's pages: the same ones the build writes and the browser takes over.
import { LANGUAGES, LANGUAGE_NAME, type Language } from "@opengps/shared";
import icon from "@opengps/shared/brand/icon.svg";
import type { ReactNode } from "react";
import { Home } from "./Home";
import { APP, CHOOSER, GITHUB, type Route, type View, homeOf, routeOf, twinOf } from "./routes";
import { TEXTS } from "./texts";

const VIEWS: Record<View, (props: { language: Language }) => ReactNode> = { home: Home };

export function App({ path }: { path: string }) {
  if (path === CHOOSER) return <Chooser />;
  const route = routeOf(path);
  if (!route) return <NotFound />;
  const Page = VIEWS[route.view];
  return (
    <Layout route={route}>
      <Page language={route.language} />
    </Layout>
  );
}

/** The icon with the name, as the web app draws it. */
function Logo() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <img src={icon} width={28} height={28} alt="" />
      <span className="text-[16px] font-semibold tracking-tight text-ink">
        Open<span className="text-muted">GPS</span>
      </span>
    </span>
  );
}

const navLink = "rounded-lg px-3 py-2 text-ink-3 hover:bg-canvas hover:text-ink";

function Layout({ route, children }: { route: Route; children: ReactNode }) {
  const t = TEXTS[route.language];
  const twins = LANGUAGES.filter((l) => l !== route.language).flatMap((l) => twinOf(route, l) ?? []);
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="border-b border-line bg-surface">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
          <a href={homeOf(route.language)} aria-label={t.nav.home}>
            <Logo />
          </a>
          <nav className="flex items-center gap-1 text-[14px] font-medium">
            {twins.map((twin) => (
              <a key={twin.language} href={twin.path} hrefLang={twin.language} lang={twin.language} className={navLink}>
                {LANGUAGE_NAME[twin.language]}
              </a>
            ))}
            <a href={GITHUB} aria-label={t.nav.github} className={navLink}>
              GitHub
            </a>
            <a href={`${APP}/login`} className="ml-1 rounded-[10px] bg-primary px-3.5 py-2 text-on-primary hover:bg-primary/85">
              {t.nav.signIn}
            </a>
          </nav>
        </div>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="border-t border-line">
        <p className="mx-auto max-w-6xl px-5 py-8 text-[13.5px] text-muted">{t.footer.license}</p>
      </footer>
    </div>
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
