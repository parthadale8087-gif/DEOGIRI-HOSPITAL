"use client";

import {
  ArrowRight,
  ArrowUpRight,
  MapPin,
  Navigation,
  Phone,
  PhoneCall,
} from "lucide-react";
import {
  externalLinkProps,
  googleMaps,
  hospital,
} from "@/lib/site";
import { pillButtonBase, primaryPill, secondaryPill } from "@/lib/styles";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { useLanguage } from "@/lib/language";

/**
 * Location section (#location) — the last main content section before the
 * Footer.
 *
 * Uses only approved public facts from src/lib/site.ts. The location card and
 * the "Get Directions" action open the hospital's configurable Google Maps
 * destination directly (app where supported, otherwise the browser) with safe
 * external-link attributes. No exact plot/house number is published because
 * listings conflict, and no invented coordinates or fake map are shown.
 */
export function LocationSection() {
  const { t } = useLanguage();

  return (
    <section
      id="location"
      aria-labelledby="location-heading"
      className="relative isolate overflow-hidden bg-[linear-gradient(180deg,#ffffff_0%,#faf7f2_100%)] py-16 sm:py-20 lg:py-24 scroll-margin-[7rem]"
    >
      <LocationBackdrop />

      <div className="site-container relative z-10">
        <div className="grid grid-cols-1 gap-y-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-center lg:gap-x-12 xl:gap-x-16">
          {/* Left column — heading, supporting text, phone and directions CTA */}
          <div>
            <SectionHeader
              eyebrowKey="locationEyebrow"
              headingKey="locationHeading"
              headingId="location-heading"
              className="mb-5"
            />

            <p className="max-w-[31rem] text-[15.5px] leading-[1.75] text-ink sm:text-[16.5px]">
              {t("locationIntro")}
            </p>

            <div className="mt-8 border-t border-line pt-6 sm:mt-9 sm:pt-7">
              <p className="text-[10px] font-bold uppercase leading-none tracking-[0.14em] text-muted sm:text-[10.5px]">
                {t("contactPhoneLabel")}
              </p>
              <a
                href={hospital.phoneHref}
                className="mt-2.5 inline-flex items-center gap-2.5 font-display text-[24px] font-semibold leading-none tracking-[-0.015em] text-navy underline-offset-4 transition-colors duration-200 hover:text-primary hover:underline sm:text-[27px]"
              >
                <Phone
                  aria-hidden="true"
                  className="size-5 shrink-0 text-accent sm:size-[22px]"
                  strokeWidth={1.9}
                />
                <span className="whitespace-nowrap">{hospital.phoneDisplay}</span>
              </a>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={googleMaps.directionsUrl}
                {...externalLinkProps}
                aria-label={`${t("getDirections")} — ${hospital.name} (Google Maps)`}
                className={`${pillButtonBase} ${primaryPill} h-[52px] w-full shrink-0 gap-2.5 px-7 text-[12px] sm:h-[54px] sm:w-auto sm:px-8 sm:text-[12.5px]`}
              >
                <Navigation
                  aria-hidden="true"
                  className="size-[17px] shrink-0"
                  strokeWidth={2}
                />
                <span className="whitespace-nowrap">{t("getDirections")}</span>
              </a>
              <a
                href={hospital.phoneHref}
                aria-label={t("callHospital")}
                className={`${pillButtonBase} ${secondaryPill} h-[52px] w-full shrink-0 gap-2.5 px-7 text-[12px] sm:h-[54px] sm:w-auto sm:px-8 sm:text-[12.5px]`}
              >
                <PhoneCall
                  aria-hidden="true"
                  className="size-[17px] shrink-0 text-accent"
                  strokeWidth={2}
                />
                <span className="whitespace-nowrap">{t("callHospital")}</span>
              </a>
            </div>
          </div>

          {/* Right column — clickable location/address card */}
          <div>
            <a
              href={googleMaps.placeUrl}
              {...externalLinkProps}
              aria-label={`${t("openInGoogleMaps")} — ${t("hospitalAddressLabel")}: ${hospital.name}, ${hospital.locationAddressLines.join(", ")}`}
              className="group relative block overflow-hidden rounded-[28px] border border-line bg-white p-7 shadow-panel ring-1 ring-navy/[0.04] transition-[border-color,box-shadow,transform] duration-300 ease-out hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-float sm:p-9 lg:p-10"
            >
              <LocationCardDecor />

              <div className="relative z-10">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5 sm:gap-4">
                    <span
                      aria-hidden="true"
                      className="flex size-12 shrink-0 items-center justify-center rounded-full bg-blush text-accent ring-1 ring-accent/10 sm:size-14"
                    >
                      <MapPin
                        className="size-[22px] sm:size-6"
                        strokeWidth={1.8}
                      />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[10px] font-bold uppercase leading-[1.4] tracking-[0.14em] text-primary sm:text-[10.5px]">
                        {t("hospitalAddressLabel")}
                      </p>
                      <p className="mt-1.5 font-display text-[19px] font-semibold leading-[1.2] tracking-[-0.01em] text-navy sm:text-[21px]">
                        {hospital.name}
                      </p>
                    </div>
                  </div>

                  <span
                    aria-hidden="true"
                    className="hidden size-10 shrink-0 items-center justify-center rounded-full bg-tint text-primary ring-1 ring-line-blue transition-colors duration-200 group-hover:bg-primary group-hover:text-white sm:flex"
                  >
                    <ArrowUpRight className="size-[18px]" strokeWidth={1.9} />
                  </span>
                </div>

                <div className="mt-6 border-t border-line pt-6 sm:mt-7 sm:pt-7">
                  <address className="not-italic">
                    {hospital.locationAddressLines.map((line, index) => (
                      <span
                        key={line}
                        className={
                          index === 0
                            ? "block font-display text-[19px] font-semibold leading-[1.35] tracking-[-0.01em] text-navy sm:text-[21px]"
                            : "block text-[15px] leading-[1.75] text-ink sm:text-[16px]"
                        }
                      >
                        {line}
                      </span>
                    ))}
                  </address>
                </div>

                <div className="mt-6 flex items-center justify-between gap-4 border-t border-line pt-5 sm:mt-7">
                  <span className="inline-flex items-center gap-2 text-[10.5px] font-bold uppercase leading-none tracking-[0.12em] text-primary sm:text-[11px]">
                    <MapPin
                      aria-hidden="true"
                      className="size-4 shrink-0"
                      strokeWidth={1.9}
                    />
                    {t("openInGoogleMaps")}
                  </span>
                  <ArrowRight
                    aria-hidden="true"
                    className="size-4 shrink-0 text-primary transition-transform duration-200 group-hover:translate-x-1"
                    strokeWidth={2}
                  />
                </div>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Subtle brand-coloured glows and a fine corner dot matrix — no fake map. */
function LocationBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <div className="absolute -top-32 -right-24 size-[44rem] rounded-full bg-[radial-gradient(circle,rgba(10,61,130,0.10)_0%,rgba(10,61,130,0)_58%)]" />
      <div className="absolute -bottom-28 left-[-8%] size-[34rem] rounded-full bg-[radial-gradient(circle,rgba(200,16,46,0.07)_0%,rgba(200,16,46,0)_60%)]" />
    </div>
  );
}

