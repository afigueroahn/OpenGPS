// The home page. Its sections come in #195; for now, what OpenGPS is and where to start.
import type { Language } from "@opengps/shared";
import { APP, GITHUB } from "./routes";
import { TEXTS } from "./texts";

export function Home({ language }: { language: Language }) {
  const t = TEXTS[language].home;
  return (
    <section className="bg-canvas">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:py-28">
        <p className="text-[13px] font-semibold uppercase tracking-wider text-signal-ink">{t.eyebrow}</p>
        <h1 className="mt-4 max-w-[20ch] text-[40px] font-semibold leading-[1.08] tracking-tight text-ink sm:text-[56px]">{t.heading}</h1>
        <p className="mt-6 max-w-[62ch] text-[17px] leading-relaxed text-ink-3">{t.lead}</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <a href={`${APP}/signup`} className="inline-flex h-12 items-center rounded-[10px] bg-primary px-5 text-[15px] font-semibold text-on-primary hover:bg-primary/85">
            {t.signUp}
          </a>
          <a href={GITHUB} className="inline-flex h-12 items-center rounded-[10px] border border-line bg-surface px-5 text-[15px] font-semibold text-ink hover:bg-canvas">
            {t.github}
          </a>
        </div>
      </div>
    </section>
  );
}
