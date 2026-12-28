"use client";

import { MapPin, Phone, PhoneCall } from "lucide-react";
import { hospital } from "@/lib/site";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { pillButtonBase, primaryPill } from "@/lib/styles";
import { useLanguage } from "@/lib/language";

/**
 * Contact section (#contact).
 *
 * Presents Tawde Hospital's confirmed contact details using only approved
 * facts from src/lib/site.ts. No unverified claims, no email, no social
 * media, no WhatsApp claim, no invented branches or emergency numbers.
 */
export function ContactSection() {
  const { t } = useLanguage();

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative py-12 sm:py-16 lg:py-20 scroll-margin-[7rem]"
    >
      {/* Subtle healthcare-blue decorative glows. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -top-32 -right-24 size-[44rem] rounded-full bg-[radial-gradient(circle,rgba(8,103,169,0.10)_0%,rgba(8,103,169,0)_58%)]" />
        <div className="absolute -bottom-24 left-[-8%] size-[34rem] rounded-full bg-[radial-gradient(circle,rgba(26,130,189,0.07)_0%,rgba(26,130,189,0)_60%)]" />
      </div>

      <div className="site-container relative z-10">
        <SectionHeader
          eyebrowKey="contactEyebrow"
          headingKey="contactHeading"
          className="mb-6 sm:mb-8 lg:mb-10"
        />

        <p className="max-w-[36rem] text-[15.5px] leading-[1.72] text-ink sm:text-[16.5px] mb-10 sm:mb-12 lg:mb-16">
          {t("contactIntro")}
        </p>

        <div className="grid gap-6 sm:gap-8 lg:grid-cols-2 lg:items-start lg:gap-x-8 lg:gap-y-0">
          {/* Left column: contact details. */}
          <div>
            <div className="space-y-6 sm:space-y-7">
              <div className="flex items-start gap-3 sm:gap-4">
                <Phone
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0 text-primary sm:size-5"
                  strokeWidth={1.9}
                />
                <div className="min-w-0">
                  <p className="text-[10px] font-bold uppercase leading-none tracking-[0.12em] text-muted sm:text-[10.5px]">
                    {t("contactPhoneLabel")}
                  </p>
                  <a
                    href={hospital.phoneHref}
                    className="mt-1 block text-[14px] font-bold leading-relaxed text-navy underline-offset-4 transition-colors duration-200 hover:text-primary hover:underline sm:text-[15px]"
                  >
                    {hospital.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 sm:gap-4">
                <MapPin
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0 text-primary sm:size-5"
                  strokeWidth={1.9}
                />
                <div className="min-w-0">
                  <p className="text-[10px] font-bold uppercase leading-none tracking-[0.12em] text-muted sm:text-[10.5px]">
                    {t("contactAddressLabel")}
                  </p>
                  <p className="mt-1 text-[14px] leading-relaxed text-ink sm:text-[15px]">
                    {t("contactAddress")}
                  </p>
                </div>
              </div>
            </div>

            <a
              href={hospital.phoneHref}
              aria-label={t("contactHospitalCardLabel")}
              className={`${pillButtonBase} ${primaryPill} mt-6 sm:mt-7 min-h-[52px] w-full shrink-0 items-center justify-center gap-2.5 px-6 text-[11px] sm:h-[54px] sm:w-auto sm:px-7 sm:text-[11.5px]`}
            >
              <PhoneCall
                aria-hidden="true"
                className="size-[17px] shrink-0"
                strokeWidth={2}
              />
              <span className="whitespace-nowrap">{t("contactHospitalCardLabel")}</span>
            </a>
          </div>

          {/* Right column: contact information card + enquiry note. */}
          <div>
            <div className="overflow-hidden rounded-[26px] border border-line bg-white p-8 sm:p-10 shadow-panel ring-1 ring-navy/[0.04]">
              <div className="flex items-start gap-3 sm:gap-3.5 mb-5 sm:mb-6">
                <MapPin
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0 text-primary sm:size-5"
                  strokeWidth={1.9}
                />
                <div className="min-w-0">
                  <p className="text-[10px] font-bold uppercase leading-none tracking-[0.12em] text-muted sm:text-[10.5px]">
                    {t("locationAddressLabel")}
                  </p>
                  <p className="mt-1 font-display text-[17px] font-semibold leading-none tracking-[-0.01em] text-navy sm:text-[19px]">
                    {t("locationAddress")}
                  </p>
                </div>
              </div>

              <dl className="mt-5 border-t border-line pt-4 sm:mt-6 sm:pt-5">
                <dt className="text-[10px] font-bold uppercase leading-none tracking-[0.12em] text-muted sm:text-[10.5px]">
                  {t("contactPhoneLabel")}
                </dt>
                <dd className="mt-2">
                  <a
                    href={hospital.phoneHref}
                    className="font-display text-[19px] font-semibold leading-none tracking-[-0.01em] text-navy underline-offset-4 transition-colors duration-200 hover:text-primary hover:underline sm:text-[21px]"
                  >
                    {hospital.phoneDisplay}
                  </a>
                </dd>
              </dl>
              <p className="mt-4 text-[13.5px] leading-relaxed text-ink sm:text-[14px]">
                {t("enquiryNote")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
