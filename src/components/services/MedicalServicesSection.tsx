"use client";

import {
  Bandage,
  BriefcaseMedical,
  HeartPulse,
  Info,
  Stethoscope,
  type LucideIcon,
} from "lucide-react";
import {
  demoMode,
  getPublishedMedicalServices,
  medicalServices,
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
 * Presents distinct directory-listed service categories as provisional cards in
 * demo/noindex mode, each clearly marked as pending hospital confirmation. In
 * approved production mode only services with both `verificationStatus:
 * "approved"` and `publicationStatus: "published"` are shown.
 *
 * No procedures, equipment, emergency/24-hour availability, facilities,
 * statistics or treatment claims are invented.
 */
export function MedicalServicesSection() {
  const { t } = useLanguage();

  const visibleServices = demoMode
    ? medicalServices
    : getPublishedMedicalServices();
  const hasPendingServices = visibleServices.some(
    (service) =>
      service.verificationStatus !== "approved" ||
      service.publicationStatus !== "published",
  );
  const showPreviewNotice = demoMode || hasPendingServices;
  const supportingKey = demoMode
    ? "servicesSupportingDemo"
    : visibleServices.length > 0
      ? "servicesSupportingApproved"
      : "servicesSupportingEmpty";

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
            {t(supportingKey)}
          </p>
        </div>

        {showPreviewNotice ? (
          <div
            role="note"
            className="mt-6 flex max-w-[52rem] items-start gap-3 rounded-[20px] border border-accent/20 bg-tint/55 px-4 py-3.5 sm:mt-7 sm:px-5"
          >
            <Info
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0 text-accent-strong"
              strokeWidth={1.9}
            />
            <p className="text-[12.5px] leading-relaxed text-ink sm:text-[13px]">
              <span className="font-bold text-navy">
                {t("servicesDemoLabel")}:{" "}
              </span>
              {t("servicesDemoNotice")}
            </p>
          </div>
        ) : null}

        {visibleServices.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:mt-10 lg:gap-6 xl:grid-cols-4 xl:gap-5">
            {visibleServices.map((service) => {
              const Icon = SERVICE_ICONS[service.icon];
              const pending =
                service.verificationStatus !== "approved" ||
                service.publicationStatus !== "published";

              return (
                <FocusInformationCard
                  key={service.id}
                  titleKey={service.titleKey}
                  descriptionKey={service.descriptionKey}
                  statusKey={pending ? "servicesPendingLabel" : undefined}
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
