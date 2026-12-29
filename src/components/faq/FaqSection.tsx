"use client";

import { useState } from "react";
import { MapPin, Navigation, PhoneCall } from "lucide-react";
import {
  getApprovedGoogleMapsDirectionsUrl,
  googleMaps,
} from "@/lib/site";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { useLanguage } from "@/lib/language";

type FaqItem = {
  questionKey: string;
  answerKey: string;
};

/**
 * FAQ section (#faq).
 *
 * An accessible accordion of frequently asked questions answered only from
 * verified project information. On desktop the FAQ accordion sits beside a
 * compact "Need More Information?" card so the full width is used purposefully.
 * No fees, opening hours, emergency services, insurance or diagnostic-facility
 * claims are invented; visitors are directed to confirm details with the
 * hospital directly.
 */
export function FaqSection() {
  const { t } = useLanguage();

  const faqs: readonly FaqItem[] = [
    { questionKey: "faqQ1", answerKey: "faqA1" },
    { questionKey: "faqQ2", answerKey: "faqA2" },
    { questionKey: "faqQ3", answerKey: "faqA3" },
    { questionKey: "faqQ4", answerKey: "faqA4" },
    { questionKey: "faqQ5", answerKey: "faqA5" },
    { questionKey: "faqQ6", answerKey: "faqA6" },
    { questionKey: "faqQ7", answerKey: "faqA7" },
    { questionKey: "faqQ8", answerKey: "faqA8" },
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const mapApproved = googleMaps.verificationStatus === "approved";
  const approvedDirectionsUrl = getApprovedGoogleMapsDirectionsUrl();

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative py-12 sm:py-16 lg:py-20 bg-mist"
    >
      {/* Subtle Deogiri teal decorative glow. Sized and positioned to touch the
           viewport edges without overflowing horizontally (which would cause a
           scrollbar). Vertical offsets (-top, -bottom) are intentional. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -top-32 right-0 size-[20rem] md:size-[32rem] lg:size-[44rem] rounded-full bg-[radial-gradient(circle,rgba(18,52,90,0.10)_0%,rgba(18,52,90,0)_58%)]" />
        <div className="absolute -bottom-24 left-0 size-[20rem] md:size-[28rem] lg:size-[34rem] rounded-full bg-[radial-gradient(circle,rgba(19,168,158,0.07)_0%,rgba(19,168,158,0)_60%)]" />
      </div>

      <div className="site-container relative z-10">
        <SectionHeader
          eyebrowKey="faqEyebrow"
          headingKey="faqHeading"
          headingId="faq-heading"
          className="mb-6 sm:mb-8 lg:mb-10"
        />

        <p className="max-w-[48rem] text-[15.5px] leading-[1.72] text-ink sm:text-[16.5px] mb-8 sm:mb-10 lg:mb-12">
          {t("faqIntro")}
        </p>

        <div className="grid gap-3 sm:gap-4 lg:grid-cols-2 lg:gap-x-8 lg:gap-y-0 lg:items-start">
          {/* Left column — FAQ accordion */}
          <div className="space-y-3 sm:space-y-4">
            {faqs.map((faq, index) => (
              <FaqItem
                key={faq.questionKey}
                index={index}
                isOpen={openIndex === index}
                onToggle={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
                question={t(faq.questionKey)}
                answer={t(faq.answerKey)}
              />
            ))}
          </div>

          {/* Right column — Need More Information card */}
          <div className="hidden lg:block">
            <div className="overflow-hidden rounded-[24px] border border-line bg-white p-6 sm:p-8 shadow-panel ring-1 ring-navy/[0.04]">
              <div className="flex items-start gap-3 sm:gap-4 mb-5 sm:mb-6">
                <PhoneCall
                  aria-hidden="true"
                  className="mt-0.5 size-5 shrink-0 text-primary sm:size-[22px]"
                  strokeWidth={1.9}
                />
                <div className="min-w-0">
                  <p className="text-[10px] font-bold uppercase leading-none tracking-[0.12em] text-muted sm:text-[10.5px]">
                    {t("needMoreInfoHeading")}
                  </p>
                  <p className="mt-1 text-[13px] leading-relaxed text-ink sm:text-[13.5px]">
                    {t("needMoreInfoMessage")}
                  </p>
                </div>
              </div>

              {mapApproved && approvedDirectionsUrl ? (
                <a
                  href={approvedDirectionsUrl}
                  rel="noopener noreferrer"
                  target="_blank"
                  className="inline-flex items-center gap-2 text-[13px] font-semibold leading-none tracking-[-0.01em] text-primary transition-colors duration-200 hover:text-primary-strong sm:text-[13.5px]"
                >
                  <Navigation
                    aria-hidden="true"
                    className="size-4 shrink-0"
                    strokeWidth={2}
                  />
                  <span className="whitespace-nowrap">{t("getDirections")}</span>
                </a>
              ) : (
                <div className="mt-2 flex items-start gap-2 text-[13px] leading-relaxed text-muted">
                  <MapPin
                    aria-hidden="true"
                    className="mt-0.5 size-4 shrink-0 text-muted"
                    strokeWidth={1.9}
                  />
                  <span>{t("locationDirectionsDisabledNote")}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-8 sm:mt-10 lg:mt-12">
          <p className="text-[15.5px] leading-[1.72] text-ink sm:text-[16.5px]">
            {t("faqCallToAction")}
          </p>
        </div>
      </div>
    </section>
  );
}

function FaqItem({
  index,
  isOpen,
  onToggle,
  question,
  answer,
}: {
  index: number;
  isOpen: boolean;
  onToggle: () => void;
  question: string;
  answer: string;
}) {
  return (
    <div className="overflow-hidden rounded-[20px] border border-line bg-white shadow-panel ring-1 ring-navy/[0.04]">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={`faq-item-${index}`}
        className="flex w-full items-center justify-between px-6 py-4 sm:px-7 sm:py-5 text-left transition-colors duration-200 hover:bg-mist/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
      >
        <h3
          id={`faq-item-${index}`}
          className="text-[15px] font-semibold leading-snug text-navy sm:text-[16px]"
        >
          {question}
        </h3>
        <svg
          aria-hidden="true"
          className={`shrink-0 size-5 text-primary transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="18 15 12 9 6 15" />
        </svg>
      </button>
      <div
        id={`faq-panel-${index}`}
        hidden={!isOpen}
        className="border-t border-line bg-white px-6 pb-5 sm:px-7 sm:pb-6"
      >
        <p className="text-[14.5px] leading-relaxed text-ink sm:text-[15px]">
          {answer}
        </p>
      </div>
    </div>
  );
}
