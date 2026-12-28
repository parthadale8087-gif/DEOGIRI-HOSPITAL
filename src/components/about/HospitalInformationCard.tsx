"use client";

import Image from "next/image";
import { Hospital, MapPin, Phone } from "lucide-react";
import { assets, hospital } from "@/lib/site";
import { useLanguage } from "@/lib/language";

type InfoRow = {
  labelKey: string;
  value: string;
  Icon: typeof Hospital;
  link?: boolean;
};

/**
 * Hospital-information card for the About Hospital section.
 *
 * A white panel, thin border, subtle shadow and tinted circular icon badges —
 * matching the homepage information strip. Built only from approved Tawde
 * facts: name, type, general address and public telephone number.
 */
export function HospitalInformationCard() {
  const { t } = useLanguage();

  const rows: readonly InfoRow[] = [
    {
      labelKey: "cardHospitalType",
      value: hospital.type,
      Icon: Hospital,
    },
    {
      labelKey: "cardAddress",
      value: hospital.addressLines.join(" "),
      Icon: MapPin,
    },
    {
      labelKey: "cardTelephone",
      value: hospital.phoneDisplay,
      Icon: Phone,
      link: true,
    },
  ];

  return (
    <div className="overflow-hidden rounded-[24px] border border-line bg-white p-6 shadow-panel ring-1 ring-navy/[0.04] sm:p-7 lg:p-8">
      <div className="flex items-center gap-3 sm:gap-3.5">
        <span
          aria-hidden="true"
          className="flex size-12 shrink-0 items-center justify-center rounded-full bg-tint ring-1 ring-line-blue sm:size-14"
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
          <p className="mt-1 text-[10px] font-bold uppercase leading-none tracking-[0.14em] text-primary sm:text-[10.5px]">
            {hospital.locationShort}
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
                className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full ring-1 sm:size-10 bg-tint text-primary ring-line-blue"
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
