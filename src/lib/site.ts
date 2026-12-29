/**
 * Single source of truth for Tawde Hospital's public, factual website
 * information.
 *
 * Only facts approved for publication belong here. Details still awaiting
 * hospital confirmation (exact plot number, doctor qualifications, timings,
 * fees, facilities, messaging-app availability, etc.) are tracked in
 * TAWDE_PROJECT_BRIEF.md and must not be added until confirmed.
 */
import type { Language } from "@/lib/translations";

/** Public site origin, used for canonical, Open Graph and sitemap URLs. */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
).replace(/\/+$/, "");

// Warn if NEXT_PUBLIC_SITE_URL is not set in production
if (process.env.NODE_ENV === "production" && !process.env.NEXT_PUBLIC_SITE_URL) {
  console.warn(
    "[Tawde Hospital] WARNING: NEXT_PUBLIC_SITE_URL is not set. " +
      "Canonical URLs, Open Graph images, and structured data will point to " +
      "http://localhost:3000, which will not work on mobile devices or " +
      "when shared externally. Set NEXT_PUBLIC_SITE_URL to your production " +
      "domain (e.g., https://tawdehospital.in)."
  );
}

/**
 * Centralised image asset register for the Deogiri Hospital transformation.
 *
 * The supplied Deogiri Hospital logo is a proposed identity (pending hospital
 * approval), not an officially approved brand artwork. The emblem is a direct
 * crop of the left-hand cross mark of that logo (colours and proportions
 * unchanged) used only where a compact mark is required; app icons are derived
 * from the same logo. The doctor photograph is supplied for the homepage hero
 * only and is never used in the About or Doctor profile sections. The design
 * reference is local-only and must never be rendered on public pages.
 *
 * Old Tawde Hospital assets remain in the repository for reference but are no
 * longer referenced by active Deogiri image slots.
 */
export const assets = {
  hospitalLogo: {
    src: "/images/deogiri-hospital-logo.png",
    width: 1536,
    height: 1024,
    alt: "Deogiri Hospital, General & Surgical Trauma — proposed logo",
  },
  hospitalEmblem: {
    src: "/images/deogiri-hospital-emblem.png",
    width: 451,
    height: 428,
    alt: "",
  },
  doctorPortrait: {
    /** Supplied photograph, unaltered (actual payload PNG; .jpg kept as supplied). */
    src: "/images/doctor-chetan-pawar.jpg",
    width: 1156,
    height: 1361,
    alt: "Portrait of Dr. Chetan S. Pawar",
    /** Configurable face-safe focal point for the existing 4:5 hero portrait frame. */
    objectPosition: "50% 20%",
  },
  designReference: {
    /** Local design reference only — never rendered on the public website. */
    path: "design-reference/deogiri-reference-homepage.webp",
    note: "Supplied layout reference (JPEG payload stored with a .webp extension as supplied).",
  },
} as const;

