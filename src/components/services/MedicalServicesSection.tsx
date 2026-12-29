"use client";

import {
  Bandage,
  BriefcaseMedical,
  HeartPulse,
  Stethoscope,
  type LucideIcon,
} from "lucide-react";
import {
  getPublishedMedicalServices,
  type MedicalServiceIcon,
} from "@/lib/site";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { FocusInformationCard } from "./FocusInformationCard";
import { useLanguage } from "@/lib/language";

const SERVICE_ICONS: Record<MedicalServiceIcon, LucideIcon> = {
  generalHealthcare: Stethoscope,
  generalSurgery: BriefcaseMedical,
  traumaCare: HeartPulse,
  laparoscopicSurgery: Bandage,
};

/**
 * Medical Services section (#services).
 *
 * Presents distinct service categories as clean cards. No procedures,
 * equipment, emergency/24-hour availability, facilities, statistics or
 * treatment claims are invented.
 */
export function MedicalServicesSection() {
  const { t } = useLanguage();

  const visibleServices = getPublishedMedicalServices();

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative bg-white py-14 sm:py-18 lg:py-24"
    >
      <div className="site-container">
        <div className="max-w-[46rem]">
          <SectionHeader
            eyebrowKey="servicesEyebrow"
            headingKey="servicesHeading"
            headingId="services-heading"
            className="mb-4 sm:mb-5"
          />
          <p className="text-[15.5px] leading-[1.72] text-ink sm:text-[16.5px]">
            {t("servicesSupportingApproved")}
          </p>
        </div>

        {visibleServices.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:mt-10 lg:gap-6 xl:grid-cols-4 xl:gap-5">
            {visibleServices.map((service) => {
              const Icon = SERVICE_ICONS[service.icon];

              return (
                <FocusInformationCard
                  key={service.id}
                  titleKey={service.titleKey}
                  descriptionKey={service.descriptionKey}
                  icon={Icon}
                />
              );
            })}
          </div>
        ) : (
          <p className="mt-8 max-w-[40rem] rounded-[20px] border border-line bg-mist px-5 py-4 text-[14px] leading-relaxed text-ink sm:mt-10">
            {t("servicesNoApprovedNotice")}
          </p>
        )}
      </div>
    </section>
  );
}
