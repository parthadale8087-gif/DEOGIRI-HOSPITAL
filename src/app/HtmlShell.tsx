"use client";

import { useEffect } from "react";
import { Fraunces, Manrope } from "next/font/google";
import { useLanguage, HTML_LANG } from "@/lib/language";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal"],
  variable: "--font-fraunces",
  display: "swap",
  fallback: ["Fraunces", "Iowan Old Style", "Palatino Linotype", "Georgia", "serif"],
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
  fallback: [
    "Manrope",
    "ui-sans-serif",
    "system-ui",
    "-apple-system",
    "Segoe UI",
    "sans-serif",
  ],
});

/**
 * Client shell that renders <html> and <body>. The lang attribute reflects the
 * user's selected language (persisted in localStorage) and is updated without
 * a page reload when the language switches.
 */
export function HtmlShell({ children }: { children: React.ReactNode }) {
  const { language } = useLanguage();

  useEffect(() => {
    document.documentElement.lang = HTML_LANG[language];
  }, [language]);

  return (
    <html lang={HTML_LANG[language]} className={`${fraunces.variable} ${manrope.variable}`}>
      <body className="flex min-h-screen flex-col bg-white font-sans text-ink antialiased">
        {children}
      </body>
    </html>
  );
}
