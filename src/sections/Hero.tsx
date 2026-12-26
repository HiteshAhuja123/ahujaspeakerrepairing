"use client";

import Image from "next/image";
import { ArrowDownRight, CalendarCheck2, MessageCircle } from "lucide-react";
import { Button } from "@/components/Button";
import { Reveal, RevealText } from "@/components/Motion";
import { useLanguage } from "@/i18n/LanguageContext";
import { assets } from "@/data/assets";
import { links } from "@/lib/links";

export function Hero() {
  const { t, locale } = useLanguage();

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#0e1319] pb-20 pt-20 text-ivory sm:pb-0"
    >
      {/* Rich dark studio gradient with subtle warm bronze stage glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background: [
            "radial-gradient(ellipse 62% 52% at 50% 42%, rgba(184, 134, 75, 0.17) 0%, rgba(184, 134, 75, 0.05) 45%, transparent 74%)",
            "radial-gradient(ellipse 48% 42% at 14% 24%, rgba(30, 91, 87, 0.14) 0%, transparent 70%)",
            "radial-gradient(ellipse 48% 42% at 86% 24%, rgba(30, 91, 87, 0.12) 0%, transparent 70%)",
            "linear-gradient(180deg, #151d26 0%, #10161d 48%, #0b0f14 100%)",
          ].join(", "),
        }}
      />

      {/* Main framing stage */}
      <div className="container-x relative z-10 flex flex-1 flex-col justify-center py-8 sm:py-12 lg:py-14">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-4">
          {/* LEFT SPEAKER — Desktop/Large Tablet framing */}
          <div className="relative hidden lg:col-span-3 lg:flex lg:items-center lg:justify-start">
            <Reveal delay={0.14} y={24} className="relative w-full max-w-[380px] -ml-8 xl:-ml-12">
              <div
                className="relative aspect-[3/4] w-full -rotate-[30deg] overflow-hidden mix-blend-lighten"
                style={{
                  maskImage:
                    "radial-gradient(ellipse 68% 66% at 52% 50%, black 52%, transparent 94%)",
                  WebkitMaskImage:
                    "radial-gradient(ellipse 68% 66% at 52% 50%, black 52%, transparent 94%)",
                }}
              >
                <Image
                  src={assets.hero.leftSpeaker.src}
                  alt={assets.hero.leftSpeaker.alt[locale]}
                  fill
                  priority
                  sizes="(min-width: 1280px) 340px, 26vw"
                  className="object-contain object-center select-none"
                />
              </div>
            </Reveal>
          </div>

          {/* CENTER HEADLINE & CTAs — Dominant focal point */}
          <div className="relative z-10 mx-auto flex w-full min-w-0 max-w-3xl flex-col items-center text-center lg:col-span-6">
            <Reveal className="max-w-full">
              <p className="mb-6 inline-flex max-w-full items-center gap-2 rounded-full border border-bronze/30 bg-bronze/10 px-3 py-1.5 text-[0.62rem] font-bold uppercase tracking-[0.11em] text-bronze sm:mb-5 sm:gap-3 sm:px-4 sm:text-[0.72rem] sm:tracking-[0.22em]">
                <span className="size-1.5 shrink-0 rounded-full bg-bronze" aria-hidden />
                <span className="truncate">{t.hero.eyebrow}</span>
              </p>
            </Reveal>

            {/* Headline stage with flanking twin speakers on mobile & tablet (< lg) */}
            <div className="relative flex w-full min-w-0 items-center justify-center py-4 sm:py-4 lg:py-0">
              {/* Mobile/Tablet LEFT speaker — uncropped, framing left edge */}
              <div
                aria-hidden
                className="pointer-events-none absolute -left-4 top-1/2 z-0 w-[96px] -translate-y-1/2 sm:-left-6 sm:w-[175px] md:-left-4 md:w-[225px] lg:hidden"
              >
                <div
                  className="relative aspect-[3/4] w-full -rotate-[30deg] overflow-hidden mix-blend-lighten"
                  style={{
                    maskImage:
                      "radial-gradient(ellipse 68% 66% at 52% 50%, black 52%, transparent 94%)",
                    WebkitMaskImage:
                      "radial-gradient(ellipse 68% 66% at 52% 50%, black 52%, transparent 94%)",
                  }}
                >
                  <Image
                    src={assets.hero.leftSpeaker.src}
                    alt=""
                    fill
                    priority
                    sizes="(min-width: 768px) 230px, (min-width: 640px) 180px, 96px"
                    className="object-contain object-center select-none"
                  />
                </div>
              </div>

              {/* Mobile/Tablet RIGHT speaker — uncropped, framing right edge */}
              <div
                aria-hidden
                className="pointer-events-none absolute -right-5 top-1/2 z-0 w-[96px] -translate-y-1/2 sm:-right-8 sm:w-[175px] md:-right-6 md:w-[225px] lg:hidden"
              >
                <div
                  className="relative aspect-[3/4] w-full rotate-[30deg] overflow-hidden mix-blend-lighten"
                  style={{
                    maskImage:
                      "radial-gradient(ellipse 68% 66% at 48% 50%, black 52%, transparent 94%)",
                    WebkitMaskImage:
                      "radial-gradient(ellipse 68% 66% at 48% 50%, black 52%, transparent 94%)",
                  }}
                >
                  <Image
                    src={assets.hero.rightSpeaker.src}
                    alt=""
                    fill
                    priority
                    sizes="(min-width: 768px) 230px, (min-width: 640px) 180px, 96px"
                    className="object-contain object-center select-none"
                  />
                </div>
              </div>

              <RevealText
                key={`hero-h1-${locale}`}
                as="h1"
                text={t.hero.headline}
                delay={0.08}
                className="t-hero relative z-10 px-[78px] text-ivory drop-shadow-[0_2px_20px_rgba(11,15,20,0.95)] max-sm:!text-[1.45rem] max-sm:!leading-[1.1] sm:px-20 md:px-24 lg:px-0 lg:drop-shadow-none"
              />
            </div>

            <Reveal delay={0.28} className="max-w-full">
              <p className="relative z-10 mx-auto mt-6 max-w-sm text-[0.95rem] leading-relaxed text-ivory/75 sm:max-w-xl sm:text-[clamp(1rem,1.45vw,1.2rem)]">
                {t.hero.supportingCopy}
              </p>
            </Reveal>

            <Reveal
              delay={0.3}
              className="mt-8 hidden w-full flex-col items-stretch justify-center gap-3 sm:flex sm:w-auto sm:flex-row sm:flex-wrap sm:items-center xl:flex-nowrap"
            >
              <Button href="#services" variant="light" className="w-full whitespace-nowrap px-5 sm:w-auto">
                <span>{t.hero.ctaExplore}</span>
                <ArrowDownRight size={18} aria-hidden />
              </Button>
              <Button href="/book" variant="bronze" className="w-full whitespace-nowrap px-5 sm:w-auto">
                <CalendarCheck2 size={18} aria-hidden />
                <span>{t.hero.ctaBook}</span>
              </Button>
              <Button
                href={links.whatsapp(t.whatsappMessages.general)}
                target="_blank"
                rel="noopener noreferrer"
                variant="ghostLight"
                className="w-full whitespace-nowrap px-5 sm:w-auto"
              >
                <MessageCircle size={18} aria-hidden />
                <span>{t.hero.ctaWhatsapp}</span>
              </Button>
            </Reveal>
          </div>

          {/* RIGHT SPEAKER — Desktop/Large Tablet framing */}
          <div className="relative hidden lg:col-span-3 lg:flex lg:items-center lg:justify-end">
            <Reveal delay={0.18} y={24} className="relative w-full max-w-[380px] -mr-8 xl:-mr-12">
              <div
                className="relative aspect-[3/4] w-full rotate-[30deg] overflow-hidden mix-blend-lighten"
                style={{
                  maskImage:
                    "radial-gradient(ellipse 68% 66% at 48% 50%, black 52%, transparent 94%)",
                  WebkitMaskImage:
                    "radial-gradient(ellipse 68% 66% at 48% 50%, black 52%, transparent 94%)",
                }}
              >
                <Image
                  src={assets.hero.rightSpeaker.src}
                  alt={assets.hero.rightSpeaker.alt[locale]}
                  fill
                  priority
                  sizes="(min-width: 1280px) 340px, 26vw"
                  className="object-contain object-center select-none"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      {/* Bottom architectural metadata bar */}
      <div className="relative z-10 border-t border-ivory/10">
        <div className="container-x flex flex-col items-start justify-between gap-2 py-4 text-[0.72rem] font-semibold tracking-wide text-ivory/65 sm:flex-row sm:items-center">
          <span className="text-ivory/85">{t.hero.stripLeft}</span>
          <div className="flex items-center gap-6">
            <span className="hidden md:inline text-bronze">{t.hero.stripRight}</span>
            <a
              href="#about"
              className="hidden items-center gap-1.5 text-ivory/75 transition hover:text-ivory sm:inline-flex"
            >
              <span>{t.hero.scrollLabel}</span>
              <ArrowDownRight size={14} aria-hidden />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
