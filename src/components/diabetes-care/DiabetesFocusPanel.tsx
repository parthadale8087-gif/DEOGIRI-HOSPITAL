"use client";

import { HeartPulse } from "lucide-react";
import { hospital, doctor } from "@/lib/site";
import { useLanguage } from "@/lib/language";

type FocusItem = {
  labelKey: string;
  value: string;
};

/**
 * Hospital focus panel for the Diabetes Care section.
 *
 * Presents the publicly identified hospital focus and the associated doctor's
 * listed speciality as factual label/value pairs. No additional departments or
 * unverified facilities are listed.
 */
const focusItems: readonly FocusItem[] = [
  { labelKey: "stripPrimaryFocus", value: hospital.primaryFocus },
  {
    labelKey: "stripListedMedicalSpeciality",
    value: doctor.listedSpeciality,
  },
  { labelKey: "associatedDoctor", value: doctor.name },
  { labelKey: "stripLocation", value: hospital.locationShort },
];

export function DiabetesFocusPanel() {
  const { t } = useLanguage();

  return (
    <aside
      aria-label={`${t("diabetesFocusLabel")} — ${hospital.name}`}
      className="relative overflow-hidden rounded-[30px] bg-[linear-gradient(180deg,#ffffff_0%,#fdfcf9_100%)] p-7 shadow-panel ring-1 ring-navy/[0.06] sm:p-9 lg:p-10"
    >
      <FocusDecor />

      <div className="relative z-10">
        <div className="flex items-center gap-4">
          <span
            aria-hidden="true"
            className="flex size-12 shrink-0 items-center justify-center rounded-full bg-blush text-accent ring-1 ring-accent/10 sm:size-14"
          >
            <HeartPulse
              className="size-[22px] sm:size-6"
              strokeWidth={1.8}
            />
          </span>
          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase leading-none tracking-[0.17em] text-primary sm:text-[10.5px]">
              {t("diabetesFocusLabel")}
            </p>
            <p className="mt-2 font-display text-[19px] font-semibold leading-[1.15] tracking-[-0.015em] text-navy sm:text-[21px]">
              {hospital.name}
            </p>
          </div>
        </div>

        <dl className="mt-6 divide-y divide-line border-t border-line sm:mt-7">
          {focusItems.map((item) => (
            <div
              key={item.labelKey}
              className="flex flex-col gap-1.5 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
            >
              <dt className="shrink-0 text-[9.5px] font-bold uppercase leading-none tracking-[0.14em] text-muted sm:text-[10px]">
                {t(item.labelKey)}
              </dt>
              <dd className="font-display text-[17px] font-semibold leading-[1.25] tracking-[-0.01em] text-navy sm:text-right sm:text-[18px] xl:text-[19px]">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </aside>
  );
}

/** Decorative rings, glows and subtle brand accents inside the focus panel. */
function FocusDecor() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="absolute -right-20 -top-24 size-72 rounded-full bg-[radial-gradient(circle,rgba(28,126,214,0.11)_0%,rgba(28,126,214,0)_65%)]" />
      <svg
        viewBox="0 0 240 240"
        fill="none"
        className="absolute -right-16 -top-20 w-[230px] opacity-80"
      >
        <circle
          cx="120"
          cy="120"
          r="112"
          stroke="rgba(11,78,162,0.12)"
          strokeWidth="1.5"
        />
        <circle
          cx="120"
          cy="120"
          r="82"
          stroke="rgba(200,16,46,0.13)"
          strokeWidth="1.5"
          strokeDasharray="4 8"
          strokeLinecap="round"
        />
      </svg>
      <span className="absolute -bottom-20 -left-16 size-60 rounded-full bg-[radial-gradient(circle,rgba(200,16,46,0.07)_0%,rgba(200,16,46,0)_65%)]" />
    </div>
  );
}
