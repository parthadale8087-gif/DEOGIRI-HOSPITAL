"use client";

import { useEffect, useRef } from "react";
import {
  ArrowUpRight,
  ChevronRight,
  MapPin,
  Navigation,
  Phone,
  Send,
} from "lucide-react";
import {
  externalLinkProps,
  googleMaps,
  hospital,
  primaryNavigation,
} from "@/lib/site";
import { pillButtonBase, primaryPill } from "@/lib/styles";
import { Logo } from "./Logo";
import { useLanguage } from "@/lib/language";

/** Footer quick links — the six content destinations listed in the brief. */
const footerLinkLabels = [
  "Home",
  "About Hospital",
  "Doctor",
  "Diabetes Care",
  "Services",
  "Location",
] as const;

/**
 * Site Footer — rendered after the Location section at the absolute bottom of
 * the page. Four compact columns (hospital identity, quick links, contact,
 * location) built only from approved facts in src/lib/site.ts and Mane design
 * tokens. No social media, email, timings, awards or unconfirmed claims.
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
    (item): item is typeof item & { href: string } =>
      item.href !== null &&
      (footerLinkLabels as readonly string[]).includes(item.label),
  );

  const headingClass =
    "flex items-center gap-2.5 text-[10.5px] font-bold uppercase leading-none tracking-[0.16em] text-white/55";

  return (
    <footer
      aria-labelledby="footer-heading"
      className="relative isolate overflow-hidden bg-navy text-white"
    >
      {/* Subtle brand glow + fine top edge line — restrained, no clutter. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -top-48 right-[-6%] size-[36rem] rounded-full bg-[radial-gradient(circle,rgba(28,126,214,0.16)_0%,rgba(28,126,214,0)_62%)]" />
        <div className="absolute -bottom-52 left-[-8%] size-[32rem] rounded-full bg-[radial-gradient(circle,rgba(200,16,46,0.13)_0%,rgba(200,16,46,0)_62%)]" />
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent"
      />

      <h2 id="footer-heading" className="sr-only">
        {hospital.name}
      </h2>

      <div className="site-container relative py-11 sm:py-12 lg:py-14">
        <div className="grid grid-cols-1 gap-x-10 gap-y-8 md:grid-cols-2 md:gap-y-9 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,0.72fr)_minmax(0,0.95fr)_minmax(0,1.08fr)] lg:gap-x-12">
          {/* Column 1 — hospital identity */}
          <div>
            <a
              href="#top"
              aria-label={`${hospital.name} — ${t("navHome")}`}
              className="inline-flex rounded-[20px] bg-white px-4 py-2.5 shadow-[0_16px_36px_-18px_rgba(0,0,0,0.6)] ring-1 ring-white/20 transition-colors duration-200 hover:bg-cream"
            >
              <Logo alt="" className="h-[54px] sm:h-[58px]" />
            </a>

            <p className="mt-5 font-display text-[21px] font-semibold leading-[1.15] tracking-[-0.01em] text-white sm:text-[23px]">
              {hospital.name}
            </p>
            <p className="mt-2.5 flex items-center gap-2 text-[10px] font-bold uppercase leading-none tracking-[0.14em] text-white/60 sm:text-[10.5px]">
              <MapPin
                aria-hidden="true"
                className="size-3.5 shrink-0 text-white/50"
                strokeWidth={1.9}
              />
              <span>{hospital.locationShort}</span>
            </p>
            <p className="mt-4 max-w-[23rem] text-[13.5px] leading-[1.7] text-white/65">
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
            {/* Two compact link columns on mobile/tablet, single column in the 4-column desktop footer. */}
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 lg:grid-cols-1">
              {quickLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="group inline-flex items-center gap-1.5 text-[13.5px] font-medium leading-none text-white/75 transition-colors duration-200 hover:text-white"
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

          {/* Column 3 — contact */}
          <div>
            <h3 className={headingClass}>
              <span
                aria-hidden="true"
                className="h-[2px] w-4 shrink-0 rounded-full bg-accent"
              />
              {t("footerContactHeading")}
            </h3>

            <div className="mt-5">
              <p className="text-[10px] font-bold uppercase leading-none tracking-[0.13em] text-white/45">
                {t("publicHospitalContact")}
              </p>
              <a
                href={hospital.phoneHref}
                className="mt-2.5 inline-flex items-center gap-2.5 font-display text-[21px] font-semibold leading-none tracking-[-0.01em] text-white underline-offset-4 transition-colors duration-200 hover:text-white/85 hover:underline sm:text-[22px]"
              >
                <Phone
                  aria-hidden="true"
                  className="size-[18px] shrink-0 text-accent"
                  strokeWidth={1.9}
                />
                <span className="whitespace-nowrap">{hospital.phoneDisplay}</span>
              </a>
            </div>

            <a
              href="#contact"
              className="group mt-6 inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/[0.06] py-2 pl-2 pr-4 text-[11px] font-bold uppercase leading-none tracking-[0.09em] text-white/90 transition-colors duration-200 hover:border-white/30 hover:bg-white/[0.12] hover:text-white"
            >
              <span
                aria-hidden="true"
                className="flex size-8 shrink-0 items-center justify-center rounded-full bg-accent text-white"
              >
                <Send className="size-3.5" strokeWidth={2} />
              </span>
              <span>{t("headerAppointmentEnquiry")}</span>
              <ArrowUpRight
                aria-hidden="true"
                className="size-3.5 shrink-0 text-white/60 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                strokeWidth={2}
              />
            </a>
          </div>

          {/* Column 4 — location */}
          <div>
            <h3 className={headingClass}>
              <span
                aria-hidden="true"
                className="h-[2px] w-4 shrink-0 rounded-full bg-accent"
              />
              {t("footerLocationHeading")}
            </h3>

            <a
              href={googleMaps.placeUrl}
              {...externalLinkProps}
              aria-label={`${t("openInGoogleMaps")} — ${hospital.name}, ${hospital.footerAddressLines.join(", ")}`}
              className="group mt-5 flex items-start gap-2.5 text-[13.5px] leading-[1.7] text-white/75 transition-colors duration-200 hover:text-white"
            >
              <MapPin
                aria-hidden="true"
                className="mt-1 size-4 shrink-0 text-accent"
                strokeWidth={1.9}
              />
              <address className="not-italic underline-offset-4 group-hover:underline">
                {hospital.footerAddressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
            </a>

            <div className="mt-5">
              <a
                href={googleMaps.directionsUrl}
                {...externalLinkProps}
                aria-label={`${t("getDirections")} — ${hospital.name} (Google Maps)`}
                className={`${pillButtonBase} ${primaryPill} inline-flex h-11 shrink-0 items-center gap-2 px-5 text-[10.5px] tracking-[0.1em]`}
              >
                <Navigation
                  aria-hidden="true"
                  className="size-4 shrink-0"
                  strokeWidth={2}
                />
                <span className="whitespace-nowrap">{t("getDirections")}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 border-t border-white/10 pt-6 sm:mt-11">
          <p className="text-[12px] leading-relaxed text-white/55 sm:text-[12.5px]">
            © <span ref={yearRef} /> {hospital.name}. {t("footerRights")}
          </p>
        </div>
      </div>
    </footer>
  );
}
