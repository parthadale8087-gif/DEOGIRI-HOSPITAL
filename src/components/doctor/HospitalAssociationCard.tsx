"use client";

import { Hospital, MapPin, UserRound, type LucideIcon } from "lucide-react";
import { doctor, hospital } from "@/lib/site";
import { useLanguage } from "@/lib/language";

type InfoRow = {
  id: string;
  labelKey: string;
  value: string;
  Icon: LucideIcon;
};

/**
 * Factual profile-information card for the Doctor Profile section.
 *
 * Displays only the doctor's authorised public name, hospital association and
 * locality. No unverified qualification, registration, specialist title,
 * experience, phone number or additional employment history is rendered.
 */
export function HospitalAssociationCard({
  className,
}: {
  className?: string;
}) {
  const { t } = useLanguage();

  const rows: readonly InfoRow[] = [
    {
      id: "name",
      labelKey: "doctorInfoNameLabel",
      value: doctor.name,
      Icon: UserRound,
    },
    {
      id: "association",
      labelKey: "doctorAssociationLabel",
      value: hospital.fullName,
      Icon: Hospital,
    },
    {
      id: "location",
      labelKey: "doctorLocationLabel",
      value: t("doctorLocationValue"),
      Icon: MapPin,
    },
  ];

  return (
    <div
      className={`flex flex-col rounded-[28px] border border-line bg-white p-6 shadow-panel ring-1 ring-navy/[0.04] sm:p-8 ${className ?? ""}`}
    >
      <h3 className="font-display text-[clamp(1.5rem,4.5vw,1.85rem)] font-semibold leading-[1.1] tracking-[-0.015em] text-navy">
        {t("doctorInfoHeading")}
      </h3>

      <dl className="mt-4 flex-1 divide-y divide-line/80 border-t border-line sm:mt-5">
        {rows.map((row) => {
          const Icon = row.Icon;

          return (
            <div
              key={row.id}
              className="flex items-start gap-3 py-4 first:pt-4 last:pb-0 sm:gap-3.5"
            >
              <span
                aria-hidden="true"
                className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-mist text-accent-strong ring-1 ring-accent/15"
              >
                <Icon className="size-4" strokeWidth={1.8} />
              </span>
              <div className="min-w-0">
                <dt className="text-[9.5px] font-bold uppercase leading-none tracking-[0.13em] text-muted sm:text-[10px]">
                  {t(row.labelKey)}
                </dt>
                <dd className="mt-1.5 text-[14px] leading-relaxed text-ink sm:text-[14.5px]">
                  <span className="block">{row.value}</span>
                </dd>
              </div>
            </div>
          );
        })}
      </dl>
    </div>
  );
}
