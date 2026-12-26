"use client";

import { useLanguage } from "@/i18n/LanguageContext";

const BRANDS = [
  "RCF",
  "JBL Professional",
  "DAS Audio",
  "Martin Audio",
  "Dynatech",
  "AHUJA",
  "Pioneer DJ",
] as const;

const SECTION_LABEL = {
  en: "Speaker Brands We Repair & Recone",
  hi: "जिन ब्रांड्स के स्पीकर हम रिपेयर व रीकोन करते हैं",
  mr: "आम्ही रिपेअर व रिकोन करत असलेले स्पीकर ब्रँड्स",
} as const;

export function BrandsMarquee() {
  const { locale } = useLanguage();

  return (
    <section
      aria-label={SECTION_LABEL[locale]}
      className="relative overflow-hidden border-y border-ivory/10 bg-[#0d1218] py-7 text-ivory sm:py-8"
    >
      <div className="container-x mb-4 text-center">
        <p className="text-[0.68rem] font-bold uppercase tracking-[0.22em] text-bronze sm:text-xs">
          {SECTION_LABEL[locale]}
        </p>
      </div>

      {/* Continuous scrolling marquee with soft horizontal edge fades */}
      <div
        className="relative overflow-hidden"
        style={{
          maskImage:
            "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
        }}
      >
        <div className="animate-marquee flex w-max items-center">
          {[0, 1].map((copy) => (
            <ul
              key={copy}
              aria-hidden={copy === 1}
              className="flex shrink-0 items-center gap-8 pr-8 sm:gap-12 sm:pr-12"
            >
              {BRANDS.map((brand) => (
                <li
                  key={`${copy}-${brand}`}
                  className="flex shrink-0 items-center gap-8 sm:gap-12"
                >
                  <span className="font-display text-lg font-extrabold tracking-tight text-ivory/85 transition-colors hover:text-ivory sm:text-xl lg:text-2xl">
                    {brand}
                  </span>
                  <span
                    aria-hidden
                    className="size-1.5 shrink-0 rounded-full bg-bronze/70"
                  />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