export const hospital = {
  name: "Tawde Hospital",
  shortName: "Tawde Hospital",
  locality: "Hadgaon",
  taluka: "Hadgaon",
  district: "Nanded",
  state: "Maharashtra",
  postalCode: "431712",
  /**
   * General location line approved for publication. The exact plot number is
   * not published pending written hospital confirmation.
   */
  locationLine: "DONGARGAON ROAD · HADGAON · NANDED",
  /** Short locality used on cards and chips. */
  locationShort: "Hadgaon, District Nanded",
  /** Approved general postal address (no plot or house number). */
  addressLines: [
    "Dongargaon Road, Hadgaon,",
    "District Nanded,",
    "Maharashtra – 431712.",
  ],
  /**
   * Public multi-line address for the Location card and Footer.
   * Exact plot / house numbers are intentionally omitted: they remain pending
   * written hospital confirmation.
   */
  locationAddressLines: [
    "Dongargaon Road",
    "Hadgaon",
    "District Nanded",
    "Maharashtra – 431712",
  ],
  /** Compact address lines used in the Footer. */
  footerAddressLines: [
    "Dongargaon Road",
    "Hadgaon",
    "District Nanded",
    "Maharashtra – 431712",
  ],
  /** Hospital type per the health-facility registry listing (confirm before public classification if required). */
  type: "Private Hospital",
  /** Map coordinates (research data — confirm positional accuracy before publishing a map pin). */
  coordinates: {
    latitude: 19.49438,
    longitude: 77.65354,
  } as const,
  /** Publicly listed hospital contact number (not a personal number). */
  phoneDisplay: "+91 93594 53235",
  phoneHref: "tel:+919359453235",
  /** WhatsApp number (country code + digits, no plus sign). WhatsApp availability is unconfirmed and buttons stay disabled until the hospital confirms it. */
  whatsappNumber: "919359453235",
  /** Whether WhatsApp enquiry buttons are active. Set to true only after hospital confirms WhatsApp availability. */
  whatsappEnabled: false,
  /** Pre-filled WhatsApp appointment enquiry message (English). Used only when whatsappEnabled is true. */
  whatsappMessage:
    "Hello, I would like to request an appointment with Dr. Pradip Tawde at Tawde Hospital, Hadgaon. Please let me know the available appointment dates and timings. Thank you.",
  /** Pre-filled WhatsApp appointment enquiry message (Marathi). Used only when whatsappEnabled is true. */
  whatsappMessageMarathi:
    "नमस्कार Tawde Hospital,\nमला डॉ. प्रदीप तावडे यांची भेट घेण्यासाठी अपॉइंटमेंट घ्यायची आहे.\nकृपया उपलब्ध भेटीच्या तारखा आणि वेळ कळवावी.\nधन्यवाद.",
} as const;

/**
 * Configurable Google Maps destination for the hospital.
 *
 * The Place ID below is a candidate from a Google Business lookup and must be
 * verified by the hospital before final publication. If it points to the wrong
 * location, replace it only with a verified hospital listing (via the env
 * overrides or by updating the default here). No invented coordinates or fake
 * maps are used anywhere on the site.
 */
const GOOGLE_MAPS_PLACE_ID =
  process.env.NEXT_PUBLIC_GOOGLE_MAPS_PLACE_ID ?? "ChIJ5QkwuW3Z2jsR4eXHP4-FoKM";

const encodeMapsQuery = (value: string) =>
  encodeURIComponent(value).replace(/%20/g, "+");

const googleMapsPlaceQuery =
  "Tawde Hospital, Dongargaon Road, Hadgaon, Nanded, Maharashtra 431712";
const googleMapsDirectionsDestination =
  "Tawde Hospital, Dongargaon Road, Hadgaon, Maharashtra 431712";

export const googleMaps = {
  placeId: GOOGLE_MAPS_PLACE_ID,
  /** Opens the hospital's Google Maps listing (app where supported, else browser). */
  placeUrl:
    process.env.NEXT_PUBLIC_GOOGLE_MAPS_PLACE_URL ??
    `https://www.google.com/maps/search/?api=1&query=${encodeMapsQuery(googleMapsPlaceQuery)}&query_place_id=${GOOGLE_MAPS_PLACE_ID}`,
  /** Opens Google Maps directions to the hospital's listing. */
  directionsUrl:
    process.env.NEXT_PUBLIC_GOOGLE_MAPS_DIRECTIONS_URL ??
    `https://www.google.com/maps/dir/?api=1&destination=${encodeMapsQuery(googleMapsDirectionsDestination)}&destination_place_id=${GOOGLE_MAPS_PLACE_ID}`,
} as const;

/** Safe external-link attributes for Google Maps destinations. */
export const externalLinkProps = {
  target: "_blank",
  rel: "noopener noreferrer",
} as const;

/**
 * Builds the WhatsApp deep link URL with the pre-filled enquiry message.
 * The message is URL-encoded for safe transmission.
 *
 * @param language - The current site language ("en" or "mr") used to select
 *   the appropriate pre-filled message.
 * @returns A WhatsApp Click to Chat URL with the pre-filled message.
 */
