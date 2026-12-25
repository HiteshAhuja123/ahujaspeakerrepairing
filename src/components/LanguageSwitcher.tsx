"use client";

import { useLanguage } from "@/i18n/LanguageContext";
import { LOCALES } from "@/i18n/types";
import { cn } from "@/lib/utils";

export function LanguageSwitcher({
  tone = "dark",
  responsiveCompact = false,
  className,
}: {
  tone?: "dark" | "light";
  responsiveCompact?: boolean;
  className?: string;
}) {
  const { locale, setLocale, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t.nav.languageLabel}
      className={cn(
        "inline-flex items-center rounded-full border p-0.5",
        tone === "dark"
          ? "border-ivory/15 bg-white/[0.06]"
          : "border-slate/15 bg-slate/[0.05]",
        className
      )}
    >
      {LOCALES.map((item) => {
        const active = locale === item.code;
        return (
          <button
            key={item.code}
            type="button"
            onClick={() => setLocale(item.code)}
            aria-pressed={active}
            aria-label={item.label}
            className={cn(
              "min-h-8 cursor-pointer rounded-full font-bold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-bronze",
              responsiveCompact
                ? "px-2.5 text-xs xl:px-3 xl:text-[0.8rem]"
                : "px-3 text-xs sm:text-[0.8rem]",
              active
                ? "bg-bronze text-obsidian shadow-xs"
                : tone === "dark"
                  ? "text-ivory/75 hover:text-ivory"
                  : "text-slate/75 hover:text-slate"
            )}
          >
            {responsiveCompact ? (
              <>
                <span className="xl:hidden">{item.shortLabel}</span>
                <span className="hidden xl:inline">{item.nativeLabel}</span>
              </>
            ) : (
              item.nativeLabel
            )}
          </button>
        );
      })}
    </div>
  );
}
