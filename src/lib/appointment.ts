import { appointmentConfig } from "@/lib/site";

/**
 * Appointment-enquiry form types, client-side validation and submission
 * boundary.
 *
 * Validation is pure and translation-agnostic: it returns translation keys so
 * the form can show natural English or Marathi messages. Submission is kept
 * separate from presentation so an approved hospital channel can be wired in
 * later without changing the form UI. Until then, no enquiry is transmitted,
 * stored or logged.
 */
export type AppointmentFormValues = {
  patientName: string;
  mobileNumber: string;
  preferredDate: string;
  preferredTime: string;
};

export type AppointmentField = keyof AppointmentFormValues;

export type AppointmentErrorKey =
  | "appointmentErrorNameRequired"
  | "appointmentErrorNameInvalid"
  | "appointmentErrorMobileRequired"
  | "appointmentErrorMobileInvalid"
  | "appointmentErrorDateRequired"
  | "appointmentErrorDateInvalid"
  | "appointmentErrorDatePast"
  | "appointmentErrorTimeRequired"
  | "appointmentErrorTimeInvalid";

export type AppointmentFormErrors = Partial<
  Record<AppointmentField, AppointmentErrorKey>
>;

export const EMPTY_APPOINTMENT_FORM: AppointmentFormValues = {
  patientName: "",
  mobileNumber: "",
  preferredDate: "",
  preferredTime: "",
};

/** Local calendar date as YYYY-MM-DD (avoids UTC day-shift issues). */
export function getLocalISODate(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/** Checks a real calendar date in YYYY-MM-DD form (rejects 2026-02-31). */
export function isValidISODate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;

  const [year, month, day] = value.split("-").map(Number);
  const parsed = new Date(Date.UTC(year, month - 1, day));

  return (
    parsed.getUTCFullYear() === year &&
    parsed.getUTCMonth() === month - 1 &&
    parsed.getUTCDate() === day
  );
}

export function isValidTime(value: string): boolean {
  return /^([01]\d|2[0-3]):[0-5]\d(?::[0-5]\d)?$/.test(value);
}

/**
 * Accepts Indian mobile numbers with optional +91 prefix, spaces or hyphens.
 * Normalised numbers must be 10 digits starting with 6–9.
 */
export function normalizeIndianMobileNumber(value: string): string {
  let digits = value.replace(/[\s\-()]/g, "");

  if (digits.startsWith("+91")) {
    digits = digits.slice(3);
  } else if (digits.startsWith("91") && digits.length === 12) {
    digits = digits.slice(2);
  }

  return digits;
}

export function isValidIndianMobileNumber(value: string): boolean {
  return /^[6-9]\d{9}$/.test(normalizeIndianMobileNumber(value));
}

export function validateAppointmentForm(
  values: AppointmentFormValues,
  today: string = getLocalISODate(),
): AppointmentFormErrors {
  const errors: AppointmentFormErrors = {};

  const patientName = values.patientName.trim();
  if (!patientName) {
    errors.patientName = "appointmentErrorNameRequired";
  } else if (patientName.length < 2) {
    errors.patientName = "appointmentErrorNameInvalid";
  }

  const mobileNumber = values.mobileNumber.trim();
  if (!mobileNumber) {
    errors.mobileNumber = "appointmentErrorMobileRequired";
  } else if (!isValidIndianMobileNumber(mobileNumber)) {
    errors.mobileNumber = "appointmentErrorMobileInvalid";
  }

  if (!values.preferredDate) {
    errors.preferredDate = "appointmentErrorDateRequired";
  } else if (!isValidISODate(values.preferredDate)) {
    errors.preferredDate = "appointmentErrorDateInvalid";
  } else if (values.preferredDate < today) {
    errors.preferredDate = "appointmentErrorDatePast";
  }

  if (!values.preferredTime) {
    errors.preferredTime = "appointmentErrorTimeRequired";
  } else if (!isValidTime(values.preferredTime)) {
    errors.preferredTime = "appointmentErrorTimeInvalid";
  }

  return errors;
}

export type AppointmentSubmissionResult =
  | { status: "disabled" }
  | { status: "unavailable" }
  | { status: "submitted" };

/** True only when an approved submission channel is configured centrally. */
export function isAppointmentSubmissionEnabled(): boolean {
  return (
    appointmentConfig.appointmentEnabled &&
    appointmentConfig.submissionChannel !== "disabled" &&
    appointmentConfig.dataCollectionApproved &&
    typeof appointmentConfig.destination === "string" &&
    appointmentConfig.destination.trim().length > 0
  );
}

/**
 * Submission boundary for future approved channels.
 *
 * Current configuration is `appointmentEnabled: false`, so this returns
 * `"disabled"` without transmitting, storing or logging the enquiry. Future
 * integrations must implement the approved channel here once the hospital
 * confirms its destination and privacy wording.
 */
export async function submitAppointmentEnquiry(
  enquiry: AppointmentFormValues,
): Promise<AppointmentSubmissionResult> {
  if (!isAppointmentSubmissionEnabled()) {
    return { status: "disabled" };
  }

  // Patient data stays in memory until an approved channel is implemented.
  void enquiry;
  return { status: "unavailable" };
}
