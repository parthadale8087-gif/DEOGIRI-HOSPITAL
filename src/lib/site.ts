/**
 * Single source of truth for Deogiri Hospital's public, factual website
 * information.
 *
 * Only facts supplied for the Deogiri transformation and approved for this
 * stage are published here. Details still awaiting hospital confirmation
 * (doctor qualifications, registration, experience, services, facilities,
 * timings, fees, phone ownership, map pin, etc.) remain unpublished and are
 * tracked in DEOGIRI_PROJECT_BRIEF.md and DEOGIRI_OWNER_APPROVAL_CHECKLIST.md.
 */
import type { Language } from "@/lib/translations";

const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

/** Public site origin, used for canonical, Open Graph and sitemap URLs. */
export const siteUrl = (
  configuredSiteUrl || "http://localhost:3000"
).replace(/\/+$/, "");

// Warn if NEXT_PUBLIC_SITE_URL is not set in production.
if (process.env.NODE_ENV === "production" && !configuredSiteUrl) {
  console.warn(
    "[Deogiri Hospital] WARNING: NEXT_PUBLIC_SITE_URL is not set. " +
      "Canonical URLs, Open Graph images, and structured data will point to " +
      "http://localhost:3000. Set NEXT_PUBLIC_SITE_URL to the dedicated " +
      "production domain once it is configured and approved."
  );
}

/**
 * Demo/noindex safeguard.
 *
 * The site stays in noindex demo mode until a dedicated Deogiri Hospital
 * domain is configured AND NEXT_PUBLIC_SITE_INDEXABLE=true is explicitly set
 * after launch approval. Localhost URLs never enable indexing. The domain
 * deogirihospital.com belongs to a different hospital and must not be used.
 */
export const indexationEnabled =
  process.env.NEXT_PUBLIC_SITE_INDEXABLE === "true" &&
  Boolean(configuredSiteUrl) &&
  !/^https?:\/\/(localhost|127\.0\.0\.1|\[::1\])(?::\d+)?(\/|$)/i.test(
    siteUrl,
  ) &&
  !/(^|\.)deogirihospital\.com$/i.test(new URL(siteUrl).hostname);

export const demoMode = !indexationEnabled;

/**
 * Centralised image asset register for the Deogiri Hospital website.
 *
 * The supplied Deogiri Hospital logo is a proposed identity (pending hospital
 * approval), not an officially approved brand artwork. The emblem is a direct
 * crop of the left-hand cross mark of that logo (colours and proportions
 * unchanged) used only where a compact mark is required; app icons are derived
 * from the same logo. The doctor photograph is supplied for the homepage hero
 * only and is never used in the About or Doctor profile sections. The design
 * reference is local-only and must never be rendered on public pages.
 *
 * Legacy assets remain in the repository for reference but are no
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
    /** Supplied photograph, unaltered (verified PNG payload; renamed to .png). */
    src: "/images/doctor-chetan-pawar.png",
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

/**
 * Publicly listed contact numbers recorded for future verification.
 *
 * Both numbers were found in public directory listings. Their ownership,
 * affiliation with Deogiri Hospital and suitability for public calls or
 * WhatsApp have NOT been verified, so both remain inactive on the public site.
 */
export type ListedContactNumber = {
  display: string;
  telHref: string;
  whatsappNumber: string;
  ownershipVerified: boolean;
  affiliationVerified: boolean;
  publicActionEnabled: boolean;
};

export const listedContactNumbers: readonly ListedContactNumber[] = [
  {
    display: "+91 90755 34981",
    telHref: "tel:+919075534981",
    whatsappNumber: "919075534981",
    ownershipVerified: false,
    affiliationVerified: false,
    publicActionEnabled: false,
  },
  {
    display: "+91 90676 86975",
    telHref: "tel:+919067686975",
    whatsappNumber: "919067686975",
    ownershipVerified: false,
    affiliationVerified: false,
    publicActionEnabled: false,
  },
] as const;

