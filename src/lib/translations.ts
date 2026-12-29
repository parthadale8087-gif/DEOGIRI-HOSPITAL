/**
 * Bilingual translation dictionary — English (en) and Marathi (mr).
 *
 * Only visitor-facing UI copy is translated. Proper nouns (hospital name,
 * doctor name), place names and designation terms are kept consistent with
 * the public hospital identity. Marathi copy uses natural Devanagari phrasing
 * suitable for visitors in Georai (Gevrai) and Beed district, Maharashtra.
 * All Marathi copy should be reviewed by the hospital before publication.
 *
 * Unfinished legacy components remain in the repository for reuse, but
 * their content is intentionally not rendered on the active Prompt 2 page.
 */

export type Language = "en" | "mr";

export const LANGUAGES: readonly { code: Language; label: string; dir: "ltr" | "rtl" }[] = [
  { code: "en", label: "EN", dir: "ltr" },
  { code: "mr", label: "मराठी", dir: "ltr" },
];

export const LANGUAGE_STORAGE_KEY = "deogiri-hospital-language";
export const DEFAULT_LANGUAGE: Language = "en";

/**
 * HTML lang attribute per language.
 * English: en-IN  |  Marathi: mr-IN
 */
export const HTML_LANG: Record<Language, string> = {
  en: "en-IN",
  mr: "mr-IN",
};

/**
 * Complete translation dictionary for the active Deogiri homepage.
 */
