// Help and contact, open to anyone: the stores ask for a public address where people can get support.
// The email is the contact one of the server configuration, so each installation shows its own.
import { type Language, PROJECT_SITE } from "@opengps/shared";
import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import { LanguageSwitch } from "../components/LanguageSwitch";
import { Logo, Notice, Spinner } from "../components/ui";
import { currentLanguage } from "../lib/i18n";
import { useConfig } from "../lib/session";

const ISSUES = "https://github.com/afigueroahn/OpenGPS/issues";

/** What people ask the most, each with the page of the documentation that explains it. */
const TOPICS = [
  { key: "signIn", doc: "getting-started/create-account" },
  { key: "firstGps", doc: "getting-started/first-gps" },
  { key: "notReporting", doc: "devices/setup" },
  { key: "notifications", doc: "using/notifications" },
  { key: "app", doc: "apps/mobile-app" },
  { key: "deleteAccount", doc: "account/profile" },
] as const;

const guide = (language: Language, doc: string) => `${PROJECT_SITE}/${language}/docs/${doc}/`;

const link = "font-medium text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="text-[19px] font-semibold tracking-tight text-ink">{title}</h2>
      {children}
    </section>
  );
}

/** The email to write to, or whom to ask when the platform has none. */
function Contact() {
  const { t } = useTranslation();
  const config = useConfig();
  if (config.isPending) return <Spinner />;
  if (!config.data) return <Notice tone="error">{t("pages.support.contact.failed")}</Notice>;
  const email = config.data.legal.contactEmail;
  if (!email) return <p>{t("pages.support.contact.none")}</p>;
  return (
    <>
      <p>{t("pages.support.contact.lead")}</p>
      <a href={`mailto:${email}`} className="mt-2 inline-block break-all text-[19px] font-semibold text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink">
        {email}
      </a>
      <p className="mt-4">{t("pages.support.contact.include")}</p>
      <p className="mt-2">{t("pages.support.contact.never")}</p>
    </>
  );
}

export function SupportPage() {
  const { t } = useTranslation();
  const language = currentLanguage();
  return (
    <div className="min-h-full bg-canvas">
      <header className="border-b border-line bg-surface">
        <div className="mx-auto flex max-w-[760px] items-center justify-between gap-4 px-5 py-3.5">
          <Link to="/" aria-label={t("pages.legal.home")}>
            <Logo />
          </Link>
          <LanguageSwitch signedIn={false} flags />
        </div>
      </header>
      <main className="mx-auto max-w-[760px] px-5 py-10 text-[16px] leading-relaxed text-ink-3">
        <h1 className="text-[30px] font-semibold leading-tight tracking-tight text-ink">{t("pages.support.title")}</h1>
        <p className="mt-3">{t("pages.support.lead")}</p>

        <Section title={t("pages.support.contact.title")}>
          <div className="mt-3 rounded-2xl border border-line bg-surface p-5">
            <Contact />
          </div>
        </Section>

        <Section title={t("pages.support.topics.title")}>
          <ul className="mt-3 divide-y divide-line rounded-2xl border border-line bg-surface px-5">
            {TOPICS.map(({ key, doc }) => (
              <li key={key} className="py-4">
                <h3 className="font-semibold text-ink">{t(`pages.support.topics.${key}.title`)}</h3>
                <p className="mt-1">{t(`pages.support.topics.${key}.body`)}</p>
                <a href={guide(language, doc)} className={`mt-1.5 inline-block text-[15px] ${link}`}>
                  {t(`pages.support.topics.${key}.guide`)}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-4">
            <a href={`${PROJECT_SITE}/${language}/docs/`} className={link}>
              {t("pages.support.topics.all")}
            </a>
          </p>
        </Section>

        <Section title={t("pages.support.bugs.title")}>
          <p className="mt-3">{t("pages.support.bugs.body")}</p>
          <p className="mt-2">
            <a href={ISSUES} className={link}>
              {t("pages.support.bugs.action")}
            </a>
          </p>
        </Section>

        <p className="mt-12 border-t border-line pt-6 text-sm">
          <Link to="/terms" className="hover:underline">
            {t("pages.legal.terms")}
          </Link>{" "}
          ·{" "}
          <Link to="/privacy" className="hover:underline">
            {t("pages.legal.privacy")}
          </Link>
        </p>
      </main>
    </div>
  );
}
