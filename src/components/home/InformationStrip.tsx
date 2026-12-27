"use client";

import {
  HeartPulse,
  Hospital,
  MapPin,
  Stethoscope,
  type LucideIcon,
} from "lucide-react";
import { doctor, hospital } from "@/lib/site";
import { useLanguage } from "@/lib/language";

type InfoItem = {
  icon: LucideIcon;
  labelKey: string;
  value: string;
  /** Optional tone override for the icon badge. */
  tone?: "blue" | "accent";
};

/** The four approved Stage 1 facts — no statistics, fees, timings or claims. */
const infoItems: readonly InfoItem[] = [
  {
    icon: Hospital,
    labelKey: "stripHospital",
    value: hospital.name,
  },
  {
    icon: HeartPulse,
    labelKey: "stripPrimaryFocus",
    value: hospital.primaryFocus,
    tone: "accent",
  },
  {
    icon: Stethoscope,
    labelKey: "stripListedMedicalSpeciality",
    value: doctor.listedSpeciality,
  },
  {
    icon: MapPin,
    labelKey: "stripLocation",
    value: hospital.locationShort,
  },
];

/**
 * Floating white information panel that overlaps the lower boundary of the
 * hero. Values use the Mane display serif; icons sit in tinted circular badges.
 * Four equal-width columns at xl keep the facts balanced and aligned.
 */
export function InformationStrip() {
  const { t } = useLanguage();

  return (
    <section
      aria-label={t("stripHospital")}
      className="relative z-20 -mt-12 sm:-mt-14 lg:-mt-16"
    >
      <div className="site-container">
        <dl className="grid grid-cols-1 overflow-hidden rounded-[26px] bg-[linear-gradient(180deg,#ffffff_0%,#fdfcf9_100%)] shadow-panel ring-1 ring-navy/[0.06] sm:grid-cols-2 sm:rounded-[30px] xl:grid-cols-4">
          {infoItems.map((item, index) => {
            const Icon = item.icon;
            const isAccent = item.tone === "accent";
            const label = t(item.labelKey);

            return (
              <div
                key={item.labelKey}
                className={`flex h-full items-center gap-3.5 border-line px-5 py-5 sm:gap-4 sm:px-6 sm:py-6 xl:gap-4 xl:px-5 xl:py-7 2xl:px-7 ${[
                  "",
                  "border-t sm:border-t-0 sm:border-l xl:border-t-0 xl:border-l",
                  "border-t sm:border-t sm:border-l-0 xl:border-t-0 xl:border-l",
                  "border-t sm:border-t sm:border-l xl:border-t-0 xl:border-l",
                ][index as number] as string}`}
              >
                <span
                  aria-hidden="true"
                  className={`flex size-12 shrink-0 items-center justify-center rounded-full ring-1 xl:size-[50px] ${
                    isAccent
                      ? "bg-blush text-accent ring-accent/10"
                      : "bg-tint text-primary ring-line-blue"
                  }`}
                >
                  <Icon
                    className="size-[22px] xl:size-[23px]"
                    strokeWidth={1.7}
                  />
                </span>

                <div className="min-w-0">
                  <dt className="text-[9.5px] font-bold uppercase leading-[1.3] tracking-[0.15em] text-muted xl:text-[10px]">
                    {label}
                  </dt>
                  <dd className="mt-1.5 font-display text-[18px] font-semibold leading-[1.22] tracking-[-0.01em] text-navy sm:text-[19px] xl:text-[20px]">
                    {item.value}
                  </dd>
                </div>
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
}
