"use client";

import {
  CalendarDays,
  Hospital,
  Info,
  MapPin,
  Phone,
} from "lucide-react";
import {
  demoMode,
  hospital,
  listedContactNumbers,
} from "@/lib/site";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { pillButtonBase, primaryPill } from "@/lib/styles";
import { useLanguage } from "@/lib/language";

/**
 * Contact section (#contact).
 *
 * Shows Deogiri Hospital's identity and complete publicly listed address once,
 * alongside directory-listed contact numbers. In preview mode both numbers are
 * shown as non-interactive directory listings with a pending-confirmation
 * notice; in approved production mode only explicitly approved numbers are
 * rendered. No email, WhatsApp link, social profile, emergency line or branch
 * is invented.
 */
export function ContactSection() {
  const { t } = useLanguage();

  /** All listed numbers are shown; approved numbers are clickable tel: links,
   *  unconfirmed numbers remain non-interactive directory listings. */
  const displayedNumbers = listedContactNumbers;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative bg-white py-14 sm:py-18 lg:py-24"
    >
      <div className="site-container">
        <SectionHeader
          eyebrowKey="contactEyebrow"
          headingKey="contactHeading"
          headingId="contact-heading"
          className="mb-4 sm:mb-5"
        />
        <p className="max-w-[42rem] text-[15.5px] leading-[1.72] text-ink sm:text-[16.5px]">
          {t(
            demoMode
              ? "contactSupportingDemo"
              : "contactSupportingApproved",
          )}
        </p>

        <div className="mt-8 grid grid-cols-1 gap-5 lg:mt-10 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)] lg:items-stretch lg:gap-6 xl:gap-7">
          {/* Navy hospital identity and address card */}
          <article className="flex h-full flex-col rounded-[28px] bg-navy p-6 text-white shadow-panel sm:p-8">
            <div className="flex items-center gap-3.5">
              <span
                aria-hidden="true"
                className="flex size-12 shrink-0 items-center justify-center rounded-full bg-white/[0.08] text-accent ring-1 ring-white/15"
              >
                <Hospital className="size-[22px]" strokeWidth={1.8} />
              </span>
              <span className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1.5 text-[9px] font-bold uppercase leading-[1.4] tracking-[0.14em] text-white/75 sm:text-[9.5px]">
                {t("contactIdentityBadge")}
              </span>
            </div>

            <div className="mt-7">
              <p className="font-display text-[clamp(1.65rem,4.7vw,2.05rem)] font-semibold leading-[1.08] tracking-[-0.015em] text-white">
                {hospital.name}
              </p>
              <p className="mt-2 text-[10px] font-bold uppercase leading-none tracking-[0.14em] text-accent sm:text-[10.5px]">
                {hospital.designation}
              </p>
            </div>

            <div className="mt-7 border-t border-white/15 pt-6">
              <p className="flex items-center gap-2 text-[10px] font-bold uppercase leading-none tracking-[0.13em] text-white/55 sm:text-[10.5px]">
                <MapPin
                  aria-hidden="true"
                  className="size-3.5 shrink-0 text-accent"
                  strokeWidth={2}
                />
                {t("contactAddressLabel")}
              </p>
              <address className="mt-3 max-w-[25rem] text-[14.5px] not-italic leading-[1.75] text-white/85 sm:text-[15.5px]">
                {hospital.addressCardLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
              <p className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-1.5 text-[8.5px] font-bold uppercase leading-[1.4] tracking-[0.1em] text-white/65 sm:text-[9px]">
                <span
                  aria-hidden="true"
                  className="size-1.5 shrink-0 rounded-full bg-accent"
                />
                {t("addressPendingLabel")}
              </p>
            </div>
          </article>

          {/* White contact details card */}
          <div className="flex h-full flex-col rounded-[28px] border border-line bg-white p-6 shadow-panel ring-1 ring-navy/[0.04] sm:p-8">
            <div className="flex items-start gap-3">
              <span
                aria-hidden="true"
                className="flex size-10 shrink-0 items-center justify-center rounded-full bg-tint text-accent-strong ring-1 ring-accent/20"
              >
                <Phone className="size-4" strokeWidth={1.9} />
              </span>
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase leading-none tracking-[0.13em] text-accent-strong sm:text-[10.5px]">
                  {t("contactNumbersEyebrow")}
                </p>
                <h3 className="mt-1.5 font-display text-[clamp(1.5rem,4.5vw,1.85rem)] font-semibold leading-[1.1] tracking-[-0.015em] text-navy">
                  {t("contactNumbersHeading")}
                </h3>
              </div>
            </div>

            {displayedNumbers.length > 0 ? (
              <ul className="mt-6 space-y-3.5">
                {displayedNumbers.map((number) => (
                  <li
                    key={number.id}
                    className={`rounded-[18px] border border-line ${number.publicActionEnabled ? "bg-white shadow-sm" : "bg-mist/65"} px-4 py-4`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-[9.5px] font-bold uppercase leading-[1.4] tracking-[0.11em] text-muted sm:text-[10px]">
                          {number.publicActionEnabled
                            ? t("contactApprovedNumberLabel")
                            : t("contactDirectoryListedLabel")}
                        </p>
                        {number.publicActionEnabled ? (
                          <>
                            <a
                              href={number.telHref}
                              className="mt-1 inline-flex items-center font-display text-[19px] font-semibold leading-none tracking-[-0.01em] text-navy underline-offset-4 transition-colors duration-200 hover:text-primary hover:underline sm:text-[21px]"
                            >
                              {number.display}
                            </a>
                            <a
                              href={`https://wa.me/${number.whatsappNumber}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`WhatsApp — ${number.display}`}
                              className="mt-1 inline-flex items-center font-display text-[19px] font-semibold leading-none tracking-[-0.01em] text-accent underline-offset-4 transition-colors duration-200 hover:text-accent-strong sm:text-[21px]"
                            >
                              {number.display}
                            </a>
                          </>
                        ) : (
                          <p className="mt-1.5 font-display text-[19px] font-semibold leading-none tracking-[-0.01em] text-navy sm:text-[21px]">
                            {number.display}
                          </p>
                        )}
                      </div>
                      {!number.publicActionEnabled ? (
                        <span className="mt-0.5 inline-flex shrink-0 items-center gap-1.5 rounded-full border border-accent/25 bg-white px-2.5 py-1.5 text-[8px] font-bold uppercase leading-[1.35] tracking-[0.08em] text-accent-strong sm:text-[8.5px]">
                          <span
                            aria-hidden="true"
                            className="size-1.5 shrink-0 rounded-full bg-accent"
                          />
                          {t("contactPendingLabel")}
                        </span>
                      ) : null}
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-6 rounded-[18px] border border-line bg-mist px-4 py-4 text-[13.5px] leading-relaxed text-ink">
                {t("contactApprovedEmpty")}
              </p>
            )}

            <div className="mt-4 flex items-start gap-2.5 rounded-[18px] border border-accent/20 bg-tint/55 px-4 py-3.5">
              <Info
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0 text-accent-strong"
                strokeWidth={1.9}
              />
              <p className="text-[12.5px] leading-relaxed text-ink sm:text-[13px]">
                <span className="font-bold text-navy">
                  {t("contactInfoLabel")}:{" "}
                </span>
                {t("contactInfoNotice")}
              </p>
            </div>

            <div className="mt-auto border-t border-line pt-6 [margin-top:1.5rem]">
              <div className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="flex size-10 shrink-0 items-center justify-center rounded-full bg-tint text-accent-strong ring-1 ring-accent/20"
                >
                  <CalendarDays className="size-4" strokeWidth={1.9} />
                </span>
                <div>
                  <h3 className="font-display text-[20px] font-semibold leading-[1.15] tracking-[-0.01em] text-navy sm:text-[21px]">
                    {t("contactAppointmentHeading")}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-ink sm:text-[14px]">
                    {t("contactAppointmentNote")}
                  </p>
                </div>
              </div>
              <a
                href="#appointment"
                className={`${pillButtonBase} ${primaryPill} mt-4 min-h-[50px] w-full shrink-0 gap-2.5 px-6 text-[11.5px] sm:w-auto sm:px-7`}
              >
                <CalendarDays
                  aria-hidden="true"
                  className="size-[17px] shrink-0"
                  strokeWidth={2}
                />
                <span className="whitespace-nowrap">
                  {t("contactAppointmentCta")}
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
