"use client";

import { useState } from "react";
import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/Button";
import { Reveal, RevealText } from "@/components/Motion";
import { useLanguage } from "@/i18n/LanguageContext";
import { assets } from "@/data/assets";
import { links } from "@/lib/links";

export function ComponentsCatalogue() {
  const { t, locale } = useLanguage();
  const [activeDiaphragm, setActiveDiaphragm] = useState(0);
  const [activeCrossover, setActiveCrossover] = useState(0);
  const [activeDriver, setActiveDriver] = useState(0);
  const [activeHighs, setActiveHighs] = useState(0);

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
            const driverPhotos = slotKey === "drivers" ? assets.components.drivers : null;
            const highsPhotos = slotKey === "highs" ? assets.components.highs : null;

            const activeDriverItem = driverPhotos ? driverPhotos[activeDriver] : null;
            const activeHighsItem = highsPhotos ? highsPhotos[activeHighs] : null;

            const whatsappMsg =
              slotKey === "drivers" && activeDriverItem
                ? locale === "hi"
                  ? `नमस्ते AHUJA SPEAKERS, मुझे ${activeDriverItem.model} कम्प्रेशन ड्राइवर के बारे में जानकारी चाहिए।`
                  : locale === "mr"
                    ? `नमस्कार AHUJA SPEAKERS, मला ${activeDriverItem.model} कॉम्प्रेशन ड्रायव्हरबद्दल माहिती हवी आहे.`
                    : `Hello AHUJA SPEAKERS, I would like to enquire about the ${activeDriverItem.model} Compression Driver.`
                : slotKey === "highs" && activeHighsItem
                  ? locale === "hi"
                    ? `नमस्ते AHUJA SPEAKERS, मुझे ${activeHighsItem.caption?.hi ?? activeHighsItem.model} (Highs) के बारे में जानकारी चाहिए।`
                    : locale === "mr"
                      ? `नमस्कार AHUJA SPEAKERS, मला ${activeHighsItem.caption?.mr ?? activeHighsItem.model} (Highs) बद्दल माहिती हवी आहे.`
                      : `Hello AHUJA SPEAKERS, I would like to enquire about the ${activeHighsItem.caption?.en ?? activeHighsItem.model}.`
                  : item.whatsappMessage;

            const buttonLabel =
              slotKey === "drivers" && activeDriverItem
                ? `${item.cta} (${activeDriverItem.model})`
                : slotKey === "highs" && activeHighsItem
                  ? `${item.cta} (${activeHighsItem.model})`
                  : item.cta;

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
                  ) : driverPhotos && activeDriverItem ? (
                    <div className="mb-5">
                      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-slate/10 bg-white">
                        <Image
                          src={activeDriverItem.src}
                          alt={activeDriverItem.alt[locale]}
                          fill
                          sizes="(min-width: 768px) 30vw, 100vw"
                          className="object-contain p-3 pb-10"
                        />
                        <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between rounded-lg bg-obsidian/90 px-3 py-1.5 text-xs font-bold text-ivory backdrop-blur-xs">
                          <span>{activeDriverItem.caption?.[locale] ?? activeDriverItem.model}</span>
                          <span className="font-display text-bronze">{activeDriverItem.model}</span>
                        </div>
                      </div>
                      <div className="mt-2 grid grid-cols-5 gap-1.5">
                        {driverPhotos.map((drv, dIdx) => {
                          const isActive = dIdx === activeDriver;
                          return (
                            <button
                              key={drv.model}
                              type="button"
                              onClick={() => setActiveDriver(dIdx)}
                              aria-label={drv.model}
                              aria-pressed={isActive}
                              className={`flex cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border p-1 text-center transition ${
                                isActive
                                  ? "border-bronze bg-slate text-ivory ring-2 ring-bronze/35"
                                  : "border-slate/15 bg-white text-slate opacity-80 hover:opacity-100"
                              }`}
                            >
                              <span className="relative aspect-square w-full overflow-hidden rounded-sm bg-white">
                                <Image
                                  src={drv.src}
                                  alt={drv.alt[locale]}
                                  fill
                                  sizes="56px"
                                  className="object-contain p-0.5"
                                />
                              </span>
                              <span className="w-full truncate font-display text-[0.6rem] font-extrabold leading-tight">
                                {drv.model === "HRV 450 Plus" ? "450+" : drv.model}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ) : highsPhotos && activeHighsItem ? (
                    <div className="mb-5">
                      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-slate/10 bg-white">
                        <Image
                          src={activeHighsItem.src}
                          alt={activeHighsItem.alt[locale]}
                          fill
                          sizes="(min-width: 768px) 30vw, 100vw"
                          className="object-contain p-3 pb-10"
                        />
                        <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2 rounded-lg bg-obsidian/90 px-3 py-1.5 text-xs font-bold text-ivory backdrop-blur-xs">
                          <span className="truncate">
                            {activeHighsItem.caption?.[locale] ?? activeHighsItem.model}
                          </span>
                          <span className="shrink-0 font-display text-bronze">
                            {activeHighsItem.model}
                          </span>
                        </div>
                      </div>
                      <div className="mt-2 grid grid-cols-2 gap-2">
                        {highsPhotos.map((hf, hIdx) => {
                          const isActive = hIdx === activeHighs;
                          return (
                            <button
                              key={hf.model}
                              type="button"
                              onClick={() => setActiveHighs(hIdx)}
                              aria-pressed={isActive}
                              className={`flex min-h-10 cursor-pointer items-center gap-2 rounded-xl border px-2.5 py-1.5 text-left transition ${
                                isActive
                                  ? "border-bronze bg-slate text-ivory ring-2 ring-bronze/35"
                                  : "border-slate/15 bg-white text-slate hover:border-slate/40"
                              }`}
                            >
                              <span className="relative size-8 shrink-0 overflow-hidden rounded-md bg-white">
                                <Image
                                  src={hf.src}
                                  alt={hf.alt[locale]}
                                  fill
                                  sizes="48px"
                                  className="object-contain p-0.5"
                                />
                              </span>
                              <span className="font-display text-xs font-extrabold tracking-wide">
                                {hf.model}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ) : null}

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
                    href={links.whatsapp(whatsappMsg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="secondary"
                    className="w-full"
                  >
                    <MessageCircle size={17} aria-hidden />
                    <span>{buttonLabel}</span>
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
