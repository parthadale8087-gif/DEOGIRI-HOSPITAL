"use client";

import Image from "next/image";
import { assets, portraitApproval } from "@/lib/site";
import { useLanguage } from "@/lib/language";

/**
 * Homepage hero doctor visual for Dr. Chetan S. Pawar.
 *
 * The sole authorised supplied photograph is shown unaltered inside the arched
 * portrait frame with responsive `object-cover` cropping focused on the face.
 * This is the only section allowed to render the doctor photograph. The focal
 * point is configured centrally in `assets.doctorPortrait`. Setting
 * `NEXT_PUBLIC_PORTRAIT_APPROVED=false` explicitly is an opt-out that restores
 * the brand-led placeholder for the same frame.
 */
export function DoctorPortrait() {
  if (!portraitApproval.confirmed) {
    return <BrandPortraitPanel />;
  }

  return (
    <div className="relative rounded-t-full rounded-b-[2.25rem] bg-white p-1.5 shadow-portrait ring-1 ring-line sm:p-2">
      <div className="relative aspect-[4/5] overflow-hidden rounded-t-full rounded-b-[1.85rem] bg-tint">
        <Image
          src={assets.doctorPortrait.src}
          alt={assets.doctorPortrait.alt}
          fill
          preload
          fetchPriority="high"
          sizes="(min-width: 1536px) 436px, (min-width: 1280px) 408px, (min-width: 1024px) 340px, (min-width: 768px) 372px, (min-width: 640px) 340px, (min-width: 380px) 292px, 268px"
          className="object-cover"
          style={{ objectPosition: assets.doctorPortrait.objectPosition }}
        />
      </div>
    </div>
  );
}

/**
 * Brand-led stand-in kept as an explicit opt-out when
 * NEXT_PUBLIC_PORTRAIT_APPROVED=false. Built only from Deogiri design tokens
 * and the supplied emblem.
 */
function BrandPortraitPanel() {
  const { t } = useLanguage();

  return (
    <div className="relative rounded-t-full rounded-b-[2.25rem] bg-white p-1.5 shadow-portrait ring-1 ring-line sm:p-2">
      <div className="relative flex aspect-[4/5] flex-col items-center justify-center overflow-hidden rounded-t-full rounded-b-[1.85rem] bg-navy px-5 pb-24 pt-8 text-center sm:px-7 sm:pb-16 sm:pt-12 lg:pb-20">
        <p className="relative text-[8px] font-bold uppercase leading-none tracking-[0.22em] text-white/70 sm:text-[8.5px]">
          {t("heroLocationPill")}
        </p>

        <div className="relative mt-4 flex size-[100px] items-center justify-center rounded-full bg-white shadow-float xs:size-[112px] sm:mt-6 sm:size-[132px] xl:size-[148px]">
          <Image
            src={assets.hospitalEmblem.src}
            alt={assets.hospitalEmblem.alt}
            width={assets.hospitalEmblem.width}
            height={assets.hospitalEmblem.height}
            sizes="(min-width: 1280px) 96px, (min-width: 640px) 88px, 72px"
            className="h-[76%] w-auto select-none object-contain"
          />
        </div>

        <p className="relative mt-4 font-display text-[22px] font-semibold leading-none tracking-[-0.01em] text-white xs:text-[24px] sm:mt-6 sm:text-[30px] xl:text-[33px]">
          {t("heroH1Part1")} {t("heroH1Part2")}
        </p>
        <p className="relative mt-2 text-[8.5px] font-bold uppercase leading-[1.5] tracking-[0.2em] text-white/75 sm:text-[9px]">
          {t("heroSupport")}
        </p>
        <span
          aria-hidden="true"
          className="relative mt-3 block h-[2px] w-8 rounded-full bg-accent sm:mt-4"
        />
      </div>
    </div>
  );
}