export const translations: Record<Language, Record<string, string>> = {
  en: {
    // ---------- Navigation ----------
    navHome: "Home",
    navAboutHospital: "About Hospital",
    navComingSoon: "Coming soon",
    navSoon: "Soon",

    // ---------- Header / language ----------
    headerOpenMenu: "Open menu",
    headerCloseMenu: "Close menu",
    languageSwitcherLabel: "Switch language",

    // ---------- Skip link ----------
    skipLink: "Skip to main content",

    // ---------- Hero ----------
    heroEyebrow: "DEOGIRI HOSPITAL · GEORAI · BEED",
    heroH1Part1: "Deogiri",
    heroH1Part2: "Hospital",
    heroSupport: "General & Surgical Trauma",
    heroDescription:
      "Deogiri Hospital is located in Georai (Gevrai), Beed district, Maharashtra. It is publicly listed with the designation General & Surgical Trauma.",
    heroLocationPill: "GEORAI (GEVRAI) · BEED · MAHARASHTRA",
    heroExploreCta: "Explore Our Hospital",

    // ---------- Doctor summary card (hero) ----------
    cardDoctor: "Doctor",

    // ---------- Information strip ----------
    stripHospital: "Hospital",
    stripPublicListing: "Public Listing",
    stripDoctor: "Doctor",
    stripLocation: "Location",

    // ---------- About Hospital ----------
    aboutEyebrow: "About Hospital",
    aboutHeading: "About Deogiri Hospital",
    aboutIntro1:
      "Deogiri Hospital is located at Saraswati Colony No. 1, Near Shiv Sena Office, Beed–Jalna Road, Georai (Gevrai), Beed, Maharashtra – 431127.",
    aboutIntro2:
      "The hospital is publicly listed as Deogiri Hospital, General & Surgical Trauma and is associated with general and surgical healthcare.",
    aboutLocationSummary: "Georai (Gevrai), District Beed, Maharashtra, India.",

    // ---------- About Hospital card ----------
    cardHospitalType: "Hospital Identity",
    cardPublicListing: "Public Listing",
    cardAddress: "Address",
    cardLocation: "Location",

    // ---------- Mobile menu ----------
    mobileHospitalInfoHeading: "Hospital Information",

    // ---------- Footer ----------
    footerDescription:
      "Deogiri Hospital, General & Surgical Trauma — located in Georai (Gevrai), Beed district, Maharashtra.",
    footerQuickLinksHeading: "Quick Links",
    footerLocationHeading: "Location",
    footerRights: "All rights reserved.",

    // ---------- Common / shared ----------
    hospitalInformation: "Hospital Information",
    closeMenu: "Close menu",
    openMenu: "Open menu",
  },

  mr: {
    // ---------- Navigation ----------
    navHome: "मुख्यपृष्ठ",
    navAboutHospital: "हॉस्पिटलचे परिचय",
    navComingSoon: "लवकरच येणार",
    navSoon: "लवकरच",

    // ---------- Header / language ----------
    headerOpenMenu: "मेनू उघडा",
    headerCloseMenu: "मेनू बंद करा",
    languageSwitcherLabel: "भाषा बदला",

    // ---------- Skip link ----------
    skipLink: "मुख्य मजकुराकडे जा",

    // ---------- Hero ----------
    heroEyebrow: "देवगिरी हॉस्पिटल · गेवराई · बीड",
    heroH1Part1: "देवगिरी",
    heroH1Part2: "हॉस्पिटल",
    heroSupport: "जनरल व सर्जिकल ट्रॉमा",
    heroDescription:
      "देवगिरी हॉस्पिटल महाराष्ट्रातील बीड जिल्ह्यातील गेवराई (Georai) येथे स्थित आहे. हे हॉस्पिटल जनरल व सर्जिकल ट्रॉमा या नावाने सार्वजनिक सूचीमध्ये नोंदलेले आहे.",
    heroLocationPill: "गेवराई (GEORAI) · बीड · महाराष्ट्र",
    heroExploreCta: "आमच्या हॉस्पिटलची माहिती पाहा",

    // ---------- Doctor summary card (hero) ----------
    cardDoctor: "डॉक्टर",

    // ---------- Information strip ----------
    stripHospital: "हॉस्पिटल",
    stripPublicListing: "सार्वजनिक नोंद",
    stripDoctor: "डॉक्टर",
    stripLocation: "स्थान",

    // ---------- About Hospital ----------
    aboutEyebrow: "हॉस्पिटलचे परिचय",
    aboutHeading: "देवगिरी हॉस्पिटलबद्दल",
    aboutIntro1:
      "देवगिरी हॉस्पिटल महाराष्ट्रातील बीड जिल्ह्यातील गेवराई (Georai) येथे सरस्वती कॉलनी नं. १, शिवसेना कार्यालयाजवळ, बीड–जालना रस्ता येथे स्थित आहे – 431127.",
    aboutIntro2:
      "हे हॉस्पिटल सार्वजनिक सूचीमध्ये देवगिरी हॉस्पिटल, जनरल व सर्जिकल ट्रॉमा या नावाने नोंदलेले असून ते सामान्य व सर्जिकल आरोग्यसेवेशी संबंधित आहे.",
    aboutLocationSummary: "गेवराई (Georai), जिल्हा बीड, महाराष्ट्र, भारत.",

    // ---------- About Hospital card ----------
    cardHospitalType: "हॉस्पिटलची ओळख",
    cardPublicListing: "सार्वजनिक नोंद",
    cardAddress: "पत्ता",
    cardLocation: "स्थान",

    // ---------- Mobile menu ----------
    mobileHospitalInfoHeading: "हॉस्पिटलची माहिती",

    // ---------- Footer ----------
    footerDescription:
      "देवगिरी हॉस्पिटल, जनरल व सर्जिकल ट्रॉमा — गेवराई (Georai), जिल्हा बीड, महाराष्ट्र येथे स्थित.",
    footerQuickLinksHeading: "महत्त्वाचे दुवे",
    footerLocationHeading: "स्थान",
    footerRights: "सर्व हक्क राखीव.",

    // ---------- Common / shared ----------
    hospitalInformation: "हॉस्पिटलची माहिती",
    closeMenu: "मेनू बंद करा",
    openMenu: "मेनू उघडा",
  },
};

/**
 * Look up a translated string by key and language.
 */
export function t(key: string, language: Language): string {
  return translations[language][key] ?? translations[DEFAULT_LANGUAGE][key] ?? key;
}
