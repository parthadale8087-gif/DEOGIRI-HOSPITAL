"use client";

import { MapPin, Phone } from "lucide-react";
import { hospital } from "@/lib/site";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { useLanguage } from "@/lib/language";

/**
 * Patient Information section (#patient-information).
 *
 * A compact, factual visitor-guidance section that helps patients prepare for
 * contacting or visiting Tawde Hospital. No admission rules, payment methods,
 * insurance acceptance or required documents are invented. Visitors are
 * directed to call the hospital to confirm timings and availability.
 */
export function PatientInformationSection() {
  const { t } = useLanguage();

  return (
    <section
      id="patient-information"
      aria-labelledby="patient-heading"
      className="relative py-12 sm:py-16 lg:py-20"
    >
      {/* Subtle healthcare-blue decorative glow. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -top-32 -right-24 size-[44rem] rounded-full bg-[radial-gradient(circle,rgba(8,103,169,0.10)_0%,rgba(8,103,169,0)_58%)]" />
        <div className="absolute -bottom-24 left-[-8%] size-[34rem] rounded-full bg-[radial-gradient(circle,rgba(26,130,189,0.07)_0%,rgba(26,130,189,0)_60%)]" />
      </div>

      <div className="site-container relative z-10">
        <SectionHeader
          eyebrowKey="patientEyebrow"
          headingKey="patientHeading"
          headingId="patient-heading"
          className="mb-6 sm:mb-8 lg:mb-10"
        />

        <p className="max-w-[36rem] text-[15.5px] leading-[1.72] text-ink sm:text-[16.5px] mb-8 sm:mb-10 lg:mb-12">
          {t("patientIntro")}
        </p>

        <div className="grid gap-4 sm:gap-5 lg:grid-cols-2 lg:items-start">
          {/* Left column: contact facts. */}
          <div>
            <div className="flex items-start gap-3 sm:gap-3.5 mb-5 sm:mb-6">
              <MapPin
                aria-hidden="true"
                className="mt-0.5 size-5 shrink-0 text-primary sm:size-6"
                strokeWidth={1.9}
              />
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase leading-none tracking-[0.12em] text-muted sm:text-[10.5px]">
                  {t("patientAddress")}
                </p>
                <p className="mt-1 text-[14px] leading-relaxed text-ink sm:text-[15px]">
                  {hospital.addressLines.join(" ")}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 sm:gap-3.5 mb-5 sm:mb-6">
              <Phone
                aria-hidden="true"
                className="mt-0.5 size-5 shrink-0 text-primary sm:size-6"
                strokeWidth={1.9}
              />
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase leading-none tracking-[0.12em] text-muted sm:text-[10.5px]">
                  {t("patientContact")}
                </p>
                <a
                  href={hospital.phoneHref}
                  className="mt-1 inline-flex items-center gap-2 font-display text-[18px] font-semibold leading-none tracking-[-0.01em] text-navy underline-offset-4 transition-colors duration-200 hover:text-primary sm:text-[20px]"
                >
                  <span className="whitespace-nowrap">{hospital.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right column: guidance. */}
          <div className="overflow-hidden rounded-[24px] border border-line bg-mist p-7 sm:p-8 shadow-panel ring-1 ring-navy/[0.04]">
            <p className="text-[10px] font-bold uppercase leading-none tracking-[0.12em] text-primary mb-3 sm:mb-4">
              {t("patientBring")}
            </p>
            <p className="mt-1 text-[13.5px] leading-relaxed text-ink sm:text-[14px]">
              {t("patientBringNote")}
            </p>
            <p className="mt-5 sm:mt-6 text-[10px] font-bold uppercase leading-none tracking-[0.12em] text-primary mb-3 sm:mb-4">
              {t("patientConfirm")}
            </p>
            <p className="mt-1 text-[13.5px] leading-relaxed text-ink sm:text-[14px]">
              {t("patientConfirmNote")}
            </p>
            <p className="mt-5 sm:mt-6 text-[10px] font-bold uppercase leading-none tracking-[0.12em] text-primary mb-3 sm:mb-4">
              {t("patientLocation")}
            </p>
            <p className="mt-1 text-[13.5px] leading-relaxed text-ink sm:text-[14px]">
              {t("patientLocationNote")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
