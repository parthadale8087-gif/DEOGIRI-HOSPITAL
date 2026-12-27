"use client";

import { MapPin, Phone } from "lucide-react";
import { hospital } from "@/lib/site";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { useLanguage } from "@/lib/language";

/**
 * Contact section (#contact).
 *
 * Presents the hospital's general location and public contact number using
 * only approved facts from src/lib/site.ts. No unverified claims, no email,
 * no social media, no WhatsApp claim.
 */
export function ContactSection() {
  const { t } = useLanguage();

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative py-20 sm:py-24 lg:py-32 scroll-margin-[7rem]"
    >
      {/* Subtle, brand-coloured decorative glows — no new palette colours. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div
          className="absolute -top-32 -right-24 size-[44rem] rounded-full bg-[radial-gradient(circle,rgba(10,61,130,0.10)_0%,rgba(10,61,130,0)_58%)]"
        />
        <div
          className="absolute -bottom-24 left-[-8%] size-[34rem] rounded-full bg-[radial-gradient(circle,rgba(200,16,46,0.07)_0%,rgba(200,16,46,0)_60%)]"
        />
      </div>

      <div className="site-container relative z-10">
        <SectionHeader
          eyebrowKey="contactEyebrow"
          headingKey="contactHeading"
          className="mb-12 sm:mb-16"
        />

        <div className="grid grid-cols-1 gap-y-16 sm:gap-y-20 lg:grid-cols-2 lg:gap-x-10 lg:gap-y-0">
          {/* Left column: introduction and contact details. */}
          <div>
            <p className="text-[15.5px] leading-[1.72] text-ink sm:text-[16.5px]">
              {t("contactIntro")}
            </p>

            <div className="mt-12 sm:mt-16 space-y-8 sm:space-y-10">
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
          </div>

          {/* Right column: location information card. */}
          <div>
            <div className="overflow-hidden rounded-[26px] border border-line bg-white shadow-panel ring-1 ring-navy/[0.04] p-8 sm:p-10">
              <div className="flex items-start gap-3 sm:gap-4 mb-6 sm:mb-8">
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

              <dl className="mt-6 border-t border-line pt-5 sm:mt-7 sm:pt-6">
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
              <p className="mt-5 text-[13.5px] leading-relaxed text-ink sm:text-[14px]">
                {t("enquiryNote")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
