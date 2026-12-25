"use client";

import { useState } from "react";
import Image from "next/image";
import { MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/Button";
import { Reveal, RevealText } from "@/components/Motion";
import { useLanguage } from "@/i18n/LanguageContext";
import { assets } from "@/data/assets";
import { links } from "@/lib/links";

export function HMAudio() {
  const { t, locale } = useLanguage();
  const [activePhoto, setActivePhoto] = useState(0);
  const [activeModelIdx, setActiveModelIdx] = useState(2); // Default to 15-inch flagship, user can switch 10" / 12" / 15"

  const selectedPhoto = assets.hmAudioGallery[activePhoto];
  const selectedModel = t.hmAudio.models[activeModelIdx] ?? t.hmAudio.models[0];

  return (
    <section id="hm-audio" className="bg-stage py-20 text-ivory sm:py-24 lg:py-36">
      <div className="container-x">
        {/* Header */}
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <div className="mb-4 flex flex-wrap items-center gap-3">
                <p className="t-eyebrow !text-bronze">{t.hmAudio.eyebrow}</p>
                  <span className="rounded-full border border-ivory/15 px-3 py-0.5 text-[0.68rem] font-bold uppercase tracking-wider text-ivory/75">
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

                      {/* Unified Flagship HM AUDIO Studio Showcase */}
                      <Reveal delay={0.1} className="mt-12 lg:mt-16">
                        <div className="grid gap-8 overflow-hidden rounded-[1.75rem] border border-ivory/12 bg-obsidian/80 p-5 sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-10 lg:p-10">
                          {/* Left: Interactive Real HM AUDIO Studio Photo Gallery */}
                          <div className="lg:col-span-7">
                            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-ivory/10 bg-white">
                              <Image
                                src={selectedPhoto.src}
                                alt={selectedPhoto.alt[locale]}
                                fill
                                sizes="(min-width: 1024px) 52vw, 100vw"
                                className="object-contain p-3 sm:p-5 pb-12 sm:pb-14"
                              />
                              {selectedPhoto.caption && (
                                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 rounded-xl bg-obsidian/90 px-3.5 py-2 text-xs font-bold text-ivory backdrop-blur-xs">
                                  <span className="truncate">{selectedPhoto.caption[locale]}</span>
                                  <span className="shrink-0 font-display text-bronze">
                                    0{activePhoto + 1} / 0{assets.hmAudioGallery.length}
                                  </span>
                                </div>
                              )}
                            </div>

                            {/* 5 Real Studio Angle Thumbnails */}
                            <div className="mt-3 grid grid-cols-5 gap-2">
                              {assets.hmAudioGallery.map((photo, idx) => {
                                const isActive = idx === activePhoto;
                                return (
                                  <button
                                    key={photo.src}
                                    type="button"
                                    onClick={() => setActivePhoto(idx)}
                                    aria-label={photo.caption?.[locale] ?? `HM AUDIO view ${idx + 1}`}
                                    aria-pressed={isActive}
                                    className={`relative aspect-[4/3] cursor-pointer overflow-hidden rounded-xl border bg-white transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze ${isActive
                                        ? "border-bronze ring-2 ring-bronze/50"
                                        : "border-ivory/15 opacity-70 hover:opacity-100"
                                      }`}
                                  >
                                    <Image
                                      src={photo.src}
                                      alt={photo.alt[locale]}
                                      fill
                                      sizes="120px"
                                      className="object-contain p-1"
                                    />
                            </button>
                            );
                })}
                          </div>
                        </div>

                        {/* Right: Size Selector (10" / 12" / 15") + Details + Direct CTAs */}
                        <div className="flex flex-col justify-between lg:col-span-5">
                          <div>
                            <p className="text-[0.7rem] font-bold uppercase tracking-[0.2em] text-ivory/55">
                              HM AUDIO · {locale === "hi" ? "उपलब्ध साइज चुनें" : locale === "mr" ? "उपलब्ध साईज निवडा" : "Available Range"}
                            </p>

                              {/* Crisp 3-Size Segmented Selector */}
                              <div
                                role="tablist"
                                aria-label="HM AUDIO speaker sizes"
                                className="mt-3 grid grid-cols-3 gap-2 rounded-2xl border border-ivory/12 bg-stage/70 p-1.5"
                              >
                                {t.hmAudio.models.map((model, idx) => {
                                  const isActive = idx === activeModelIdx;
                                  return (
                                    <button
                                      key={model.size}
                                      type="button"
                                      role="tab"
                                      aria-selected={isActive}
                                      onClick={() => setActiveModelIdx(idx)}
                                      className={`min-h-12 cursor-pointer rounded-xl font-display text-sm font-extrabold tracking-wide transition-all focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-bronze ${isActive
                                          ? "bg-bronze text-obsidian shadow-xs"
                                          : "text-ivory/80 hover:bg-white/[0.06] hover:text-ivory"
                                        }`}
                                    >
                                      {model.sizeLabel}
                                    </button>
                                  );
                                })}
                              </div>

                              {/* Selected Size Details */}
                              <div className="mt-7">
                                <span className="inline-flex items-center rounded-full border border-bronze/40 bg-bronze/15 px-3 py-1 font-display text-xs font-extrabold tracking-wider text-bronze">
                                  {selectedModel.sizeLabel}
                                </span>
                                <h3 className="t-h3 mt-4 text-ivory">{selectedModel.title}</h3>
                                <p className="mt-1.5 text-xs font-bold uppercase tracking-wider text-bronze/90">
                                  {selectedModel.role}
                                </p>
                                  <p className="mt-4 text-[0.96rem] leading-relaxed text-ivory/75">
                                    {selectedModel.description}
                                  </p>
                              </div>
                          </div>

                            <div className="mt-8 border-t border-ivory/10 pt-6">
                              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                                <Button
                                  href={links.whatsapp(selectedModel.whatsappMessage)}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  variant="light"
                                  className="w-full"
                                >
                                  <MessageCircle size={18} aria-hidden />
                                  <span>{selectedModel.cta}</span>
                                </Button>
                                <Button href={links.call} variant="ghostLight" className="w-full">
                                  <Phone size={17} aria-hidden />
                                  <span>{t.nav.callCta}</span>
                                </Button>
                              </div>
                            <p className="mt-4 text-xs leading-relaxed text-ivory/55">
                              {t.hmAudio.bottomNote}
                            </p>
                        </div>
                    </div>
          </div>
              </Reveal>
      </div>
    </section>
  );
}
