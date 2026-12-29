"use client";

import Image from "next/image";
import { assets, doctor } from "@/lib/site";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { HospitalAssociationCard } from "./HospitalAssociationCard";
import { useLanguage } from "@/lib/language";

/**
 * Doctor Profile section (#doctor).
 *
 * A text-focused profile for Dr. Chetan S. Pawar. The sole authorised doctor
 * photograph is reserved for the homepage hero, so this section intentionally
 * uses no doctor image, stock image or synthetic portrait. Only the neutral
 * name, hospital association and location are presented. Unverified
 * qualifications, registration details, specialist titles and experience
 * remain unpublished.
 */
export function DoctorProfileSection() {
  const { t } = useLanguage();

  return (
    <section
      id="doctor"
      aria-labelledby="doctor-heading"
      className="relative border-y border-line/70 bg-mist py-14 sm:py-18 lg:py-24"
    >
      <div className="site-container">
        <SectionHeader
          eyebrowKey="doctorEyebrow"
          headingKey="doctorHeading"
          headingId="doctor-heading"
          className="mb-4 sm:mb-5"
        />
        <p className="max-w-[40rem] text-[15.5px] leading-[1.72] text-ink sm:text-[16.5px]">
          {t("doctorSupporting")}
        </p>

        <div className="mt-8 lg:mt-10">
          {/* Text-first navy identity banner — no doctor photograph */}
          <DoctorIdentityBanner />

          <div className="mt-5 grid grid-cols-1 gap-5 lg:mt-6 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:items-stretch lg:gap-6 xl:gap-7">
            {/* Neutral introduction */}
            <div className="flex h-full flex-col rounded-[28px] border border-line bg-white p-5 shadow-panel ring-1 ring-navy/[0.04] sm:p-7">
              <h3 className="font-display text-[clamp(1.5rem,4.5vw,1.85rem)] font-semibold leading-[1.1] tracking-[-0.015em] text-navy">
                {t("doctorOverviewHeading")}
              </h3>

              <p className="mt-3 text-[15px] leading-[1.75] text-ink sm:mt-4 sm:text-[16px]">
                {t("doctorIntro1")}
              </p>
              <p className="mt-2 text-[14px] leading-[1.72] text-muted sm:mt-3 sm:text-[14.5px]">
                {t("doctorIntro2")}
              </p>
            </div>

            {/* Factual profile information */}
            <HospitalAssociationCard className="h-full" />
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Full-width navy typographic banner that gives the profile a strong visual
 * identity without repeating the homepage doctor photograph.
 */
function DoctorIdentityBanner() {
  const { t } = useLanguage();

  return (
    <article className="relative overflow-hidden rounded-[28px] bg-navy p-5 text-white shadow-panel sm:p-7 lg:px-8 lg:py-7">
      <div className="flex items-center justify-between gap-4">
        <span className="flex size-[52px] shrink-0 items-center justify-center rounded-full bg-white p-2 shadow-[0_18px_36px_-18px_rgba(0,0,0,0.55)] ring-1 ring-white/20 sm:size-[58px]">
          <Image
            src={assets.hospitalEmblem.src}
            alt={assets.hospitalEmblem.alt}
            width={assets.hospitalEmblem.width}
            height={assets.hospitalEmblem.height}
            sizes="(min-width: 640px) 44px, 40px"
            className="h-[72%] w-auto select-none object-contain"
          />
        </span>

        <span className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1.5 text-[9px] font-bold uppercase leading-[1.4] tracking-[0.14em] text-white/75 sm:text-[9.5px]">
          {t("doctorProfileBadge")}
        </span>
      </div>

      <div className="mt-7 sm:mt-8 lg:flex lg:items-end lg:justify-between lg:gap-8">
        <div>
          <span
            aria-hidden="true"
            className="block h-[2px] w-10 rounded-full bg-accent"
          />
          <p className="mt-3 font-display text-[clamp(1.75rem,5vw,2.5rem)] font-semibold leading-[1.04] tracking-[-0.02em] text-white">
            {doctor.name}
          </p>
        </div>
        <p className="mt-2 max-w-[22rem] text-[13px] leading-[1.65] text-white/70 sm:mt-0 sm:text-[13.5px] lg:mt-0 lg:pb-1.5 lg:text-right">
          {t("doctorIdentitySubline")}
        </p>
      </div>
    </article>
  );
}