export const hospital = {
  name: "Deogiri Hospital",
  fullName: "Deogiri Hospital, General & Surgical Trauma",
  designation: "General & Surgical Trauma",
  shortName: "Deogiri Hospital",
  locality: "Georai (Gevrai)",
  taluka: "Georai",
  district: "Beed",
  state: "Maharashtra",
  postalCode: "431127",
  /** Concise location line used in eyebrows and chips. */
  locationLine: "SARASWATI COLONY NO. 1 · BEED–JALNA ROAD · GEORAI · BEED",
  /** Short locality used on cards and chips. */
  locationShort: "Georai (Gevrai), District Beed",
  /** Publicly listed postal address. */
  addressLines: [
    "Saraswati Colony No. 1, Near Shiv Sena Office,",
    "Beed–Jalna Road, Georai (Gevrai),",
    "Beed, Maharashtra – 431127.",
  ],
  /** Multi-line address for the About card. */
  locationAddressLines: [
    "Saraswati Colony No. 1",
    "Near Shiv Sena Office, Beed–Jalna Road",
    "Georai (Gevrai), District Beed",
    "Maharashtra – 431127",
  ],
  /** Compact address lines used in the Footer and mobile menu. */
  footerAddressLines: [
    "Saraswati Colony No. 1",
    "Near Shiv Sena Office, Beed–Jalna Road",
    "Georai (Gevrai), District Beed",
    "Maharashtra – 431127",
  ],
  /** Public listing description — no ownership, facility or service claims. */
  type: "Hospital",
  /**
   * Retained for the existing (currently hidden) reusable sections only.
   * The listed number is unverified, so no active tel: action is exposed.
   */
  phoneDisplay: listedContactNumbers[0].display,
  phoneHref: "#hospital-contact-pending",
  /** WhatsApp remains disabled until ownership/availability is verified. */
  whatsappNumber: listedContactNumbers[0].whatsappNumber,
  whatsappEnabled: false,
  whatsappMessage:
    "Hello, I would like to enquire about Deogiri Hospital, Georai (Gevrai). Please share verified contact and appointment information. Thank you.",
  whatsappMessageMarathi:
    "नमस्कार, मला देवगिरी हॉस्पिटल, गेवराई (बीड) यांच्याबद्दल माहिती विचारायची आहे. कृपया पडताळलेली संपर्क व अपॉइंटमेंट माहिती कळवावी. धन्यवाद.",
} as const;

/**
 * Configurable Google Maps destination for the hospital.
 *
 * No map pin or Place ID has been verified for Deogiri Hospital, so maps are
 * not rendered on the active Prompt 2 homepage. The existing hidden location
 * section retains reusable address-based URLs only; replace with a verified
 * listing before publication.
 */
const GOOGLE_MAPS_PLACE_ID = process.env.NEXT_PUBLIC_GOOGLE_MAPS_PLACE_ID ?? null;

const encodeMapsQuery = (value: string) =>
  encodeURIComponent(value).replace(/%20/g, "+");

const googleMapsAddressQuery =
  "Deogiri Hospital, Saraswati Colony No. 1, Near Shiv Sena Office, Beed-Jalna Road, Georai (Gevrai), Beed, Maharashtra 431127";

export const googleMaps = {
  verified: false,
  placeId: GOOGLE_MAPS_PLACE_ID,
  /** Opens an address search (no pin until verified). */
  placeUrl:
    process.env.NEXT_PUBLIC_GOOGLE_MAPS_PLACE_URL ??
    `https://www.google.com/maps/search/?api=1&query=${encodeMapsQuery(googleMapsAddressQuery)}`,
  /** Opens directions to the publicly listed address. */
  directionsUrl:
    process.env.NEXT_PUBLIC_GOOGLE_MAPS_DIRECTIONS_URL ??
    `https://www.google.com/maps/dir/?api=1&destination=${encodeMapsQuery(googleMapsAddressQuery)}`,
} as const;

/** Safe external-link attributes for external destinations. */
export const externalLinkProps = {
  target: "_blank",
  rel: "noopener noreferrer",
} as const;

