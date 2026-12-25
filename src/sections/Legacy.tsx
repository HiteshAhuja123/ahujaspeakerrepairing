"use client";

import Image from "next/image";
import { Reveal, RevealText } from "@/components/Motion";
import { useLanguage } from "@/i18n/LanguageContext";
import { assets } from "@/data/assets";

export function Legacy() {
  const { t, locale } = useLanguage();

  return (
    <section id="about" className="bg-white py-20 sm:py-24 lg:py-36">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-14">
        {/* Left: Real Storefront Photograph */}
        <div className="lg:col-span-5">
          <Reveal>
            <p className="t-eyebrow mb-4">{t.legacy.eyebrow}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <figure className="overflow-hidden rounded-[1.5rem] border border-slate/10 bg-paper">
              <div className="relative aspect-[4/3] w-full sm:aspect-[4/4.2]">
                <Image
                  src={assets.shop.storefront.src}
                  alt={assets.shop.storefront.alt[locale]}
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover object-center"
                />
              </div>
              <figcaption className="flex items-center justify-between border-t border-slate/10 bg-ivory px-5 py-3.5 text-xs font-semibold text-slate">
                <span>{t.legacy.storefrontCaption}</span>
                <span className="shrink-0 font-display font-bold text-bronze-deep">1990</span>
              </figcaption>
            </figure>
          </Reveal>
        </div>

        {/* Right: Heritage Narrative & Pillars */}
        <div className="flex flex-col justify-between lg:col-span-7 lg:pt-8">
          <RevealText
            key={`legacy-h2-${locale}`}
            text={t.legacy.heading}
            className="t-h2 text-slate"
          />

          <div className="mt-7 grid gap-5 sm:grid-cols-2">
            <Reveal delay={0.1}>
              <p className="t-lead">{t.legacy.paragraph1}</p>
            </Reveal>
            <Reveal delay={0.18}>
              <p className="t-lead">{t.legacy.paragraph2}</p>
            </Reveal>
          </div>

          {/* 3 Factual Business Pillars */}
          <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-slate/12 bg-slate/12 sm:grid-cols-3">
            {t.legacy.pillars.map((pillar, i) => (
              <Reveal
                key={pillar.label}
                delay={0.08 * i}
                className="flex flex-col justify-between bg-ivory p-5 sm:p-6"
              >
                <div>
                  <p className="text-[0.7rem] font-bold uppercase tracking-[0.18em] text-bronze-deep">
                    {pillar.label}
                  </p>
                  <p className="mt-2 font-display text-2xl font-extrabold tracking-tight text-slate sm:text-[1.7rem]">
                    {pillar.value}
                  </p>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-muted">{pillar.detail}</p>
              </Reveal>
            ))}
          </div>

          {/* Target B2B / Pro Audio Customers */}
          <Reveal delay={0.25} className="mt-9 border-t border-slate/12 pt-7">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-muted">
              {t.legacy.audienceLabel}
            </p>
            <ul className="mt-3.5 flex flex-wrap gap-2">
              {t.legacy.audiences.map((aud) => (
                <li
                  key={aud}
                  className="rounded-full border border-slate/15 bg-paper/70 px-4 py-2 text-xs font-bold text-slate sm:text-sm"
                >
                  {aud}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
