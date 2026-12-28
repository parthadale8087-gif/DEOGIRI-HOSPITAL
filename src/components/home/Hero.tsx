"use client";

import { HeartPulse, MapPin, Phone, Stethoscope } from "lucide-react";
import { doctor, hospital } from "@/lib/site";
import { DoctorPortrait } from "./DoctorPortrait";
import { HeroButtons } from "./HeroButtons";
import { useLanguage } from "@/lib/language";

/**
 * Homepage hero: editorial Tawde typography and factual introduction on the
 * left, the doctor visual in an arch frame on the right. The floating
 * InformationStrip overlaps the lower edge of this section.
 */
export function Hero() {
  const { t } = useLanguage();

  return (
    <section
      aria-labelledby="hero-heading"
      className="hero-surface relative isolate overflow-hidden"
    >
      <HeroBackdrop />

      <div className="site-container relative">
        <div className="grid grid-cols-1 gap-y-8 pb-20 pt-6 xs:pt-8 sm:gap-y-10 sm:pb-24 sm:pt-8 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:items-center lg:gap-x-8 lg:gap-y-0 lg:pb-[6rem] lg:pt-8 xl:gap-x-10 xl:pb-[7rem] xl:pt-10 2xl:gap-x-12">
          {/* Copy */}
          <div className="relative z-10 order-1 motion-safe:animate-rise-in lg:pb-2">
            <p className="flex items-start gap-2.5 font-sans text-[10px] font-bold uppercase leading-[1.5] tracking-[0.16em] text-primary xs:text-[10.5px] sm:text-[11px] sm:tracking-[0.18em] xl:text-[11.5px] xl:tracking-[0.2em]">
              <span
                aria-hidden="true"
                className="mt-[0.42em] h-[2px] w-5 shrink-0 rounded-full bg-accent sm:w-6"
              />
              <span>{t("heroEyebrow")}</span>
            </p>

            <h1
              id="hero-heading"
              className="mt-3 font-display text-[clamp(2.4rem,11.8vw,3.05rem)] font-semibold leading-[0.95] tracking-[-0.02em] text-navy sm:mt-4 sm:text-[3.6rem] md:text-[4.3rem] lg:text-[clamp(3.9rem,5.35vw,5.5rem)]"
            >
              <span className="block whitespace-nowrap">
                {t("heroH1Part1")} <span className="text-accent">{t("heroH1Part2")}</span>
              </span>
              {t("heroH1Part3") && (
                <span className="mt-1.5 block text-[0.56em] font-medium leading-[1.05] tracking-[-0.012em] text-primary-deep sm:mt-2">
                  {t("heroH1Part3")}
                </span>
              )}
            </h1>

            <p className="mt-3 font-display text-[clamp(1.25rem,3vw,1.55rem)] font-semibold leading-[1.15] tracking-[-0.015em] text-navy sm:mt-4 sm:text-[clamp(1.4rem,3vw,1.75rem)]">
              {t("heroSupport")}
            </p>

            <span
              aria-hidden="true"
              className="mt-5 block h-[2px] w-11 rounded-full bg-accent sm:mt-6"
            />

            <p className="mt-4 max-w-[31rem] text-[15.5px] leading-[1.72] text-ink sm:text-[16.5px] xl:text-[17.5px]">
              {t("heroDescription")}
            </p>

            <p className="mt-4 flex w-fit max-w-full items-center gap-2 rounded-2xl border border-navy/10 bg-white/70 px-3.5 py-2 text-[9.5px] font-bold uppercase leading-[1.35] tracking-[0.11em] text-muted xs:text-[10px] xs:tracking-[0.13em] sm:gap-2.5 sm:rounded-full sm:px-4 sm:text-[10.5px] sm:tracking-[0.15em]">
              <MapPin
                aria-hidden="true"
                className="size-[15px] shrink-0 text-primary"
                strokeWidth={1.9}
              />
              <span>{t("heroLocationPill")}</span>
            </p>

            <HeroButtons className="mt-6 sm:mt-7" />

            <p className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] leading-relaxed text-muted sm:text-[12.5px]">
              <Phone
                aria-hidden="true"
                className="size-3.5 shrink-0 text-accent"
                strokeWidth={2}
              />
              <span>{t("heroPublicContact")}</span>
              <a
                href={hospital.phoneHref}
                className="font-bold tracking-[0.01em] text-navy underline-offset-4 transition-colors duration-200 hover:text-primary hover:underline"
              >
                {hospital.phoneDisplay}
              </a>
            </p>
          </div>

          {/* Doctor visual */}
          <div className="relative order-2 flex justify-center motion-safe:animate-rise-in motion-safe:[animation-delay:140ms] lg:justify-end">
            <div className="relative mb-5 w-[268px] xs:w-[292px] sm:w-[340px] md:w-[372px] lg:w-[340px] xl:w-[408px] 2xl:w-[436px]">
              <PortraitBackdrop />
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

/** Soft light washes and a fine dot matrix that give the hero surface depth. */
function HeroBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-20 overflow-hidden"
    >
      <div className="absolute -left-52 -top-72 size-[44rem] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.95)_0%,rgba(255,255,255,0)_68%)]" />
      <div className="absolute -right-40 -top-40 size-[42rem] rounded-full bg-[radial-gradient(circle,rgba(26,130,189,0.18)_0%,rgba(26,130,189,0)_66%)]" />
      <div className="absolute -bottom-64 right-[6%] h-[32rem] w-[46rem] rounded-full bg-[radial-gradient(ellipse,rgba(8,103,169,0.06)_0%,rgba(8,103,169,0)_70%)]" />

      <svg
        viewBox="0 0 120 96"
        fill="currentColor"
        className="absolute right-8 top-10 hidden w-[96px] text-primary/15 lg:block xl:right-14 xl:top-14 xl:w-[120px]"
      >
        {Array.from({ length: 8 }, (_, row) =>
          Array.from({ length: 10 }, (_, col) => (
            <circle
              key={`${row}-${col}`}
              cx={6 + col * 12}
              cy={6 + row * 12}
              r="1.6"
            />
          )),
        )}
      </svg>
    </div>
  );
}

