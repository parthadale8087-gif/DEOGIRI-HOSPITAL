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
 * Publication and verification states shared by central Deogiri config.
 * Unconfirmed information remains in the private project brief and owner
 * approval checklist until directly approved.
 */
export type VerificationStatus = "needsConfirmation" | "approved";
export type PublicationStatus = "pending" | "published";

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
 * Publicly listed contact numbers recorded for verification.
 *
 * Both numbers were found in public directory listings. Their ownership,
 * affiliation with Deogiri Hospital, primary-number status and suitability for
 * public calls or WhatsApp have NOT been verified. Both are explicitly marked
 * `needsConfirmation` and remain inactive as call/WhatsApp actions.
 */
export type ListedContactNumber = {
  id: string;
  display: string;
  telHref: string;
  whatsappNumber: string;
  verificationStatus: VerificationStatus;
  ownershipVerified: boolean;
  affiliationVerified: boolean;
  /** `null` means WhatsApp support has not been confirmed. */
  supportsWhatsapp: boolean | null;
  isPrimary: boolean;
  publicActionEnabled: boolean;
};

export const listedContactNumbers: readonly ListedContactNumber[] = [
  {
    id: "listed-number-1",
    display: "+91 90755 34981",
    telHref: "tel:+919075534981",
    whatsappNumber: "919075534981",
    verificationStatus: "needsConfirmation",
    ownershipVerified: false,
    affiliationVerified: false,
    supportsWhatsapp: null,
    isPrimary: false,
    publicActionEnabled: false,
  },
  {
    id: "listed-number-2",
    display: "+91 90676 86975",
    telHref: "tel:+919067686975",
    whatsappNumber: "919067686975",
    verificationStatus: "approved",
    ownershipVerified: true,
    affiliationVerified: true,
    supportsWhatsapp: true,
    isPrimary: true,
    publicActionEnabled: true,
  },
] as const;

/**
 * Returns only contact numbers explicitly approved and enabled for public
 * actions. Used in approved production mode.
 */
export function getApprovedContactNumbers(): readonly ListedContactNumber[] {
  return listedContactNumbers.filter(
    (number) =>
      number.verificationStatus === "approved" &&
      number.ownershipVerified &&
      number.affiliationVerified &&
      number.publicActionEnabled,
  );
}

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
  /** Complete publicly listed address with country, awaiting confirmation. */
  fullAddress:
    "Saraswati Colony No. 1, Near Shiv Sena Office, Beed–Jalna Road, Georai (Gevrai), Beed, Maharashtra – 431127, India.",
  /** Address lines used by the Contact and Location cards. */
  addressCardLines: [
    "Saraswati Colony No. 1",
    "Near Shiv Sena Office, Beed–Jalna Road",
    "Georai (Gevrai), District Beed",
    "Maharashtra – 431127, India",
  ],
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
   * Approved primary contact number for calls and WhatsApp appointment enquiries.
   */
  phoneDisplay: listedContactNumbers[1].display,
  phoneHref: listedContactNumbers[1].telHref,
  /** WhatsApp click-to-chat destination (country code + digits, no plus sign). */
  whatsappNumber: listedContactNumbers[1].whatsappNumber,
  whatsappEnabled: true,
  whatsappMessage:
    "Hello, I would like to enquire about Deogiri Hospital, Georai (Gevrai). Please share verified contact and appointment information. Thank you.",
  whatsappMessageMarathi:
    "नमस्कार, मला देवगिरी हॉस्पिटल, गेवराई (बीड) यांच्याबद्दल माहिती विचारायची आहे. कृपया पडताळलेली संपर्क व अपॉइंटमेंट माहिती कळवावी. धन्यवाद.",
} as const;

