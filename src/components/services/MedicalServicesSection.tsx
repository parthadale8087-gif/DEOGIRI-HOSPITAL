"use client";

import {
  Stethoscope,
  Activity,
  Microscope,
  type LucideIcon,
} from "lucide-react";
import { FocusInformationCard } from "./FocusInformationCard";
import { ConsultationInformationCard } from "./ConsultationInformationCard";
import { useLanguage } from "@/lib/language";

type ServiceArea = {
  titleKey: string;
  classificationKey: string;
  descriptionKey: string;
  icon: LucideIcon;
};

/**
 * Medical Services & Consultation section (#services).
 *
 * Communicates the hospital's listed professional focus — pulmonology and
 * respiratory/chest-related healthcare — through factual consultation areas.
 * No invented departments, facilities, procedures, equipment or treatment
 * claims are advertised. Built only from approved Tawde facts, lucide icons
 * and the healthcare-blue design tokens.
 */
export function MedicalServicesSection() {
  const { t } = useLanguage();

  const serviceAreas: readonly ServiceArea[] = [
    {
      titleKey: "servicesArea0Title",
      classificationKey: "servicesArea0Classification",
      descriptionKey: "servicesArea0Description",
      icon: Stethoscope,
    },
    {
      titleKey: "servicesArea1Title",
      classificationKey: "servicesArea1Classification",
      descriptionKey: "servicesArea1Description",
      icon: Activity,
    },
    {
      titleKey: "servicesArea2Title",
      classificationKey: "servicesArea2Classification",
      descriptionKey: "servicesArea2Description",
      icon: Microscope,
    },
  ];

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative isolate overflow-hidden py-12 sm:py-16 lg:py-20"
    >
      <ServicesBackdrop />

      <div className="site-container relative z-10">
        <div className="max-w-[46rem]">
          <p className="flex items-start gap-2.5 font-sans text-[10px] font-bold uppercase leading-[1.5] tracking-[0.16em] text-primary xs:text-[10.5px] sm:text-[11px] sm:tracking-[0.18em] xl:text-[11.5px] xl:tracking-[0.2em]">
            <span
              aria-hidden="true"
              className="mt-[0.42em] h-[2px] w-5 shrink-0 rounded-full bg-accent sm:w-6"
            />
            <span>{t("servicesEyebrow")}</span>
          </p>

          <h2
            id="services-heading"
            className="mt-3 font-display text-[clamp(2.1rem,8vw,2.65rem)] font-semibold leading-[1.02] tracking-[-0.02em] text-balance text-navy sm:mt-4"
          >
            {t("servicesHeading")}
          </h2>

          <span
            aria-hidden="true"
            className="mt-4 block h-[2px] w-11 rounded-full bg-accent sm:mt-5"
          />

          <p className="mt-4 max-w-[36rem] text-[15.5px] leading-[1.72] text-ink sm:text-[16.5px] lg:text-[17px]">
            {t("servicesSupporting")}
          </p>
        </div>

        {/* Consultation areas presented as consistent cards. */}
        <div className="mt-8 grid gap-4 sm:gap-5 lg:mt-10 lg:grid-cols-3 lg:gap-8">
          {serviceAreas.map((area) => (
            <FocusInformationCard
              key={area.titleKey}
              titleKey={area.titleKey}
              classificationKey={area.classificationKey}
              descriptionKey={area.descriptionKey}
              icon={area.icon}
            />
          ))}
        </div>

        {/* Small general educational note (not personal medical advice). */}
        <p className="mt-8 flex max-w-[46rem] items-start gap-2.5 text-[12.5px] leading-relaxed text-muted sm:mt-9 sm:items-center sm:text-[13px]">
          <Stethoscope
            aria-hidden="true"
            className="mt-0.5 size-4 shrink-0 text-primary sm:mt-0 sm:size-[18px]"
            strokeWidth={1.7}
          />
          <span>{t("servicesEducational")}</span>
        </p>

        {/* Consultation information panel with direct-call CTA. */}
        <ConsultationInformationCard />
      </div>
    </section>
  );
}

/** Soft healthcare-blue backdrop wash behind the section content. */
function ServicesBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <div className="absolute -top-40 left-[10%] size-[36rem] rounded-full bg-[radial-gradient(circle,rgba(26,130,189,0.07)_0%,rgba(26,130,189,0)_58%)] lg:left-[8%] lg:size-[44rem]" />
      <div className="absolute -bottom-32 right-[12%] size-[30rem] rounded-full bg-[radial-gradient(circle,rgba(8,103,169,0.05)_0%,rgba(8,103,169,0)_54%)] lg:right-[10%] lg:size-[38rem]" />
    </div>
  );
}
