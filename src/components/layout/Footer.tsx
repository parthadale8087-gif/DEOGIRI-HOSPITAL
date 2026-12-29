"use client";

import { useEffect, useRef } from "react";
import { ChevronRight, Info, MapPin } from "lucide-react";
import { hospital, primaryNavigation, demoMode } from "@/lib/site";
import { Logo } from "./Logo";
import { useLanguage } from "@/lib/language";

/**
 * Site Footer — rendered after the About Hospital section at the bottom of the
 * active Deogiri homepage. Built only from factual, publicly listed identity
 * and location details in src/lib/site.ts. No phone/WhatsApp action, map pin,
 * social media, timings, awards or unverified claims are included.
 */
export function Footer() {
  const { t } = useLanguage();
  // The current year is written on the client after mount so the static
  // prerender never freezes a build-time date and the copyright stays current.
  const yearRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (yearRef.current) {
      yearRef.current.textContent = String(new Date().getFullYear());
    }
  }, []);

  const quickLinks = primaryNavigation.filter(
    (item): item is typeof item & { href: string } => item.href !== null,
  );

  const headingClass =
    "flex items-center gap-2.5 text-[10.5px] font-bold uppercase leading-none tracking-[0.16em] text-white/60";

  return (
    <footer
      aria-labelledby="footer-heading"
      className="relative isolate overflow-hidden bg-navy text-white"
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-white/10"
      />

      <h2 id="footer-heading" className="sr-only">
        {hospital.fullName}
      </h2>

      <div className="site-container relative py-10 sm:py-11 lg:py-12">
        <div className="grid grid-cols-1 gap-x-8 gap-y-8 md:grid-cols-2 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)_minmax(0,1fr)] lg:gap-x-12">
          {/* Column 1 — hospital identity */}
          <div>
            <a
              href="#top"
              aria-label={`${hospital.name} — ${t("navHome")}`}
              className="inline-flex rounded-[18px] bg-white px-4 py-2.5 shadow-[0_16px_36px_-18px_rgba(0,0,0,0.5)] ring-1 ring-white/20"
            >
              <Logo alt="" className="h-[54px] sm:h-[58px]" />
            </a>

            <p className="mt-4 font-display text-[20px] font-semibold leading-[1.15] tracking-[-0.01em] text-white sm:text-[22px]">
              {hospital.name}
            </p>
            <p className="mt-1.5 text-[10px] font-bold uppercase leading-none tracking-[0.14em] text-accent">
              {hospital.designation}
            </p>
            <p className="mt-3 max-w-[23rem] text-[13px] leading-[1.7] text-white/70">
              {t("footerDescription")}
            </p>
          </div>

          {/* Column 2 — quick links */}
          <nav aria-label={t("footerQuickLinksHeading")}>
            <h3 className={headingClass}>
              <span
                aria-hidden="true"
                className="h-[2px] w-4 shrink-0 rounded-full bg-accent"
              />
              {t("footerQuickLinksHeading")}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="group inline-flex items-center gap-1.5 text-[13.5px] font-medium leading-none text-white/80 transition-colors duration-200 hover:text-white"
                  >
                    <ChevronRight
                      aria-hidden="true"
                      className="size-3.5 shrink-0 text-accent transition-transform duration-200 group-hover:translate-x-0.5"
                      strokeWidth={2.2}
                    />
                    <span>{t(`nav${item.label.replace(/\s+/g, "")}`)}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Column 3 — location */}
          <div>
            <h3 className={headingClass}>
              <span
                aria-hidden="true"
                className="h-[2px] w-4 shrink-0 rounded-full bg-accent"
              />
              {t("footerLocationHeading")}
            </h3>

            <div className="mt-4 flex items-start gap-2.5 text-[13px] leading-[1.7] text-white/75">
              <MapPin
                aria-hidden="true"
                className="mt-1 size-4 shrink-0 text-accent"
                strokeWidth={1.9}
              />
              <address className="not-italic">
                {hospital.footerAddressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
            </div>
            {demoMode && (
              <p className="mt-3 flex items-start gap-2 text-[11px] leading-relaxed text-white/50">
                <Info
                  aria-hidden="true"
                  className="mt-0.5 size-3.5 shrink-0 text-accent"
                  strokeWidth={1.8}
                />
                <span>{t("locationAddressNote")}</span>
              </p>
            )}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 border-t border-white/10 pt-5 sm:mt-9">
          <p className="text-[12px] leading-relaxed text-white/60 sm:text-[12.5px]">
            © <span ref={yearRef} /> {hospital.name}. {t("footerRights")}
          </p>
        </div>
      </div>
    </footer>
  );
}
