"use client";

import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/Button";
import { Reveal, RevealText } from "@/components/Motion";
import { useLanguage } from "@/i18n/LanguageContext";
import { assets } from "@/data/assets";
import { links } from "@/lib/links";

/**
 * Clean, honest architectural acoustic scale visual (no fake AI product photos,
 * no fabricated specs). Scales visually across 10", 12", and 15" models until
 * real HM AUDIO product photographs are dropped into `assets.hmAudio`.
 */
function SpeakerScaleGraphic({ size }: { size: "10" | "12" | "15" }) {
  const outerR = size === "10" ? 64 : size === "12" ? 76 : 88;
  const surroundR = outerR - 10;
  const coneR = outerR - 20;
  const dustCapR = size === "10" ? 20 : size === "12" ? 23 : 27;

  return (
    <div className="relative flex aspect-[4/3] w-full flex-col items-center justify-center overflow-hidden rounded-xl border border-ivory/10 bg-obsidian p-6">
      <svg
        viewBox="0 0 220 220"
        aria-hidden
        className="h-44 w-44 text-ivory sm:h-48 sm:w-48"
      >
        {/* Mounting rim */}
        <circle
          cx="110"
          cy="110"
          r={outerR}
          fill="#171e26"
          stroke="#b8864b"
          strokeWidth="1.5"
          strokeOpacity="0.65"
        />
        {/* Mounting bolt holes */}
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
          const rad = (deg * Math.PI) / 180;
          const x = 110 + (outerR - 4.5) * Math.cos(rad);
          const y = 110 + (outerR - 4.5) * Math.sin(rad);
          return <circle key={deg} cx={x} cy={y} r="2.2" fill="#f6f5f0" fillOpacity="0.45" />;
        })}
        {/* Multi-roll surround */}
        <circle
          cx="110"
          cy="110"
          r={surroundR}
          fill="#11161c"
          stroke="#f6f5f0"
          strokeOpacity="0.22"
          strokeWidth="1.2"
        />
        {/* Ribbed cone rings */}
        <circle
          cx="110"
          cy="110"
          r={coneR}
          fill="none"
          stroke="#f6f5f0"
          strokeOpacity="0.16"
          strokeWidth="1"
        />
        <circle
          cx="110"
          cy="110"
          r={coneR * 0.78}
          fill="none"
          stroke="#f6f5f0"
          strokeOpacity="0.12"
          strokeWidth="1"
        />
        <circle
          cx="110"
          cy="110"
          r={coneR * 0.56}
          fill="none"
          stroke="#f6f5f0"
          strokeOpacity="0.1"
          strokeWidth="1"
        />
        {/* Center dust cap */}
        <circle
          cx="110"
          cy="110"
          r={dustCapR}
          fill="#1c252e"
          stroke="#b8864b"
          strokeOpacity="0.5"
          strokeWidth="1.2"
        />
        <text
          x="110"
          y="114"
          textAnchor="middle"
          fill="#f6f5f0"
          fontSize="12"
          fontWeight="700"
          letterSpacing="1.5"
        >
          {size}&quot;
        </text>
      </svg>
      <span className="mt-1 text-[0.68rem] font-bold uppercase tracking-[0.22em] text-ivory/45">
        HM AUDIO · {size}&quot; SERIES
      </span>
    </div>
  );
}

export function HMAudio() {
  const { t, locale } = useLanguage();

  return (
    <section id="hm-audio" className="bg-stage py-20 text-ivory sm:py-24 lg:py-36">
      <div className="container-x">
        {/* Header */}
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <div className="mb-4 flex flex-wrap items-center gap-3">
                <p className="t-eyebrow !text-bronze">{t.hmAudio.eyebrow}</p>
                <span className="rounded-full border border-ivory/15 px-3 py-0.5 text-[0.68rem] font-bold uppercase tracking-wider text-ivory/70">
                  {t.hmAudio.ownBrandBadge}
                </span>
              </div>
            </Reveal>
            <RevealText
              key={`hm-h2-${locale}`}
              text={t.hmAudio.heading}
              className="t-h2 text-ivory"
            />
          </div>
          <Reveal delay={0.15} className="lg:col-span-5">
            <p className="text-[clamp(1rem,1.4vw,1.15rem)] leading-relaxed text-ivory/72">
              {t.hmAudio.intro}
            </p>
          </Reveal>
        </div>

        {/* 3 Confirmed HM AUDIO Sizes: 10", 12", 15" */}
        <div className="mt-12 grid gap-5 md:grid-cols-3 lg:mt-16">
          {t.hmAudio.models.map((model, i) => {
            const realPhoto = assets.hmAudio[model.size];
            return (
              <Reveal
                key={model.size}
                delay={i * 0.08}
                className="flex flex-col justify-between rounded-[1.5rem] border border-ivory/12 bg-obsidian/70 p-6 transition-colors hover:border-bronze/45 sm:p-7"
              >
                <div>
                  {realPhoto ? (
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-obsidian">
                      <Image
                        src={realPhoto.src}
                        alt={realPhoto.alt[locale]}
                        fill
                        sizes="(min-width: 768px) 30vw, 100vw"
                        className="object-cover"
                      />
                    </div>
                  ) : (
                    <SpeakerScaleGraphic size={model.size} />
                  )}

                  <div className="mt-6 flex items-baseline justify-between gap-2">
                    <span className="rounded-full bg-bronze/15 px-3 py-1 font-display text-xs font-extrabold tracking-wider text-bronze">
                      {model.sizeLabel}
                    </span>
                    <span className="text-[0.7rem] font-semibold text-ivory/50">HM AUDIO</span>
                  </div>

                  <h3 className="t-h3 mt-4 text-ivory">{model.title}</h3>
                  <p className="mt-1 text-xs font-bold uppercase tracking-wider text-bronze/90">
                    {model.role}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-ivory/70">
                    {model.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-ivory/10 pt-5">
                  <p className="mb-3 text-[0.72rem] text-ivory/50">
                    {t.hmAudio.photoPendingLabel}
                  </p>
                  <Button
                    href={links.whatsapp(model.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="light"
                    className="w-full"
                  >
                    <MessageCircle size={17} aria-hidden />
                    <span>{model.cta}</span>
                  </Button>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.2} className="mt-10 border-t border-ivory/10 pt-6">
          <p className="text-sm text-ivory/65">{t.hmAudio.bottomNote}</p>
        </Reveal>
      </div>
    </section>
  );
}
