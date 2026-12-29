"use client";

import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
} from "react";
import {
  AlertCircle,
  CalendarDays,
  Clock,
  Info,
  Send,
  ShieldCheck,
  UserRound,
  Phone,
  type LucideIcon,
} from "lucide-react";
import {
  EMPTY_APPOINTMENT_FORM,
  getLocalISODate,
  validateAppointmentForm,
  type AppointmentErrorKey,
  type AppointmentField,
  type AppointmentFormErrors,
  type AppointmentFormValues,
} from "@/lib/appointment";
import { hospital } from "@/lib/site";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { pillButtonBase, primaryPill } from "@/lib/styles";
import { useLanguage } from "@/lib/language";

const FIELD_ORDER: readonly AppointmentField[] = [
  "patientName",
  "mobileNumber",
  "preferredDate",
  "preferredTime",
];

type SidePoint = {
  icon: LucideIcon;
  key: string;
};

const SIDE_POINTS: readonly SidePoint[] = [
  { icon: CalendarDays, key: "appointmentSidePoint1" },
  { icon: Info, key: "appointmentSidePoint2" },
  { icon: ShieldCheck, key: "appointmentSidePoint3" },
];

const inputBase =
  "mt-2 block min-h-[50px] w-full min-w-0 rounded-[14px] border bg-white px-4 py-3 font-sans text-[16px] leading-tight text-ink shadow-[0_10px_24px_-22px_rgba(18,52,90,0.4)] transition-[border-color,box-shadow] duration-200 placeholder:text-muted/60 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25 disabled:cursor-not-allowed disabled:bg-mist sm:text-[15px]";

const inputNormal = "border-line";
const inputError = "border-[#b42318]";

/**
 * Appointment Enquiry section (#appointment).
 *
 * Complete enquiry form with accessible labels, required-field validation,
 * Indian mobile-number checking, valid-date checking and a past-date-disabled
 * date picker. On submit the form builds a WhatsApp click-to-chat message from
 * the entered values and opens WhatsApp addressed to the hospital's approved
 * primary number. The patient reviews and sends the message themselves — no
 * enquiry is confirmed, stored or transmitted by the website.
 */
