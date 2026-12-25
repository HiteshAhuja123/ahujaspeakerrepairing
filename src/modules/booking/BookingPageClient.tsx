"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  Camera,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  MessageCircle,
  Minus,
  Phone,
  Plus,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { Wordmark } from "@/components/Wordmark";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { Button } from "@/components/Button";
import { useLanguage } from "@/i18n/LanguageContext";
import { business } from "@/config/business";
import { links } from "@/lib/links";
import { trackEvent } from "@/components/Analytics";
import type { Locale } from "@/i18n/types";

const SPEAKER_SIZES = ['6"', '8"', '10"', '12"', '15"', '18"', '21"', "Other"] as const;

interface QuickDay {
  iso: string;
  weekdayShort: string;
  dayNum: string;
  monthShort: string;
  isMonday: boolean;
}

interface SubmittedBooking {
  reference: string;
  serviceLabel: string;
  speakerSize: string;
  quantity: number;
  problem: string;
  dateFormatted: string;
  timeLabel: string;
  customerName: string;
  customerPhone: string;
  whatsappText: string;
  whatsappUrl: string;
}

function toIsoDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function isMondayIso(iso: string): boolean {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return false;
  return new Date(y, m - 1, d).getDay() === 1;
}

function formatDateReadable(iso: string, locale: Locale): string {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  const date = new Date(y, m - 1, d);
  const intlLocale = locale === "hi" ? "hi-IN" : locale === "mr" ? "mr-IN" : "en-IN";
  return new Intl.DateTimeFormat(intlLocale, {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

function getNextOpenIsoDate(): string {
  const date = new Date();
  // If past 7:00 PM local time, default to tomorrow
  if (date.getHours() >= 19) {
    date.setDate(date.getDate() + 1);
  }
  while (date.getDay() === 1) {
    date.setDate(date.getDate() + 1);
  }
  return toIsoDate(date);
}

function generateBookingReference(): string {
  const now = new Date();
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const dd = String(now.getDate()).padStart(2, "0");
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `AHJ-${mm}${dd}-${rand}`;
}

function normalizePhone(input: string): string {
  const digits = input.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) return digits.slice(2);
  if (digits.length === 11 && digits.startsWith("0")) return digits.slice(1);
  return digits;
}

export function BookingPageClient() {
  const { t, locale } = useLanguage();

  const [serviceId, setServiceId] = useState<string>("repair");
  const [selectedSize, setSelectedSize] = useState<string>('15"');
  const [customSize, setCustomSize] = useState<string>("");
  const [quantity, setQuantity] = useState<number>(1);
  const [problem, setProblem] = useState<string>("");
  const [selectedDate, setSelectedDate] = useState<string>(() => getNextOpenIsoDate());
  const [timeWindowId, setTimeWindowId] = useState<string>("12-14");
  const [customerName, setCustomerName] = useState<string>("");
  const [customerPhone, setCustomerPhone] = useState<string>("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<SubmittedBooking | null>(null);
  const [copied, setCopied] = useState(false);

  const todayIso = useMemo(() => toIsoDate(new Date()), []);

  const quickDays = useMemo<QuickDay[]>(() => {
    const intlLocale = locale === "hi" ? "hi-IN" : locale === "mr" ? "mr-IN" : "en-IN";
    const list: QuickDay[] = [];
    const base = new Date();
    for (let i = 0; i < 10; i++) {
      const d = new Date(base);
      d.setDate(base.getDate() + i);
      list.push({
        iso: toIsoDate(d),
        weekdayShort: new Intl.DateTimeFormat(intlLocale, { weekday: "short" }).format(d),
        dayNum: String(d.getDate()),
        monthShort: new Intl.DateTimeFormat(intlLocale, { month: "short" }).format(d),
        isMonday: d.getDay() === 1,
      });
    }
    return list;
  }, [locale]);

  const handleQuickIssueToggle = (issue: string) => {
    setProblem((prev) => {
      const trimmed = prev.trim();
      if (!trimmed) return issue;
      if (trimmed.includes(issue)) return trimmed;
      return `${trimmed}, ${issue}`;
    });
  };

  const handleDateChange = (iso: string) => {
    setSelectedDate(iso);
    if (isMondayIso(iso)) {
      setErrorMessage(t.booking.messages.mondayClosedError);
    } else {
      setErrorMessage(null);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const nameClean = customerName.trim();
    const phoneDigits = normalizePhone(customerPhone);
    const problemClean = problem.trim();
    const effectiveSize =
      selectedSize === "Other" ? customSize.trim() : selectedSize;

    if (!nameClean || !effectiveSize || !selectedDate || !timeWindowId) {
      setErrorMessage(t.booking.messages.requiredFieldError);
      return;
    }

    if (isMondayIso(selectedDate)) {
      setErrorMessage(t.booking.messages.mondayClosedError);
      return;
    }

    if (!/^[6-9]\d{9}$/.test(phoneDigits)) {
      setErrorMessage(t.booking.messages.invalidPhoneError);
      return;
    }

    const serviceObj =
      t.booking.services.find((s) => s.id === serviceId) ?? t.booking.services[0];
    const timeObj =
      t.booking.timeWindows.find((w) => w.id === timeWindowId) ?? t.booking.timeWindows[0];
    const dateReadable = formatDateReadable(selectedDate, locale);
    const reference = generateBookingReference();

    const formattedPhone = `+91 ${phoneDigits.slice(0, 5)} ${phoneDigits.slice(5)}`;
    const issueLine =
      problemClean ||
      (locale === "hi"
        ? "दुकान पर जाँच करवानी है"
        : locale === "mr"
          ? "दुकानात तपासणी करायची आहे"
          : "To be checked at shop");

    // Structured, easy-to-read WhatsApp message for Dad (P. D. Ahuja)
    const lines =
      locale === "hi"
        ? [
            `*नई स्पीकर रिपेयर बुकिंग — AHUJA SPEAKERS*`,
            `बुकिंग नंबर: *${reference}*`,
            ``,
            `ग्राहक: ${nameClean}`,
            `मोबाइल: ${formattedPhone}`,
            `सेवा: ${serviceObj.label}`,
            `स्पीकर साइज: ${effectiveSize}`,
            `संख्या: ${quantity}`,
            `समस्या: ${issueLine}`,
            `तारीख: ${dateReadable}`,
            `समय: ${timeObj.label}`,
            ``,
            `कृपया यह अपॉइंटमेंट कन्फर्म करें। मैं स्पीकर की फोटो यहीं भेज रहा हूँ।`,
          ]
        : locale === "mr"
          ? [
              `*नवीन स्पीकर रिपेअर बुकिंग — AHUJA SPEAKERS*`,
              `बुकिंग क्रमांक: *${reference}*`,
              ``,
              `ग्राहक: ${nameClean}`,
              `मोबाईल: ${formattedPhone}`,
              `सेवा: ${serviceObj.label}`,
              `स्पीकर साईज: ${effectiveSize}`,
              `संख्या: ${quantity}`,
              `समस्या: ${issueLine}`,
              `तारीख: ${dateReadable}`,
              `वेळ: ${timeObj.label}`,
              ``,
              `कृपया हे अपॉइंटमेंट कन्फर्म करा. मी स्पीकरचे फोटो येथेच पाठवत आहे.`,
            ]
          : [
              `*NEW SPEAKER REPAIR BOOKING — AHUJA SPEAKERS*`,
              `Booking Ref: *${reference}*`,
              ``,
              `Customer: ${nameClean}`,
              `Phone: ${formattedPhone}`,
              `Service: ${serviceObj.label}`,
              `Speaker Size: ${effectiveSize}`,
              `Quantity: ${quantity}`,
              `Problem: ${issueLine}`,
              `Preferred Date: ${dateReadable}`,
              `Preferred Time: ${timeObj.label}`,
              ``,
              `Please confirm this appointment. I will share speaker photos in this chat.`,
            ];

    const whatsappText = lines.join("\n");
    const whatsappUrl = links.whatsapp(whatsappText);

    setSubmitted({
      reference,
      serviceLabel: serviceObj.label,
      speakerSize: effectiveSize,
      quantity,
      problem: issueLine,
      dateFormatted: dateReadable,
      timeLabel: timeObj.label,
      customerName: nameClean,
      customerPhone: formattedPhone,
      whatsappText,
      whatsappUrl,
    });

    // Track conversion event (non-PII metadata only)
    trackEvent("booking_request_created", {
      service: serviceId,
      speaker_size: effectiveSize,
      quantity,
      language: locale,
    });

    // Open WhatsApp directly to Dad's number (9890812880)
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCopy = async () => {
    if (!submitted) return;
    try {
      await navigator.clipboard.writeText(submitted.whatsappText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Ignore clipboard failures on older browsers
    }
  };

  const resetForm = () => {
    setSubmitted(null);
    setProblem("");
    setErrorMessage(null);
  };

  return (
    <div className="min-h-[100svh] bg-ivory text-ink">
      {/* Sticky Dark Header */}
      <header className="sticky top-0 z-40 border-b border-ivory/10 bg-obsidian/95 text-ivory backdrop-blur-md">
        <div className="container-x flex h-[4.25rem] items-center justify-between gap-3 sm:h-[4.5rem]">
          <Link href="/" aria-label="AHUJA SPEAKERS — Home" className="shrink-0">
            <Wordmark tone="light" size="sm" />
          </Link>

          <div className="flex items-center gap-2 sm:gap-3">
            <LanguageSwitcher responsiveCompact />
            <Link
              href="/"
              className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-ivory/20 px-3.5 text-xs font-bold text-ivory transition hover:border-ivory/50 hover:bg-ivory/10 sm:text-sm"
            >
              <ArrowLeft size={15} aria-hidden />
              <span className="hidden sm:inline">{t.booking.backToHome}</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Dark Top Hero Strip */}
      <section className="bg-obsidian pb-12 pt-10 text-ivory sm:pb-14 sm:pt-12">
        <div className="container-x max-w-3xl">
          <p className="t-eyebrow !text-bronze">{t.booking.pageEyebrow}</p>
          <h1 className="t-h2 mt-3 text-ivory">{t.booking.pageTitle}</h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ivory/75 sm:text-base">
            {t.booking.pageSubtitle}
          </p>
        </div>
      </section>

      {/* Main Content */}
      <main className="container-x max-w-3xl py-8 pb-20 sm:py-12">
        {submitted ? (
          /* ───────── Confirmation & Direct Send Screen ───────── */
          <div className="overflow-hidden rounded-[1.75rem] border border-slate/12 bg-white shadow-sm">
            <div className="bg-slate p-6 text-ivory sm:p-8">
              <div className="flex items-center gap-3">
                <span className="grid size-11 place-items-center rounded-full bg-bronze text-obsidian">
                  <CheckCircle2 size={24} aria-hidden />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-bronze">
                    {t.booking.messages.referenceLabel}: {submitted.reference}
                  </p>
                  <h2 className="t-h3 mt-0.5 text-ivory">{t.booking.summaryHeading}</h2>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-ivory/80">
                {t.booking.messages.manualApprovalNote}
              </p>
            </div>

            <div className="p-6 sm:p-8">
              <dl className="divide-y divide-slate/10 text-sm">
                <div className="flex justify-between gap-4 py-3">
                  <dt className="font-semibold text-muted">{t.booking.fields.customerName}</dt>
                  <dd className="text-right font-bold text-slate">{submitted.customerName}</dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="font-semibold text-muted">{t.booking.fields.mobileNumber}</dt>
                  <dd className="text-right font-bold text-slate">{submitted.customerPhone}</dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="font-semibold text-muted">{t.booking.fields.serviceType}</dt>
                  <dd className="text-right font-bold text-slate">{submitted.serviceLabel}</dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="font-semibold text-muted">{t.booking.fields.speakerSize}</dt>
                  <dd className="text-right font-bold text-slate">
                    {submitted.speakerSize} × {submitted.quantity}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="font-semibold text-muted">{t.booking.fields.preferredDate}</dt>
                  <dd className="text-right font-bold text-slate">{submitted.dateFormatted}</dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="font-semibold text-muted">{t.booking.fields.preferredTime}</dt>
                  <dd className="text-right font-bold text-slate">{submitted.timeLabel}</dd>
                </div>
                <div className="py-3">
                  <dt className="font-semibold text-muted">
                    {t.booking.fields.problemDescription}
                  </dt>
                  <dd className="mt-1 font-medium text-slate">{submitted.problem}</dd>
                </div>
              </dl>

              <div className="mt-5 flex items-start gap-3 rounded-2xl border border-bronze/30 bg-ivory p-4 text-xs leading-relaxed text-slate">
                <Camera size={18} className="mt-0.5 shrink-0 text-bronze-deep" aria-hidden />
                <p>{t.booking.photoWhatsappTip}</p>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <Button
                  href={submitted.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="bronze"
                  className="w-full"
                >
                  <MessageCircle size={18} aria-hidden />
                  <span>{t.booking.openWhatsappAgain}</span>
                </Button>
                <Button
                  asButton
                  type="button"
                  onClick={handleCopy}
                  variant="secondary"
                  className="w-full"
                >
                  {copied ? <Check size={18} aria-hidden /> : <Copy size={18} aria-hidden />}
                  <span>{copied ? t.booking.copiedMessage : t.booking.copyMessage}</span>
                </Button>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate/10 pt-5 text-sm">
                <a
                  href={links.call}
                  className="inline-flex items-center gap-2 font-bold text-slate underline-offset-4 hover:underline"
                >
                  <Phone size={16} className="text-bronze-deep" aria-hidden />
                  <span>{t.booking.fallbackCallCta}</span>
                </a>
                <button
                  type="button"
                  onClick={resetForm}
                  className="cursor-pointer font-bold text-bronze-deep underline-offset-4 hover:underline"
                >
                  {t.booking.bookAnother}
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* ───────── Mobile-First Booking Form ───────── */
          <form onSubmit={handleSubmit} noValidate className="space-y-6">
            {/* Step 1: Repair Service */}
            <section className="rounded-[1.5rem] border border-slate/12 bg-white p-5 sm:p-7">
              <div className="mb-4 flex items-center gap-2.5">
                <span className="font-display text-xs font-extrabold tracking-widest text-bronze-deep">
                  01
                </span>
                <h2 className="font-display text-lg font-bold text-slate">
                  {t.booking.fields.serviceType}
                </h2>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {t.booking.services.map((svc) => {
                  const active = serviceId === svc.id;
                  return (
                    <button
                      key={svc.id}
                      type="button"
                      onClick={() => setServiceId(svc.id)}
                      aria-pressed={active}
                      className={`flex cursor-pointer flex-col items-start rounded-2xl border p-4 text-left transition-all ${
                        active
                          ? "border-slate bg-slate text-ivory shadow-xs"
                          : "border-slate/15 bg-ivory/70 text-slate hover:border-slate/40"
                      }`}
                    >
                      <span className="flex w-full items-center justify-between gap-2 font-display text-sm font-bold sm:text-base">
                        <span>{svc.label}</span>
                        <Wrench
                          size={16}
                          className={active ? "text-bronze" : "text-bronze-deep"}
                          aria-hidden
                        />
                      </span>
                      <span
                        className={`mt-1 text-xs leading-relaxed ${
                          active ? "text-ivory/75" : "text-muted"
                        }`}
                      >
                        {svc.hint}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Step 2: Speaker Size & Quantity */}
            <section className="rounded-[1.5rem] border border-slate/12 bg-white p-5 sm:p-7">
              <div className="mb-4 flex items-center gap-2.5">
                <span className="font-display text-xs font-extrabold tracking-widest text-bronze-deep">
                  02
                </span>
                <h2 className="font-display text-lg font-bold text-slate">
                  {t.booking.fields.speakerSize}
                </h2>
              </div>

              <div className="flex flex-wrap gap-2">
                {SPEAKER_SIZES.map((size) => {
                  const active = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      aria-pressed={active}
                      className={`min-h-11 min-w-[3.4rem] cursor-pointer rounded-full px-4 text-sm font-bold transition ${
                        active
                          ? "bg-slate text-ivory"
                          : "border border-slate/20 bg-ivory text-slate hover:border-slate"
                      }`}
                    >
                      {size === "Other" ? t.booking.otherSizeLabel : size}
                    </button>
                  );
                })}
              </div>

              {selectedSize === "Other" && (
                <div className="mt-4">
                  <label htmlFor="custom-size" className="sr-only">
                    {t.booking.fields.speakerSizeOther}
                  </label>
                  <input
                    id="custom-size"
                    type="text"
                    value={customSize}
                    onChange={(e) => setCustomSize(e.target.value)}
                    placeholder={t.booking.fields.speakerSizeOther}
                    className="min-h-12 w-full rounded-xl border border-slate/25 bg-ivory px-4 text-sm font-semibold text-ink focus:border-slate focus:outline-none"
                  />
                </div>
              )}

              {/* Quantity stepper */}
              <div className="mt-6 border-t border-slate/10 pt-5">
                <label className="block text-xs font-bold uppercase tracking-wider text-muted">
                  {t.booking.fields.quantity}
                </label>
                <div className="mt-2.5 inline-flex items-center gap-3 rounded-full border border-slate/20 bg-ivory p-1.5">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="grid size-10 cursor-pointer place-items-center rounded-full bg-white text-slate shadow-2xs transition hover:bg-slate hover:text-ivory"
                  >
                    <Minus size={18} />
                  </button>
                  <span className="min-w-10 text-center font-display text-lg font-extrabold text-slate">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQuantity((q) => Math.min(50, q + 1))}
                    className="grid size-10 cursor-pointer place-items-center rounded-full bg-white text-slate shadow-2xs transition hover:bg-slate hover:text-ivory"
                  >
                    <Plus size={18} />
                  </button>
                </div>
              </div>
            </section>

            {/* Step 3: Problem Description & Photo Guidance */}
            <section className="rounded-[1.5rem] border border-slate/12 bg-white p-5 sm:p-7">
              <div className="mb-4 flex items-center gap-2.5">
                <span className="font-display text-xs font-extrabold tracking-widest text-bronze-deep">
                  03
                </span>
                <h2 className="font-display text-lg font-bold text-slate">
                  {t.booking.fields.problemDescription}
                </h2>
              </div>

              <div className="mb-3 flex flex-wrap gap-2">
                {t.booking.quickIssues.map((issue) => (
                  <button
                    key={issue}
                    type="button"
                    onClick={() => handleQuickIssueToggle(issue)}
                    className="min-h-9 cursor-pointer rounded-full border border-slate/15 bg-paper/70 px-3.5 text-xs font-semibold text-slate transition hover:border-slate hover:bg-slate hover:text-ivory"
                  >
                    + {issue}
                  </button>
                ))}
              </div>

              <textarea
                rows={3}
                value={problem}
                onChange={(e) => setProblem(e.target.value)}
                placeholder={t.booking.problemPlaceholder}
                className="w-full rounded-2xl border border-slate/20 bg-ivory p-4 text-sm leading-relaxed text-ink focus:border-slate focus:outline-none"
              />

              {/* Photo Guidance Box (EN / HI / MR) */}
              <div className="mt-4 flex items-start gap-3 rounded-2xl border border-bronze/30 bg-ivory p-4">
                <Camera size={20} className="mt-0.5 shrink-0 text-bronze-deep" aria-hidden />
                <div className="space-y-1 text-xs leading-relaxed">
                  <p className="font-bold text-slate">{t.booking.fields.uploadGuidance}</p>
                  <p className="text-muted">{t.booking.photoWhatsappTip}</p>
                </div>
              </div>
            </section>

            {/* Step 4: Preferred Date & Time (Monday Blocked) */}
            <section className="rounded-[1.5rem] border border-slate/12 bg-white p-5 sm:p-7">
              <div className="mb-4 flex items-center gap-2.5">
                <span className="font-display text-xs font-extrabold tracking-widest text-bronze-deep">
                  04
                </span>
                <h2 className="font-display text-lg font-bold text-slate">
                  {t.booking.fields.preferredDate} &amp; {t.booking.fields.preferredTime}
                </h2>
              </div>

              {/* 10-day quick-tap date strip (Mondays visibly closed) */}
              <div className="grid grid-cols-5 gap-2 sm:grid-cols-5">
                {quickDays.map((day) => {
                  const active = selectedDate === day.iso && !day.isMonday;
                  return (
                    <button
                      key={day.iso}
                      type="button"
                      disabled={day.isMonday}
                      onClick={() => handleDateChange(day.iso)}
                      aria-pressed={active}
                      className={`flex min-h-[4.5rem] flex-col items-center justify-center rounded-2xl border p-2 text-center transition ${
                        day.isMonday
                          ? "cursor-not-allowed border-slate/10 bg-paper/60 text-muted/60"
                          : active
                            ? "cursor-pointer border-slate bg-slate text-ivory"
                            : "cursor-pointer border-slate/15 bg-ivory text-slate hover:border-slate"
                      }`}
                    >
                      <span className="text-[0.68rem] font-bold uppercase tracking-wide opacity-80">
                        {day.weekdayShort}
                      </span>
                      <span className="font-display text-lg font-extrabold leading-tight">
                        {day.dayNum}
                      </span>
                      <span className="text-[0.64rem] font-bold">
                        {day.isMonday ? t.booking.mondayBadge : day.monthShort}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Custom date picker fallback */}
              <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <label
                  htmlFor="booking-date"
                  className="inline-flex items-center gap-2 text-xs font-bold text-muted"
                >
                  <Calendar size={15} className="text-bronze-deep" aria-hidden />
                  <span>{t.booking.orPickDate}</span>
                </label>
                <input
                  id="booking-date"
                  type="date"
                  min={todayIso}
                  value={selectedDate}
                  onChange={(e) => handleDateChange(e.target.value)}
                  className="min-h-11 rounded-xl border border-slate/20 bg-ivory px-3.5 text-sm font-bold text-slate focus:border-slate focus:outline-none"
                />
              </div>

              {/* Preferred Time Window (10 AM - 8 PM) */}
              <div className="mt-6 border-t border-slate/10 pt-5">
                <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted">
                  <Clock size={15} className="text-bronze-deep" aria-hidden />
                  <span>{t.booking.fields.preferredTime}</span>
                </p>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {t.booking.timeWindows.map((win) => {
                    const active = timeWindowId === win.id;
                    return (
                      <button
                        key={win.id}
                        type="button"
                        onClick={() => setTimeWindowId(win.id)}
                        aria-pressed={active}
                        className={`min-h-12 cursor-pointer rounded-xl border px-4 text-sm font-bold transition ${
                          active
                            ? "border-slate bg-slate text-ivory"
                            : "border-slate/15 bg-ivory text-slate hover:border-slate"
                        }`}
                      >
                        {win.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* Step 5: Customer Name & Phone */}
            <section className="rounded-[1.5rem] border border-slate/12 bg-white p-5 sm:p-7">
              <div className="mb-4 flex items-center gap-2.5">
                <span className="font-display text-xs font-extrabold tracking-widest text-bronze-deep">
                  05
                </span>
                <h2 className="font-display text-lg font-bold text-slate">
                  {t.booking.fields.customerName} &amp; {t.booking.fields.mobileNumber}
                </h2>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="customer-name"
                    className="block text-xs font-bold uppercase tracking-wider text-muted"
                  >
                    {t.booking.fields.customerName} *
                  </label>
                  <input
                    id="customer-name"
                    type="text"
                    required
                    autoComplete="name"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder={t.booking.namePlaceholder}
                    className="mt-2 min-h-12 w-full rounded-xl border border-slate/20 bg-ivory px-4 text-sm font-semibold text-ink focus:border-slate focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="customer-phone"
                    className="block text-xs font-bold uppercase tracking-wider text-muted"
                  >
                    {t.booking.fields.mobileNumber} *
                  </label>
                  <input
                    id="customer-phone"
                    type="tel"
                    inputMode="numeric"
                    required
                    autoComplete="tel"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder={t.booking.phonePlaceholder}
                    className="mt-2 min-h-12 w-full rounded-xl border border-slate/20 bg-ivory px-4 text-sm font-semibold text-ink focus:border-slate focus:outline-none"
                  />
                </div>
              </div>
            </section>

            {/* Inline Validation Error */}
            {errorMessage && (
              <div
                role="alert"
                className="rounded-2xl border border-red-300 bg-red-50 px-4 py-3.5 text-sm font-bold text-red-900"
              >
                {errorMessage}
              </div>
            )}

            {/* Manual Approval Note + Submit CTA */}
            <div className="rounded-[1.5rem] border border-slate/12 bg-paper/75 p-5 sm:p-6">
              <p className="flex items-start gap-2.5 text-xs leading-relaxed text-slate">
                <ShieldCheck size={17} className="mt-0.5 shrink-0 text-bronze-deep" aria-hidden />
                <span>{t.booking.phase1Notice}</span>
              </p>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <Button asButton type="submit" variant="primary" className="min-h-14 w-full text-base">
                  <MessageCircle size={19} aria-hidden />
                  <span>{t.booking.fallbackWhatsappCta}</span>
                </Button>
                <Button href={links.call} variant="secondary" className="min-h-14 w-full text-base">
                  <Phone size={18} aria-hidden />
                  <span>{t.booking.fallbackCallCta}</span>
                </Button>
              </div>
            </div>
          </form>
        )}

        {/* Shop Address Stamp */}
        <footer className="mt-10 border-t border-slate/12 pt-6 text-center text-xs leading-relaxed text-muted">
          <p className="font-bold text-slate">
            {business.name} · {business.owner}
          </p>
          <p className="mt-1">{business.address.full}</p>
          <p className="mt-1">
            {t.contact.openDays}: {t.contact.openTime} · {t.contact.weeklyHolidayNote}
          </p>
        </footer>
      </main>
    </div>
  );
}
