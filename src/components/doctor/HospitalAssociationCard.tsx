"use client";

import Image from "next/image";
import { MapPin, Phone } from "lucide-react";
import { assets, doctor } from "@/lib/site";
import { useLanguage } from "@/lib/language";

/**
 * Hospital-association panel for the Doctor profile. Lists the associated
 * hospital, its general location and the public hospital telephone number.
 * No internal notes or disclaimers are rendered publicly.
 */
export function HospitalAssociationCard({
  className,
}: {
  className?: string;
}) {
  const { t } = useLanguage();
  const { associatedHospital, hospitalContact } = doctor;

  return (
    <div
      className={`rounded-[24px] border border-line bg-white p-6 shadow-panel ring-1 ring-navy/[0.04] sm:p-7 ${className ?? ""}`}
    >
      <div className="flex items-center gap-3.5">
        <span
          aria-hidden="true"
          className="flex size-11 shrink-0 items-center justify-center rounded-full bg-tint ring-1 ring-line-blue"
        >
          <Image
            src={assets.hospitalEmblem.src}
            alt={assets.hospitalEmblem.alt}
            width={assets.hospitalEmblem.width}
            height={assets.hospitalEmblem.height}
            sizes="44px"
            className="h-[70%] w-auto select-none object-contain"
          />
        </span>
        <div className="min-w-0">
          <p className="text-[10px] font-bold uppercase leading-none tracking-[0.14em] text-primary sm:text-[10.5px]">
            {t("doctorAssociationHeading")}
          </p>
          <p className="mt-1.5 font-display text-[18px] font-semibold leading-[1.15] tracking-[-0.01em] text-navy sm:text-[19px]">
            {associatedHospital.name}
          </p>
        </div>
      </div>

      <dl className="mt-5 grid grid-cols-1 gap-4 border-t border-line pt-5 sm:grid-cols-2 sm:gap-6">
        <div>
          <dt className="text-[10px] font-bold uppercase leading-none tracking-[0.12em] text-muted sm:text-[10.5px]">
            {t("stripLocation")}
          </dt>
          <dd className="mt-2 flex items-start gap-2 text-[13.5px] leading-relaxed text-ink sm:text-[14px]">
            <MapPin
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0 text-primary"
              strokeWidth={1.9}
            />
            <span>{associatedHospital.location}</span>
          </dd>
        </div>
        <div>
          <dt className="text-[10px] font-bold uppercase leading-none tracking-[0.12em] text-muted sm:text-[10.5px]">
            {t("publicHospitalContact")}
          </dt>
          <dd className="mt-2">
            <a
              href={hospitalContact.href}
              className="inline-flex items-center gap-2 text-[14px] font-bold leading-none text-navy underline-offset-4 transition-colors duration-200 hover:text-primary hover:underline sm:text-[15px]"
            >
              <Phone
                aria-hidden="true"
                className="size-4 shrink-0 text-accent"
                strokeWidth={2}
              />
              {hospitalContact.display}
            </a>
          </dd>
        </div>
      </dl>
    </div>
  );
}
