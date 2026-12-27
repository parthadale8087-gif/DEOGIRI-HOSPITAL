"use client";

import { PhoneCall } from "lucide-react";
import { hospital } from "@/lib/site";
import { pillButtonBase, primaryPill } from "@/lib/styles";
import { DiabetesFocusPanel } from "./DiabetesFocusPanel";
import { useLanguage } from "@/lib/language";

/**
 * Diabetes Care section (#diabetes-care).
 *
 * Editorial presentation of the hospital's publicly identified focus on
 * Diabetes Care and its association with Dr. Dhananjay Mane (listed
 * speciality: Endocrinology). Built only from Mane design tokens, lucide icons
 * and CSS/SVG decoration. No treatment promises or unverified claims.
 */
export function DiabetesCareSection() {
  const { t } = useLanguage();

  return (
    <section
      id="diabetes-care"
      aria-labelledby="diabetes-heading"
      className="relative isolate overflow-hidden py-16 sm:py-20 lg:py-24"
    >
      <DiabetesBackdrop />

      <div className="site-container relative z-10">
        <div className="grid gap-y-10 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)] lg:items-center lg:gap-x-12 xl:gap-x-16">
          {/* Copy */}
          <div>
            <p className="flex items-start gap-2.5 font-sans text-[10px] font-bold uppercase leading-[1.5] tracking-[0.16em] text-primary xs:text-[10.5px] sm:text-[11px] sm:tracking-[0.18em] xl:text-[11.5px] xl:tracking-[0.2em]">
              <span
                aria-hidden="true"
                className="mt-[0.42em] h-[2px] w-5 shrink-0 rounded-full bg-accent sm:w-6"
              />
              <span>{t("diabetesEyebrow")}</span>
            </p>

            <h2
              id="diabetes-heading"
              className="mt-4 font-display text-[clamp(2rem,6vw,2.6rem)] font-semibold leading-[1.02] tracking-[-0.02em] text-navy sm:mt-5 xl:text-[clamp(2.6rem,4vw,3.3rem)]"
            >
              {t("diabetesHeading")}
            </h2>

            <span
              aria-hidden="true"
              className="mt-5 block h-[2px] w-11 rounded-full bg-accent sm:mt-6"
            />

            <p className="mt-5 max-w-[34rem] text-[15.5px] leading-[1.75] text-ink sm:text-[16.5px] lg:text-[17px]">
              {t("diabetesIntroduction")}
            </p>
          </div>

          {/* Factual hospital focus card */}
          <DiabetesFocusPanel />
        </div>

        {/* Enquiry bar with direct-call action */}
        <div className="mt-8 flex flex-col gap-5 rounded-[24px] border border-line bg-cream/60 p-6 sm:p-7 lg:mt-10 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
          <div>
            <h3 className="font-display text-[1.4rem] font-semibold leading-tight tracking-[-0.015em] text-navy sm:text-[1.6rem]">
              {t("diabetesEnquiryHeading")}
            </h3>
            <p className="mt-2.5 max-w-[36rem] text-[14px] leading-relaxed text-ink sm:text-[14.5px]">
              {t("diabetesEnquiryText")}
            </p>
          </div>
          <a
            href={hospital.phoneHref}
            aria-label={t("consultationCallHospital")}
            className={`${pillButtonBase} ${primaryPill} inline-flex h-[50px] w-full shrink-0 items-center justify-center gap-2.5 px-7 text-[12px] sm:h-[52px] sm:w-auto sm:px-8 sm:text-[12.5px]`}
          >
            <PhoneCall
              aria-hidden="true"
              className="size-[17px] shrink-0"
              strokeWidth={2}
            />
            <span>{t("diabetesEnquiryButton")}</span>
          </a>
        </div>
      </div>
    </section>
  );
}

/** Soft backdrop wash behind the section content. */
function DiabetesBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <div className="absolute -top-40 left-[10%] size-[36rem] rounded-full bg-[radial-gradient(circle,rgba(28,126,214,0.07)_0%,rgba(28,126,214,0)_58%)] lg:left-[8%] lg:size-[44rem]" />
      <div className="absolute -bottom-32 right-[12%] size-[30rem] rounded-full bg-[radial-gradient(circle,rgba(200,16,46,0.05)_0%,rgba(200,16,46,0)_54%)] lg:right-[10%] lg:size-[38rem]" />
    </div>
  );
}
