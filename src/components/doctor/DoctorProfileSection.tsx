"use client";

import Image from "next/image";
import {
  assets,
  doctor,
  doctorPortraitVisibility,
  doctorRegistrationVisibility,
} from "@/lib/site";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { DoctorQualificationCard } from "./DoctorQualificationCard";
import { DoctorRegistrationPanel } from "./DoctorRegistrationPanel";
import { HospitalAssociationCard } from "./HospitalAssociationCard";
import { useLanguage } from "@/lib/language";

/**
 * Doctor profile section (#doctor).
 *
 * Factual directory-style profile: name, listed speciality, supplied portrait
 * in a restrained frame, listed qualifications and the associated hospital.
 * No promotional claims, no invented credentials and no unfinished internal
 * verification notes are rendered publicly. Registration details render only
 * when `NEXT_PUBLIC_DOCTOR_REGISTRATION_PUBLISHED=true`.
 */
export function DoctorProfileSection() {
  const { t } = useLanguage();

  return (
    <section
      id="doctor"
      aria-labelledby="doctor-heading"
      className="relative py-12 sm:py-16 lg:py-20"
    >
      {/* Subtle, brand-coloured decorative glows — no new palette colours. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -top-28 -left-24 size-[40rem] rounded-full bg-[radial-gradient(circle,rgba(28,126,214,0.09)_0%,rgba(28,126,214,0)_55%)]" />
        <div className="absolute -bottom-28 right-[-6%] size-[36rem] rounded-full bg-[radial-gradient(circle,rgba(26,130,189,0.06)_0%,rgba(26,130,189,0)_58%)]" />
      </div>

      <div className="site-container relative z-10">
        <SectionHeader
          eyebrowKey="doctorEyebrow"
          headingKey="doctorName"
          headingId="doctor-heading"
          className="mb-6 sm:mb-8 lg:mb-10"
        />

        <div className="grid grid-cols-1 gap-y-7 lg:grid-cols-[minmax(0,320px)_minmax(0,1fr)] lg:items-start lg:gap-x-10 xl:gap-x-12">
          {/* Factual directory portrait */}
          <div className="mx-auto w-full max-w-[320px] lg:mx-0">
            <DoctorPhoto />
          </div>

          {/* Profile details */}
          <div>
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 border-b border-line pb-5">
              <p className="text-[10px] font-bold uppercase leading-none tracking-[0.14em] text-muted sm:text-[10.5px]">
                {t("doctorListedSpecialityLabel")}
              </p>
              <p className="text-[15px] font-bold tracking-[0.02em] text-primary sm:text-[16px]">
                {doctor.listedSpeciality}
              </p>
            </div>

            <p className="mt-4 text-[15.5px] leading-[1.75] text-ink sm:text-[16.5px]">
              {t("doctorIntro1")}
            </p>
            <p className="mt-3 text-[14px] leading-relaxed text-muted sm:text-[14.5px]">
              {t("doctorIntro2")}
            </p>

            {/* Educational qualifications */}
            <div className="mt-6 sm:mt-7">
              <h3 className="font-display text-[1.4rem] font-semibold leading-none tracking-[-0.01em] text-navy sm:text-[1.55rem]">
                {t("doctorQualificationsHeading")}
              </h3>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:gap-4 sm:grid-cols-2">
                {doctor.qualifications.map((qualification) => (
                  <DoctorQualificationCard
                    key={qualification.name}
                    qualification={qualification}
                  />
                ))}
              </div>
            </div>

            {/* Associated hospital */}
            <HospitalAssociationCard className="mt-4" />

            {/* Registration details render only when verified & published. */}
            {doctorRegistrationVisibility.published ? (
              <DoctorRegistrationPanel className="mt-6" />
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Doctor photograph area — original supplied photo, unaltered, in a restrained
 * factual directory card when enabled. An explicit env opt-out restores the
 * brand-led non-photographic card.
 */
function DoctorPhoto() {
  const { t } = useLanguage();

  if (doctorPortraitVisibility.approved) {
    return (
      <figure className="overflow-hidden rounded-[24px] border border-line bg-white p-2 shadow-portrait ring-1 ring-navy/[0.04]">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[18px] bg-tint">
          <Image
            src={assets.doctorPortrait.src}
            alt={assets.doctorPortrait.alt}
            width={assets.doctorPortrait.width}
            height={assets.doctorPortrait.height}
            sizes="(min-width: 1024px) 320px, (min-width: 640px) 320px, 80vw"
            className="h-full w-full object-cover"
            style={{ objectPosition: assets.doctorPortrait.objectPosition }}
            loading="lazy"
          />
        </div>
        <figcaption className="px-2.5 pb-1.5 pt-3.5">
          <p className="font-display text-[16px] font-semibold leading-none tracking-[-0.01em] text-navy sm:text-[17px]">
            {t("doctorName")}
          </p>
          <p className="mt-1.5 text-[9.5px] font-bold uppercase leading-[1.5] tracking-[0.12em] text-muted">
            {t("doctorListedSpecialityLabel")} · {doctor.listedSpeciality}
          </p>
        </figcaption>
      </figure>
    );
  }

  return <PortraitPlaceholder />;
}

/**
 * Brand-consistent non-photographic card kept as an explicit opt-out when
 * `NEXT_PUBLIC_DOCTOR_PORTRAIT_APPROVED=false`. Built only from Tawde design
 * tokens and the supplied emblem — no synthetic photo.
 */
function PortraitPlaceholder() {
  const { t } = useLanguage();

  return (
    <div className="overflow-hidden rounded-[24px] border border-line bg-white p-2 shadow-portrait ring-1 ring-navy/[0.04]">
      <div className="relative flex aspect-[4/5] flex-col items-center justify-center overflow-hidden rounded-[18px] bg-[linear-gradient(165deg,#102b43_0%,#0867a9_40%,#0867a9_100%)] px-5 pb-10 text-center">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/2 top-1/2 size-[118%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10" />
          <div className="absolute left-1/2 top-1/2 size-[86%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10" />
          <svg
            viewBox="0 0 340 80"
            fill="none"
            className="absolute inset-x-0 bottom-5 h-8 w-full opacity-35"
          >
            <path
              d="M0 42h86l10-16 14 32 12-46 15 52 11-28 9 12h183"
              stroke="#FFFFFF"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <div className="relative flex size-[92px] items-center justify-center rounded-full bg-white shadow-[0_24px_48px_-18px_rgba(0,0,0,0.55)] ring-[6px] ring-white/15">
          <Image
            src={assets.hospitalEmblem.src}
            alt={assets.hospitalEmblem.alt}
            width={assets.hospitalEmblem.width}
            height={assets.hospitalEmblem.height}
            sizes="64px"
            className="h-[74%] w-auto select-none object-contain"
          />
        </div>
        <p className="relative mt-5 text-[10px] font-bold uppercase leading-none tracking-[0.18em] text-white/65">
          {t("doctorListedSpecialityLabel")}
        </p>
        <p className="relative mt-2 font-display text-[24px] font-semibold leading-none tracking-[-0.015em] text-white">
          {doctor.listedSpeciality}
        </p>
      </div>
      <div className="px-2.5 pb-1.5 pt-3.5">
        <p className="font-display text-[16px] font-semibold leading-none tracking-[-0.01em] text-navy sm:text-[17px]">
          {t("doctorName")}
        </p>
        <p className="mt-1.5 text-[9.5px] font-bold uppercase leading-[1.5] tracking-[0.12em] text-muted">
          {t("doctorPhotoCaption")}
        </p>
      </div>
    </div>
  );
}
