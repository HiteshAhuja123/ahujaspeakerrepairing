"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
  }
}

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID?.trim() || "GTM-KLZ8DFWZ";
const GA_ID = process.env.NEXT_PUBLIC_GA_ID?.trim();

/** Push a custom analytics event to both GTM dataLayer and gtag safely. */
export function trackEvent(
  eventName: string,
  params?: Record<string, string | number | boolean>
) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: eventName, ...params });
  window.gtag?.("event", eventName, params);
}

/**
 * Loads Google Tag Manager (`GTM-KLZ8DFWZ`) — plus optional direct GA4 if
 * NEXT_PUBLIC_GA_ID is provided — tracks App Router route changes, and captures
 * key local business actions (WhatsApp, Call, Directions, Booking).
 */
export function Analytics() {
  const pathname = usePathname();
  const isFirstRender = useRef(true);

  // Track client-side route transitions (e.g. / -> /book)
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: "page_view", page_path: pathname });
    if (GA_ID) {
      window.gtag?.("config", GA_ID, { page_path: pathname });
    }
  }, [pathname]);

  // Global delegated click tracking for high-intent local business actions
  useEffect(() => {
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
        trackEvent(eventType, {
          link_url: href,
          page_path: window.location.pathname,
          language: document.documentElement.lang || "en",
        });
      }
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <>
      {GTM_ID && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`}
            strategy="afterInteractive"
          />
          <Script id="gtm-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());${GA_ID ? `gtag('config','${GA_ID}',{anonymize_ip:true});` : ""}`}
          </Script>
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
            />
          </noscript>
        </>
      )}

      {!GTM_ID && GA_ID && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA_ID}',{anonymize_ip:true});`}
          </Script>
        </>
      )}
    </>
  );
}
