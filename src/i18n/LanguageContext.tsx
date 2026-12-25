"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { en } from "./en";
import { hi } from "./hi";
import { mr } from "./mr";
import type { Locale, TranslationDictionary } from "./types";
import { trackEvent } from "@/components/Analytics";

const STORAGE_KEY = "ahuja_speakers_lang";
const COOKIE_KEY = "ahuja_speakers_lang";

const dictionaries: Record<Locale, TranslationDictionary> = { en, hi, mr };

interface LanguageContextValue {
  locale: Locale;
  setLocale: (next: Locale) => void;
  t: TranslationDictionary;
}

const LanguageContext = createContext<LanguageContextValue>({
  locale: "en",
  setLocale: () => {},
  t: en,
});

function isValidLocale(val: string | null | undefined): val is Locale {
  return val === "en" || val === "hi" || val === "mr";
}

function readPersistedLocale(): Locale {
  if (typeof window === "undefined") return "en";
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (isValidLocale(stored)) return stored;
    const match = document.cookie.match(new RegExp(`(?:^|; )${COOKIE_KEY}=([^;]*)`));
    const fromCookie = match ? decodeURIComponent(match[1]) : null;
    if (isValidLocale(fromCookie)) return fromCookie;
  } catch {
    // Ignore storage errors in restricted browsing modes
  }
  return "en";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");

  useEffect(() => {
    const saved = readPersistedLocale();
    if (saved !== "en") {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setLocaleState(saved);
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = dictionaries[locale].meta.title;
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    trackEvent("language_change", { language: next });
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
      document.cookie = `${COOKIE_KEY}=${next}; path=/; max-age=31536000; SameSite=Lax`;
    } catch {
      // Ignore storage errors
    }
  }, []);

  return (
    <LanguageContext.Provider value={{ locale, setLocale, t: dictionaries[locale] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
