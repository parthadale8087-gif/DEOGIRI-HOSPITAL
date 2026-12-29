"use client";

import { Send } from "lucide-react";
import { whatsappUrlOrNull } from "@/lib/site";
import { pillButtonBase, primaryPill } from "@/lib/styles";
import { useLanguage } from "@/lib/language";

/**
 * Header appointment enquiry call to action.
 *
 * Opens WhatsApp with a pre-filled appointment enquiry message addressed to
 * Deogiri Hospital. Uses the established primary blue pill style. The label is
 * "Appointment Enquiry" — never "Book Now", because no confirmed booking
 * system exists. WhatsApp is rendered regardless of confirmation status;
 * manual verification with the hospital is required.
 */
export function HeaderAppointmentButton() {
  const { t, language } = useLanguage();
  const url = whatsappUrlOrNull(language);

  return (
    <a
      href={url}
      rel="noopener noreferrer"
      target="_blank"
      aria-label={t("headerAppointmentEnquiry")}
      className={`${pillButtonBase} ${primaryPill} size-10 shrink-0 gap-0 p-0 text-[10px] tracking-[0.08em] xs:size-11 sm:size-auto sm:h-[46px] sm:w-auto sm:gap-2 sm:px-4 sm:text-[10.5px] sm:tracking-[0.09em] nav:h-[48px] nav:px-5 nav:text-[11px] nav:tracking-[0.1em] xl:px-6`}
    >
      <Send
        aria-hidden="true"
        className="size-[15px] shrink-0 sm:size-[15px]"
        strokeWidth={2}
      />
      <span className="hidden whitespace-nowrap sm:inline">
        {t("headerAppointmentEnquiry")}
      </span>
    </a>
  );
}
