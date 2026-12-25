"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const GA_ID = process.env.NEXT_PUBLIC_GA_ID?.trim();

/** Fire a custom GA4 event safely (no-op if GA4 is not configured). */
export function trackEvent(
  eventName: string,
  params?: Record<string, string | number | boolean>
) {
  if (!GA_ID || typeof window === "undefined") return;
  window.gtag?.("event", eventName, params);
}

/**
 * Loads Google Analytics 4 (GA4) when NEXT_PUBLIC_GA_ID is configured,
 * tracks App Router route changes, and captures key business clicks
 * (WhatsApp enquiries, phone calls, Google Maps directions, booking clicks).
 */
export function Analytics() {
  const pathname = usePathname();
  const isFirstRender = useRef(true);

  // Track client-side route transitions (e.g. / -> /book)
  useEffect(() => {
    if (!GA_ID) return;
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    window.gtag?.("config", GA_ID, { page_path: pathname });
  }, [pathname]);

  // Global delegated click tracking for high-intent local business actions
  useEffect(() => {
    if (!GA_ID) return;
    const onClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement | null)?.closest("a");
      const href = anchor?.getAttribute("href") ?? "";
      if (!href) return;

      const eventType = href.startsWith("tel:")
        ? "call_click"
        : href.includes("wa.me")
          ? "whatsapp_click"
          : href.includes("google.com/maps")
            ? "directions_click"
            : href === "/book"
              ? "book_cta_click"
              : null;

      if (eventType) {
        window.gtag?.("event", eventType, {
          link_url: href,
          page_path: window.location.pathname,
          language: document.documentElement.lang || "en",
        });
      }
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  if (!GA_ID) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA_ID}',{anonymize_ip:true});`}
      </Script>
    </>
  );
}
