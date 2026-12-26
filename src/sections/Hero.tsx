"use client";

import Image from "next/image";
import { ArrowDownRight, CalendarCheck2, MessageCircle } from "lucide-react";
import { Button } from "@/components/Button";
import { Reveal, RevealText } from "@/components/Motion";
import { AhujaLogo } from "@/components/Wordmark";
import { useLanguage } from "@/i18n/LanguageContext";
import { assets } from "@/data/assets";
import { links } from "@/lib/links";

export function Hero() {
  const { t, locale } = useLanguage();

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#0e1319] pt-20 text-ivory"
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
                className="relative aspect-[3/4] w-full overflow-hidden mix-blend-lighten"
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
          <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center text-center lg:col-span-6">
            <Reveal>
              <p className="t-eyebrow !text-bronze mb-5 inline-flex items-center gap-3 rounded-full border border-bronze/30 bg-bronze/10 px-4 py-1.5">
                <span className="size-1.5 rounded-full bg-bronze" aria-hidden />
                <span>{t.hero.eyebrow}</span>
              </p>
            </Reveal>

            <RevealText
              key={`hero-h1-${locale}`}
              as="h1"
              text={t.hero.headline}
              delay={0.08}
              className="t-hero text-ivory"
            />

            <Reveal delay={0.28}>
              <p className="mt-6 max-w-xl text-[clamp(1rem,1.45vw,1.2rem)] leading-relaxed text-ivory/72">
                {t.hero.supportingCopy}
              </p>
            </Reveal>

            <Reveal
              delay={0.3}
              className="mt-8 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:flex-wrap xl:flex-nowrap sm:items-center"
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
                className="relative aspect-[3/4] w-full overflow-hidden mix-blend-lighten"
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

        {/* MOBILE & TABLET INTELLIGENT TWIN-SPEAKER ARRANGEMENT (< lg) */}
        <Reveal delay={0.35} className="mt-8 lg:hidden">
          <div className="relative mx-auto max-w-md rounded-3xl border border-ivory/10 bg-white/[0.03] px-3 py-4 backdrop-blur-sm">
            <div className="grid grid-cols-2 items-center gap-2">
              <div
                className="relative aspect-[4/5] w-full overflow-hidden mix-blend-lighten"
                style={{
                  maskImage:
                    "radial-gradient(ellipse 72% 70% at 50% 50%, black 54%, transparent 95%)",
                  WebkitMaskImage:
                    "radial-gradient(ellipse 72% 70% at 50% 50%, black 54%, transparent 95%)",
                }}
              >
                <Image
                  src={assets.hero.leftSpeaker.src}
                  alt={assets.hero.leftSpeaker.alt[locale]}
                  fill
                  priority
                  sizes="45vw"
                  className="object-contain"
                />
              </div>
              <div
                className="relative aspect-[4/5] w-full overflow-hidden mix-blend-lighten"
                style={{
                  maskImage:
                    "radial-gradient(ellipse 72% 70% at 50% 50%, black 54%, transparent 95%)",
                  WebkitMaskImage:
                    "radial-gradient(ellipse 72% 70% at 50% 50%, black 54%, transparent 95%)",
                }}
              >
                <Image
                  src={assets.hero.rightSpeaker.src}
                  alt={assets.hero.rightSpeaker.alt[locale]}
                  fill
                  priority
                  sizes="45vw"
                  className="object-contain"
                />
              </div>
            </div>
            {/* Original AHUJA wordmark anchored between the twin speakers */}
            <div className="mt-2 flex flex-col items-center border-t border-ivory/10 pt-3">
              <AhujaLogo className="h-5 text-ivory/90" />
              <span className="mt-1.5 text-[0.6rem] font-bold uppercase tracking-[0.42em] text-bronze">
                SPEAKERS · EST. 1990
              </span>
            </div>
          </div>
        </Reveal>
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
