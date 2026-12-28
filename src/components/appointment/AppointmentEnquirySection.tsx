"use client";

import { MapPin, Phone, PhoneCall } from "lucide-react";
import { hospital } from "@/lib/site";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { WhatsAppButton } from "./WhatsAppButton";
import { useLanguage } from "@/lib/language";

/**
 * Appointment Enquiry section (#appointment).
 *
 * A premium, factual appointment-enquiry panel. There is no backend enquiry
 * submission channel configured for Tawde Hospital, so no form that pretends
 * to submit is rendered. The primary action is WhatsApp with a pre-filled
 * message; visitors must press Send themselves. WhatsApp is offered regardless
 * of confirmation status — manual verification with the hospital is required.
 * The public telephone number remains available as a secondary contact
 * option. An enquiry does not automatically confirm a booking.
 */
export function AppointmentEnquirySection() {
  const { t } = useLanguage();

  return (
    <section
      id="appointment"
      aria-labelledby="appointment-heading"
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
          eyebrowKey="appointmentEyebrow"
          headingKey="appointmentHeading"
          headingId="appointment-heading"
          className="mb-6 sm:mb-8 lg:mb-10"
        />

        <p className="max-w-[36rem] text-[15.5px] leading-[1.72] text-ink sm:text-[16.5px] lg:text-[17px] mb-8 sm:mb-10 lg:mb-12">
          {t("appointmentSupporting")}
        </p>

        <div className="mt-8 sm:mt-10 lg:mt-12 grid gap-4 sm:gap-5 lg:grid-cols-2 lg:items-start">
          {/* Left column: primary call-to-action. */}
          <div>
            <div className="overflow-hidden rounded-[28px] border border-line bg-white p-8 sm:p-10 shadow-panel ring-1 ring-navy/[0.04]">
              {/* WhatsApp primary action — always rendered. */}
              <WhatsAppButton
                labelKey="appointmentWhatsAppButton"
                className="mt-0 sm:mt-2 w-full sm:w-auto"
              />

              <div className="flex items-start gap-3 sm:gap-3.5 mt-5 sm:mt-6">
                <PhoneCall
                  aria-hidden="true"
                  className="mt-0.5 size-5 shrink-0 text-primary sm:size-[22px]"
                  strokeWidth={1.9}
                />
                <div className="min-w-0">
                  <p className="text-[10px] font-bold uppercase leading-none tracking-[0.12em] text-muted sm:text-[10.5px]">
                    {t("contactHospitalCardLabel")}
                  </p>
                  <a
                    href={hospital.phoneHref}
                    className="mt-1 inline-flex min-h-11 items-center gap-2.5 font-display text-[24px] font-semibold leading-none tracking-[-0.01em] text-navy transition-colors duration-200 hover:text-primary sm:text-[27px]"
                  >
                    <span className="whitespace-nowrap">{hospital.phoneDisplay}</span>
                  </a>
                </div>
              </div>

              <p className="mt-5 sm:mt-6 text-[12.5px] leading-relaxed text-muted sm:text-[13px]">
                {t("appointmentNote")}
              </p>
            </div>
          </div>

          {/* Right column: quick facts. */}
          <div className="hidden lg:block">
            <div className="overflow-hidden rounded-[28px] border border-line bg-mist p-8 sm:p-10 shadow-panel ring-1 ring-navy/[0.04]">
              <div className="flex items-start gap-3 sm:gap-3.5 mb-4 sm:mb-5">
                <MapPin
                  aria-hidden="true"
                  className="mt-0.5 size-5 shrink-0 text-primary sm:size-6"
                  strokeWidth={1.9}
                />
                <div className="min-w-0">
                  <p className="text-[10px] font-bold uppercase leading-none tracking-[0.12em] text-muted sm:text-[10.5px]">
                    Hospital address
                  </p>
                  <p className="mt-1 text-[14px] leading-relaxed text-ink sm:text-[15px]">
                    {hospital.addressLines.join(" ")}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 sm:gap-3.5">
                <Phone
                  aria-hidden="true"
                  className="mt-0.5 size-5 shrink-0 text-primary sm:size-6"
                  strokeWidth={1.9}
                />
                <div className="min-w-0">
                  <p className="text-[10px] font-bold uppercase leading-none tracking-[0.12em] text-muted sm:text-[10.5px]">
                    Public contact number
                  </p>
                  <p className="mt-1 text-[14px] leading-relaxed text-ink sm:text-[15px]">
                    {hospital.phoneDisplay}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