/**
 * Decorative rings, plus mark, dot matrix and floating pulse badge around the
 * arch visual. Purely ornamental and hidden from assistive technology.
 */
function PortraitBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10"
    >
      <svg
        viewBox="0 0 640 640"
        fill="none"
        className="absolute left-1/2 top-[43%] w-[180%] max-w-none -translate-x-1/2 -translate-y-1/2 sm:w-[172%] lg:w-[186%] xl:w-[170%]"
      >
        <defs>
          <radialGradient
            id="tawde-portrait-glow"
            cx="0"
            cy="0"
            r="1"
            gradientUnits="userSpaceOnUse"
            gradientTransform="translate(320 320) rotate(90) scale(318)"
          >
            <stop stopColor="#FFFFFF" stopOpacity="0.92" />
            <stop offset="0.62" stopColor="#FFFFFF" stopOpacity="0.48" />
            <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="320" cy="320" r="318" fill="url(#tawde-portrait-glow)" />
        <circle
          cx="320"
          cy="320"
          r="312"
          stroke="#FFFFFF"
          strokeOpacity="0.95"
          strokeWidth="1.5"
        />
        <circle
          cx="320"
          cy="320"
          r="280"
          stroke="#0B4EA2"
          strokeOpacity="0.22"
          strokeWidth="1.5"
        />
        <circle
          cx="320"
          cy="320"
          r="246"
          stroke="#0867a9"
          strokeOpacity="0.18"
          strokeWidth="1.5"
          strokeDasharray="2 9"
          strokeLinecap="round"
        />
      </svg>

      <svg
        viewBox="0 0 32 32"
        fill="currentColor"
        className="absolute -left-4 top-[8%] hidden w-5 text-primary/30 xs:block sm:-left-6 sm:w-6 xl:-left-8 xl:w-7"
      >
        <path d="M13 3h6v10h10v6H19v10h-6V19H3v-6h10V3Z" />
      </svg>

      <span className="absolute -right-2 top-[11%] z-10 hidden size-12 items-center justify-center rounded-full border border-white bg-white text-accent shadow-float ring-1 ring-navy/[0.06] motion-safe:animate-float-soft sm:flex xl:-right-4 xl:size-14">
        <HeartPulse className="size-5 xl:size-6" strokeWidth={1.8} />
      </span>

      <svg
        viewBox="0 0 84 108"
        fill="currentColor"
        className="absolute -right-6 bottom-[12%] hidden w-[58px] text-primary/20 sm:block xl:-right-10 xl:w-[72px]"
      >
        {Array.from({ length: 7 }, (_, row) =>
          Array.from({ length: 5 }, (_, col) => (
            <circle
              key={`${row}-${col}`}
              cx={6 + col * 18}
              cy={6 + row * 16}
              r="2.1"
            />
          )),
        )}
      </svg>
    </div>
  );
}

/** Small factual card overlapping the lower-left corner of the arch visual. */
function DoctorSummaryCard() {
  const { t } = useLanguage();

  return (
    <div className="absolute -bottom-5 -left-2 z-10 w-[214px] xs:-left-3 xs:w-[228px] sm:-left-6 sm:w-[252px] lg:-left-7 lg:w-[240px] xl:-left-10 xl:w-[278px]">
      <div className="flex items-center gap-3 rounded-[20px] border border-white/80 bg-white/95 p-3 shadow-float ring-1 ring-navy/[0.06] backdrop-blur-md sm:gap-3.5 sm:p-3.5">
        <span
          aria-hidden="true"
          className="flex size-10 shrink-0 items-center justify-center rounded-full bg-tint text-primary ring-1 ring-line-blue sm:size-11"
        >
          <Stethoscope
            className="size-[19px] sm:size-5"
            strokeWidth={1.8}
          />
        </span>
        <div className="min-w-0">
          <p className="text-[8.5px] font-bold uppercase leading-none tracking-[0.15em] text-muted sm:text-[9px]">
            {t("cardAssociatedDoctor")}
          </p>
          <p className="mt-1.5 font-display text-[17px] font-semibold leading-[1.1] tracking-[-0.01em] text-navy sm:text-[19px] xl:whitespace-nowrap">
            {doctor.name}
          </p>
          <p className="mt-1 text-[10px] font-semibold uppercase leading-[1.4] tracking-[0.08em] text-primary sm:text-[10.5px]">
            {doctor.listedSpeciality}
          </p>
        </div>
      </div>
    </div>
  );
}
