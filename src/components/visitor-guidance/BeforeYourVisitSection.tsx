"use client";

import { FileText, MapPin, PhoneCall, Clock } from "lucide-react";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { useLanguage } from "@/lib/language";

type VisitorItem = {
  icon: React.ElementType;
  labelKey: string;
  valueKey: string;
};

/**
 * Before Your Visit section (#visitor-guidance).
 *
 * Provides concise, genuinely helpful information for visitors planning a
 * trip to Deogiri Hospital. All details are based only on publicly listed
 * information and remain pending hospital confirmation. No registration
 * procedures, mandatory documents, visiting rules, admission policies,
 * payment methods, insurance acceptance or emergency procedures are invented.
 */
export function BeforeYourVisitSection() {
  const { t } = useLanguage();

  const items: readonly VisitorItem[] = [
    {
      icon: MapPin,
      labelKey: "visitorLocationLabel",
      valueKey: "visitorLocation",
    },
    {
      icon: FileText,
      labelKey: "visitorDocumentsLabel",
      valueKey: "visitorDocuments",
    },
    {
      icon: PhoneCall,
      labelKey: "visitorAppointmentLabel",
      valueKey: "visitorAppointment",
    },
    {
      icon: Clock,
      labelKey: "visitorTimingsLabel",
      valueKey: "visitorTimings",
    },
    {
      icon: PhoneCall,
      labelKey: "visitorContactLabel",
      valueKey: "visitorContact",
    },
  ];

  return (
    <section
      id="visitor-guidance"
      aria-labelledby="visitor-heading"
      className="relative border-y border-line/70 bg-white py-14 sm:py-18 lg:py-24"
    >
      <div className="site-container">
        <SectionHeader
          eyebrowKey="visitorEyebrow"
          headingKey="visitorHeading"
          headingId="visitor-heading"
          className="mb-4 sm:mb-5"
        />
        <p className="max-w-[42rem] text-[15.5px] leading-[1.72] text-ink sm:text-[16.5px] mb-10 sm:mb-12 lg:mb-14">
          {t("visitorIntro")}
        </p>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:gap-8 xl:gap-10">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.labelKey}
                className="flex h-full flex-col rounded-[24px] border border-line bg-white p-5 shadow-panel ring-1 ring-navy/[0.04] sm:p-6 transition-colors duration-200 motion-safe:hover:border-accent/35 hover:shadow-panel"
              >
                <div className="flex items-center gap-3 mb-3 sm:mb-4">
                  <span
                    aria-hidden="true"
                    className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white shadow-sm text-accent ring-1 ring-accent/20"
                  >
                    <Icon className="size-4.5" strokeWidth={1.8} />
                  </span>
                  <h3 className="font-display text-[16px] font-semibold leading-none tracking-[-0.01em] text-navy sm:text-[17px]">
                    {t(item.labelKey)}
                  </h3>
                </div>
                <p className="text-[13.5px] leading-relaxed text-ink sm:text-[14px]">
                  {t(item.valueKey)}
                </p>
              </article>
            );
          })}
        </div>

        <div className="mt-10 sm:mt-12 lg:mt-14 rounded-[22px] border border-accent/20 bg-tint/50 p-6 sm:p-8">
          <p className="text-[13px] leading-relaxed text-ink sm:text-[13.5px]">
            {t("faqCallToAction")}
          </p>
        </div>
      </div>
    </section>
  );
}