/**
 * Builds the WhatsApp deep link URL with the pre-filled enquiry message.
 * Returns a safe inert anchor while WhatsApp is disabled/unverified.
 *
 * @param language - The current site language ("en" or "mr").
 */
export function whatsappUrl(language: Language = "en"): string {
  if (!hospital.whatsappEnabled) return "#";
  const message =
    language === "mr"
      ? hospital.whatsappMessageMarathi
      : hospital.whatsappMessage;
  return `https://wa.me/${hospital.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/**
 * Returns the WhatsApp URL if WhatsApp is enabled, otherwise an inert anchor.
 * Kept as a string return for the retained (hidden) WhatsApp components.
 */
export function whatsappUrlOrNull(language: Language = "en"): string {
  return whatsappUrl(language);
}

/** Unverified listed WhatsApp number retained centrally; never activated here. */
export const whatsappNumber: string = hospital.whatsappNumber;

/**
 * Publication and verification states used by the Doctor Profile and Medical
 * Services sections. Unconfirmed information remains in the private project
 * brief and owner approval checklist until directly approved.
 */
export type VerificationStatus = "needsConfirmation" | "approved";
export type PublicationStatus = "pending" | "published";

/**
 * Doctor qualification type retained for the hidden legacy profile cards.
 * No unverified qualification is published on the active Deogiri website.
 */
export type DoctorQualification = { name: string };

export const doctorQualifications: readonly DoctorQualification[] = [];

/**
 * Doctor-profile status.
 *
 * The profile is a draft preview. The directory-listed hospital association is
 * clearly marked as awaiting direct confirmation, and no qualification,
 * registration, designation or experience claim is published.
 */
export const doctorProfileStatus = {
  profile: "draftPreview" as const,
  association: "needsConfirmation" as VerificationStatus,
} as const;

export const doctor = {
  name: "Dr. Chetan S. Pawar",
  /** Initials reserved for a typographic monogram in future stages. */
  initials: "CP",
  /**
   * Neutral placeholder used only by retained hidden profile components.
   * No designation, qualification, registration or experience is published.
   */
  listedSpeciality: "Doctor",
  shortIntroduction:
    "Dr. Chetan S. Pawar is associated with Deogiri Hospital, Georai (Gevrai), Beed, Maharashtra.",
  qualifications: doctorQualifications,
  registration: {
    /** Unverified — intentionally blank and never published at this stage. */
    council: "",
    registrationNumber: "",
    registrationYear: null,
  },
  languages: [] as const,
  associatedHospital: {
    name: hospital.name,
    location:
      "Saraswati Colony No. 1, Near Shiv Sena Office, Beed–Jalna Road, Georai (Gevrai), District Beed, Maharashtra – 431127.",
  } as const,
  hospitalContact: {
    display: listedContactNumbers[0].display,
    href: "#hospital-contact-pending",
  } as const,
} as const;

/**
 * Doctor-section photograph visibility.
 *
 * Deogiri Hospital authorises a single doctor photograph and it is reserved
 * exclusively for the homepage hero (`assets.doctorPortrait`). The Doctor
 * profile section always renders the brand-led non-photographic panel, so no
 * doctor photograph appears outside the homepage hero.
 */
export const doctorPortraitVisibility = {
  approved: false,
} as const;

/**
 * Doctor professional registration publication switch.
 *
 * Registration details (council, number, year) are unverified and disabled.
 */
export const doctorRegistrationVisibility = {
  published: false,
} as const;

/**
 * Homepage hero portrait display switch.
 *
 * The supplied photograph of Dr. Chetan S. Pawar is shown unaltered in the
 * hero frame. Written approval should be kept on file before launch. Setting
 * NEXT_PUBLIC_PORTRAIT_APPROVED=false is an explicit opt-out that restores the
 * brand-led placeholder.
 */
export const portraitApproval = {
  confirmed: process.env.NEXT_PUBLIC_PORTRAIT_APPROVED !== "false",
} as const;

/**
 * Proposed medical service categories from public directory listings.
 *
 * Every category requires confirmation from Deogiri Hospital before it may be
 * presented as an available service. In demo/noindex mode the categories are
 * shown as clearly labelled provisionally proposed cards; in approved
 * production mode only records with both `verificationStatus: "approved"` and
 * `publicationStatus: "published"` are displayed.
 *
 * Source directory categories covered:
 * - General healthcare
 * - General surgery
 * - Surgical care (presented together with General Surgery to avoid a
 *   repetitive duplicate card)
 * - Trauma care
 * - General and laparoscopic surgery
 *
 * No procedures, equipment, emergency availability, 24/7 service or facility
 * claims are included in these records.
 */
export type MedicalServiceIcon =
  | "generalHealthcare"
  | "generalSurgery"
  | "traumaCare"
  | "laparoscopicSurgery";

export type MedicalService = {
  id: string;
  titleKey: string;
  descriptionKey: string;
  icon: MedicalServiceIcon;
  /** Directory category or categories represented by this card. */
  listedCategories: readonly string[];
  verificationStatus: VerificationStatus;
  publicationStatus: PublicationStatus;
};

export const medicalServices: readonly MedicalService[] = [
  {
    id: "general-healthcare",
    titleKey: "serviceGeneralHealthcareTitle",
    descriptionKey: "serviceGeneralHealthcareDescription",
    icon: "generalHealthcare",
    listedCategories: ["General healthcare"],
    verificationStatus: "needsConfirmation",
    publicationStatus: "pending",
  },
  {
    id: "general-surgery",
    titleKey: "serviceGeneralSurgeryTitle",
    descriptionKey: "serviceGeneralSurgeryDescription",
    icon: "generalSurgery",
    listedCategories: ["General surgery", "Surgical care"],
    verificationStatus: "needsConfirmation",
    publicationStatus: "pending",
  },
  {
    id: "trauma-care",
    titleKey: "serviceTraumaCareTitle",
    descriptionKey: "serviceTraumaCareDescription",
    icon: "traumaCare",
    listedCategories: ["Trauma care"],
    verificationStatus: "needsConfirmation",
    publicationStatus: "pending",
  },
  {
    id: "laparoscopic-surgery",
    titleKey: "serviceLaparoscopicSurgeryTitle",
    descriptionKey: "serviceLaparoscopicSurgeryDescription",
    icon: "laparoscopicSurgery",
    listedCategories: ["General and laparoscopic surgery"],
    verificationStatus: "needsConfirmation",
    publicationStatus: "pending",
  },
] as const;

/** Returns only services explicitly approved and published for production. */
export function getPublishedMedicalServices(): readonly MedicalService[] {
  return medicalServices.filter(
    (service) =>
      service.verificationStatus === "approved" &&
      service.publicationStatus === "published",
  );
}

export const seo = {
  title: "Deogiri Hospital, General & Surgical Trauma | Georai, Beed",
  description:
    "Deogiri Hospital, General & Surgical Trauma, is located in Georai (Gevrai), Beed district, Maharashtra. Learn about the hospital, its location and Dr. Chetan S. Pawar.",
  ogImageAlt: "Deogiri Hospital, General & Surgical Trauma — proposed logo",
  keywords: [
    "Deogiri Hospital",
    "Deogiri Hospital Georai",
    "Deogiri Hospital Beed",
    "General & Surgical Trauma Georai",
    "hospital in Georai",
    "hospital in Beed",
    "Dr. Chetan S. Pawar",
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
 * Links only to sections that are implemented and factually safe on the active
 * page: Home, About Hospital, Doctor and Medical Services. Unfinished legacy
 * sections remain in the repository as reusable components but are not
 * rendered and are not linked in the navigation.
 */
export const primaryNavigation: readonly NavItem[] = [
  { label: "Home", href: "#top", current: true },
  { label: "About Hospital", href: "#about" },
  { label: "Doctor", href: "#doctor" },
  { label: "Medical Services", href: "#services" },
];
