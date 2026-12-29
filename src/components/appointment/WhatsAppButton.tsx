"use client";

import { Send } from "lucide-react";
import { whatsappUrl } from "@/lib/site";
import { pillButtonBase, primaryPill } from "@/lib/styles";
import { useLanguage } from "@/lib/language";

type WhatsAppButtonProps = {
  /** Label text for the button. If not provided, uses the translation key. */
  labelKey?: string;
  /** Label text to override the translation. */
  label?: string;
  /** Additional Tailwind classes. */
  className?: string;
  /** Optional size variant for the pill button. */
  size?: "sm" | "md" | "lg";
};

/**
 * WhatsApp appointment enquiry button.
 *
 * Opens WhatsApp with a pre-filled appointment enquiry message addressed to
 * Deogiri Hospital. Uses the hospital's WhatsApp number (country code + digits,
 * no plus sign). Does not automatically send the message — the visitor must
 * press Send themselves.
 */
export function WhatsAppButton({
  labelKey = "appointmentWhatsAppButton",
  label,
  className,
  size = "md",
}: WhatsAppButtonProps) {
  const { t, language } = useLanguage();
  const url = whatsappUrl(language);
  const buttonLabel = label ?? t(labelKey);

  const sizeClasses = {
    sm: "min-h-[48px] px-4 text-[10.5px] sm:text-[11px]",
    md: "min-h-[52px] px-6 text-[11px] sm:text-[11.5px]",
    lg: "min-h-[56px] px-7 text-[12px] sm:text-[12.5px]",
  };

  return (
    <a
      href={url}
      rel="noopener noreferrer"
      target="_blank"
      aria-label={buttonLabel}
      className={`${pillButtonBase} ${primaryPill} ${sizeClasses[size]} w-full shrink-0 items-center justify-center gap-2.5 ${className ?? ""}`}
    >
      <Send
        aria-hidden="true"
        className="size-[17px] shrink-0 sm:size-[18px]"
        strokeWidth={2}
      />
      <span className="whitespace-nowrap">{buttonLabel}</span>
    </a>
  );
}
