"use client";

import { MapPin } from "lucide-react";
import { HospitalInformationCard } from "./HospitalInformationCard";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { useLanguage } from "@/lib/language";

/**
 * About Hospital section (#about).
 *
 * Editorial, factual introduction plus a hospital-information card and a
 * location summary. Built only from publicly listed facts in src/lib/site.ts —
 * no doctor photograph, duplicated hero image, founding history, ownership,
 * capacity, infrastructure, emergency/trauma capability, technology,
 * accreditation, achievements, reviews, statistics or verified credentials.
 */
export function AboutHospitalSection() {
  const { t } = useLanguage();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative py-14 sm:py-18 lg:py-24"
    >
      <div className="site-container relative z-10">
        <SectionHeader
          eyebrowKey="aboutEyebrow"
          headingKey="aboutHeading"
          headingId="about-heading"
          className="mb-6 sm:mb-8 lg:mb-10"
        />

        <div className="grid grid-cols-1 gap-y-8 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)] lg:items-start lg:gap-x-10 xl:gap-x-12">
          {/* Left column — concise factual introduction and location summary */}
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
                className="mt-0.5 size-4 shrink-0 text-accent-strong"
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
      </div>
    </section>
  );
}
