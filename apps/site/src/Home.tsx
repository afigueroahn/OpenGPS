// The home page: what OpenGPS is, with the app's own screens, what its core does,
// its modules, the GPS devices it works with, its apps, how to install it and the
// common questions.
// The screens are the stores' (apps/mobile/store/app-store/capturas), made smaller for
// the web: sips -s format jpeg -s formatOptions 72 -Z 1200 <capture>.png --out <name>.jpg
import { ALL_MODULES, type Language, type ModuleKey, SHARED_TEXT } from "@opengps/shared";
import { KNOWN_MODELS } from "@opengps/shared/device-models";
import { Bell, Boxes, ChartColumn, Check, ChevronDown, Cloud, Fuel, Gauge, History, IdCard, Layers, Lock, MapPinned, Map as MapIcon, Plug, Route, Server, Share2, ShieldAlert, Smartphone, Truck, Users, Wrench } from "lucide-react";
import alertsEn from "./screens/en/alerts.jpg";
import historyEn from "./screens/en/history.jpg";
import mapEn from "./screens/en/map.jpg";
import securityEn from "./screens/en/security.jpg";
import vehiclesEn from "./screens/en/vehicles.jpg";
import alertsEs from "./screens/es/alerts.jpg";
import historyEs from "./screens/es/history.jpg";
import mapEs from "./screens/es/map.jpg";
import securityEs from "./screens/es/security.jpg";
import vehiclesEs from "./screens/es/vehicles.jpg";
import { APP, INSTALL_GUIDE } from "./routes";
import { TEXTS } from "./texts";

type Screen = "vehicles" | "map" | "history" | "alerts" | "security";
const SCREENS: Record<Language, Record<Screen, string>> = {
  es: { vehicles: vehiclesEs, map: mapEs, history: historyEs, alerts: alertsEs, security: securityEs },
  en: { vehicles: vehiclesEn, map: mapEn, history: historyEn, alerts: alertsEn, security: securityEn },
};
/** The icon of each way to install it, in the order of its texts. */
const INSTALL_ICONS = [Server, Lock, Cloud, Boxes, Layers];
const MODULE_ICONS: Record<ModuleKey, typeof Truck> = { A: ShieldAlert, B: IdCard, C: Gauge, D: Truck, E: Wrench, F: Fuel, G: ChartColumn, H: Route, I: Plug };

/** The device models the platform knows, from the catalog it uses to add a GPS (packages/shared). */
const MODELS = [...new Set(Object.values(KNOWN_MODELS).flat())];
/** The brands with the most known models: each model's name starts with its brand. */
const TOP_BRANDS = Object.entries(
  MODELS.reduce<Record<string, number>>((count, model) => {
    const brand = model.split(" ")[0] ?? model;
    count[brand] = (count[brand] ?? 0) + 1;
    return count;
  }, {}),
)
  .sort((a, b) => b[1] - a[1])
  .slice(0, 12)
  .map(([brand]) => brand);
/** The icon of each item of the core, in the order of its texts. */
const CORE_ICONS = [MapIcon, History, MapPinned, Bell, Share2, Users];
/** The screen of each showcase, in the order of its texts. */
const SHOWCASE_SCREENS: Screen[] = ["history", "alerts", "security"];

