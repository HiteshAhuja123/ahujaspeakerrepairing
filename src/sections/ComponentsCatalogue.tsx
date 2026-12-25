"use client";

import { useState } from "react";
import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/Button";
import { Reveal, RevealText } from "@/components/Motion";
import { useLanguage } from "@/i18n/LanguageContext";
import { assets } from "@/data/assets";
import { links } from "@/lib/links";

/** Minimal industrial schematic visuals for non-diaphragm component cards until real photos are added */
function ComponentSchematic({ kind }: { kind: "crossovers" | "drivers" | "highs" }) {
  if (kind === "crossovers") {
    return (
      <svg viewBox="0 0 280 140" aria-hidden className="h-32 w-full text-slate">
        <rect x="20" y="20" width="240" height="100" rx="10" fill="#eceae2" stroke="#22303c" strokeOpacity="0.2" />
        {/* Passive LC filter schematic */}
        <path d="M40 70 H75" stroke="#22303c" strokeWidth="2" />
        <path
          d="M75 70 C79 54, 89 54, 93 70 C97 54, 107 54, 111 70 C115 54, 125 54, 129 70"
          fill="none"
          stroke="#865e2e"
          strokeWidth="2.4"
        />
        <path d="M129 70 H165" stroke="#22303c" strokeWidth="2" />
        {/* Capacitor plates */}
        <path d="M165 52 V88 M177 52 V88" stroke="#1e5b57" strokeWidth="2.6" />
        <path d="M177 70 H240" stroke="#22303c" strokeWidth="2" />
        <circle cx="40" cy="70" r="4" fill="#22303c" />
        <circle cx="240" cy="70" r="4" fill="#865e2e" />
        <text x="40" y="106" fontSize="9" fontWeight="700" fill="#53626f" letterSpacing="1.2">
          IN
        </text>
        <text x="205" y="106" fontSize="9" fontWeight="700" fill="#865e2e" letterSpacing="1.2">
          HF / LF
        </text>
      </svg>
    );
  }

  if (kind === "drivers") {
    return (
      <svg viewBox="0 0 280 140" aria-hidden className="h-32 w-full text-slate">
        <rect x="20" y="20" width="240" height="100" rx="10" fill="#eceae2" stroke="#22303c" strokeOpacity="0.2" />
        {/* Compression driver silhouette */}
        <rect x="70" y="42" width="66" height="56" rx="6" fill="#22303c" fillOpacity="0.12" stroke="#22303c" strokeWidth="1.8" />
        <rect x="136" y="52" width="28" height="36" rx="3" fill="#865e2e" fillOpacity="0.2" stroke="#865e2e" strokeWidth="1.8" />
        <path d="M164 58 L208 42 V98 L164 82 Z" fill="none" stroke="#1e5b57" strokeWidth="2" />
        <circle cx="90" cy="70" r="14" fill="none" stroke="#22303c" strokeOpacity="0.35" strokeDasharray="3 3" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 280 140" aria-hidden className="h-32 w-full text-slate">
      <rect x="20" y="20" width="240" height="100" rx="10" fill="#eceae2" stroke="#22303c" strokeOpacity="0.2" />
      {/* High-frequency dispersion wave arcs */}
      <circle cx="88" cy="70" r="14" fill="#22303c" fillOpacity="0.12" stroke="#22303c" strokeWidth="1.8" />
      <path d="M112 52 A26 26 0 0 1 112 88" fill="none" stroke="#865e2e" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M132 42 A42 42 0 0 1 132 98" fill="none" stroke="#1e5b57" strokeWidth="2" strokeLinecap="round" />
      <path d="M154 34 A56 56 0 0 1 154 106" fill="none" stroke="#22303c" strokeOpacity="0.45" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M178 28 A72 72 0 0 1 178 112" fill="none" stroke="#22303c" strokeOpacity="0.25" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function ComponentsCatalogue() {
  const { t, locale } = useLanguage();
  const [activeDiaphragm, setActiveDiaphragm] = useState(0);
  const [activeCrossover, setActiveCrossover] = useState(0);

  const diaphragmItem = t.components.items[0];
  const otherItems = t.components.items.slice(1);
  const selectedPhoto = assets.diaphragms[activeDiaphragm];

  return (
    <section id="components" className="bg-white py-20 sm:py-24 lg:py-36">
      <div className="container-x">
        {/* Header */}
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="t-eyebrow mb-4">{t.components.eyebrow}</p>
            </Reveal>
            <RevealText
              key={`comp-h2-${locale}`}
              text={t.components.heading}
              className="t-h2 text-slate"
            />
          </div>
          <Reveal delay={0.15} className="lg:col-span-5">
            <p className="t-lead">{t.components.intro}</p>
          </Reveal>
        </div>

        {/* 01 — Featured Diaphragms Card with 6 Real Supplied Product Photos */}
        <Reveal delay={0.1} className="mt-12 lg:mt-16">
          <div className="grid gap-8 overflow-hidden rounded-[1.75rem] border border-slate/12 bg-ivory p-5 sm:p-8 lg:grid-cols-12 lg:items-center lg:p-10">
            {/* Interactive Real Diaphragm Gallery */}
            <div className="lg:col-span-7">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-slate/10 bg-white">
                <Image
                  src={selectedPhoto.src}
                  alt={selectedPhoto.alt[locale]}
                  fill
                  sizes="(min-width: 1024px) 48vw, 100vw"
                  className="object-contain p-4 sm:p-6"
                />
                {selectedPhoto.caption && (
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between rounded-xl bg-obsidian/88 px-3.5 py-2 text-xs font-semibold text-ivory backdrop-blur-xs">
                    <span>{selectedPhoto.caption[locale]}</span>
                    <span className="shrink-0 font-display text-bronze">
                      0{activeDiaphragm + 1} / 0{assets.diaphragms.length}
                    </span>
                  </div>
                )}
              </div>

              <div className="mt-3 flex items-center justify-between">
                <p className="text-xs font-bold text-slate">{t.components.diaphragmGalleryTitle}</p>
                <p className="text-xs text-muted">{t.components.diaphragmGalleryHint}</p>
              </div>

              <div className="mt-2.5 grid grid-cols-6 gap-2">
                {assets.diaphragms.map((photo, idx) => {
                  const isActive = idx === activeDiaphragm;
                  return (
                    <button
                      key={photo.src}
                      type="button"
                      onClick={() => setActiveDiaphragm(idx)}
                      aria-label={`${t.components.diaphragmGalleryTitle} ${idx + 1}`}
                      aria-pressed={isActive}
                      className={`relative aspect-square cursor-pointer overflow-hidden rounded-xl border bg-white transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze ${
                        isActive
                          ? "border-bronze ring-2 ring-bronze/40"
                          : "border-slate/15 opacity-75 hover:opacity-100"
                      }`}
                    >
                      <Image
                        src={photo.src}
                        alt={photo.alt[locale]}
                        fill
                        sizes="120px"
                        className="object-contain p-1.5"
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Diaphragm Details & WhatsApp Enquiry */}
            <div className="lg:col-span-5">
              <span className="font-display text-xs font-extrabold tracking-[0.22em] text-bronze-deep">
                {diaphragmItem.code}
              </span>
              <h3 className="t-h2 mt-2 text-slate">{diaphragmItem.title}</h3>
              <p className="mt-2 text-xs font-bold uppercase tracking-wider text-bronze-deep">
                {diaphragmItem.subtitle}
              </p>
              <p className="mt-4 text-[0.98rem] leading-relaxed text-muted">
                {diaphragmItem.description}
              </p>

              <div className="mt-7">
                <Button
                  href={links.whatsapp(diaphragmItem.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  className="w-full sm:w-auto"
                >
                  <MessageCircle size={18} aria-hidden />
                  <span>{diaphragmItem.cta}</span>
                </Button>
              </div>
            </div>
          </div>
        </Reveal>

        {/* 02, 03, 04 — Crossover Networks, Drivers, High-Frequency Components (Highs) */}
        <div className="mt-5 grid gap-5 md:grid-cols-3">
          {otherItems.map((item, idx) => {
            const slotKey = item.id as "crossovers" | "drivers" | "highs";
            const crossoverPhotos = slotKey === "crossovers" ? assets.components.crossovers : null;
            const singlePhoto =
              slotKey === "drivers"
                ? assets.components.drivers
                : slotKey === "highs"
                  ? assets.components.highs
                  : null;

            return (
              <Reveal
                key={item.id}
                delay={idx * 0.08}
                className="flex flex-col justify-between rounded-[1.5rem] border border-slate/12 bg-ivory p-6 transition-colors hover:border-slate/30 sm:p-7"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <span className="font-display text-xs font-extrabold tracking-[0.22em] text-bronze-deep">
                      {item.code}
                    </span>
                    <span className="text-[0.68rem] font-bold uppercase tracking-wider text-muted">
                      AHUJA SPEAKERS
                    </span>
                  </div>

                  {crossoverPhotos && crossoverPhotos.length > 0 ? (
                    <div className="mb-5">
                      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-slate/10 bg-white">
                        <Image
                          src={crossoverPhotos[activeCrossover].src}
                          alt={crossoverPhotos[activeCrossover].alt[locale]}
                          fill
                          sizes="(min-width: 768px) 30vw, 100vw"
                          className="object-contain p-3"
                        />
                      </div>
                      <div className="mt-2 grid grid-cols-4 gap-1.5">
                        {crossoverPhotos.map((photo, cIdx) => {
                          const isActive = cIdx === activeCrossover;
                          return (
                            <button
                              key={photo.src}
                              type="button"
                              onClick={() => setActiveCrossover(cIdx)}
                              aria-label={`${item.title} ${cIdx + 1}`}
                              aria-pressed={isActive}
                              className={`relative aspect-square cursor-pointer overflow-hidden rounded-lg border bg-white transition ${
                                isActive
                                  ? "border-bronze ring-2 ring-bronze/35"
                                  : "border-slate/15 opacity-75 hover:opacity-100"
                              }`}
                            >
                              <Image
                                src={photo.src}
                                alt={photo.alt[locale]}
                                fill
                                sizes="80px"
                                className="object-contain p-1"
                              />
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ) : singlePhoto ? (
                    <div className="relative mb-5 aspect-[4/3] w-full overflow-hidden rounded-xl border border-slate/10 bg-white">
                      <Image
                        src={singlePhoto.src}
                        alt={singlePhoto.alt[locale]}
                        fill
                        sizes="(min-width: 768px) 30vw, 100vw"
                        className="object-contain p-3"
                      />
                    </div>
                  ) : (
                    <div className="mb-5 overflow-hidden rounded-xl">
                      <ComponentSchematic kind={slotKey} />
                    </div>
                  )}

                  <h3 className="t-h3 text-slate">{item.title}</h3>
                  <p className="mt-1.5 text-xs font-bold uppercase tracking-wider text-bronze-deep">
                    {item.subtitle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{item.description}</p>
                </div>

                <div className="mt-6 border-t border-slate/10 pt-5">
                  {item.photoNote && (
                    <p className="mb-3 text-xs text-muted">{item.photoNote}</p>
                  )}
                  <Button
                    href={links.whatsapp(item.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="secondary"
                    className="w-full"
                  >
                    <MessageCircle size={17} aria-hidden />
                    <span>{item.cta}</span>
                  </Button>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
