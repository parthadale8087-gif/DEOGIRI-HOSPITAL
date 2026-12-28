"use client";

import { ArrowRight, Phone } from "lucide-react";
import { hospital } from "@/lib/site";
import { pillButtonBase, primaryPill, secondaryPill } from "@/lib/styles";
import { useLanguage } from "@/lib/language";

type HeroButtonsProps = {
  className?: string;
};

/**
 * Primary hero actions.
 *
 * CALL HOSPITAL — dials the publicly listed hospital contact number directly.
 * ABOUT HOSPITAL — scrolls to the About Hospital section.
 *
 * No booking form, no appointment confirmation and no messaging-app claim:
 * WhatsApp is not assumed to be enabled and is handled in a later stage after
 * hospital verification.
 */
export function HeroButtons({ className = "" }: HeroButtonsProps) {
  const { t } = useLanguage();

  return (
    <div className={className}>
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        <a
          href={hospital.phoneHref}
          aria-label={t("heroCallHospital")}
          className={`${pillButtonBase} ${primaryPill} group h-[54px] w-full gap-2.5 px-5 text-[11px] tracking-[0.09em] xs:px-6 xs:text-[11.5px] xs:tracking-[0.1em] sm:h-[56px] sm:w-auto sm:px-7 sm:text-[12px]`}
        >
          <Phone
            aria-hidden="true"
            className="size-[17px] shrink-0"
            strokeWidth={2}
          />
          <span>{t("heroCallHospital")}</span>
        </a>
        <a
          href="#about"
          aria-label={t("heroAboutHospital")}
          className={`${pillButtonBase} ${secondaryPill} h-[54px] w-full gap-2.5 px-6 text-[11px] tracking-[0.09em] xs:text-[11.5px] xs:tracking-[0.1em] sm:h-[56px] sm:w-auto sm:px-7 sm:text-[12px]`}
        >
          <span>{t("heroAboutHospital")}</span>
          <ArrowRight
            aria-hidden="true"
            className="size-4 shrink-0 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5"
            strokeWidth={2.2}
          />
        </a>
      </div>
    </div>
  );
}
