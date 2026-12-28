"use client";

import { useEffect } from "react";
import { useLanguage, HTML_LANG } from "@/lib/language";

/**
 * Client shell wrapper that handles language-specific <html> attributes.
 * The <html> and <body> tags are rendered server-side in layout.tsx.
 * This component only handles client-side language switching.
 */
export function HtmlShell({ children }: { children: React.ReactNode }) {
  const { language } = useLanguage();

  // Update <html> lang attribute on language switch (client-side only)
  // The initial lang is set server-side in layout.tsx
  useEffect(() => {
    if (typeof window !== "undefined") {
      document.documentElement.lang = HTML_LANG[language];
    }
  }, [language]);

  return <>{children}</>;
}