/** Decorative corner rings and dot matrix inside the location card. */
function LocationCardDecor() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="absolute -right-24 -top-28 size-80 rounded-full bg-[radial-gradient(circle,rgba(28,126,214,0.10)_0%,rgba(28,126,214,0)_65%)]" />
      <svg
        viewBox="0 0 240 240"
        fill="none"
        className="absolute -right-20 -top-24 w-[230px] opacity-80"
      >
        <circle
          cx="120"
          cy="120"
          r="112"
          stroke="rgba(11,78,162,0.12)"
          strokeWidth="1.5"
        />
        <circle
          cx="120"
          cy="120"
          r="82"
          stroke="rgba(200,16,46,0.13)"
          strokeWidth="1.5"
          strokeDasharray="4 8"
          strokeLinecap="round"
        />
      </svg>
      <svg
        viewBox="0 0 84 60"
        fill="currentColor"
        className="absolute -bottom-1 right-5 w-[76px] text-primary/10"
      >
        {Array.from({ length: 4 }, (_, row) =>
          Array.from({ length: 6 }, (_, col) => (
            <circle
              key={`${row}-${col}`}
              cx={6 + col * 14}
              cy={6 + row * 14}
              r="1.8"
            />
          )),
        )}
      </svg>
    </div>
  );
}
