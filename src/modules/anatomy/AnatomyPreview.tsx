"use client";

import { useState } from "react";
import { Info, Layers, MessageCircle, Sparkles, Waves } from "lucide-react";
import { Button } from "@/components/Button";
import { Reveal, RevealText } from "@/components/Motion";
import { useLanguage } from "@/i18n/LanguageContext";
import { links } from "@/lib/links";

/**
 * Phase 1 Educational Preview & Phase 2 Integration Point.
 * In Phase 2, the SVG cross-section inside `data-anatomy-stage` can be swapped
 * cleanly for a lazy-loaded Three.js / React Three Fiber exploded 3D speaker canvas
 * without refactoring page structure or translations.
 */
export function AnatomyPreview() {
  const { t, locale } = useLanguage();
  const [selectedPartId, setSelectedPartId] = useState<string>("voice-coil");

  const activePart =
    t.anatomy.calloutParts.find((p) => p.id === selectedPartId) ??
    t.anatomy.calloutParts[0];

  const isSelected = (id: string) => selectedPartId === id;

  const featureIcons = [Layers, Sparkles, Waves];

  return (
    <section
      id="anatomy"
      className="relative overflow-hidden bg-obsidian py-20 text-ivory sm:py-24 lg:py-36"
    >
      <div className="container-x">
        {/* Header */}
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <div className="mb-4 flex flex-wrap items-center gap-3">
                <p className="t-eyebrow !text-bronze">{t.anatomy.eyebrow}</p>
                <span className="rounded-full border border-bronze/40 bg-bronze/15 px-3 py-0.5 text-[0.7rem] font-bold uppercase tracking-wider text-bronze">
                  {t.anatomy.phaseBadge}
                </span>
              </div>
            </Reveal>
            <RevealText
              key={`anat-h2-${locale}`}
              text={t.anatomy.heading}
              className="t-h2 text-ivory"
            />
          </div>
          <Reveal delay={0.15} className="lg:col-span-5">
            <p className="text-[clamp(1rem,1.4vw,1.15rem)] leading-relaxed text-ivory/72">
              {t.anatomy.intro}
            </p>
          </Reveal>
        </div>

        {/* Interactive Educational Blueprint Preview */}
        <div className="mt-12 grid gap-8 lg:mt-16 lg:grid-cols-12 lg:items-center">
          {/* Left: Cross-Section Blueprint (Phase 2 3D Canvas Mount Point) */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <div
              data-anatomy-stage="phase-2-r3f-slot"
              className="rounded-[1.75rem] border border-ivory/12 bg-stage p-5 sm:p-8"
            >
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-ivory/10 pb-4">
                <div>
                  <p className="font-display text-sm font-bold text-ivory">
                    {t.anatomy.diagramTitle}
                  </p>
                  <p className="text-xs text-ivory/55">{t.anatomy.diagramSubtitle}</p>
                </div>
                <span className="rounded-md border border-ivory/15 bg-obsidian px-2.5 py-1 font-mono text-[0.68rem] text-bronze">
                  PHASE 02 · 3D
                </span>
              </div>

              {/* Clean interactive acoustic cross-section diagram */}
              <div className="relative mx-auto max-w-xl py-2">
                <svg
                  viewBox="0 0 520 300"
                  role="img"
                  aria-label={t.anatomy.diagramTitle}
                  className="h-auto w-full"
                >
                  {/* Subtle engineering grid */}
                  <defs>
                    <pattern
                      id="blueprint-grid"
                      width="26"
                      height="26"
                      patternUnits="userSpaceOnUse"
                    >
                      <path
                        d="M 26 0 L 0 0 0 26"
                        fill="none"
                        stroke="#f6f5f0"
                        strokeOpacity="0.05"
                        strokeWidth="1"
                      />
                    </pattern>
                  </defs>
                  <rect width="520" height="300" rx="14" fill="url(#blueprint-grid)" />

                  {/* Basket / Chassis */}
                  <path
                    d="M110 55 L175 185 H345 L410 55"
                    fill="none"
                    stroke={isSelected("basket") ? "#b8864b" : "#6c7f91"}
                    strokeWidth={isSelected("basket") ? "6" : "4"}
                    strokeLinejoin="round"
                    className="cursor-pointer transition-all"
                    onClick={() => setSelectedPartId("basket")}
                  />

                  {/* Magnet Assembly */}
                  <rect
                    x="170"
                    y="192"
                    width="180"
                    height="56"
                    rx="6"
                    fill={isSelected("magnet") ? "rgba(184,134,75,0.28)" : "rgba(246,245,240,0.06)"}
                    stroke={isSelected("magnet") ? "#b8864b" : "#8a99a8"}
                    strokeWidth={isSelected("magnet") ? "2.5" : "1.6"}
                    className="cursor-pointer transition-all"
                    onClick={() => setSelectedPartId("magnet")}
                  />
                  {/* Center pole piece */}
                  <rect
                    x="236"
                    y="174"
                    width="48"
                    height="74"
                    rx="3"
                    fill="#11161c"
                    stroke={isSelected("magnet") ? "#b8864b" : "#5e7082"}
                    strokeWidth="1.4"
                  />

                  {/* Surround (outer ribbed roll) */}
                  <path
                    d="M90 56 Q104 34 122 56 M398 56 Q416 34 430 56"
                    fill="none"
                    stroke={isSelected("surround") ? "#b8864b" : "#b9c5ce"}
                    strokeWidth={isSelected("surround") ? "5" : "3.2"}
                    strokeLinecap="round"
                    className="cursor-pointer transition-all"
                    onClick={() => setSelectedPartId("surround")}
                  />

                  {/* Cone */}
                  <path
                    d="M122 56 L220 154 M398 56 L300 154"
                    fill="none"
                    stroke={isSelected("cone") ? "#b8864b" : "#f6f5f0"}
                    strokeWidth={isSelected("cone") ? "5" : "3"}
                    strokeLinecap="round"
                    className="cursor-pointer transition-all"
                    onClick={() => setSelectedPartId("cone")}
                  />

                  {/* Spider (corrugated damper) */}
                  <path
                    d="M168 158 L180 150 L192 158 L204 150 L216 158 M304 158 L316 150 L328 158 L340 150 L352 158"
                    fill="none"
                    stroke={isSelected("spider") ? "#b8864b" : "#d0a56f"}
                    strokeOpacity={isSelected("spider") ? "1" : "0.6"}
                    strokeWidth={isSelected("spider") ? "3.2" : "2"}
                    strokeLinejoin="round"
                    className="cursor-pointer transition-all"
                    onClick={() => setSelectedPartId("spider")}
                  />

                  {/* Voice Coil */}
                  <rect
                    x="220"
                    y="148"
                    width="80"
                    height="44"
                    rx="2"
                    fill={isSelected("voice-coil") ? "rgba(184,134,75,0.35)" : "rgba(184,134,75,0.12)"}
                    stroke={isSelected("voice-coil") ? "#e2b278" : "#b8864b"}
                    strokeWidth={isSelected("voice-coil") ? "2.8" : "1.8"}
                    strokeDasharray="4 2"
                    className="cursor-pointer transition-all"
                    onClick={() => setSelectedPartId("voice-coil")}
                  />

                  {/* Dust Cap */}
                  <path
                    d="M214 148 Q260 104 306 148 Z"
                    fill={isSelected("dust-cap") ? "rgba(184,134,75,0.32)" : "#1c252e"}
                    stroke={isSelected("dust-cap") ? "#b8864b" : "#f6f5f0"}
                    strokeWidth={isSelected("dust-cap") ? "2.6" : "1.8"}
                    className="cursor-pointer transition-all"
                    onClick={() => setSelectedPartId("dust-cap")}
                  />

                  {/* Acoustic wave preview arcs above cone */}
                  <path
                    d="M210 38 Q260 16 310 38"
                    fill="none"
                    stroke="#1e5b57"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeOpacity="0.85"
                  />
                  <path
                    d="M175 24 Q260 -6 345 24"
                    fill="none"
                    stroke="#1e5b57"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeOpacity="0.45"
                  />
                </svg>
              </div>

              {/* Interactive Educational Part Selector Pills */}
              <div className="mt-4 flex flex-wrap gap-2">
                {t.anatomy.calloutParts.map((part) => {
                  const active = part.id === selectedPartId;
                  return (
                    <button
                      key={part.id}
                      type="button"
                      onClick={() => setSelectedPartId(part.id)}
                      aria-pressed={active}
                      className={`min-h-9 cursor-pointer rounded-full px-3.5 text-xs font-bold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze ${
                        active
                          ? "bg-bronze text-obsidian"
                          : "border border-ivory/15 bg-obsidian text-ivory/80 hover:border-ivory/40 hover:text-ivory"
                      }`}
                    >
                      {part.label}
                    </button>
                  );
                })}
              </div>

              {/* Active Part Explanation */}
              <div className="mt-4 rounded-xl border border-ivory/10 bg-obsidian/90 p-4">
                <p className="font-display text-sm font-bold text-bronze">
                  {activePart.label}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-ivory/80">
                  {activePart.role}
                </p>
              </div>
            </div>
          </Reveal>

          {/* Right: Upcoming Phase 2 Features & Educational Disclaimer */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div className="space-y-4">
              {t.anatomy.features.map((feat, idx) => {
                const Icon = featureIcons[idx] ?? Layers;
                return (
                  <Reveal
                    key={feat.title}
                    delay={0.08 * idx}
                    className="rounded-2xl border border-ivory/10 bg-stage/70 p-5"
                  >
                    <div className="flex items-start gap-3.5">
                      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-bronze/15 text-bronze">
                        <Icon size={18} aria-hidden />
                      </span>
                      <div>
                        <h3 className="font-display text-base font-bold text-ivory">
                          {feat.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-ivory/70">
                          {feat.description}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>

            {/* Mandatory Educational Disclaimer (Strict Exclusions Guardrail) */}
            <Reveal delay={0.25}>
              <div className="flex items-start gap-3 rounded-2xl border border-bronze/30 bg-bronze/10 p-4 text-xs leading-relaxed text-ivory/85">
                <Info size={18} className="mt-0.5 shrink-0 text-bronze" aria-hidden />
                <p>{t.anatomy.disclaimer}</p>
              </div>
            </Reveal>

            <Reveal delay={0.3}>
              <Button
                href={links.whatsapp(t.whatsappMessages.anatomyInterest)}
                target="_blank"
                rel="noopener noreferrer"
                variant="light"
                className="w-full sm:w-auto"
              >
                <MessageCircle size={18} aria-hidden />
                <span>{t.anatomy.ctaNotify}</span>
              </Button>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
