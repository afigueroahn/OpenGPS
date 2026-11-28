// The buttons to get the mobile app from each store, with the links the console sets
// (ADR-0033). A store without a link says the app is coming soon, and leads nowhere.
import type { PublicConfig } from "@opengps/shared";
import appStoreMark from "@opengps/shared/brand/app-store.svg";
import googlePlayMark from "@opengps/shared/brand/google-play.svg";
import clsx from "clsx";
import { useTranslation } from "react-i18next";

type Links = NonNullable<PublicConfig["apps"]>;

export function StoreButtons({ apps, className }: { apps: Links; className?: string }) {
  const { t } = useTranslation();
  const stores = [
    { id: "appStore", mark: appStoreMark, top: t("pages.auth.apps.appStoreTop"), name: "App Store", href: apps.appStore },
    { id: "googlePlay", mark: googlePlayMark, top: t("pages.auth.apps.googlePlayTop"), name: "Google Play", href: apps.googlePlay },
  ] as const;
  return (
    <div className={clsx("flex flex-wrap gap-2.5", className)}>
      {stores.map((store) => {
        const face = (
          <>
            <img src={store.mark} width={22} height={22} alt="" />
            <span className="flex flex-col leading-none">
              <span className="text-[10.5px] font-medium text-white/70">{store.href ? store.top : t("pages.auth.apps.soon")}</span>
              <span className="mt-1 text-[15px] font-semibold">{store.name}</span>
            </span>
          </>
        );
        const look = "inline-flex h-12 min-w-40 items-center gap-2.5 rounded-[10px] bg-[#0b0f17] px-3.5 text-white ring-1 ring-white/10";
        return store.href ? (
          <a key={store.id} href={store.href} target="_blank" rel="noreferrer" className={clsx(look, "hover:bg-black")}>
            {face}
          </a>
        ) : (
          <span key={store.id} aria-disabled="true" className={clsx(look, "cursor-default opacity-75")}>
            {face}
          </span>
        );
      })}
    </div>
  );
}
