"use client";

/**
 * Client-side language state for the Tawde Hospital bilingual website.
 *
 * - Stores the user's language choice in localStorage.
 * - Exposes the current language and a setter.
 * - Provides a React context so any component can read translated copy.
 *
 * Usage:
 *   const { language, setLanguage, t } = useLanguage();
 */

"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import {
  DEFAULT_LANGUAGE,
  HTML_LANG,
  LANGUAGE_STORAGE_KEY,
  Language,
  t,
} from "@/lib/translations";

export { HTML_LANG };
export type { Language };

const LanguageContext = createContext<{
  language: Language;
  setLanguage: (next: Language) => void;
  t: (key: string) => string;
  isRTL: boolean;
} | null>(null);

/**
 * Reads the persisted language from localStorage, falling back to the
 * browser's preferred language when available, then English.
 */
function readStoredLanguage(): Language {
  if (typeof window === "undefined") return DEFAULT_LANGUAGE;

  try {
    const stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (stored === "en" || stored === "mr") return stored;
  } catch {
    // localStorage unavailable — fall through.
  }

  const browserLang = navigator.language?.toLowerCase();
  if (browserLang?.startsWith("mr")) return "mr";
  return DEFAULT_LANGUAGE;
}

/**
 * Persists the language choice and updates the <html> lang attribute.
 */
function persistLanguage(language: Language): void {
  try {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
  } catch {
    // localStorage unavailable — preference won't persist across reloads.
  }

  const html = document.documentElement;
  if (html) {
    html.lang = HTML_LANG[language];
  }
}

/**
 * Language provider component. Wrap the app (or the parts that need
 * translation) with <LanguageProvider>.
 */
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() =>
    readStoredLanguage(),
  );

  // Persist the language and update <html lang> after hydration.
  useEffect(() => {
    persistLanguage(language);
  }, [language]);

  const setLanguage = useCallback(
    (next: Language) => {
      setLanguageState(next);
    },
    [],
  );

  const translate = useCallback(
    (key: string) => t(key, language),
    [language],
  );

  const isRTL = false; // Marathi is written LTR in Devanagari.

  return (
    <LanguageContext.Provider
      value={{ language, setLanguage, t: translate, isRTL }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

/**
 * Hook to consume language context. Throws a clear error if used outside the
 * provider.
 */
export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error(
      "useLanguage must be used within a LanguageProvider. Wrap the component tree with <LanguageProvider>.",
    );
  }
  return ctx;
}
