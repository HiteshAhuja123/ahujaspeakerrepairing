"use client";

import { Wordmark } from "@/components/Wordmark";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { useLanguage } from "@/i18n/LanguageContext";
import { business } from "@/config/business";
import { links } from "@/lib/links";

export function Footer() {
  const { t } = useLanguage();

  const navItems = [
    { label: t.nav.home, href: "#home" },
    { label: t.nav.about, href: "#about" },
    { label: t.nav.services, href: "#services" },
    { label: t.nav.hmAudio, href: "#hm-audio" },
    { label: t.nav.components, href: "#components" },
    { label: t.nav.contact, href: "#contact" },
  ];

  return (
    <footer className="overflow-hidden bg-obsidian pb-28 pt-16 text-ivory sm:pb-12 sm:pt-20">
      <div className="container-x grid gap-12 lg:grid-cols-12">
        {/* Brand column */}
        <div className="lg:col-span-5">
          <Wordmark tone="light" size="lg" showEst />
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-ivory/65">
            {t.footer.tagline}
          </p>
          <div className="mt-6">
            <LanguageSwitcher tone="dark" />
          </div>
        </div>

        {/* Links & Visit columns */}
        <nav
          aria-label="Footer"
          className="grid grid-cols-2 gap-8 lg:col-span-7 lg:grid-cols-3"
        >
          <div>
            <h3 className="t-eyebrow !text-bronze mb-4">{t.footer.exploreHeading}</h3>
            <ul className="space-y-2.5 text-sm font-semibold text-ivory/80">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a className="transition hover:text-white" href={item.href}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="t-eyebrow !text-bronze mb-4">{t.footer.offeringsHeading}</h3>
            <ul className="space-y-2.5 text-sm font-semibold text-ivory/80">
              {t.footer.offerings.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 lg:col-span-1">
            <h3 className="t-eyebrow !text-bronze mb-4">{t.footer.visitHeading}</h3>
            <address className="space-y-2.5 text-sm font-semibold not-italic text-ivory/80">
              <p>
                {business.address.line1},<br />
                {business.address.line2},<br />
                {business.address.city} – {business.address.postalCode}
              </p>
              <p>
                <a className="transition hover:text-white" href={links.call}>
                  {business.phone.display}
                </a>
              </p>
              <p>
                {t.contact.openTime}
                <br />
                {t.contact.closedDay}: {t.contact.closedLabel}
              </p>
            </address>
          </div>
        </nav>
      </div>

      <div className="container-x mt-14 flex flex-col justify-between gap-2 border-t border-ivory/10 pt-6 text-xs text-ivory/50 sm:flex-row">
        <p>
          © {new Date().getFullYear()} {business.name}. {t.footer.rights}
        </p>
        <p>{t.footer.locationStamp}</p>
      </div>
    </footer>
  );
}
