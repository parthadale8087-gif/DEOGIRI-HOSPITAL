"use client";

import { Phone, ArrowRight } from "lucide-react";
import { hospital } from "@/lib/site";
import { pillButtonBase } from "@/lib/styles";
import { useLanguage } from "@/lib/language";

type HeroButtonsProps = {
  /** Additional Tailwind classes. */
  className?: string;
};

/**
 * Primary hero call-to-actions.
 *
 * Button 1 — Call Hospital: triggers a telephone call to the hospital's
 * confirmed main number (+91 90676 86975) via tel:.
 * Button 2 — About Hospital: scrolls to the existing About Hospital section.
 *
 * No WhatsApp or appointment form is opened here. The patient reaches the
 * appointment form through the header/Appointment section instead.
 */
export function HeroButtons({ className = "" }: HeroButtonsProps) {
  const { t } = useLanguage();

  return (
    <div className={className}>
      <div className="flex flex-col gap-3 sm:flex-row sm:gap-3">
        <a
          href={hospital.phoneHref}
          aria-label={t("heroCallHospital")}
          className={`${pillButtonBase} bg-navy text-white shadow-cta-blue hover:bg-primary-strong hover:text-white group h-[58px] w-full sm:w-[195px] items-center justify-center gap-2.5 px-6 text-[12px] font-semibold tracking-[0.09em] uppercase`}
        >
          <Phone
            aria-hidden="true"
            className="size-[17px] shrink-0 sm:size-[18px]"
            strokeWidth={2}
          />
          <span className="whitespace-nowrap">{t("heroCallHospital")}</span>
        </a>
        <a
          href="#about"
          aria-label={t("heroAboutHospital")}
          className={`${pillButtonBase} border border-navy/20 bg-white text-navy hover:bg-mist group h-[58px] w-full sm:w-[209px] items-center justify-center gap-2.5 px-6 text-[12px] font-semibold tracking-[0.09em] uppercase`}
        >
          <span className="whitespace-nowrap">{t("heroAboutHospital")}</span>
          <ArrowRight
            aria-hidden="true"
            className="size-4 shrink-0 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5"
            strokeWidth={2.2}
          />
        </a>
      </div>

      <p className="mt-5 flex items-center gap-1.5 text-[11.5px] leading-relaxed text-muted sm:mt-6 sm:text-[12px]">
        <span
          aria-hidden="true"
          className="flex size-3.5 shrink-0 items-center justify-center rounded-full bg-tint text-accent-strong ring-1 ring-accent/20"
        >
          <Phone className="size-[15px]" strokeWidth={1.9} />
        </span>
        <span className="font-bold text-navy">
          {t("heroPublicContactLabel")}:{" "}
        </span>
        <a
          href={hospital.phoneHref}
          className="text-accent hover:underline underline-offset-4"
        >
          {hospital.phoneDisplay}
        </a>
      </p>
    </div>
  );
}
