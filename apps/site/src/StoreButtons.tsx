// The buttons to get the mobile app from each store, with the links app.opengps.dev's
// console sets (ADR-0033), read when building. Without a link, the app is coming soon.
// They look like the web app's own (apps/web/src/components/StoreButtons.tsx).
import type { Language, PublicConfig } from "@opengps/shared";
import appStoreMark from "@opengps/shared/brand/app-store.svg";
import googlePlayMark from "@opengps/shared/brand/google-play.svg";
import { TEXTS } from "./texts";

export type StoreLinks = NonNullable<PublicConfig["apps"]>;

export function StoreButtons({ apps, language, className = "" }: { apps: StoreLinks; language: Language; className?: string }) {
  const t = TEXTS[language].stores;
  const stores = [
    { id: "appStore", mark: appStoreMark, top: t.appStoreTop, name: "App Store", href: apps.appStore },
    { id: "googlePlay", mark: googlePlayMark, top: t.googlePlayTop, name: "Google Play", href: apps.googlePlay },
  ] as const;
  return (
    <div className={`flex flex-wrap gap-2.5 ${className}`}>
      {stores.map((store) => {
        const face = (
          <>
            <img src={store.mark} width={22} height={22} alt="" />
            <span className="flex flex-col leading-none">
              <span className="text-[10.5px] font-medium text-white/70">{store.href ? store.top : t.soon}</span>
              <span className="mt-1 text-[15px] font-semibold">{store.name}</span>
            </span>
          </>
        );
        const look = "inline-flex h-12 min-w-40 items-center gap-2.5 rounded-[10px] bg-[#0b0f17] px-3.5 text-white ring-1 ring-white/15";
        return store.href ? (
          <a key={store.id} href={store.href} className={`${look} hover:bg-black`}>
            {face}
          </a>
        ) : (
          <span key={store.id} aria-disabled="true" className={`${look} cursor-default opacity-80`}>
            {face}
          </span>
        );
      })}
    </div>
  );
}
