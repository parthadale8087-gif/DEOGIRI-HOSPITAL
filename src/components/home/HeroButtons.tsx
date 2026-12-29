"use client";

import { ArrowRight } from "lucide-react";
import { pillButtonBase, primaryPill } from "@/lib/styles";
import { useLanguage } from "@/lib/language";

type HeroButtonsProps = {
  className?: string;
};

/**
 * Primary hero action for the Deogiri homepage.
 *
 * The only active call to action is "Explore Our Hospital", which scrolls to
 * the About Hospital section (#about). No phone, appointment or WhatsApp action
 * is activated while listed contact ownership and affiliation are unverified.
 */
export function HeroButtons({ className = "" }: HeroButtonsProps) {
  const { t } = useLanguage();

  return (
    <div className={className}>
      <a
        href="#about"
        aria-label={t("heroExploreCta")}
        className={`${pillButtonBase} ${primaryPill} group h-[54px] w-full gap-2.5 px-6 text-[11.5px] tracking-[0.09em] xs:px-7 xs:text-[12px] xs:tracking-[0.1em] sm:h-[56px] sm:w-auto sm:px-8 sm:text-[12.5px]`}
      >
        <span>{t("heroExploreCta")}</span>
        <ArrowRight
          aria-hidden="true"
          className="size-4 shrink-0 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5"
          strokeWidth={2.2}
        />
      </a>
    </div>
  );
}
