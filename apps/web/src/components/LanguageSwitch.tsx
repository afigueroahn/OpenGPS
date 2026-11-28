// The language chooser. The choice is kept in this browser and, for whoever
// is signed in, with their settings: it is also the language their emails and
// notifications are written in. The page loads again so that every screen,
// date and number is said in the new language.
import { LANGUAGES, LANGUAGE_NAME, type Language } from "@opengps/shared";
import clsx from "clsx";
import { type ReactNode, useState } from "react";
import { useTranslation } from "react-i18next";
import { saveSettings } from "../lib/api";
import { currentLanguage, setLanguage } from "../lib/i18n";

export function LanguageSwitch({
  className,
  signedIn = true,
  tone = "light",
  flags = false,
}: {
  className?: string;
  /** Whether there is a person to save the choice for. */
  signedIn?: boolean;
  /** "dark" on the panels that are dark in both color modes. */
  tone?: "light" | "dark";
  /** Each language as its flag, without its name: on the sign-in pages. */
  flags?: boolean;
}) {
  const { t } = useTranslation();
  const [current, setCurrent] = useState(currentLanguage);
  const choose = async (next: Language) => {
    if (next === current) return;
    setCurrent(next);
    setLanguage(next);
    if (signedIn) await saveSettings({ language: next }).catch(() => {});
    window.location.reload();
  };
  const dark = tone === "dark";
  if (flags) {
    return (
      <div className={clsx("flex w-fit gap-2.5", className)} role="group" aria-label={t("language.label")}>
        {LANGUAGES.map((language) => (
          <button
            key={language}
            type="button"
            lang={language}
            aria-pressed={current === language}
            aria-label={LANGUAGE_NAME[language]}
            title={LANGUAGE_NAME[language]}
            onClick={() => void choose(language)}
            className={clsx("overflow-hidden rounded-full ring-2 ring-offset-2 ring-offset-surface", current === language ? "ring-ink/70" : "opacity-60 ring-transparent hover:opacity-100")}
          >
            {FLAGS[language]}
          </button>
        ))}
      </div>
    );
  }
  return (
    <div className={clsx("flex gap-1 rounded-[10px] p-1", dark ? "bg-white/[0.08]" : "bg-canvas", className)} role="group" aria-label={t("language.label")}>
      {LANGUAGES.map((language) => (
        <button
          key={language}
          type="button"
          lang={language}
          aria-pressed={current === language}
          onClick={() => void choose(language)}
          className={clsx(
            "flex h-8 flex-1 items-center justify-center rounded-lg px-3 text-[12.5px] font-medium",
            current === language ? (dark ? "bg-white/[0.16] text-white" : "bg-surface text-ink shadow-sm") : dark ? "text-white/60 hover:text-white" : "text-muted hover:text-ink",
          )}
        >
          {LANGUAGE_NAME[language]}
        </button>
      ))}
    </div>
  );
}

/**
 * The flag that stands for each language: Spain's for Spanish and the United States' for English.
 * Drawn here, because flag emoji show as two letters on Windows.
 */
const FLAGS: Record<Language, ReactNode> = {
  es: (
    <svg width={28} height={28} viewBox="0 0 28 28" aria-hidden="true" focusable="false" className="block">
      <rect width={28} height={28} fill="#aa151b" />
      <rect y={7} width={28} height={14} fill="#f1bf00" />
    </svg>
  ),
  en: (
    <svg width={28} height={28} viewBox="0 0 28 28" aria-hidden="true" focusable="false" className="block">
      <rect width={28} height={28} fill="#b22234" />
      {[1, 3, 5, 7, 9, 11].map((stripe) => (
        <rect key={stripe} y={(stripe * 28) / 13} width={28} height={28 / 13} fill="#ffffff" />
      ))}
      <rect width={14} height={(7 * 28) / 13} fill="#3c3b6e" />
      {[2.5, 6, 9.5].flatMap((y) => [2.5, 6, 9.5, 13].map((x) => <circle key={`${x}-${y}`} cx={x - 0.5} cy={y + 0.5} r={0.75} fill="#ffffff" />))}
    </svg>
  ),
};
