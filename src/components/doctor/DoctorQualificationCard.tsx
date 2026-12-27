"use client";

import { GraduationCap } from "lucide-react";
import type { DoctorQualification } from "@/lib/site";
import { useLanguage } from "@/lib/language";

/**
 * Compact academic-qualification card for the Doctor profile.
 *
 * Shows only the listed qualification names (MBBS, Diploma). No invented
 * title or awarding university is displayed, and no internal verification
 * notes are rendered publicly.
 */
export function DoctorQualificationCard({
  qualification,
}: {
  qualification: DoctorQualification;
}) {
  const { t } = useLanguage();
  const label =
    qualification.name === "Diploma"
      ? t("doctorQualificationsPlaceholder")
      : qualification.name;

  return (
    <div className="flex items-center gap-4 rounded-[20px] border border-line bg-white p-5 shadow-panel ring-1 ring-navy/[0.04] sm:gap-5 sm:p-6">
      <span
        aria-hidden="true"
        className="flex size-11 shrink-0 items-center justify-center rounded-full bg-tint text-primary ring-1 ring-line-blue"
      >
        <GraduationCap className="size-5" strokeWidth={1.8} />
      </span>
      <div className="min-w-0">
        <h4 className="font-display text-[21px] font-semibold leading-none tracking-[-0.01em] text-navy sm:text-[23px]">
          {label}
        </h4>
        <p className="mt-2 text-[9.5px] font-bold uppercase leading-none tracking-[0.13em] text-muted sm:text-[10px]">
          {t("doctorQualificationListedLabel")}
        </p>
      </div>
    </div>
  );
}
