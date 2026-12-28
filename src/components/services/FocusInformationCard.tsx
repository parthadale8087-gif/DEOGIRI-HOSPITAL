"use client";

import type { LucideIcon } from "lucide-react";
import { useLanguage } from "@/lib/language";

type FocusInformationCardProps = {
  /** Translation key for the card title (e.g. "Diabetes Care" / "Endocrinology"). */
  titleKey: string;
  /** Translation key for the classification label (e.g. "Hospital Focus" / "Listed Doctor Speciality"). */
  classificationKey: string;
  /** Translation key for the card description. */
  descriptionKey: string;
  /** Icon shown in the tinted badge. */
  icon: LucideIcon;
  /** Optional tone override for the icon badge. */
  tone?: "blue" | "accent";
};

/**
 * Single information card for the Medical Services & Consultation section.
 *
 * Clearly distinguishes the hospital's publicly identified focus from the
 * associated doctor's listed medical speciality. Neither is presented as an
 * independently verified department.
 */
export function FocusInformationCard({
  titleKey,
  classificationKey,
  descriptionKey,
  icon: Icon,
  tone = "blue",
}: FocusInformationCardProps) {
  const { t } = useLanguage();
  const isAccent = tone === "accent";

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-[24px] border border-line bg-white p-5 shadow-panel ring-1 ring-navy/[0.04] sm:p-6">
      <div className="flex items-center gap-3 sm:gap-3.5">
        <span
          aria-hidden="true"
          className={`flex size-10 shrink-0 items-center justify-center rounded-full ring-1 sm:size-11 ${
            isAccent
              ? "bg-blush text-accent ring-accent/10"
              : "bg-tint text-primary ring-line-blue"
          }`}
        >
          <Icon className="size-[19px] sm:size-[20px]" strokeWidth={1.8} />
        </span>
        <p className="text-[9.5px] font-bold uppercase leading-[1.4] tracking-[0.14em] text-primary sm:text-[10px]">
          {t(classificationKey)}
        </p>
      </div>

      <h3 className="mt-4 font-display text-[1.4rem] font-semibold leading-[1.1] tracking-[-0.02em] text-navy sm:text-[1.55rem]">
        {t(titleKey)}
      </h3>

      <p className="mt-3 text-[14.5px] leading-[1.72] text-ink sm:text-[15px]">
        {t(descriptionKey)}
      </p>
    </article>
  );
}
