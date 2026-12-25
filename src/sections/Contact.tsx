"use client";

import { CalendarCheck2, Clock, MapPin, MessageCircle, Phone, User } from "lucide-react";
import { Button } from "@/components/Button";
import { Reveal, RevealText } from "@/components/Motion";
import { Wordmark } from "@/components/Wordmark";
import { useLanguage } from "@/i18n/LanguageContext";
import { business } from "@/config/business";
import { links } from "@/lib/links";

export function Contact({ onOpenBooking }: { onOpenBooking: () => void }) {
  const { t, locale } = useLanguage();

  return (
    <section id="contact" className="bg-ivory py-20 sm:py-24 lg:py-36">
      <div className="container-x">
        {/* Header */}
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="t-eyebrow mb-4">{t.contact.eyebrow}</p>
            </Reveal>
            <RevealText
              key={`contact-h2-${locale}`}
              text={t.contact.heading}
              className="t-h2 text-slate"
            />
          </div>
          <Reveal delay={0.15} className="lg:col-span-5">
            <p className="t-lead">{t.contact.intro}</p>
          </Reveal>
        </div>

        {/* Main Contact & Hours Grid */}
        <div className="mt-12 grid gap-5 lg:mt-16 lg:grid-cols-12">
          {/* Dark Primary Contact Card */}
          <Reveal delay={0.1} className="rounded-[1.75rem] bg-slate p-6 text-ivory sm:p-9 lg:col-span-7">
            <Wordmark tone="light" size="md" showEst />

            <div className="mt-8 space-y-5">
              <div className="flex items-start gap-3.5">
                <MapPin className="mt-1 shrink-0 text-bronze" size={20} aria-hidden />
                <div>
                  <p className="text-[0.7rem] font-bold uppercase tracking-[0.18em] text-ivory/55">
                    {t.contact.addressLabel}
                  </p>
                  <p className="mt-1 text-base leading-relaxed text-ivory sm:text-lg">
                    {business.address.line1},<br />
                    {business.address.line2},<br />
                    {business.address.city} – {business.address.postalCode},{" "}
                    {business.address.state}, {business.address.country}
                  </p>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="flex items-start gap-3.5">
                  <Phone className="mt-1 shrink-0 text-bronze" size={20} aria-hidden />
                  <div>
                    <p className="text-[0.7rem] font-bold uppercase tracking-[0.18em] text-ivory/55">
                      {t.contact.phoneLabel}
                    </p>
                    <a
                      href={links.call}
                      className="mt-1 inline-block font-display text-xl font-bold text-ivory underline-offset-4 hover:underline"
                    >
                      {business.phone.display}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <User className="mt-1 shrink-0 text-bronze" size={20} aria-hidden />
                  <div>
                    <p className="text-[0.7rem] font-bold uppercase tracking-[0.18em] text-ivory/55">
                      {t.contact.ownerLabel}
                    </p>
                    <p className="mt-1 font-display text-lg font-bold text-ivory">
                      {business.owner}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-9 grid gap-3 sm:grid-cols-3">
              <Button
                href={links.whatsapp(t.whatsappMessages.general)}
                target="_blank"
                rel="noopener noreferrer"
                variant="light"
                className="w-full"
              >
                <MessageCircle size={18} aria-hidden />
                <span>{t.contact.ctaWhatsapp}</span>
              </Button>
              <Button href={links.call} variant="bronze" className="w-full">
                <Phone size={18} aria-hidden />
                <span>{t.contact.ctaCall}</span>
              </Button>
              <Button
                href={links.directions}
                target="_blank"
                rel="noopener noreferrer"
                variant="ghostLight"
                className="w-full"
              >
                <MapPin size={18} aria-hidden />
                <span>{t.contact.ctaDirections}</span>
              </Button>
            </div>
          </Reveal>

          {/* Right: Business Hours & Service Area */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            <Reveal delay={0.16} className="rounded-[1.75rem] border border-slate/12 bg-white p-6 sm:p-8">
              <p className="flex items-center gap-3 font-display text-xl font-bold text-slate">
                <Clock size={20} className="text-bronze-deep" aria-hidden />
                <span>{t.contact.hoursHeading}</span>
              </p>
              <dl className="mt-5 divide-y divide-slate/10">
                <div className="flex items-baseline justify-between gap-4 py-4">
                  <dt className="font-semibold text-slate">{t.contact.openDays}</dt>
                  <dd className="whitespace-nowrap font-display text-base font-bold text-slate sm:text-lg">
                    {t.contact.openTime}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-4">
                  <dt className="font-semibold text-slate">{t.contact.closedDay}</dt>
                  <dd className="whitespace-nowrap font-display text-base font-bold text-bronze-deep sm:text-lg">
                    {t.contact.closedLabel}
                  </dd>
                </div>
              </dl>
              <p className="mt-3 text-sm text-muted">{t.contact.weeklyHolidayNote}</p>
            </Reveal>

            <Reveal delay={0.22} className="flex-1 rounded-[1.75rem] border border-slate/12 bg-white p-6 sm:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-bronze-deep">
                {t.contact.nearbyHeading}
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {business.nearbyAreas.map((area) => (
                  <li
                    key={area}
                    className="rounded-full bg-mist px-4 py-2 text-sm font-bold text-slate"
                  >
                    {area}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>

        {/* Google Maps Embed + Phase 2 Online Booking Callout */}
        <div className="mt-6 grid gap-5 lg:grid-cols-12">
          <Reveal delay={0.18} className="flex flex-col overflow-hidden rounded-[1.75rem] border border-slate/12 bg-paper lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate/10 bg-white px-5 py-3.5 text-xs font-bold text-slate">
              <span className="flex items-center gap-2">
                <MapPin size={15} className="text-bronze-deep" aria-hidden />
                <span>Maruti Shopping Complex, Near Bharat Talkies, Ulhasnagar – 421003</span>
              </span>
              <a
                href={links.directions}
                target="_blank"
                rel="noopener noreferrer"
                className="text-bronze-deep underline-offset-4 hover:underline"
              >
                {t.contact.ctaDirections} ↗
              </a>
            </div>
            <iframe
              title="AHUJA SPEAKERS — Maruti Shopping Complex, Ulhasnagar Location Map"
              src={links.mapEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-72 w-full flex-1 border-0 bg-paper sm:h-80"
            />
          </Reveal>

          <Reveal
            delay={0.24}
            className="flex flex-col justify-between rounded-[1.75rem] border border-slate/15 bg-paper p-6 sm:p-8 lg:col-span-5"
          >
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-slate px-3 py-1 text-[0.7rem] font-bold uppercase tracking-wider text-ivory">
                <CalendarCheck2 size={14} className="text-bronze" aria-hidden />
                <span>{t.contact.bookingBannerBadge}</span>
              </span>
              <h3 className="t-h3 mt-4 text-slate">{t.contact.bookingBannerTitle}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {t.contact.bookingBannerCopy}
              </p>
            </div>
            <div className="mt-6">
              <Button
                asButton
                type="button"
                onClick={onOpenBooking}
                variant="primary"
                className="w-full sm:w-auto"
              >
                <CalendarCheck2 size={18} aria-hidden />
                <span>{t.contact.bookingBannerCta}</span>
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
