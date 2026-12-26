"use client";

import Image from "next/image";
import { Reveal, RevealText } from "@/components/Motion";
import { useLanguage } from "@/i18n/LanguageContext";
import { assets } from "@/data/assets";

const GALLERY_CARDS = [
  {
    asset: assets.shop.counterInspection,
    tag: { en: "Live Counter", hi: "सीधा काउंटर", mr: "थेट काउंटर" },
    title: {
      en: "Face-to-Face Speaker Assessment",
      hi: "काउंटर पर सीधी स्पीकर जाँच",
      mr: "काउंटरवर थेट स्पीकर तपासणी",
    },
    copy: {
      en: "Bring your DJ woofer or subwoofer directly to our counter for honest inspection and clear repair guidance.",
      hi: "अपने डीजे वूफर या सबवूफर को सीधे काउंटर पर लाएं — सही जाँच और साफ सलाह के लिए।",
      mr: "तुमचा डीजे वूफर किंवा सबवूफर थेट काउंटरवर आणा — अचूक तपासणी आणि योग्य सल्ल्यासाठी.",
    },
  },
  {
    asset: assets.shop.speakerRacks,
    tag: { en: "All Sizes · Ready Stock", hi: "सभी साइज · व्यवस्थित स्टॉक", mr: "सर्व साईज · तयार स्टॉक" },
    title: {
      en: "Organized Racks for Every Speaker Size",
      hi: "हर साइज के स्पीकर के लिए अलग रैक",
      mr: "प्रत्येक साईजच्या स्पीकरसाठी सुव्यवस्थित रॅक्स",
    },
    copy: {
      en: "From compact monitors to heavy-duty DJ subwoofers — every unit is safely wrapped, labelled and kept ready for handover.",
      hi: "छोटे स्पीकर से लेकर बड़े डीजे सबवूफर तक — हर यूनिट सुरक्षित पैक करके डिलीवरी के लिए तैयार रखी जाती है।",
      mr: "लहान स्पीकरपासून मोठ्या डीजे सबवूफरपर्यंत — प्रत्येक युनिट सुरक्षित पॅक करून देण्यासाठी तयार ठेवले जाते.",
    },
  },
] as const;

export function Workshop() {
  const { t, locale } = useLanguage();

  return (
    <section id="workshop" className="bg-paper py-20 sm:py-24 lg:py-36">
      <div className="container-x">
        {/* Header */}
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="t-eyebrow mb-4">{t.workshop.eyebrow}</p>
            </Reveal>
            <RevealText
              key={`work-h2-${locale}`}
              text={t.workshop.heading}
              className="t-h2 text-slate"
            />
          </div>
          <Reveal delay={0.15} className="lg:col-span-5">
            <p className="t-lead">{t.workshop.intro}</p>
          </Reveal>
        </div>

        {/* Authentic Storefront & Visiting Card Showcase */}
        <div className="mt-12 grid gap-6 lg:mt-16 lg:grid-cols-12">
          {/* Main real shop photo */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-slate/12 bg-white">
              <div className="relative aspect-[4/3] w-full flex-1 sm:min-h-[22rem]">
                <Image
                  src={assets.shop.interior.src}
                  alt={assets.shop.interior.alt[locale]}
                  fill
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  className="object-cover object-center"
                />
              </div>
              <div className="border-t border-slate/10 p-6">
                <h3 className="t-h3 text-slate">{t.workshop.counterTitle}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted sm:text-[0.95rem]">
                  {t.workshop.counterCopy}
                </p>
              </div>
            </div>
          </Reveal>

          {/* Right column: Original Shop Card + Verified Highlights */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <Reveal delay={0.16}>
              <div className="overflow-hidden rounded-[1.5rem] border border-slate/12 bg-white p-5 sm:p-6">
                <div className="flex items-center justify-center rounded-[1.25rem] border border-slate/10 bg-gradient-to-br from-[#f0ebe1] via-[#e6dfd2] to-[#d9ccb8] p-5 sm:p-6">
                  <div className="relative aspect-[1136/528] w-full overflow-hidden rounded-2xl bg-white shadow-[0_14px_30px_-10px_rgba(22,33,43,0.22)] ring-1 ring-slate/10">
                    <Image
                      src={assets.shop.visitingCard.src}
                      alt={assets.shop.visitingCard.alt[locale]}
                      fill
                      sizes="(min-width: 1024px) 38vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-slate">
                  {t.workshop.cardTitle}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  {t.workshop.cardCopy}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.22} className="hidden flex-1 rounded-[1.5rem] border border-slate/12 bg-white p-6 md:block">
              <dl className="divide-y divide-slate/10">
                {t.workshop.highlights.map((item) => (
                  <div key={item.label} className="py-3.5 first:pt-0 last:pb-0">
                    <dt className="text-[0.7rem] font-bold uppercase tracking-[0.16em] text-bronze-deep">
                      {item.label}
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-slate sm:text-[0.95rem]">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>

        {/* Real Workshop Gallery — Live Counter & Speaker Racks */}
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {GALLERY_CARDS.map((card, i) => (
            <Reveal key={card.asset.src} delay={0.12 + i * 0.08}>
              <figure className="flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-slate/12 bg-white">
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src={card.asset.src}
                    alt={card.asset.alt[locale]}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover object-center"
                  />
                </div>
                <figcaption className="flex-1 border-t border-slate/10 p-5 sm:p-6">
                  <p className="text-[0.7rem] font-bold uppercase tracking-[0.16em] text-bronze-deep">
                    {card.tag[locale]}
                  </p>
                  <h3 className="mt-1.5 font-display text-lg font-bold tracking-tight text-slate sm:text-xl">
                    {card.title[locale]}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    {card.copy[locale]}
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
