"use client";

import { ShieldCheck } from "lucide-react";
import { doctor, doctorRegistrationVisibility } from "@/lib/site";
import { useLanguage } from "@/lib/language";

/**
 * Professional-registration panel.
 *
 * Hidden entirely while registration details are unverified or unpublished —
 * no "withheld" or "pending confirmation" messages are shown to visitors.
 * Renders factual council / number / year values only when
 * `NEXT_PUBLIC_DOCTOR_REGISTRATION_PUBLISHED=true` after hospital verification.
 */
export function DoctorRegistrationPanel({
  className,
}: {
  className?: string;
}) {
  const { t } = useLanguage();

  if (!doctorRegistrationVisibility.published) {
    return null;
  }

  const { council, registrationNumber, registrationYear } = doctor.registration;

  return (
    <div
      className={`rounded-[24px] border border-line bg-white p-6 shadow-panel ring-1 ring-navy/[0.04] sm:p-7 ${className ?? ""}`}
    >
      <div className="flex items-start gap-3">
        <span
          aria-hidden="true"
          className="flex size-10 shrink-0 items-center justify-center rounded-full bg-tint text-primary ring-1 ring-line-blue"
        >
          <ShieldCheck className="size-[18px]" strokeWidth={1.8} />
        </span>
        <div className="min-w-0">
          <h4 className="font-display text-[17px] font-semibold leading-none tracking-[-0.01em] text-navy sm:text-[19px]">
            {t("doctorRegistrationHeading")}
          </h4>
          <p className="mt-2 text-[12.5px] leading-relaxed text-muted sm:text-[13px]">
            {t("doctorRegistrationNote")}
          </p>
        </div>
      </div>

      <dl className="mt-5 grid grid-cols-1 gap-4 border-t border-line pt-5 sm:grid-cols-3 sm:gap-6">
        <div>
          <dt className="text-[10px] font-bold uppercase leading-none tracking-[0.12em] text-muted sm:text-[10.5px]">
            {t("registrationMedicalCouncil")}
          </dt>
          <dd className="mt-2 text-[13.5px] leading-snug text-ink sm:text-[14px]">
            {council}
          </dd>
        </div>
        <div>
          <dt className="text-[10px] font-bold uppercase leading-none tracking-[0.12em] text-muted sm:text-[10.5px]">
            {t("registrationRegistrationNumber")}
          </dt>
          <dd className="mt-2 text-[13.5px] font-semibold leading-none text-navy sm:text-[14px]">
            {registrationNumber}
          </dd>
        </div>
        <div>
          <dt className="text-[10px] font-bold uppercase leading-none tracking-[0.12em] text-muted sm:text-[10.5px]">
            {t("registrationRegistrationYear")}
          </dt>
          <dd className="mt-2 text-[13.5px] leading-none text-ink sm:text-[14px]">
            {registrationYear}
          </dd>
        </div>
      </dl>
    </div>
  );
}
