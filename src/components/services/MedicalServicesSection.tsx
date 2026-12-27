"use client";

import { HeartPulse, Stethoscope } from "lucide-react";

import { FocusInformationCard } from "./FocusInformationCard";
import { ConsultationInformationCard } from "./ConsultationInformationCard";
import { useLanguage } from "@/lib/language";

/**
 * Medical Services & Consultation section (#services).
 *
 * Communicates only what is supported by research: the hospital's publicly
 * identified focus (Diabetes Care) and the associated doctor's listed
 * speciality (Endocrinology), clearly distinguished from one another. No
 * invented service catalogue, facilities or procedures are advertised.
 * Built only from Mane design tokens, lucide icons and CSS/SVG decoration.
 */
export function MedicalServicesSection() {
  const { t } = useLanguage();

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative isolate overflow-hidden py-16 sm:py-20 lg:py-24"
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
            className="mt-4 font-display text-[clamp(2.1rem,8vw,2.65rem)] font-semibold leading-[1.02] tracking-[-0.02em] text-balance text-navy sm:mt-5"
          >
            {t("servicesHeading")}
          </h2>

          <span
            aria-hidden="true"
            className="mt-5 block h-[2px] w-11 rounded-full bg-accent sm:mt-6"
          />

          <p className="mt-5 max-w-[36rem] text-[15.5px] leading-[1.72] text-ink sm:text-[16.5px] lg:text-[17px]">
            {t("servicesSupporting")}
          </p>
        </div>

        {/* Two distinct information areas: hospital focus vs doctor speciality. */}
        <div className="mt-10 grid gap-5 sm:gap-6 lg:mt-12 lg:grid-cols-2 lg:gap-8">
          <FocusInformationCard
            titleKey="servicesArea0Title"
            classificationKey="servicesArea0Classification"
            descriptionKey="servicesArea0Description"
            icon={HeartPulse}
            tone="accent"
          />
          <FocusInformationCard
            titleKey="servicesArea1Title"
            classificationKey="servicesArea1Classification"
            descriptionKey="servicesArea1Description"
            icon={Stethoscope}
          />
        </div>

        {/* Small general educational note (not personal medical advice). */}
        <p className="mt-8 flex max-w-[46rem] items-start gap-2.5 text-[12.5px] leading-relaxed text-muted sm:mt-9 sm:items-center sm:text-[13px]">
          <HeartPulse
            aria-hidden="true"
            className="mt-0.5 size-4 shrink-0 text-accent sm:mt-0 sm:size-[18px]"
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

/** Soft backdrop wash behind the section content. */
function ServicesBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <div className="absolute -top-40 left-[10%] size-[36rem] rounded-full bg-[radial-gradient(circle,rgba(11,78,162,0.07)_0%,rgba(11,78,162,0)_58%)] lg:left-[8%] lg:size-[44rem]" />
      <div className="absolute -bottom-32 right-[12%] size-[30rem] rounded-full bg-[radial-gradient(circle,rgba(200,16,46,0.05)_0%,rgba(200,16,46,0)_54%)] lg:right-[10%] lg:size-[38rem]" />
    </div>
  );
}
