"use client";

import {
  Hospital,
  Info,
  Map as MapIcon,
  MapPin,
  Navigation,
} from "lucide-react";
import {
  getApprovedGoogleMapsDirectionsUrl,
  getApprovedGoogleMapsEmbedUrl,
  googleMaps,
  hospital,
} from "@/lib/site";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { pillButtonBase, primaryPill } from "@/lib/styles";
import { useLanguage } from "@/lib/language";

/**
 * Location section (#location).
 *
 * Presents the hospital name, publicly listed address and location information
 * in a structured card beside a map preview. The exact map pin and entrance
 * are not yet confirmed, so while `googleMaps.verificationStatus` is
 * `needsConfirmation` the preview shows a clear pending message with no fake
 * marker and Get Directions stays disabled.
 *
 * When a verified map URL or confirmed coordinates are supplied centrally and
 * `verificationStatus` is changed to `"approved"`, the section can render a
 * responsive Google Maps embed with an accessible title and a safe external
 * directions link. No map library or API key is used.
 */
export function LocationSection() {
  const { t } = useLanguage();

  const mapApproved = googleMaps.verificationStatus === "approved";
  const approvedDirectionsUrl = getApprovedGoogleMapsDirectionsUrl();
  const approvedEmbedUrl = getApprovedGoogleMapsEmbedUrl();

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

        <div className="mt-8 grid grid-cols-1 gap-5 lg:mt-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-stretch lg:gap-6 xl:gap-7">
          {/* Location information card */}
          <article className="flex h-full flex-col rounded-[28px] border border-line bg-white p-6 shadow-panel ring-1 ring-navy/[0.04] sm:p-8">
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
                {hospital.addressCardLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
              <p className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-accent/25 bg-tint/60 px-2.5 py-1.5 text-[8.5px] font-bold uppercase leading-[1.4] tracking-[0.1em] text-accent-strong sm:text-[9px]">
                <span
                  aria-hidden="true"
                  className="size-1.5 shrink-0 rounded-full bg-accent"
                />
                {t("addressPendingLabel")}
              </p>
            </div>

            <p className="mt-auto border-t border-line pt-5 text-[12px] leading-relaxed text-muted [margin-top:1.5rem]">
              {t("locationAddressNote")}
            </p>
          </article>

          {/* Map preview + directions card */}
          <div className="flex h-full flex-col rounded-[28px] border border-line bg-white p-6 shadow-panel ring-1 ring-navy/[0.04] sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-3">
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

              {!mapApproved ? (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/25 bg-tint/60 px-3 py-1.5 text-[8.5px] font-bold uppercase leading-[1.4] tracking-[0.1em] text-accent-strong sm:text-[9px]">
                  <span
                    aria-hidden="true"
                    className="size-1.5 shrink-0 rounded-full bg-accent"
                  />
                  {t("locationMapPendingBadge")}
                </span>
              ) : null}
            </div>

            <div className="mt-5 flex-1">
              {mapApproved && approvedEmbedUrl ? (
                <div className="overflow-hidden rounded-[22px] border border-line bg-mist">
                  <iframe
                    src={approvedEmbedUrl}
                    title={`${t("locationMapTitle")} — ${hospital.fullName}`}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                    className="block min-h-[260px] w-full border-0 sm:min-h-[300px]"
                  />
                </div>
              ) : (
                <div className="flex min-h-[250px] flex-col items-center justify-center rounded-[22px] border border-line bg-mist px-5 py-9 text-center sm:min-h-[290px]">
                  <span
                    aria-hidden="true"
                    className="flex size-12 shrink-0 items-center justify-center rounded-full bg-white text-accent-strong shadow-panel ring-1 ring-accent/15"
                  >
                    <MapIcon className="size-[22px]" strokeWidth={1.8} />
                  </span>
                  <p className="mt-4 max-w-[22rem] font-display text-[18px] font-semibold leading-[1.25] tracking-[-0.01em] text-navy sm:text-[19px]">
                    {t("locationMapPending")}
                  </p>
                  <p className="mt-2 max-w-[25rem] text-[13px] leading-relaxed text-muted">
                    {t("locationMapPendingDetail")}
                  </p>
                </div>
              )}
            </div>

            <div className="mt-5 border-t border-line pt-5">
              {mapApproved && approvedDirectionsUrl ? (
                <a
                  href={approvedDirectionsUrl}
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
              ) : (
                <>
                  <button
                    type="button"
                    disabled
                    aria-disabled="true"
                    aria-describedby="location-directions-pending"
                    className="inline-flex min-h-[50px] w-full cursor-not-allowed items-center justify-center gap-2.5 rounded-full border border-line bg-mist px-6 text-center font-sans text-[11.5px] font-bold uppercase leading-none tracking-[0.09em] text-navy/45 sm:w-auto"
                  >
                    <Navigation
                      aria-hidden="true"
                      className="size-[17px] shrink-0"
                      strokeWidth={2}
                    />
                    <span className="whitespace-nowrap">
                      {t("getDirections")}
                    </span>
                  </button>
                  <p
                    id="location-directions-pending"
                    className="mt-3 flex items-start gap-2 text-[12.5px] leading-relaxed text-muted"
                  >
                    <Info
                      aria-hidden="true"
                      className="mt-0.5 size-3.5 shrink-0 text-accent-strong"
                      strokeWidth={1.9}
                    />
                    <span>{t("locationDirectionsDisabledNote")}</span>
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
