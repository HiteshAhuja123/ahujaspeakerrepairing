"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X, Camera, CalendarClock, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import { links } from "@/lib/links";
import { Button } from "@/components/Button";

const COMMON_SIZES = ['8"', '10"', '12"', '15"', '18"', '21"', "Other"] as const;

export function BookingPreviewModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { t, locale } = useLanguage();
  const [selectedSize, setSelectedSize] = useState<string>('15"');
  const [customSize, setCustomSize] = useState<string>("");
  const [quantity, setQuantity] = useState<string>("1");

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  const effectiveSize =
    selectedSize === "Other"
      ? customSize.trim() || (locale === "en" ? "Other size" : locale === "hi" ? "अन्य साइज" : "इतर साईज")
      : selectedSize;

  const buildWhatsappBookingMessage = () => {
    if (locale === "hi") {
      return `नमस्ते AHUJA SPEAKERS, मुझे स्पीकर रिपेयर / रीकोनिंग के लिए अपॉइंटमेंट चाहिए। स्पीकर साइज: ${effectiveSize}, संख्या: ${quantity}। मैं स्पीकर की फोटो भी भेज रहा हूँ।`;
    }
    if (locale === "mr") {
      return `नमस्कार AHUJA SPEAKERS, मला स्पीकर रिपेअर / रिकोनिंगसाठी अपॉइंटमेंट हवे आहे. स्पीकर साईज: ${effectiveSize}, संख्या: ${quantity}. मी स्पीकरचे फोटोही पाठवत आहे.`;
    }
    return `Hello AHUJA SPEAKERS, I would like to book a DJ speaker repair / reconing. Speaker size: ${effectiveSize}, Quantity: ${quantity}. I will share speaker photos here.`;
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-preview-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-obsidian/80 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-h-[92svh] w-full max-w-xl overflow-y-auto rounded-t-[1.75rem] bg-ivory p-6 text-ink shadow-2xl sm:rounded-[1.75rem] sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="t-eyebrow">{t.booking.modalBadge}</p>
                <h2 id="booking-preview-title" className="t-h3 mt-2 text-slate">
                  {t.booking.modalTitle}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={t.booking.closeLabel}
                className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-full border border-slate/15 text-slate transition hover:bg-slate hover:text-ivory"
              >
                <X size={20} />
              </button>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-muted">
              {t.booking.modalSubtitle}
            </p>

            {/* Quick WhatsApp Request Builder (works immediately in Phase 1) */}
            <div className="mt-6 rounded-2xl border border-slate/12 bg-white p-4 sm:p-5">
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate">
                    {t.booking.fields.speakerSize}
                  </label>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {COMMON_SIZES.map((size) => {
                      const active = selectedSize === size;
                      return (
                        <button
                          key={size}
                          type="button"
                          onClick={() => setSelectedSize(size)}
                          className={`min-h-10 cursor-pointer rounded-full px-3.5 text-sm font-bold transition ${
                            active
                              ? "bg-slate text-ivory"
                              : "border border-slate/20 bg-ivory text-slate hover:border-slate"
                          }`}
                        >
                          {size === "Other"
                            ? locale === "hi"
                              ? "अन्य"
                              : locale === "mr"
                                ? "इतर"
                                : "Other"
                            : size}
                        </button>
                      );
                    })}
                  </div>
                  {selectedSize === "Other" && (
                    <input
                      type="text"
                      value={customSize}
                      onChange={(e) => setCustomSize(e.target.value)}
                      placeholder={t.booking.fields.speakerSizeOther}
                      className="mt-3 min-h-11 w-full rounded-xl border border-slate/20 bg-ivory px-3.5 text-sm font-medium text-ink focus:border-slate focus:outline-none"
                    />
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-qty"
                    className="block text-xs font-bold uppercase tracking-wider text-slate"
                  >
                    {t.booking.fields.quantity}
                  </label>
                  <input
                    id="booking-qty"
                    type="number"
                    min={1}
                    max={50}
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value || "1")}
                    className="mt-2 min-h-11 w-28 rounded-xl border border-slate/20 bg-ivory px-3.5 text-sm font-bold text-ink focus:border-slate focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4 flex items-start gap-3 rounded-xl bg-paper/80 p-3.5 text-xs leading-relaxed text-slate">
                <Camera size={18} className="mt-0.5 shrink-0 text-bronze-deep" aria-hidden />
                <p>{t.booking.fields.uploadGuidance}</p>
              </div>
            </div>

            {/* Phase 2 manual confirmation & Monday notice */}
            <div className="mt-4 space-y-2 rounded-2xl border border-slate/10 bg-paper/60 p-4 text-xs leading-relaxed text-muted">
              <p className="flex items-start gap-2.5">
                <ShieldCheck size={16} className="mt-0.5 shrink-0 text-bronze-deep" aria-hidden />
                <span>{t.booking.phase1Notice}</span>
              </p>
              <p className="flex items-start gap-2.5">
                <CalendarClock size={16} className="mt-0.5 shrink-0 text-bronze-deep" aria-hidden />
                <span>{t.booking.messages.manualApprovalNote}</span>
              </p>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <Button
                href={links.whatsapp(buildWhatsappBookingMessage())}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                className="w-full"
              >
                <MessageCircle size={18} aria-hidden />
                <span>{t.booking.fallbackWhatsappCta}</span>
              </Button>
              <Button href={links.call} variant="secondary" className="w-full">
                <Phone size={18} aria-hidden />
                <span>{t.booking.fallbackCallCta}</span>
              </Button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
