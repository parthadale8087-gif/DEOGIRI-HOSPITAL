"use client";

import { CalendarDays } from "lucide-react";
import { pillButtonBase, primaryPill } from "@/lib/styles";
import { useLanguage } from "@/lib/language";

type BookAppointmentButtonProps = {
  /** Additional Tailwind classes. */
  className?: string;
  /** Button size variant. */
  size?: "sm" | "md";
};

/**
 * Book Appointment button.
 *
 * Scrolls to the existing Appointment Enquiry section so the patient can fill
 * in the form and use the existing WhatsApp enquiry workflow. Does not open an
 * empty WhatsApp message and does not create a duplicate appointment form.
 */
export function BookAppointmentButton({
  className,
  size = "md",
}: BookAppointmentButtonProps = {}) {
  const { t } = useLanguage();

  const sizeClasses = {
    sm: "min-h-[44px] px-4 text-[10.5px] sm:text-[11px]",
    md: "min-h-[50px] px-6 text-[11px] sm:text-[11.5px]",
  };

  return (
    <a
      href="#appointment"
      aria-label={t("headerBookAppointment")}
      className={`${pillButtonBase} ${primaryPill} ${sizeClasses[size]} w-full shrink-0 items-center justify-center gap-2 ${className ?? ""}`}
    >
      <CalendarDays
        aria-hidden="true"
        className="size-[15px] shrink-0 sm:size-[16px]"
        strokeWidth={2}
      />
      <span className="whitespace-nowrap">{t("headerBookAppointment")}</span>
    </a>
  );
}