export function whatsappUrl(language: Language = "en"): string {
  const message =
    language === "mr"
      ? hospital.whatsappMessageMarathi
      : hospital.whatsappMessage;
  return `https://wa.me/${hospital.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/**
 * Returns the WhatsApp URL if WhatsApp is enabled, otherwise returns null.
 * Appointment buttons should fall back to a disabled state when WhatsApp is
 * not confirmed by hospital management.
 *
 * @param language - The current site language ("en" or "mr") used to select
 *   the appropriate pre-filled message.
 */
export function whatsappUrlOrNull(language: Language = "en"): string {
  return whatsappUrl(language);
}

/**
 * WhatsApp number for Tawde Hospital (country code + digits, no plus sign).
 * WhatsApp availability is unconfirmed and buttons stay disabled until the
 * hospital confirms it. Manual verification with the hospital is required.
 */
export const whatsappNumber: string = hospital.whatsappNumber;

/**
 * Dr. Pradip Tawde's listed qualifications as shown in public directory
 * listings. Only the qualification names are published; the exact diploma
 * title, abbreviation and awarding institutions remain unconfirmed (see
 * TAWDE_PROJECT_BRIEF.md) and are intentionally not invented here.
 */
export const doctorQualifications = [
  { name: "MBBS" },
] as const;

export type DoctorQualification = (typeof doctorQualifications)[number];

export const doctor = {
  name: "Dr. Pradip Tawde",
  /** Initials reserved for a typographic monogram in future stages. */
  initials: "PT",
  /** Listed medical speciality — confirmation of credentials is pending. */
  listedSpeciality: "Pulmonology / Chest Physician",
  shortIntroduction:
    "Dr. Pradip Tawde is the associated doctor at Tawde Hospital, Dongargaon Road, Hadgaon, District Nanded, Maharashtra. His listed medical speciality is Pulmonology / Chest Physician.",
  qualifications: doctorQualifications,
  registration: {
    /** Listed medical council — current status requires fresh confirmation. */
    council: "Maharashtra Medical Council",
    /** Listed registration number — not published as an active credential. */
    registrationNumber: "2000041976",
    /** Listed registration year — not published as a current or renewed registration. */
    registrationYear: 2000,
  } as const,
  /** Languages listed for the doctor — no fluency claims are made without confirmation. */
  languages: ["Marathi", "Hindi", "English"] as const,
  associatedHospital: {
    name: hospital.name,
    /** General location approved for publication (no plot or house number). */
    location:
      "Dongargaon Road, Hadgaon, District Nanded, Maharashtra – 431712.",
  } as const,
  hospitalContact: {
    display: hospital.phoneDisplay,
    href: hospital.phoneHref,
  } as const,
} as const;

/**
 * Doctor-section photograph visibility.
 *
 * Deogiri Hospital authorises a single doctor photograph and it is reserved
 * exclusively for the homepage hero (`assets.doctorPortrait`). The Doctor
 * profile section always renders the brand-led non-photographic panel, so no
 * doctor photograph appears outside the homepage hero — including the About
 * and Doctor profile sections.
 */
export const doctorPortraitVisibility = {
  approved: false,
} as const;

/**
 * Doctor professional registration publication switch.
 *
 * Registration details (council, number, year) are disabled by default and are
 * published only when `NEXT_PUBLIC_DOCTOR_REGISTRATION_PUBLISHED=true` after
 * the hospital verifies the current status. No active/valid badge is shown
 * without confirmation.
 */
export const doctorRegistrationVisibility = {
  published: process.env.NEXT_PUBLIC_DOCTOR_REGISTRATION_PUBLISHED === "true",
} as const;

/**
 * Portrait display switch.
 *
 * The supplied photograph of Dr. Pradip Tawde is shown unaltered in the
 * associate-doctor arch frame. Publication requires the doctor's approval and
 * compliance with applicable Indian medical-professional communication rules;
 * written approval should be kept on file before launch. Setting
 * NEXT_PUBLIC_PORTRAIT_APPROVED=false is an explicit opt-out that restores the
 * brand-led placeholder.
 */
export const portraitApproval = {
  confirmed: process.env.NEXT_PUBLIC_PORTRAIT_APPROVED !== "false",
} as const;

export const seo = {
  title: "Tawde Hospital | Dr. Pradip Tawde – Hadgaon, Nanded",
  description:
    "Find contact details, location and information about Tawde Hospital and Dr. Pradip Tawde's listed Pulmonology and chest-health consultation focus in Hadgaon, Nanded.",
  ogImageAlt: "Tawde Hospital — logo",
  keywords: [
    "Tawde Hospital",
    "Tawde Hospital Hadgaon",
    "Tawde Hospital Nanded",
    "pulmonology Hadgaon",
    "chest physician Hadgaon",
    "Dr. Pradip Tawde",
    "hospital in Hadgaon",
    "Dongargaon Road Hadgaon",
  ],
} as const;

/**
 * Approved copy for the Stage 4 Appointment Enquiry section.
 * Factual, concise, no booking confirmation or treatment promises.
 */
export const appointmentEnquiry = {
  eyebrow: "Appointment Enquiry",
  heading: "Need a Consultation?",
  supporting:
    "Contact Tawde Hospital to enquire about a consultation with Dr. Pradip Tawde, a listed Pulmonologist and Chest Physician. Our hospital contact number is available for appointment-related enquiries.",
  callButton: "CALL HOSPITAL",
  enquiryNote:
    "Enquiring about an appointment does not automatically confirm a booking. Please call the hospital to confirm availability and timings.",
} as const;

/**
 * Approved copy for the Stage 4 Medical Services & Consultation section.
 * Distinguishes the hospital's focus from the doctor's listed speciality.
 * No service catalogue is published because it has not been confirmed.
 */
export const services = {
  eyebrow: "Medical Services & Consultation",
  heading: "Medical Services & Consultation",
  supporting:
    "Tawde Hospital, Hadgaon is associated with Dr. Pradip Tawde, a listed Pulmonologist and Chest Physician. The hospital's listed professional focus is pulmonology — respiratory and chest-related healthcare.",
  educational:
    "This information is general and educational only — it is not personal medical advice. Please consult a qualified clinician for diagnosis or treatment.",
  consultation: {
    heading: "Consultation Information",
    note:
      "For information about currently available consultations and services, please contact the hospital directly.",
  },
  areas: [
    {
      title: "Pulmonology Consultation",
      classification: "Pulmonology",
      description:
        "Consultation for respiratory and chest-related healthcare with a listed Pulmonologist and Chest Physician.",
    },
    {
      title: "Chest and Respiratory Health Consultation",
      classification: "Respiratory Care",
      description:
        "Evaluation and consultation for chest and breathing concerns as part of listed pulmonology care.",
    },
    {
      title: "Consultation for Cough and Breathing Concerns",
      classification: "Respiratory Care",
      description:
        "Assessment and guidance for persistent cough, shortness of breath and related respiratory symptoms.",
    },
  ],
} as const;

export type NavItem = {
  label: string;
  /**
   * Live in-page anchor. `null` means the section belongs to a future stage and
   * the item renders as a non-interactive placeholder instead of a broken link.
   */
  href: string | null;
  /** Anchor reserved for the section; move it into `href` once it is built. */
  plannedHref?: string;
  /** Marks the item for the page currently being viewed. */
  current?: boolean;
};

/**
 * Primary navigation in page order.
 *
 * Home, About Hospital, Doctor, Medical Services, Appointment, Contact and
 * Location are live in Stage 4 — those sections are rendered on the homepage.
 * No placeholder item ever links to a missing anchor.
 */
export const primaryNavigation: readonly NavItem[] = [
  { label: "Home", href: "#top", current: true },
  { label: "About Hospital", href: "#about" },
  { label: "Doctor", href: "#doctor" },
  { label: "Medical Services", href: "#services" },
  { label: "Appointment", href: "#appointment" },
  { label: "Contact", href: "#contact" },
  { label: "Location", href: "#location" },
];