export function AppointmentEnquirySection() {
  const { t, language } = useLanguage();
  const [values, setValues] = useState<AppointmentFormValues>(
    EMPTY_APPOINTMENT_FORM,
  );
  const [errors, setErrors] = useState<AppointmentFormErrors>({});
  const [minDate, setMinDate] = useState("");

  const patientNameRef = useRef<HTMLInputElement>(null);
  const mobileNumberRef = useRef<HTMLInputElement>(null);
  const preferredDateRef = useRef<HTMLInputElement>(null);
  const preferredTimeRef = useRef<HTMLInputElement>(null);

  // Set today's local date after mount so the disabled-date floor never
  // causes an SSR/client hydration mismatch.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMinDate(getLocalISODate());
  }, []);

  const updateField = (field: AppointmentField, value: string) => {
    setValues((previous) => ({ ...previous, [field]: value }));

    setErrors((previous) => {
      if (!previous[field]) return previous;
      const next = { ...previous };
      delete next[field];
      return next;
    });
  };

  const validateFieldOnBlur = (field: AppointmentField) => {
    const nextErrors = validateAppointmentForm(values, getLocalISODate());
    setErrors((previous) => {
      const next = { ...previous };
      if (nextErrors[field]) {
        next[field] = nextErrors[field];
      } else {
        delete next[field];
      }
      return next;
    });
  };

  /**
   * Builds the WhatsApp enquiry message from the current form values.
   * Every populated field is included; empty optional fields are omitted.
   * Required fields are guaranteed present because validation runs first.
   */
  const buildWhatsAppMessage = (): string => {
    const lines: string[] = [];
    lines.push(
      language === "mr" ? "नमस्कार देवगिरी हॉस्पिटल," : "Hello Deogiri Hospital,",
    );
    lines.push("");
    lines.push(
      language === "mr"
        ? "मी अपॉइंटमेंटबद्दल विचारपूस करू इच्छितो."
        : "I would like to enquire about an appointment.",
    );
    lines.push("");

    const patientName = values.patientName.trim();
    if (patientName) {
      lines.push(
        `${language === "mr" ? "रुग्णाचे नाव:" : "Patient Name:"} ${patientName}`,
      );
    }
    const mobileNumber = values.mobileNumber.trim();
    if (mobileNumber) {
      lines.push(
        `${language === "mr" ? "रुग्णाचा मोबाईल क्रमांक:" : "Patient Mobile Number:"} ${mobileNumber}`,
      );
    }
    if (values.preferredDate) {
      lines.push(
        `${language === "mr" ? "पसंतीची तारीख:" : "Preferred Date:"} ${values.preferredDate}`,
      );
    }
    if (values.preferredTime) {
      lines.push(
        `${language === "mr" ? "पसंतीची वेळ:" : "Preferred Time:"} ${values.preferredTime}`,
      );
    }

    lines.push("");
    lines.push(
      language === "mr"
        ? "कृपया अपॉइंटमेंट उपलब्धतेबद्दल मला संपर्क साधा."
        : "Please contact me regarding appointment availability.",
    );
    lines.push("");
    lines.push(language === "mr" ? "धन्यवाद." : "Thank you.");
    lines.push("");
    lines.push(
      language === "mr" ? "देवगिरी हॉस्पिटल" : "Deogiri Hospital",
    );
    lines.push("General & Surgical Trauma");

    return lines.join("\n");
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors = validateAppointmentForm(values, getLocalISODate());
    setErrors(nextErrors);

    const firstInvalidField = FIELD_ORDER.find((field) => nextErrors[field]);
    if (firstInvalidField) {
      if (firstInvalidField === "patientName") patientNameRef.current?.focus();
      if (firstInvalidField === "mobileNumber") mobileNumberRef.current?.focus();
      if (firstInvalidField === "preferredDate") preferredDateRef.current?.focus();
      if (firstInvalidField === "preferredTime") preferredTimeRef.current?.focus();
      return;
    }

    const message = buildWhatsAppMessage();
    const url = `https://wa.me/${hospital.whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  return (
    <section
      id="appointment"
      aria-labelledby="appointment-heading"
      className="relative border-y border-line/70 bg-mist py-14 sm:py-18 lg:py-24"
    >
      <div className="site-container">
        <SectionHeader
          eyebrowKey="appointmentEyebrow"
          headingKey="appointmentHeading"
          headingId="appointment-heading"
          className="mb-4 sm:mb-5"
        />
        <p className="max-w-[42rem] text-[15.5px] leading-[1.72] text-ink sm:text-[16.5px]">
          {t("appointmentSupporting")}
        </p>

        <div className="mt-8 grid grid-cols-1 gap-5 lg:mt-10 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:items-stretch lg:gap-6 xl:gap-7">
          {/* Text-led navy context panel */}
          <aside className="flex h-full flex-col rounded-[28px] bg-navy p-6 text-white shadow-panel sm:p-8">
            <div className="flex items-center justify-between gap-4">
              <span
                aria-hidden="true"
                className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white/[0.08] text-accent ring-1 ring-white/15"
              >
                <CalendarDays className="size-5" strokeWidth={1.8} />
              </span>
            </div>

            <h3 className="mt-6 font-display text-[clamp(1.65rem,4.6vw,2rem)] font-semibold leading-[1.1] tracking-[-0.015em] text-white">
              {t("appointmentSideHeading")}
            </h3>
            <p className="mt-3.5 max-w-[26rem] text-[14px] leading-[1.72] text-white/75 sm:text-[14.5px]">
              {t("appointmentSideIntro")}
            </p>

            <ul className="mt-7 space-y-4 border-t border-white/15 pt-6">
              {SIDE_POINTS.map((point) => {
                const Icon = point.icon;
                return (
                  <li key={point.key} className="flex items-start gap-3 text-[13px] leading-[1.6] text-white/80 sm:text-[13.5px]">
                    <Icon
                      aria-hidden="true"
                      className="mt-0.5 size-4 shrink-0 text-accent"
                      strokeWidth={1.9}
                    />
                    <span>{t(point.key)}</span>
                  </li>
                );
              })}
            </ul>

            <div className="mt-auto pt-8">
              <p className="text-[10px] font-bold uppercase leading-[1.5] tracking-[0.14em] text-white/50">
                {t("appointmentSideFooter")}
              </p>
            </div>
          </aside>

          {/* Form card */}
          <div className="rounded-[28px] border border-line bg-white p-5 shadow-panel ring-1 ring-navy/[0.04] sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-line pb-5">
              <div>
                <h3
                  id="appointment-form-heading"
                  className="font-display text-[clamp(1.5rem,4.5vw,1.85rem)] font-semibold leading-[1.1] tracking-[-0.015em] text-navy"
                >
                  {t("appointmentFormHeading")}
                </h3>
                <p className="mt-2 max-w-[28rem] text-[13.5px] leading-relaxed text-muted">
                  {t("appointmentFormIntro")}
                </p>
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              noValidate
              aria-labelledby="appointment-form-heading"
              className="mt-6 space-y-5"
            >
              <FormField
                id="appointment-patient-name"
                label={t("appointmentNameLabel")}
                errorKey={errors.patientName}
                hint={t("appointmentNameHint")}
                icon={UserRound}
              >
                <input
                  ref={patientNameRef}
                  id="appointment-patient-name"
                  type="text"
                  value={values.patientName}
                  onChange={(event) =>
                    updateField("patientName", event.target.value)
                  }
                  onBlur={() => validateFieldOnBlur("patientName")}
                  placeholder={t("appointmentNamePlaceholder")}
                  autoComplete="name"
                  required
                  maxLength={80}
                  aria-invalid={Boolean(errors.patientName)}
                  aria-describedby={describedBy(
                    "appointment-patient-name",
                    Boolean(errors.patientName),
                  )}
                  className={`${inputBase} ${
                    errors.patientName ? inputError : inputNormal
                  }`}
                />
              </FormField>

              <FormField
                id="appointment-mobile-number"
                label={t("appointmentMobileLabel")}
                errorKey={errors.mobileNumber}
                hint={t("appointmentMobileHint")}
                icon={Phone}
              >
                <input
                  ref={mobileNumberRef}
                  id="appointment-mobile-number"
                  type="tel"
                  inputMode="numeric"
                  value={values.mobileNumber}
                  onChange={(event) => {
                    let next = event.target.value.replace(/[^0-9]/g, "");
                    if (next.length > 10) {
                      next = next.slice(0, 10);
                    }
                    updateField("mobileNumber", next);
                  }}
                  onBlur={() => validateFieldOnBlur("mobileNumber")}
                  placeholder="9876543210"
                  autoComplete="tel"
                  required
                  maxLength={10}
                  pattern="[0-9]{10}"
                  aria-invalid={Boolean(errors.mobileNumber)}
                  aria-describedby={describedBy(
                    "appointment-mobile-number",
                    Boolean(errors.mobileNumber),
                  )}
                  className={`${inputBase} ${
                    errors.mobileNumber ? inputError : inputNormal
                  }`}
                />
              </FormField>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <FormField
                  id="appointment-preferred-date"
                  label={t("appointmentDateLabel")}
                  errorKey={errors.preferredDate}
                  hint={t("appointmentDateHint")}
                  icon={CalendarDays}
                >
                  <input
                    ref={preferredDateRef}
                    id="appointment-preferred-date"
                    type="date"
                    value={values.preferredDate}
                    min={minDate || undefined}
                    onChange={(event) =>
                      updateField("preferredDate", event.target.value)
                    }
                    onBlur={() => validateFieldOnBlur("preferredDate")}
                    autoComplete="off"
                    required
                    aria-invalid={Boolean(errors.preferredDate)}
                    aria-describedby={describedBy(
                      "appointment-preferred-date",
                      Boolean(errors.preferredDate),
                    )}
                    className={`${inputBase} [color-scheme:light] ${
                      errors.preferredDate ? inputError : inputNormal
                    }`}
                  />
                </FormField>

                <FormField
                  id="appointment-preferred-time"
                  label={t("appointmentTimeLabel")}
                  errorKey={errors.preferredTime}
                  hint={t("appointmentTimeHint")}
                  icon={Clock}
                >
                  <input
                    ref={preferredTimeRef}
                    id="appointment-preferred-time"
                    type="time"
                    value={values.preferredTime}
                    onChange={(event) =>
                      updateField("preferredTime", event.target.value)
                    }
                    onBlur={() => validateFieldOnBlur("preferredTime")}
                    autoComplete="off"
                    required
                    aria-invalid={Boolean(errors.preferredTime)}
                    aria-describedby={describedBy(
                      "appointment-preferred-time",
                      Boolean(errors.preferredTime),
                    )}
                    className={`${inputBase} [color-scheme:light] ${
                      errors.preferredTime ? inputError : inputNormal
                    }`}
                  />
                </FormField>
              </div>

              <div className="flex flex-col gap-4 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-[12px] leading-relaxed text-muted">
                  {t("appointmentRequiredNote")}
                </p>
                <button
                  type="submit"
                  className={`${pillButtonBase} ${primaryPill} min-h-[52px] w-full shrink-0 gap-2.5 px-7 text-[11.5px] sm:min-h-[54px] sm:w-auto sm:text-[12px]`}
                >
                  <Send
                    aria-hidden="true"
                    className="size-[17px] shrink-0"
                    strokeWidth={2}
                  />
                  <span className="whitespace-nowrap">
                    {t("appointmentWhatsAppSubmitButton")}
                  </span>
                </button>
              </div>
            </form>

            <p className="mt-4 text-[12.5px] leading-relaxed text-ink sm:text-[13px]">
              {t("appointmentWhatsAppNote")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function describedBy(id: string, hasError: boolean): string {
  return hasError ? `${id}-hint ${id}-error` : `${id}-hint`;
}

function FormField({
  id,
  label,
  errorKey,
  hint,
  icon: Icon,
  children,
}: {
  id: string;
  label: string;
  errorKey?: AppointmentErrorKey;
  hint: string;
  icon: LucideIcon;
  children: React.ReactNode;
}) {
  const { t } = useLanguage();
  const error = errorKey ? t(errorKey) : null;

  return (
    <div className="min-w-0">
      <label
        htmlFor={id}
        className="flex items-center gap-2 text-[12px] font-bold uppercase leading-none tracking-[0.11em] text-navy sm:text-[12.5px]"
      >
        <Icon
          aria-hidden="true"
          className="size-3.5 shrink-0 text-accent-strong"
          strokeWidth={2}
        />
        <span>{label}</span>
        <span aria-hidden="true" className="text-[#b42318]">
          *
        </span>
      </label>
      {children}
      <p
        id={`${id}-hint`}
        className="mt-1.5 text-[11.5px] leading-relaxed text-muted"
      >
        {hint}
      </p>
      {error ? (
        <p
          id={`${id}-error`}
          role="alert"
          className="mt-1.5 flex items-start gap-1.5 text-[12px] font-medium leading-relaxed text-[#b42318]"
        >
          <AlertCircle
            aria-hidden="true"
            className="mt-0.5 size-3.5 shrink-0"
            strokeWidth={2}
          />
          <span>{error}</span>
        </p>
      ) : null}
    </div>
  );
}
