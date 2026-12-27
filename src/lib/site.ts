/**
 * Single source of truth for Mane Hospital & Diabetes Care Unit's public,
 * factual website information.
 *
 * Only facts approved for publication belong here. Details still awaiting
 * hospital confirmation (exact plot number, doctor qualifications, timings,
 * fees, facilities, messaging-app availability, etc.) are tracked in
 * MANE_PROJECT_BRIEF.md and must not be added until confirmed.
 */

/** Public site origin, used for canonical, Open Graph and sitemap URLs. */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
).replace(/\/+$/, "");

export const hospital = {
  name: "Mane Hospital & Diabetes Care Unit",
  shortName: "Mane Hospital",
  locality: "Gevrai",
  taluka: "Georai",
  district: "Beed",
  state: "Maharashtra",
  postalCode: "431127",
  /**
   * General location line approved for publication. The exact plot number is
   * disputed between directory listings and is deliberately not published
   * until the hospital confirms it in writing.
   */
  locationLine: "TAKADGAON ROAD · GEVRAI · DISTRICT BEED",
  /** Short locality used on cards and chips. */
  locationShort: "Gevrai, District Beed",
  /** Approved general postal address (no plot or house number). */
  addressLines: [
    "Takadgaon Road, Gevrai,",
    "Taluka Georai, District Beed,",
    "Maharashtra – 431127.",
  ],
  /**
   * Public multi-line address for the Location card and Footer.
   * Exact plot / house numbers are intentionally omitted: directory listings
   * conflict (Google: House No. 3080, Plot No. 1; Star Health: Plot No. 182/C)
   * and remain pending written hospital confirmation.
   */
  locationAddressLines: [
    "Takadgaon Road",
    "Gevrai (Georai)",
    "Taluka Georai",
    "District Beed",
    "Maharashtra – 431127",
  ],
  /** Compact address lines used in the Footer. */
  footerAddressLines: [
    "Takadgaon Road",
    "Gevrai",
    "District Beed",
    "Maharashtra – 431127",
  ],
  /** Primary care focus listed for the hospital. */
  primaryFocus: "Diabetes Care",
  /** Publicly listed hospital contact number (not a personal number). */
  phoneDisplay: "+91 94030 40106",
  phoneHref: "tel:+919403040106",
  /** WhatsApp number (country code + digits, no plus sign). */
  whatsappNumber: "919403040106",
  /** Whether WhatsApp enquiry buttons are active. Set to true only after hospital confirms WhatsApp availability. */
  whatsappEnabled: false,
  /** Pre-filled WhatsApp appointment enquiry message. */
  whatsappMessage:
    "Hello, I would like to request an appointment with Dr. Dhananjay Mane at Mane Hospital & Diabetes Care Unit, Gevrai. Please let me know the available appointment dates and timings. Thank you.",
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
  "Mane Hospital & Diabetes Care Unit, Takadgaon Road, Gevrai, Beed, Maharashtra 431127";
const googleMapsDirectionsDestination =
  "Mane Hospital & Diabetes Care Unit, Takadgaon Road, Gevrai, Maharashtra 431127";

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
 */
export function whatsappUrl(): string {
  return `https://wa.me/${hospital.whatsappNumber}?text=${encodeURIComponent(hospital.whatsappMessage)}`;
}

/**
 * Returns the WhatsApp URL if WhatsApp is enabled, otherwise returns null.
 * Appointment buttons should fall back to a disabled state when WhatsApp is
 * not confirmed by hospital management.
 */
export function whatsappUrlOrNull(): string | null {
  return hospital.whatsappEnabled ? whatsappUrl() : null;
}

/**
 * Dr. Dhananjay Mane's listed qualifications as shown in public directory
 * listings. Only the qualification names are published; the exact diploma
 * title and awarding university remain unconfirmed (see MANE_PROJECT_BRIEF.md)
 * and are intentionally not invented here.
 */
export const doctorQualifications = [
  { name: "MBBS" },
  { name: "Diploma" },
] as const;

export type DoctorQualification = (typeof doctorQualifications)[number];

export const doctor = {
  name: "Dr. Dhananjay Mane",
  /** Initials reserved for a typographic monogram in future stages. */
  initials: "DM",
  /** Listed medical speciality — confirmation of credentials is pending. */
  listedSpeciality: "Endocrinology",
  shortIntroduction:
    "Dr. Dhananjay Mane is the associated doctor at Mane Hospital & Diabetes Care Unit, Takadgaon Road, Gevrai, District Beed, Maharashtra. His listed medical speciality is Endocrinology.",
  qualifications: doctorQualifications,
  registration: {
    /** Listed medical council — current status requires fresh confirmation. */
    council: "Maharashtra Medical Council",
    /** Listed registration number — not published as an active credential. */
    registrationNumber: "051991",
    /** Listed registration year — not published as a current or renewed registration. */
    registrationYear: 2012,
  } as const,
  /**
   * INTERNAL ONLY — Eka Care lists 14 years of overall experience. This figure
   * has not been confirmed by the hospital and must not be published publicly.
   */
  experienceYears: 14,
  /** Listed language — no fluency in other languages is claimed without confirmation. */
  languages: ["English"] as const,
  associatedHospital: {
    name: hospital.name,
    /** General location approved for publication (no plot or house number). */
    location:
      "Takadgaon Road, Gevrai, District Beed, Maharashtra – 431127.",
  } as const,
  hospitalContact: {
    display: hospital.phoneDisplay,
    href: hospital.phoneHref,
  } as const,
} as const;

/**
 * Doctor-section photograph visibility.
 *
 * The original supplied photograph of Dr. Dhananjay Mane is shown unaltered
 * in a restrained, factual directory presentation (no promotional overlay or
 * retouching). Proof of written doctor/hospital approval for public
 * presentation should be kept on file before launch. Setting
 * `NEXT_PUBLIC_DOCTOR_PORTRAIT_APPROVED=false` is an explicit opt-out that
 * restores the brand-led non-photographic panel.
 */
export const doctorPortraitVisibility = {
  approved: process.env.NEXT_PUBLIC_DOCTOR_PORTRAIT_APPROVED !== "false",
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

export const portrait = {
  src: "/images/doctor-dhananjay.jpg",
  width: 1208,
  height: 1302,
  alt: "Portrait of Dr. Dhananjay Mane, associated doctor at Mane Hospital & Diabetes Care Unit, Gevrai",
} as const;

/**
 * Portrait display switch.
 *
 * The supplied photograph of Dr. Dhananjay Mane is shown unaltered in the
 * associate-doctor arch frame, as directed for this task. Proof of the doctor
 * and hospital's written approval for public presentation should be kept on
 * file before launch. Setting NEXT_PUBLIC_PORTRAIT_APPROVED=false is an
 * explicit opt-out that restores the brand-led placeholder.
 */
export const portraitApproval = {
  confirmed: process.env.NEXT_PUBLIC_PORTRAIT_APPROVED !== "false",
} as const;

export const seo = {
  title: "Mane Hospital & Diabetes Care Unit | Gevrai, District Beed",
  description:
    "Hospital information for Mane Hospital & Diabetes Care Unit, Takadgaon Road, Gevrai, District Beed — diabetes care focus and Dr. Dhananjay Mane.",
  ogImageAlt: "Mane Hospital & Diabetes Care Unit — logo",
  keywords: [
    "Mane Hospital & Diabetes Care Unit",
    "Mane Hospital Gevrai",
    "Mane Hospital Beed",
    "diabetes care Gevrai",
    "diabetes care Beed",
    "endocrinology Gevrai",
    "Dr. Dhananjay Mane",
    "hospital in Gevrai",
    "Takadgaon Road Gevrai",
  ],
} as const;

/**
 * Approved copy for the Stage 3 Diabetes Care section.
 * Factual, concise, no treatment promises or unverified claims.
 */
export const diabetesCare = {
  eyebrow: "Diabetes Care",
  heading: "Diabetes Care",
  introduction:
    "Mane Hospital & Diabetes Care Unit has a publicly identified focus on Diabetes Care. The hospital is associated with Dr. Dhananjay Mane, whose listed medical speciality is Endocrinology. This page shares general information about the hospital's focus. For details about consultations and currently offered services, please contact the hospital directly.",
  enquiryHeading: "Need Hospital Information?",
  enquiryText:
    "Contact Mane Hospital & Diabetes Care Unit for information about consultation availability and currently offered services.",
  enquiryButton: "CALL HOSPITAL",
} as const;

/**
 * Approved copy for the Stage 3 Medical Services & Consultation section.
 * Distinguishes the hospital's focus from the doctor's listed speciality.
 * No service catalogue is published because it has not been confirmed.
 */
export const services = {
  eyebrow: "Medical Services & Consultation",
  heading: "Medical Services & Consultation",
  supporting:
    "Information about the hospital's publicly identified focus and associated medical speciality.",
  educational:
    "Diabetes care and endocrinology concern blood-sugar regulation and hormone health. This information is general and educational only — it is not personal medical advice. Please consult a qualified clinician for diagnosis or treatment.",
  areas: [
    {
      title: "Diabetes Care",
      classification: "Hospital Focus",
      description:
        "Diabetes Care is the primary publicly identified focus of Mane Hospital & Diabetes Care Unit, Gevrai.",
    },
    {
      title: "Endocrinology",
      classification: "Listed Doctor Speciality",
      description:
        "Endocrinology is the speciality listed in association with Dr. Dhananjay Mane at Mane Hospital & Diabetes Care Unit.",
    },
  ],
  consultation: {
    heading: "Consultation Information",
    note:
      "For information about currently available consultations and services, please contact the hospital directly.",
  },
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
 * Primary navigation in page order. Only Home is live in Stage 1; the remaining
 * items reserve their section IDs for Stages 2–5 and stay disabled until those
 * sections exist. No placeholder item ever links to a missing anchor.
 */
export const primaryNavigation: readonly NavItem[] = [
  { label: "Home", href: "#top", current: true },
  { label: "About Hospital", href: "#about" },
  { label: "Doctor", href: "#doctor" },
  { label: "Diabetes Care", href: "#diabetes-care" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
  { label: "Location", href: "#location" },
];
