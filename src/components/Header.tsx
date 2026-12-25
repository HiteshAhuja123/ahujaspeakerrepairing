"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X, Phone, MessageCircle } from "lucide-react";
import { Wordmark } from "@/components/Wordmark";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { useLanguage } from "@/i18n/LanguageContext";
import { links } from "@/lib/links";
import { business } from "@/config/business";

export function Header() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navItems = [
    { label: t.nav.home, href: "#home" },
    { label: t.nav.about, href: "#about" },
    { label: t.nav.services, href: "#services" },
    { label: t.nav.hmAudio, href: "#hm-audio" },
    { label: t.nav.components, href: "#components" },
    { label: t.nav.contact, href: "#contact" },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled || open
            ? "border-b border-ivory/10 bg-obsidian/95 backdrop-blur-md"
            : "bg-obsidian/75 backdrop-blur-sm"
        }`}
      >
        <div className="container-x flex h-[4.25rem] items-center justify-between gap-3 sm:h-[4.5rem]">
          <a
            href="#home"
            aria-label="AHUJA SPEAKERS — Home"
            onClick={() => setOpen(false)}
            className="shrink-0"
          >
            <Wordmark tone="light" size="sm" />
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-6 xl:gap-8 lg:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative whitespace-nowrap text-sm font-semibold text-ivory/85 transition-colors hover:text-ivory after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-bronze after:transition-all hover:after:w-full"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Always visible single responsive language selector */}
            <LanguageSwitcher responsiveCompact />

            <a
              href={links.whatsapp(t.whatsappMessages.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden h-10 items-center gap-2 rounded-full bg-ivory px-4 text-sm font-bold text-obsidian transition hover:bg-white sm:inline-flex"
            >
              <MessageCircle size={16} aria-hidden />
              <span>{t.nav.whatsappCta}</span>
            </a>

            <button
              type="button"
              aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
              className="grid size-11 cursor-pointer place-items-center rounded-full text-ivory lg:hidden"
            >
              {open ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col bg-obsidian px-6 pb-8 pt-24 text-ivory lg:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-1 flex-col justify-center gap-1">
              {navItems.map((item, i) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.04, duration: 0.45 }}
                  className="flex items-baseline gap-4 border-b border-ivory/10 py-3.5 font-display text-2xl font-bold tracking-tight text-ivory"
                >
                  <span className="text-xs font-bold text-bronze">0{i + 1}</span>
                  <span>{item.label}</span>
                </motion.a>
              ))}
            </nav>

            <div className="mb-4 flex justify-center">
              <LanguageSwitcher />
            </div>

            <div className="grid gap-3">
              <a
                href={links.call}
                className="flex min-h-13 items-center justify-center gap-2 rounded-full bg-bronze font-bold text-obsidian"
              >
                <Phone size={18} aria-hidden />
                <span>
                  {t.nav.callCta} {business.phone.display}
                </span>
              </a>
              <a
                href={links.whatsapp(t.whatsappMessages.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-13 items-center justify-center gap-2 rounded-full border border-ivory/25 font-bold text-ivory"
              >
                <MessageCircle size={18} aria-hidden />
                <span>{t.hero.ctaWhatsapp}</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/** Thumb-reach persistent mobile bar. Footer reserves bottom clearance. */
export function MobileActionBar() {
  const { t } = useLanguage();
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-ivory/10 bg-obsidian/95 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-2.5 backdrop-blur-md sm:hidden">
      <div className="grid grid-cols-2 gap-2.5">
        <a
          href={links.call}
          className="flex min-h-12 items-center justify-center gap-2 rounded-full border border-ivory/25 text-[0.92rem] font-bold text-ivory"
        >
          <Phone size={17} aria-hidden />
          <span>{t.nav.callCta}</span>
        </a>
        <a
          href={links.whatsapp(t.whatsappMessages.repair)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-bronze text-[0.92rem] font-bold text-obsidian"
        >
          <MessageCircle size={17} aria-hidden />
          <span>{t.nav.whatsappCta}</span>
        </a>
      </div>
    </div>
  );
}
