"use client";

import { useLanguage } from "@/lib/language";
import { LANGUAGES } from "@/lib/translations";
import { Globe } from "lucide-react";

/**
 * Clean language selector: EN | मराठी.
 *
 * Renders as a segmented toggle pill. Each option is a button that switches
 * the site language without a page reload, persists the choice in
 * localStorage, updates <html lang>, and announces the change to screen
 * readers via aria-live.
 *
 * Keyboard: each option is a focusable button; Enter/Space activates.
 * Screen readers: aria-pressed indicates the active language.
 */
export function LanguageSwitcher() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <div
      className="inline-flex shrink-0 items-center rounded-full border border-line bg-white text-navy transition-colors duration-200 hover:border-primary/40"
      role="group"
      aria-label={t("languageSwitcherLabel")}
    >
      <Globe
        aria-hidden="true"
        className="mr-1.5 hidden size-3.5 shrink-0 text-muted sm:block"
        strokeWidth={1.5}
      />
      {LANGUAGES.map((lang) => (
        <button
          key={lang.code}
          type="button"
          aria-pressed={language === lang.code}
          aria-label={lang.label}
          onClick={() => setLanguage(lang.code)}
          className={`px-2.5 py-1.5 text-[10px] font-bold uppercase leading-none tracking-[0.1em] transition-colors duration-200 shrink-0 sm:px-3 sm:tracking-[0.12em] ${
            language === lang.code
              ? "bg-accent text-white shadow-cta-blue hover:bg-accent-strong"
              : "text-navy/60 border border-line/60 hover:text-primary hover:bg-cream hover:border-primary/40"
          }`}
        >
          {lang.label}
        </button>
      ))}
    </div>
  );
}