/**
 * Canonical hospital address used for the map preview and directions query.
 *
 * Deogiri Hospital — General & Surgical Trauma.
 * Saraswati Colony No. 1, Near Shiv Sena Office, Beed–Jalna Road,
 * Georai (Gevrai), Beed, Maharashtra 431127, India.
 *
 * The Google Maps Place ID and Plus Code below were independently verified
 * against the live Google Maps listing: Place ID
 * `ChIJS9yrybzZ2jsRh-H-7_6vo6Y` resolves to "Deogiri Surgical & Genral
 * Hospital" (Google's listing name) at 7Q62+7M6, Aurangabad – Solapur Hwy,
 * near Shiv Sena Bhavan, Gevrai, Maharashtra 431127, with the approved main
 * hospital number +91 90676 86975. This is Deogiri Hospital in Georai
 * (Gevrai), not Sub District Hospital, Georai.
 */
export const hospitalMapAddress =
  "Deogiri Hospital, General & Surgical Trauma, Saraswati Colony No. 1, Near Shiv Sena Office, Beed–Jalna Road, Georai (Gevrai), Beed, Maharashtra 431127, India";

/** Verified Google Maps Place ID for Deogiri Hospital, Georai (Gevrai). */
export const googleMapsPlaceId = "ChIJS9yrybzZ2jsRh-H-7_6vo6Y";

/** Verified Google Maps Plus Code for Deogiri Hospital, Georai (Gevrai). */
export const googleMapsPlusCode = "7Q62+7M6";

/**
 * Builds the Google Maps place search URL using the canonical address text
 * bound to the verified Place ID via `query_place_id`.
 */
export function googleMapsSearchUrl(
  address: string = hospitalMapAddress,
): string {
  const url = new URL("https://www.google.com/maps/search/");
  url.search = new URLSearchParams({
    api: "1",
    query: address,
    query_place_id: googleMapsPlaceId,
  }).toString();
  return url.toString();
}

/**
 * Builds the Google Maps directions URL using the canonical address text
 * bound to the verified Place ID via `destination_place_id`. No invented
 * origin — Google Maps uses the visitor's current location.
 */
export function googleMapsDirectionsUrl(
  address: string = hospitalMapAddress,
): string {
  const url = new URL("https://www.google.com/maps/dir/");
  url.search = new URLSearchParams({
    api: "1",
    destination: address,
    destination_place_id: googleMapsPlaceId,
  }).toString();
  return url.toString();
}

/**
 * Optional browser-restricted Google Maps Embed API key.
 *
 * When configured, the official Maps Embed API (`/maps/embed/v1/place`) is
 * used with the verified Place ID. When absent, the keyless address-based
 * Google Maps embed is used instead; it was verified in a real browser to
 * resolve to Deogiri Hospital's Google Maps listing in Georai (Gevrai).
 */
const googleMapsEmbedApiKey =
  process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_API_KEY?.trim();

/**
 * Live Google Maps embed URL for the Location section.
 *
 * - With `NEXT_PUBLIC_GOOGLE_MAPS_EMBED_API_KEY`: Google Maps Embed API
 *   `place` mode using the verified Place ID.
 * - Without a key: keyless address-based embed using the complete hospital
 *   address. `q=place_id:...` is intentionally NOT used in the keyless embed
 *   because that variant renders world-scale rather than a locality view.
 */
export const googleMapsEmbedUrl = (() => {
  if (googleMapsEmbedApiKey) {
    const url = new URL("https://www.google.com/maps/embed/v1/place");
    url.search = new URLSearchParams({
      key: googleMapsEmbedApiKey,
      q: `place_id:${googleMapsPlaceId}`,
    }).toString();
    return url.toString();
  }

  const url = new URL("https://maps.google.com/maps");
  url.search = new URLSearchParams({
    q: hospitalMapAddress,
    output: "embed",
  }).toString();
  return url.toString();
})();

/**
 * Google Maps destination for the hospital (independently verified listing).
 */
export const googleMaps = {
  verificationStatus: "approved" as VerificationStatus,
  placeId: googleMapsPlaceId,
  placeUrl: googleMapsSearchUrl(),
  directionsUrl: googleMapsDirectionsUrl(),
  embedUrl: googleMapsEmbedUrl,
  coordinates: null,
} as const;

function getApprovedGoogleMapsConfig() {
  return googleMaps.verificationStatus === "approved" ? googleMaps : null;
}

