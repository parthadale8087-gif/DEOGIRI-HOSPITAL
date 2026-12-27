"use client";

import Image from "next/image";
import { HeartPulse, MapPin, Phone, Stethoscope } from "lucide-react";
import { doctor, hospital } from "@/lib/site";
import { useLanguage } from "@/lib/language";

type InfoRow = {
  labelKey: string;
  value: string;
  Icon: typeof HeartPulse;
  tone?: "blue" | "accent";
  link?: boolean;
};

/**
 * Hospital-information card for the About Hospital section.
 * Built only from Mane tokens: a white panel, thin border, subtle shadow and
 * tinted circular icon badges — matching the homepage information strip.
 */
export function HospitalInformationCard() {
  const { t } = useLanguage();

  const rows: readonly InfoRow[] = [
    {
      labelKey: "stripPrimaryFocus",
      value: hospital.primaryFocus,
      Icon: HeartPulse,
      tone: "accent",
    },
    {
      labelKey: "stripListedMedicalSpeciality",
      value: doctor.listedSpeciality,
      Icon: Stethoscope,
    },
    {
      labelKey: "stripLocation",
      value: hospital.addressLines.join(" "),
      Icon: MapPin,
    },
    {
      labelKey: "contactHospital",
      value: hospital.phoneDisplay,
      Icon: Phone,
      link: true,
    },
  ];

  return (
    <div className="overflow-hidden rounded-[26px] border border-line bg-white p-7 shadow-panel ring-1 ring-navy/[0.04] sm:p-8 lg:p-9">
      <div className="flex items-center gap-4 sm:gap-5">
        <span
          aria-hidden="true"
          className="flex size-14 shrink-0 items-center justify-center rounded-full bg-tint ring-1 ring-line-blue sm:size-16"
        >
          <Image
            src="/images/mane-logo-emblem.png"
            alt=""
            width={360}
            height={406}
            sizes="56px"
            className="h-[70%] w-auto shrink-0 select-none object-contain"
          />
        </span>
        <div className="min-w-0">
          <p className="font-display text-[18px] font-semibold leading-[1.15] tracking-[-0.01em] text-navy sm:text-[20px]">
            {hospital.name}
          </p>
          <p className="mt-1.5 text-[10px] font-bold uppercase leading-none tracking-[0.14em] text-primary sm:text-[10.5px]">
            {hospital.locationShort}
          </p>
        </div>
      </div>

      <dl className="mt-7 space-y-4 border-t border-line pt-6 sm:mt-8 sm:space-y-5 sm:pt-7">
        {rows.map((row) => {
          const Icon = row.Icon;
          const isAccent = row.tone === "accent";

          return (
            <div
              key={row.labelKey}
              className="flex items-start gap-3.5 sm:gap-4"
            >
              <span
                aria-hidden="true"
                className={`mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full ring-1 sm:size-10 ${
                  isAccent
                    ? "bg-blush text-accent ring-accent/10"
                    : "bg-tint text-primary ring-line-blue"
                }`}
              >
                <Icon className="size-[17px] sm:size-[18px]" strokeWidth={1.8} />
              </span>
              <div className="min-w-0">
                <dt className="text-[10px] font-bold uppercase leading-none tracking-[0.12em] text-muted sm:text-[10.5px]">
                  {t(row.labelKey)}
                </dt>
                {row.link ? (
                  <a
                    href={hospital.phoneHref}
                    className="mt-1 inline-block text-[14px] font-bold leading-relaxed text-navy underline-offset-4 transition-colors duration-200 hover:text-primary hover:underline sm:text-[15px]"
                  >
                    {row.value}
                  </a>
                ) : (
                  <dd className="mt-1 text-[14px] leading-relaxed text-ink sm:text-[15px]">
                    {row.value}
                  </dd>
                )}
              </div>
            </div>
          );
        })}
      </dl>
    </div>
  );
}
