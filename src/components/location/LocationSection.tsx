"use client";

import {
  ExternalLink,
  Hospital,
  Info,
  Map as MapIcon,
  MapPin,
  Navigation,
} from "lucide-react";
import {
  googleMapsDirectionsUrl,
  googleMapsEmbedUrl,
  googleMapsSearchUrl,
  hospital,
  hospitalMapAddress,
} from "@/lib/site";
import { SectionHeader } from "@/components/shared/SectionHeader";
import {
  pillButtonBase,
  primaryPill,
  secondaryPill,
} from "@/lib/styles";
import { useLanguage } from "@/lib/language";

/**
 * Location section (#location).
 *
 * Presents the hospital name, publicly listed address and location information
 * in a structured card beside a live, interactive Google Maps embed. The
 * embed uses the keyless address-based map unless a browser-restricted Maps
 * Embed API key is configured. Get Directions and Open in Google Maps are
 * bound to the independently verified Deogiri Hospital listing. No invented
 * coordinates or placeholder map are used.
 */
export function LocationSection() {
  const { t } = useLanguage();

  /** Canonical publicly listed address as display lines for the location card. */
  const addressLines = hospitalMapAddress.split(",").map((part) =>
    part.trim(),
  );

  return (
    <section
      id="location"
      aria-labelledby="location-heading"
      className="relative border-t border-line/70 bg-mist py-14 sm:py-18 lg:py-24"
    >
      <div className="site-container">
        <SectionHeader
          eyebrowKey="locationEyebrow"
          headingKey="locationHeading"
          headingId="location-heading"
          className="mb-4 sm:mb-5"
        />
        <p className="max-w-[44rem] text-[15.5px] leading-[1.72] text-ink sm:text-[16.5px]">
          {t("locationSupporting")}
        </p>

        <div className="mt-8 grid grid-cols-1 gap-5 lg:mt-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-start lg:gap-6 xl:gap-7">
          {/* Location information card */}
          <article className="flex flex-col rounded-[28px] border border-line bg-white p-6 shadow-panel ring-1 ring-navy/[0.04] sm:p-8">
            <div className="flex items-start gap-3.5">
              <span
                aria-hidden="true"
                className="flex size-12 shrink-0 items-center justify-center rounded-full bg-tint text-accent-strong ring-1 ring-accent/20"
              >
                <MapPin className="size-[22px]" strokeWidth={1.8} />
              </span>
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase leading-none tracking-[0.13em] text-accent-strong sm:text-[10.5px]">
                  {t("locationInfoEyebrow")}
                </p>
                <h3 className="mt-2 font-display text-[clamp(1.5rem,4.5vw,1.85rem)] font-semibold leading-[1.1] tracking-[-0.015em] text-navy">
                  {hospital.name}
                </h3>
                <p className="mt-1.5 flex items-center gap-1.5 text-[9.5px] font-bold uppercase leading-none tracking-[0.13em] text-muted sm:text-[10px]">
                  <Hospital
                    aria-hidden="true"
                    className="size-3.5 shrink-0 text-accent-strong"
                    strokeWidth={2}
                  />
                  {hospital.designation}
                </p>
              </div>
            </div>

            <div className="mt-7 border-t border-line pt-6">
              <p className="flex items-center gap-2 text-[10px] font-bold uppercase leading-none tracking-[0.13em] text-muted sm:text-[10.5px]">
                <MapPin
                  aria-hidden="true"
                  className="size-3.5 shrink-0 text-accent-strong"
                  strokeWidth={2}
                />
                {t("locationAddressLabel")}
              </p>
              <address className="mt-3 max-w-[24rem] text-[15px] not-italic leading-[1.78] text-ink sm:text-[15.5px]">
                {addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
              <p className="mt-2.5 text-[11px] leading-relaxed text-muted">
                {t("locationAddressNote")}
              </p>
            </div>
          </article>

          {/* Live Google Maps embed + directions card */}
          <div className="flex min-w-0 flex-col rounded-[28px] border border-line bg-white p-6 shadow-panel ring-1 ring-navy/[0.04] sm:p-8">
            <div className="flex items-start gap-3">
              <span
                aria-hidden="true"
                className="flex size-10 shrink-0 items-center justify-center rounded-full bg-tint text-accent-strong ring-1 ring-accent/20"
              >
                <MapIcon className="size-4" strokeWidth={1.9} />
              </span>
              <div>
                <p className="text-[10px] font-bold uppercase leading-none tracking-[0.13em] text-accent-strong sm:text-[10.5px]">
                  {t("locationMapEyebrow")}
                </p>
                <h3 className="mt-1.5 font-display text-[clamp(1.35rem,4vw,1.65rem)] font-semibold leading-[1.12] tracking-[-0.015em] text-navy">
                  {t("locationMapHeading")}
                </h3>
              </div>
            </div>

            <div className="mt-5 flex-1">
              <div className="overflow-hidden rounded-[22px] border border-line bg-mist">
                <iframe
                  src={googleMapsEmbedUrl}
                  title={`${t("locationMapTitle")} — ${hospital.name}`}
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                  className="block h-[280px] w-full border-0 sm:h-[320px] lg:h-[350px]"
                />
              </div>
            </div>

            <div className="mt-5 border-t border-line pt-5">
              <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
                <a
                  href={googleMapsDirectionsUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${t("getDirections")} — ${hospital.name} (Google Maps)`}
                  className={`${pillButtonBase} ${primaryPill} min-h-[50px] w-full shrink-0 gap-2.5 px-6 text-[11.5px] sm:w-auto sm:px-7`}
                >
                  <Navigation
                    aria-hidden="true"
                    className="size-[17px] shrink-0"
                    strokeWidth={2}
                  />
                  <span className="whitespace-nowrap">
                    {t("getDirections")}
                  </span>
                </a>
                <a
                  href={googleMapsSearchUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${t("openInGoogleMaps")} — ${hospital.name} (Google Maps)`}
                  className={`${pillButtonBase} ${secondaryPill} min-h-[50px] w-full shrink-0 gap-2.5 px-6 text-[11.5px] sm:w-auto sm:px-7`}
                >
                  <ExternalLink
                    aria-hidden="true"
                    className="size-[15px] shrink-0 text-accent-strong"
                    strokeWidth={2}
                  />
                  <span className="whitespace-nowrap">
                    {t("openInGoogleMaps")}
                  </span>
                </a>
              </div>
              <p
                id="location-directions-note"
                className="mt-3 flex items-start gap-2 text-[12.5px] leading-relaxed text-muted"
              >
                <Info
                  aria-hidden="true"
                  className="mt-0.5 size-3.5 shrink-0 text-accent-strong"
                  strokeWidth={1.9}
                />
                <span>{t("locationDirectionsNote")}</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
