"use client";

import { MapPin } from "lucide-react";
import { hospitalDirectionsUrl } from "@/lib/site";
import { pillButtonBase, secondaryPill } from "@/lib/styles";
import { useLanguage } from "@/lib/language";

type GetDirectionsButtonProps = {
  /** Additional Tailwind classes. */
  className?: string;
  /** Button size variant. */
  size?: "sm" | "md";
};

/**
 * Get Directions button.
 *
 * Opens Google Maps directions to Deogiri Hospital using the address maintained
 * in central configuration. The destination is the public text address — no
 * invented coordinates or Place ID. Opens in a new tab with safe link
 * attributes.
 */
export function GetDirectionsButton({
  className,
  size = "md",
}: GetDirectionsButtonProps = {}) {
  const { t } = useLanguage();
  const url = hospitalDirectionsUrl();

  const sizeClasses = {
    sm: "min-h-[44px] px-4 text-[10.5px] sm:text-[11px]",
    md: "min-h-[50px] px-6 text-[11px] sm:text-[11.5px]",
  };

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t("getDirections")}
      className={`${pillButtonBase} ${secondaryPill} ${sizeClasses[size]} w-full shrink-0 items-center justify-center gap-2 ${className ?? ""}`}
    >
      <MapPin
        aria-hidden="true"
        className="size-[15px] shrink-0 sm:size-[16px]"
        strokeWidth={2}
      />
      <span className="whitespace-nowrap">{t("getDirections")}</span>
    </a>
  );
}
