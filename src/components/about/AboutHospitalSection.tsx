"use client";

import { MapPin, Stethoscope } from "lucide-react";
import { HospitalInformationCard } from "./HospitalInformationCard";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { doctor } from "@/lib/site";
import { useLanguage } from "@/lib/language";

/**
 * About Hospital section (#about).
 *
 * Editorial, factual introduction plus a hospital-information card, a
 * location summary and a concise associated-doctor panel. Built only from
 * publicly listed facts in src/lib/site.ts — no claims about founding
 * history, infrastructure, facilities, experience or verified credentials.
 */
export function AboutHospitalSection() {
  const { t } = useLanguage();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative py-12 sm:py-16 lg:py-20"
    >
      {/* Subtle, brand-coloured decorative glows — no new palette colours. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -top-32 -right-24 size-[44rem] rounded-full bg-[radial-gradient(circle,rgba(10,61,130,0.10)_0%,rgba(10,61,130,0)_58%)]" />
        <div className="absolute -bottom-24 left-[-8%] size-[34rem] rounded-full bg-[radial-gradient(circle,rgba(8,103,169,0.06)_0%,rgba(8,103,169,0)_60%)]" />
      </div>

      <div className="site-container relative z-10">
        <SectionHeader
          eyebrowKey="aboutEyebrow"
          headingKey="aboutHeading"
          headingId="about-heading"
          className="mb-6 sm:mb-8 lg:mb-10"
        />

        <div className="grid grid-cols-1 gap-y-8 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)] lg:items-start lg:gap-x-10 xl:gap-x-12">
          {/* Left column — concise introduction and location summary */}
          <div className="lg:pt-2">
            <p className="text-[15.5px] leading-[1.75] text-ink sm:text-[16.5px]">
              {t("aboutIntro1")}
            </p>
            <p className="mt-5 text-[15.5px] leading-[1.75] text-ink sm:mt-6 sm:text-[16.5px]">
              {t("aboutIntro2")}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3 border-t border-line pt-5 sm:mt-7 sm:pt-6">
              <span
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0 text-primary"
              >
                <MapPin strokeWidth={1.9} />
              </span>
              <p className="font-display text-[16px] font-semibold leading-snug tracking-[-0.01em] text-navy sm:text-[17px]">
                {t("aboutLocationSummary")}
              </p>
            </div>
          </div>

          {/* Right column — hospital information card */}
          <div>
            <HospitalInformationCard />
          </div>
        </div>

        {/* Concise associated-doctor panel */}
        <div className="mt-8 flex flex-col gap-4 rounded-[24px] border border-line bg-mist p-6 sm:mt-10 sm:p-7 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
          <div className="flex items-start gap-4">
            <span
              aria-hidden="true"
              className="flex size-11 shrink-0 items-center justify-center rounded-full bg-tint text-primary ring-1 ring-line-blue"
            >
              <Stethoscope className="size-5" strokeWidth={1.8} />
            </span>
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase leading-none tracking-[0.14em] text-primary sm:text-[10.5px]">
                {t("aboutAssociationLabel")}
              </p>
              <p className="mt-1.5 font-display text-[18px] font-semibold leading-none tracking-[-0.01em] text-navy sm:text-[20px]">
                {doctor.name}
              </p>
              <p className="mt-2 text-[13.5px] leading-relaxed text-ink sm:text-[14px]">
                {t("aboutAssociationPrefix")}
                <span className="font-semibold text-primary">
                  {doctor.listedSpeciality}
                </span>
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-2.5 border-t border-line/80 pt-4 lg:items-end lg:border-t-0 lg:pt-0 lg:text-right">
            <p className="text-[13px] leading-relaxed text-muted sm:text-[13.5px]">
              {t("aboutAssociationNote")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
