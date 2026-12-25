"use client";

import { CalendarCheck2, CheckCircle2, MessageCircle, Wrench } from "lucide-react";
import { Button } from "@/components/Button";
import { Reveal, RevealText } from "@/components/Motion";
import { useLanguage } from "@/i18n/LanguageContext";
import { links } from "@/lib/links";

const SIZE_INDICATORS = ['6"', '8"', '10"', '12"', '15"', '18"', '21"', "All Sizes"];

export function RepairServices() {
  const { t, locale } = useLanguage();

  return (
    <section id="services" className="bg-ivory py-20 sm:py-24 lg:py-36">
      <div className="container-x">
        {/* Header */}
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="t-eyebrow mb-4">{t.repair.eyebrow}</p>
            </Reveal>
            <RevealText
              key={`repair-h2-${locale}`}
              text={t.repair.heading}
              className="t-h2 text-slate"
            />
          </div>
          <Reveal delay={0.15} className="lg:col-span-5">
            <p className="t-lead">{t.repair.intro}</p>
          </Reveal>
        </div>

        {/* All-Sizes Highlight Banner */}
        <Reveal delay={0.12} className="mt-12">
          <div className="overflow-hidden rounded-[1.5rem] bg-slate p-6 text-ivory sm:p-8 lg:p-10">
            <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-2 rounded-full border border-bronze/40 bg-bronze/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-bronze">
                  <Wrench size={14} aria-hidden />
                  <span>{t.repair.allSizesBadge}</span>
                </span>
                <h3 className="t-h3 mt-4 text-ivory">{t.repair.allSizesTitle}</h3>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ivory/75 sm:text-base">
                  {t.repair.allSizesBody}
                </p>
              </div>
              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-ivory/10 bg-obsidian/40 p-3">
                  <div className="grid grid-cols-4 gap-2">
                    {SIZE_INDICATORS.map((size) => {
                      const isAll = size === "All Sizes";
                      return (
                        <span
                          key={size}
                          className={`flex h-12 items-center justify-center rounded-xl px-2 text-center font-display text-sm font-bold tracking-tight ${
                            isAll
                              ? "bg-bronze text-obsidian"
                              : "border border-ivory/15 bg-white/[0.05] text-ivory"
                          }`}
                        >
                          {isAll
                            ? locale === "hi"
                              ? "सभी +"
                              : locale === "mr"
                                ? "सर्व +"
                                : "All +"
                            : size}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* 4 Core Repair Capabilities */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {t.repair.capabilities.map((cap, i) => (
            <Reveal
              key={cap.code}
              delay={i * 0.06}
              className="flex flex-col justify-between rounded-2xl border border-slate/12 bg-white p-6 transition-colors hover:border-slate/30 sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-display text-xs font-extrabold tracking-[0.2em] text-bronze-deep">
                    {cap.code}
                  </span>
                  <CheckCircle2 size={18} className="text-teal" aria-hidden />
                </div>
                <h3 className="t-h3 mt-4 text-slate">{cap.title}</h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">
                  {cap.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* 4-Step Workshop Process */}
        <div className="mt-16 lg:mt-20">
          <Reveal>
            <h3 className="t-h3 text-slate">{t.repair.processHeading}</h3>
          </Reveal>
          <ol className="mt-6 grid gap-px overflow-hidden rounded-2xl border border-slate/15 bg-slate/15 sm:grid-cols-2 lg:grid-cols-4">
            {t.repair.steps.map((step, i) => (
              <li key={step.number} className="bg-white p-6 sm:p-7">
                <Reveal delay={i * 0.06} className="flex h-full flex-col justify-between gap-6">
                  <span className="font-display text-5xl font-extrabold leading-none tracking-[-0.06em] text-bronze/75">
                    {step.number}
                  </span>
                  <div>
                    <h4 className="font-display text-lg font-bold tracking-tight text-slate">
                      {step.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{step.description}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>

        {/* Bottom Actions & Authentic 7-Day Card Notice */}
        <Reveal delay={0.15} className="mt-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button
              href={links.whatsapp(t.whatsappMessages.repair)}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
            >
              <MessageCircle size={18} aria-hidden />
              <span>{t.repair.ctaWhatsapp}</span>
            </Button>
            <Button href="/book" variant="secondary">
              <CalendarCheck2 size={18} aria-hidden />
              <span>{t.repair.ctaBookPreview}</span>
            </Button>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-muted">{t.repair.collectionNote}</p>
        </Reveal>
      </div>
    </section>
  );
}