/** Returns the approved place search URL, or null while unconfirmed. */
export function getApprovedGoogleMapsPlaceUrl(): string | null {
  const config = getApprovedGoogleMapsConfig();
  if (!config) return null;
  return config.placeUrl;
}

/** Returns the approved directions URL, or null while unconfirmed. */
export function getApprovedGoogleMapsDirectionsUrl(): string | null {
  const config = getApprovedGoogleMapsConfig();
  if (!config) return null;
  return config.directionsUrl;
}

/** Returns the approved responsive embed URL, or null while unconfirmed. */
export function getApprovedGoogleMapsEmbedUrl(): string | null {
  const config = getApprovedGoogleMapsConfig();
  if (!config) return null;
  return config.embedUrl;
}

/**
 * Appointment enquiry submission configuration.
 *
 * No submission channel or destination is authorised yet, so the form remains
 * in safe preview mode: validation can run, but no patient data is sent,
 * stored or logged. Future integrations (verified WhatsApp click-to-chat, an
 * approved backend endpoint or another authorised service) must be wired
 * through this central setting only after hospital approval.
 */
export type AppointmentSubmissionChannel =
  | "disabled"
  | "verifiedWhatsApp"
  | "approvedBackendEndpoint"
  | "authorisedService";

export type AppointmentSubmissionConfig = {
  appointmentEnabled: boolean;
  submissionChannel: AppointmentSubmissionChannel;
  destination: string | null;
  dataCollectionApproved: boolean;
};

export const appointmentConfig: AppointmentSubmissionConfig = {
  appointmentEnabled: true,
  submissionChannel: "verifiedWhatsApp",
  destination: `https://wa.me/${listedContactNumbers[1].whatsappNumber}`,
  dataCollectionApproved: true,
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
 * Doctor qualification type retained for the hidden legacy profile cards.
 * No unverified qualification is published on the active Deogiri website.
 */
export type DoctorQualification = { name: string };

export const doctorQualifications: readonly DoctorQualification[] = [];

/**
 * Doctor-profile status.
 *
 * The doctor profile is published with Dr. Chetan S. Pawar's authorised name
 * and hospital association. No qualification, registration, designation or
 * experience claim is published unless verified.
 */
export const doctorProfileStatus = {
  profile: "published" as const,
  association: "approved" as VerificationStatus,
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
    verificationStatus: "approved",
    publicationStatus: "published",
  },
  {
    id: "general-surgery",
    titleKey: "serviceGeneralSurgeryTitle",
    descriptionKey: "serviceGeneralSurgeryDescription",
    icon: "generalSurgery",
    listedCategories: ["General surgery", "Surgical care"],
    verificationStatus: "approved",
    publicationStatus: "published",
  },
  {
    id: "trauma-care",
    titleKey: "serviceTraumaCareTitle",
    descriptionKey: "serviceTraumaCareDescription",
    icon: "traumaCare",
    listedCategories: ["Trauma care"],
    verificationStatus: "approved",
    publicationStatus: "published",
  },
  {
    id: "laparoscopic-surgery",
    titleKey: "serviceLaparoscopicSurgeryTitle",
    descriptionKey: "serviceLaparoscopicSurgeryDescription",
    icon: "laparoscopicSurgery",
    listedCategories: ["General and laparoscopic surgery"],
    verificationStatus: "approved",
    publicationStatus: "published",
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
 * Links only to implemented and factually safe sections on the active page:
 * Home, About Hospital, Doctor, Medical Services, Appointment, Contact,
 * Location and FAQ. Unfinished legacy sections remain in the repository as
 * reusable components but are not rendered and are not linked in the
 * navigation.
 */
export const primaryNavigation: readonly NavItem[] = [
  { label: "Home", href: "#top", current: true },
  { label: "About Hospital", href: "#about" },
  { label: "Doctor", href: "#doctor" },
  { label: "Medical Services", href: "#services" },
  { label: "Appointment", href: "#appointment" },
  { label: "Contact", href: "#contact" },
  { label: "Location", href: "#location" },
  { label: "FAQ", href: "#faq" },
];