export function Home({ language }: { language: Language }) {
  const t = TEXTS[language].home;
  const screen = (name: Screen, className: string, eager = false) => <Phone src={SCREENS[language][name]} alt={t.screens[name]} className={className} eager={eager} />;
  return (
    <>
      <section className="relative overflow-hidden bg-panel text-white">
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(61,220,151,0.22),transparent_55%),radial-gradient(ellipse_at_10%_90%,rgba(63,127,209,0.18),transparent_50%)]" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 py-16 sm:py-24 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[13px] font-medium text-white/80">
              <span className="h-2 w-2 rounded-full bg-signal" aria-hidden="true" />
              {t.badge}
            </p>
            <h1 className="mt-6 text-[42px] font-semibold leading-[1.04] tracking-tight sm:text-[60px]">
              {t.heading.before}
              <span className="text-signal">{t.heading.highlight}</span>
              {t.heading.after}
            </h1>
            <p className="mt-6 max-w-[56ch] text-[17px] leading-relaxed text-white/70">{t.lead}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href={`${APP}/signup`} className="inline-flex h-12 items-center rounded-[10px] bg-signal px-5 text-[15px] font-semibold text-ink hover:bg-mint">
                {t.signUp}
              </a>
              <a href={INSTALL_GUIDE} className="inline-flex h-12 items-center rounded-[10px] border border-white/20 px-5 text-[15px] font-semibold text-white hover:bg-white/10">
                {t.install}
              </a>
            </div>
            <p className="mt-7 inline-flex items-center gap-2 text-[14px] text-white/55">
              <Smartphone size={16} aria-hidden="true" />
              {t.platforms}
            </p>
          </div>
          <div className="relative mx-auto h-[460px] w-[300px] sm:h-[540px] sm:w-[400px]">
            {screen("history", "absolute left-0 top-10 hidden w-[230px] -rotate-6 opacity-80 sm:block", true)}
            {screen("map", "absolute right-0 top-0 w-[240px] sm:w-[250px]", true)}
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-surface">
        <dl className="mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:grid-cols-2 lg:grid-cols-4">
          {t.facts.map((fact) => (
            <div key={fact.label} className="flex flex-col gap-1">
              <dt className="text-[14px] leading-snug text-muted">{fact.label}</dt>
              <dd className="order-first text-[40px] font-semibold tracking-tight text-ink">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="bg-canvas">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:py-24">
          <h2 className="max-w-[22ch] text-[32px] font-semibold leading-tight tracking-tight text-ink sm:text-[42px]">{t.coreTitle}</h2>
          <p className="mt-4 text-[17px] text-ink-3">{t.coreLead}</p>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {t.core.map((item, i) => {
              const Icon = CORE_ICONS[i] ?? Check;
              return (
                <li key={item.title} className="rounded-card border border-line bg-surface p-6">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-signal/15 text-signal-ink">
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-[17px] font-semibold text-ink">{item.title}</h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-ink-3">{item.text}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="bg-surface">
        <div className="mx-auto max-w-6xl space-y-24 px-5 py-20 sm:py-28">
          {t.showcases.map((showcase, i) => (
            <div key={showcase.eyebrow} className="grid items-center gap-12 lg:grid-cols-2">
              <div className={i % 2 === 1 ? "lg:order-last" : undefined}>
                <p className="text-[13px] font-semibold uppercase tracking-wider text-signal-ink">{showcase.eyebrow}</p>
                <h2 className="mt-3 text-[30px] font-semibold leading-tight tracking-tight text-ink sm:text-[38px]">{showcase.title}</h2>
                <p className="mt-4 text-[17px] leading-relaxed text-ink-3">{showcase.text}</p>
                <ul className="mt-7 space-y-3">
                  {showcase.points.map((point) => (
                    <li key={point} className="flex gap-3 text-[15.5px] text-ink">
                      <Check size={20} aria-hidden="true" className="mt-0.5 shrink-0 text-signal-ink" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex justify-center rounded-[28px] bg-canvas px-6 py-10">{screen(SHOWCASE_SCREENS[i] ?? "map", "w-[250px]")}</div>
            </div>
          ))}
        </div>
      </section>

      <section id="modules" className="bg-panel text-white">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:py-24">
          <h2 className="max-w-[22ch] text-[32px] font-semibold leading-tight tracking-tight sm:text-[42px]">{t.modulesTitle}</h2>
          <p className="mt-4 text-[17px] text-white/65">{t.modulesLead}</p>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ALL_MODULES.map((key) => {
              const Icon = MODULE_ICONS[key];
              return (
                <li key={key} className="rounded-card border border-white/10 bg-white/[0.04] p-6">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-signal/15 text-signal">
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-[17px] font-semibold">{SHARED_TEXT[language].module[key]}</h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-white/65">{SHARED_TEXT[language].moduleNote[key]}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section id="devices" className="bg-canvas">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 sm:py-24 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <h2 className="text-[32px] font-semibold leading-tight tracking-tight text-ink sm:text-[42px]">{t.gpsTitle}</h2>
            <p className="mt-4 text-[17px] leading-relaxed text-ink-3">
              {t.gpsLead.before}
              <strong className="font-semibold text-ink">{new Intl.NumberFormat(language).format(MODELS.length)}</strong>
              {t.gpsLead.after}
            </p>
          </div>
          <ul className="flex flex-wrap gap-2.5">
            {TOP_BRANDS.map((brand) => (
              <li key={brand} className="rounded-full border border-line bg-surface px-4 py-2 text-[15px] font-medium text-ink">
                {brand}
              </li>
            ))}
            <li className="px-2 py-2 text-[15px] text-muted">{t.gpsMore}</li>
          </ul>
        </div>
      </section>

      <section id="apps" className="bg-surface">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 sm:py-28 lg:grid-cols-2">
          <div>
            <h2 className="text-[32px] font-semibold leading-tight tracking-tight text-ink sm:text-[42px]">{t.appsTitle}</h2>
            <p className="mt-4 text-[17px] leading-relaxed text-ink-3">{t.appsLead}</p>
            <ul className="mt-7 space-y-3">
              {t.appsPoints.map((point) => (
                <li key={point} className="flex gap-3 text-[15.5px] text-ink">
                  <Check size={20} aria-hidden="true" className="mt-0.5 shrink-0 text-signal-ink" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative flex h-[480px] justify-center overflow-hidden rounded-[28px] bg-canvas pt-10">
            {screen("vehicles", "absolute left-[6%] top-16 hidden w-[200px] -rotate-6 sm:block")}
            {screen("alerts", "absolute right-[6%] top-16 hidden w-[200px] rotate-6 sm:block")}
            {screen("map", "relative w-[230px]")}
          </div>
        </div>
      </section>

      <section id="install" className="bg-panel text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 sm:py-24 lg:grid-cols-2">
          <div>
            <p className="text-[13px] font-semibold uppercase tracking-wider text-signal">{t.installEyebrow}</p>
            <h2 className="mt-3 text-[32px] font-semibold leading-tight tracking-tight sm:text-[42px]">{t.installTitle}</h2>
            <p className="mt-4 text-[17px] leading-relaxed text-white/70">{t.installLead}</p>
            <ul className="mt-7 space-y-3">
              {t.installPoints.map((point) => (
                <li key={point} className="flex gap-3 text-[15.5px]">
                  <Check size={20} aria-hidden="true" className="mt-0.5 shrink-0 text-signal" />
                  {point}
                </li>
              ))}
            </ul>
            <a href={INSTALL_GUIDE} className="mt-9 inline-flex h-12 items-center rounded-[10px] bg-white px-5 text-[15px] font-semibold text-ink hover:bg-white/90">
              {t.installGuide}
            </a>
          </div>
          <ol className="space-y-3">
            {t.installWays.map((way, i) => {
              const Icon = INSTALL_ICONS[i] ?? Server;
              return (
                <li key={way} className="flex items-center gap-4 rounded-card border border-white/10 bg-white/[0.04] px-5 py-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-signal/15 text-signal">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <span className="text-[16px] font-medium">{way}</span>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section id="faq" className="bg-surface">
        <div className="mx-auto max-w-3xl px-5 py-20 sm:py-24">
          <h2 className="text-center text-[32px] font-semibold leading-tight tracking-tight text-ink sm:text-[42px]">{t.faqTitle}</h2>
          {/* <details>, so that each answer opens without JavaScript. */}
          <div className="mt-10 divide-y divide-line border-y border-line">
            {t.faq.map((item) => (
              <details key={item.question} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[17px] font-semibold text-ink [&::-webkit-details-marker]:hidden">
                  {item.question}
                  <ChevronDown size={20} aria-hidden="true" className="shrink-0 text-muted transition-transform group-open:rotate-180" />
                </summary>
                <p className="mt-3 text-[15.5px] leading-relaxed text-ink-3">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-panel text-white">
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_120%,rgba(61,220,151,0.25),transparent_60%)]" />
        <div className="relative mx-auto max-w-6xl px-5 py-20 text-center sm:py-24">
          <h2 className="text-[34px] font-semibold tracking-tight sm:text-[48px]">{t.ctaTitle}</h2>
          <p className="mx-auto mt-4 max-w-[52ch] text-[17px] text-white/70">{t.ctaLead}</p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <a href={`${APP}/signup`} className="inline-flex h-12 items-center rounded-[10px] bg-signal px-5 text-[15px] font-semibold text-ink hover:bg-mint">
              {t.signUp}
            </a>
            <a href={INSTALL_GUIDE} className="inline-flex h-12 items-center rounded-[10px] border border-white/20 px-5 text-[15px] font-semibold text-white hover:bg-white/10">
              {t.install}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

/** A screen of the app inside a phone's frame. The first ones load at once; the rest, as they come into view. */
function Phone({ src, alt, className, eager }: { src: string; alt: string; className: string; eager: boolean }) {
  return (
    <div className={`overflow-hidden rounded-[2.3rem] border-[7px] border-[#0b0f17] bg-[#0b0f17] shadow-2xl shadow-black/30 ring-1 ring-white/10 ${className}`}>
      <img src={src} alt={alt} width={552} height={1200} loading={eager ? "eager" : "lazy"} decoding="async" className="block h-auto w-full rounded-[1.9rem]" />
    </div>
  );
}
