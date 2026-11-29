// The documentation's index and each of its pages (ADR-0031): the menu of sections on one
// side, the page on the other. The page's HTML comes from its Markdown (docs.ts).
import type { Language } from "@opengps/shared";
import { DOC_SECTIONS, type DocPage, DOCS, docOf, docPath, docSource } from "./docs";
import { GITHUB, type Route, docsOf } from "./routes";
import { TEXTS } from "./texts";

export function DocsIndex({ route }: { route: Route }) {
  const t = TEXTS[route.language].docs;
  return (
    <div className="mx-auto max-w-6xl px-5 py-14 sm:py-20">
      <h1 className="text-[36px] font-semibold tracking-tight text-ink sm:text-[44px]">{t.title}</h1>
      <p className="mt-4 max-w-[60ch] text-[17px] leading-relaxed text-ink-3">{t.lead}</p>
      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        {DOC_SECTIONS.map((section) => (
          <section key={section.id} className="rounded-card border border-line bg-surface p-6">
            <h2 className="text-[19px] font-semibold text-ink">{t.sections[section.id]}</h2>
            <ul className="mt-4 space-y-4">
              {pagesOf(route.language, section.id).map((doc) => (
                <li key={doc.page}>
                  <a href={docPath(route.language, doc.section, doc.page)} className="text-[15.5px] font-semibold text-ink underline decoration-ink/20 underline-offset-4 hover:decoration-ink">
                    {doc.title}
                  </a>
                  <p className="mt-1 text-[14.5px] leading-relaxed text-ink-3">{doc.description}</p>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}

export function DocView({ route }: { route: Route }) {
  const t = TEXTS[route.language].docs;
  const doc = route.doc && docOf(route.language, route.doc.section, route.doc.page);
  if (!doc) return null;
  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 lg:grid-cols-[230px_minmax(0,1fr)] lg:py-16">
      <nav aria-label={t.title} className="self-start text-[14.5px] lg:sticky lg:top-8">
        <a href={docsOf(route.language)} className="text-[12.5px] font-semibold uppercase tracking-wider text-muted hover:text-ink">
          {t.title}
        </a>
        {DOC_SECTIONS.map((section) => (
          <div key={section.id} className="mt-5">
            <h2 className="px-3 text-[13.5px] font-semibold text-ink">{t.sections[section.id]}</h2>
            <ul className="mt-1.5 space-y-0.5">
              {pagesOf(route.language, section.id).map((page) => {
                const current = page.section === doc.section && page.page === doc.page;
                return (
                  <li key={page.page}>
                    <a href={docPath(route.language, page.section, page.page)} aria-current={current ? "page" : undefined} className={`block rounded-lg px-3 py-1.5 ${current ? "bg-canvas font-semibold text-ink" : "text-ink-3 hover:text-ink"}`}>
                      {page.title}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
      <article className="doc min-w-0 max-w-[72ch]">
        <h1>{doc.title}</h1>
        {/* The Markdown is the repo's own, not a visitor's: its HTML goes as it is. */}
        <div dangerouslySetInnerHTML={{ __html: doc.html }} />
        <p className="mt-12 border-t border-line pt-5 text-[13.5px] text-muted">
          <a href={`${GITHUB}/blob/main/${docSource(route.language, doc.section, doc.page)}`} className="hover:text-ink hover:underline">
            {t.edit}
          </a>
        </p>
      </article>
    </div>
  );
}

const pagesOf = (language: Language, section: string): DocPage[] => DOCS[language].filter((d) => d.section === section);
