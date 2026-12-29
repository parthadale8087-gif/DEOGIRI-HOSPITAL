"use client";

import Image from "next/image";
import { Hospital, MapPin, Navigation } from "lucide-react";
import { assets, hospital } from "@/lib/site";
import { useLanguage } from "@/lib/language";

type InfoRow = {
  labelKey: string;
  value: string;
  Icon: typeof Hospital;
};

/**
 * Hospital-information card for the About Hospital section.
 *
 * Built only from factual, publicly listed details: name, designation,
 * address and locality. No phone action, map pin or unverified claim is shown.
 */
export function HospitalInformationCard() {
  const { t } = useLanguage();

  const rows: readonly InfoRow[] = [
    {
      labelKey: "cardPublicListing",
      value: hospital.designation,
      Icon: Hospital,
    },
    {
      labelKey: "cardAddress",
      value: hospital.addressLines.join(" "),
      Icon: MapPin,
    },
    {
      labelKey: "cardLocation",
      value: hospital.locationShort,
      Icon: Navigation,
    },
  ];

  return (
    <div className="overflow-hidden rounded-[24px] border border-line bg-white p-6 shadow-panel ring-1 ring-navy/[0.04] sm:p-7 lg:p-8">
      <div className="flex items-center gap-3 sm:gap-3.5">
        <span
          aria-hidden="true"
          className="flex size-12 shrink-0 items-center justify-center rounded-full bg-tint ring-1 ring-accent/20 sm:size-14"
        >
          <Image
            src={assets.hospitalEmblem.src}
            alt={assets.hospitalEmblem.alt}
            width={assets.hospitalEmblem.width}
            height={assets.hospitalEmblem.height}
            sizes="56px"
            className="h-[70%] w-auto shrink-0 select-none object-contain"
          />
        </span>
        <div className="min-w-0">
          <p className="font-display text-[17px] font-semibold leading-[1.15] tracking-[-0.01em] text-navy sm:text-[19px]">
            {hospital.name}
          </p>
          <p className="mt-1 text-[10px] font-bold uppercase leading-none tracking-[0.14em] text-accent-strong sm:text-[10.5px]">
            {hospital.designation}
          </p>
        </div>
      </div>

      <dl className="mt-6 space-y-3 border-t border-line pt-5 sm:mt-7 sm:space-y-4 sm:pt-6">
        {rows.map((row) => {
          const Icon = row.Icon;

          return (
            <div
              key={row.labelKey}
              className="flex items-start gap-3.5 sm:gap-4"
            >
              <span
                aria-hidden="true"
                className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full bg-tint text-accent-strong ring-1 ring-accent/20 sm:size-10"
              >
                <Icon className="size-[17px] sm:size-[18px]" strokeWidth={1.8} />
              </span>
              <div className="min-w-0">
                <dt className="text-[10px] font-bold uppercase leading-none tracking-[0.12em] text-muted sm:text-[10.5px]">
                  {t(row.labelKey)}
                </dt>
                <dd className="mt-1 text-[14px] leading-relaxed text-ink sm:text-[15px]">
                  {row.value}
                </dd>
              </div>
            </div>
          );
        })}
      </dl>
    </div>
  );
}
