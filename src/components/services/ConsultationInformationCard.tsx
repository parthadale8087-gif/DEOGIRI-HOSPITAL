"use client";

import { Phone, PhoneCall } from "lucide-react";
import { hospital } from "@/lib/site";
import { pillButtonBase, primaryPill } from "@/lib/styles";
import { useLanguage } from "@/lib/language";

/**
 * Concise consultation-information panel for the Medical Services section.
 *
 * Does not repeat the doctor profile facts (name, qualifications or hospital
 * details already shown elsewhere on the page). Lists the public hospital
 * contact number with a direct-call action and a short factual note.
 */
export function ConsultationInformationCard() {
  const { t } = useLanguage();

  return (
    <section
      aria-label={t("consultationInformationLabel")}
      className="mt-10 overflow-hidden rounded-[28px] border border-line bg-[linear-gradient(180deg,#ffffff_0%,#f4f8fb_100%)] p-7 shadow-panel ring-1 ring-navy/[0.06] sm:p-9 lg:mt-12 lg:p-10"
    >
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
        <div className="max-w-[36rem]">
          <h2 className="font-display text-[1.6rem] font-semibold leading-[1.1] tracking-[-0.02em] text-navy sm:text-[1.9rem]">
            {t("servicesConsultationHeading")}
          </h2>
          <p className="mt-3 text-[14.5px] leading-relaxed text-ink sm:text-[15px]">
            {t("servicesNote")}
          </p>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-5 lg:shrink-0">
          <a
            href={hospital.phoneHref}
            aria-label={t("consultationCallHospital")}
            className="inline-flex items-center gap-2.5 font-display text-[20px] font-semibold leading-none tracking-[-0.01em] text-navy underline-offset-4 transition-colors duration-200 hover:text-primary hover:underline sm:text-[22px]"
          >
            <Phone
              aria-hidden="true"
              className="size-[18px] shrink-0 text-accent sm:size-5"
              strokeWidth={1.9}
            />
            <span className="whitespace-nowrap">{hospital.phoneDisplay}</span>
          </a>
          <a
            href={hospital.phoneHref}
            aria-label={t("servicesContactHospital")}
            className={`${pillButtonBase} ${primaryPill} inline-flex h-[52px] w-full shrink-0 items-center justify-center gap-2.5 px-7 text-[12px] sm:w-auto sm:px-8 sm:text-[12.5px]`}
          >
            <PhoneCall
              aria-hidden="true"
              className="size-[17px] shrink-0"
              strokeWidth={2}
            />
            <span className="whitespace-nowrap">
              {t("servicesContactHospital")}
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
