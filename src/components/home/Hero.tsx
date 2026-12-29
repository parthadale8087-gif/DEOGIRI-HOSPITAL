"use client";

import { MapPin } from "lucide-react";
import { doctor } from "@/lib/site";
import { DoctorPortrait } from "./DoctorPortrait";
import { HeroButtons } from "./HeroButtons";
import { useLanguage } from "@/lib/language";

/**
 * Homepage hero: Deogiri identity and factual introduction on the left, the
 * authentic supplied doctor photograph on the right. The floating
 * InformationStrip overlaps the lower edge of this section.
 */
export function Hero() {
  const { t } = useLanguage();

  return (
    <section
      aria-labelledby="hero-heading"
      className="hero-surface relative isolate overflow-hidden border-b border-line/70"
    >
      <div className="site-container relative">
        <div className="grid grid-cols-1 gap-y-8 pb-16 pt-6 sm:gap-y-10 sm:pb-20 sm:pt-8 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:items-center lg:gap-x-8 lg:gap-y-0 lg:pb-[3.5rem] lg:pt-6 xl:gap-x-10 xl:pb-[4rem] xl:pt-6 2xl:gap-x-12">
          {/* Identity, introduction and CTA */}
          <div className="relative z-10 order-1 motion-safe:animate-rise-in lg:pb-2">
            <p className="flex items-start gap-2.5 font-sans text-[10px] font-bold uppercase leading-[1.5] tracking-[0.16em] text-primary xs:text-[10.5px] sm:text-[11px] sm:tracking-[0.18em] xl:text-[11.5px] xl:tracking-[0.2em] mt-2 sm:mt-2.5">
              <span
                aria-hidden="true"
                className="mt-[0.42em] h-[2px] w-5 shrink-0 rounded-full bg-accent sm:w-6"
              />
              <span>{t("heroEyebrow")}</span>
            </p>

            <h1
              id="hero-heading"
              className="mt-2 sm:mt-3 font-display text-[clamp(2.7rem,12.6vw,3.4rem)] font-semibold leading-[0.96] tracking-[-0.02em] text-navy sm:mt-3 sm:text-[4rem] md:text-[4.7rem] lg:text-[clamp(3.75rem,5.2vw,5.2rem)]"
            >
              <span className="block whitespace-nowrap">
                {t("heroH1Part1")}
              </span>
              <span className="block whitespace-nowrap">
                {t("heroH1Part2")}
              </span>
            </h1>

            <p className="mt-2.5 sm:mt-3 font-display text-[clamp(1.25rem,3vw,1.55rem)] font-semibold leading-[1.15] tracking-[-0.015em] text-navy sm:mt-3 sm:text-[clamp(1.4rem,3vw,1.75rem)]">
              {t("heroSupport")}
            </p>

            <span
              aria-hidden="true"
              className="mt-4 block h-[2px] w-11 rounded-full bg-accent sm:mt-5"
            />

            <p className="mt-2.5 sm:mt-3 max-w-[31rem] text-[15.5px] leading-[1.72] text-ink sm:text-[16.5px] xl:text-[17.5px]">
              {t("heroDescription")}
            </p>

            <p className="mt-2.5 sm:mt-3 flex w-fit max-w-full items-center gap-2 rounded-2xl border border-navy/10 bg-white px-3.5 py-2 text-[9.5px] font-bold uppercase leading-[1.35] tracking-[0.11em] text-muted xs:text-[10px] xs:tracking-[0.13em] sm:gap-2.5 sm:rounded-full sm:px-4 sm:text-[10.5px] sm:tracking-[0.15em]">
              <MapPin
                aria-hidden="true"
                className="size-[15px] shrink-0 text-accent-strong"
                strokeWidth={1.9}
              />
              <span>{t("heroLocationPill")}</span>
            </p>

            <HeroButtons className="mt-4 sm:mt-5" />
          </div>

          {/* Authentic doctor photograph (homepage hero only) */}
          <div className="relative order-2 flex justify-center motion-safe:animate-rise-in motion-safe:[animation-delay:140ms] lg:justify-end">
            <div className="relative mb-3 w-[268px] xs:w-[292px] sm:w-[340px] md:w-[372px] lg:w-[300px] xl:w-[360px] 2xl:w-[380px]">
              <div className="relative">
                <DoctorPortrait />
                <DoctorSummaryCard />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Small factual card overlapping the lower-left corner of the portrait frame. */
function DoctorSummaryCard() {
  const { t } = useLanguage();

  return (
    <div className="absolute -bottom-6 -left-2 z-10 w-[214px] xs:-left-3 xs:w-[228px] sm:-left-6 sm:w-[252px] lg:-left-7 lg:w-[240px] xl:-left-10 xl:w-[278px]">
      <div className="flex items-center rounded-[20px] border border-line bg-white p-3 shadow-float sm:p-4">
        <div className="min-w-0">
          <p className="text-[8px] font-bold uppercase leading-none tracking-[0.15em] text-muted sm:text-[9px]">
            {t("cardDoctor")}
          </p>
          <p className="mt-1.5 font-display text-[16px] font-semibold leading-[1.1] tracking-[-0.01em] text-navy sm:text-[18px] xl:whitespace-nowrap">
            {doctor.name}
          </p>
        </div>
      </div>
    </div>
  );
}
