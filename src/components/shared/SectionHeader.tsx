"use client";

import { useLanguage } from "@/lib/language";

/**
 * Shared section header: crimson-dash eyebrow + serif heading.
 * Keeps the About Hospital and Doctor Profile headings visually consistent
 * with the editorial style established on the homepage hero.
 */
export function SectionHeader({
  eyebrowKey,
  headingKey,
  headingId,
  className,
}: {
  eyebrowKey: string;
  headingKey: string;
  headingId?: string;
  className?: string;
}) {
  const { t } = useLanguage();

  return (
    <div className={className}>
      <p className="flex items-start gap-2.5 font-sans text-[10px] font-bold uppercase leading-[1.5] tracking-[0.16em] text-primary xs:text-[10.5px] sm:text-[11px] sm:tracking-[0.18em] xl:text-[11.5px] xl:tracking-[0.2em] mb-6 sm:mb-8">
        <span
          aria-hidden="true"
          className="mt-[0.42em] h-[2px] w-5 shrink-0 rounded-full bg-accent sm:w-6"
        />
        {t(eyebrowKey)}
      </p>
      <h2
        id={headingId}
        className="font-display text-[clamp(1.75rem,5.5vw,2.65rem)] font-semibold leading-[1.04] tracking-[-0.02em] text-balance text-navy"
      >
        {t(headingKey)}
      </h2>
    </div>
  );
}
