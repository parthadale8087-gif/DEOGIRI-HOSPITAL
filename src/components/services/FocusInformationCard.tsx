"use client";

import type { LucideIcon } from "lucide-react";
import { useLanguage } from "@/lib/language";

type FocusInformationCardProps = {
  /** Translation key for the service title. */
  titleKey: string;
  /** Translation key for the service description. */
  descriptionKey: string;
  /** Icon shown in the tinted badge. */
  icon: LucideIcon;
  /**
   * Optional visitor-facing status key (for example, pending hospital
   * confirmation). Internal verification flags are never passed here.
   */
  statusKey?: string;
};

/**
 * Single service-category card for the Medical Services section.
 *
 * Uses a clean white surface, teal icon badge and restrained desktop hover
 * treatment consistent with the Deogiri Hospital design language. Cards do not
 * contain invented procedures, equipment, facility claims or statistics.
 */
export function FocusInformationCard({
  titleKey,
  descriptionKey,
  icon: Icon,
  statusKey,
}: FocusInformationCardProps) {
  const { t } = useLanguage();

  return (
    <article className="group flex h-full flex-col rounded-[24px] border border-line bg-white p-5 shadow-[0_24px_56px_-34px_rgba(18,52,90,0.18)] ring-1 ring-navy/[0.03] transition-[border-color,box-shadow,transform] duration-200 ease-out motion-safe:hover:-translate-y-0.5 hover:border-accent/35 hover:shadow-panel sm:p-6">
      <span
        aria-hidden="true"
        className="flex size-11 shrink-0 items-center justify-center rounded-full bg-tint text-accent-strong ring-1 ring-accent/20 sm:size-12"
      >
        <Icon className="size-5 sm:size-[21px]" strokeWidth={1.8} />
      </span>

      <h3 className="mt-5 font-display text-[1.35rem] font-semibold leading-[1.12] tracking-[-0.015em] text-navy sm:text-[1.45rem]">
        {t(titleKey)}
      </h3>

      <p className="mt-3 flex-1 text-[14.5px] leading-[1.72] text-ink sm:text-[15px]">
        {t(descriptionKey)}
      </p>

      {statusKey ? (
        <p className="mt-5 flex items-start gap-2 border-t border-line/85 pt-4 text-[9.5px] font-bold uppercase leading-[1.45] tracking-[0.11em] text-accent-strong sm:text-[10px]">
          <span
            aria-hidden="true"
            className="mt-[0.42em] size-1.5 shrink-0 rounded-full bg-accent"
          />
          {t(statusKey)}
        </p>
      ) : null}
    </article>
  );
}
