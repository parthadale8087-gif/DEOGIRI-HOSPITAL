/**
 * Bilingual translation dictionary — English (en) and Marathi (mr).
 *
 * Only visitor-facing UI copy is translated. Proper nouns (hospital name,
 * doctor name), place names and designation terms are kept consistent with
 * the public hospital identity. Marathi copy uses natural Devanagari phrasing
 * suitable for visitors in Georai (Gevrai) and Beed district, Maharashtra.
 * All Marathi copy should be reviewed by the hospital before publication.
 *
 * Unconfirmed medical services and doctor credentials are intentionally not
 * published here. Demo-preview notices describe pending hospital confirmation
 * without exposing internal file names or developer notes.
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
 * Complete translation dictionary for the active Deogiri website.
 */
export const translations: Record<Language, Record<string, string>> = {
  en: {
    // ---------- Navigation ----------
    navHome: "Home",
    navAboutHospital: "About Hospital",
    navDoctor: "Doctor",
    navMedicalServices: "Medical Services",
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

    // ---------- Doctor Profile ----------
    doctorEyebrow: "Our Doctor",
    doctorHeading: "Meet Our Doctor",
    doctorSupporting:
      "Learn more about the medical professional associated with Deogiri Hospital.",
    doctorProfileBadge: "Doctor Profile",
    doctorIdentitySubline: "Deogiri Hospital · Georai (Gevrai), Beed",
    doctorOverviewHeading: "Professional Overview",
    doctorIntro1:
      "Meet Dr. Chetan S. Pawar, the medical professional featured in Deogiri Hospital's proposed website profile.",
    doctorIntro2:
      "This draft profile is limited to details ready for preview. Qualifications, registration details and practice information will be published only after confirmation by Dr. Pawar and Deogiri Hospital.",
    doctorInfoHeading: "Profile Information",
    doctorInfoNameLabel: "Name",
    doctorAssociationLabel: "Hospital association",
    doctorAssociationPending: "Awaiting direct confirmation",
    doctorLocationLabel: "Location",
    doctorLocationValue: "Georai (Gevrai), District Beed, Maharashtra",
    doctorDemoLabel: "Demo preview",
    doctorDemoNotice:
      "This is a preview profile. Qualifications, registration details and practice information will be published only after confirmation from Dr. Chetan S. Pawar and Deogiri Hospital.",

    // ---------- Medical Services ----------
    servicesEyebrow: "Hospital Services",
    servicesHeading: "Medical Services",
    servicesSupportingDemo:
      "The categories below reflect public directory listings for the Georai facility. They are provisional and require confirmation from Deogiri Hospital before being presented as available services.",
    servicesSupportingApproved:
      "Service categories confirmed by Deogiri Hospital.",
    servicesSupportingEmpty:
      "Approved medical service information will be published after confirmation by Deogiri Hospital.",
    servicesDemoLabel: "Preview notice",
    servicesDemoNotice:
      "These service categories are proposed from public listings and are awaiting hospital confirmation. They should not be read as confirmed available services or emergency availability.",
    servicesPendingLabel: "Pending hospital confirmation",
    servicesNoApprovedNotice:
      "Approved service information will be published once confirmed by Deogiri Hospital.",
    serviceGeneralHealthcareTitle: "General Healthcare",
    serviceGeneralHealthcareDescription:
      "Directory-listed general healthcare category for the Georai facility. Specific services and consultation details await confirmation from hospital management.",
    serviceGeneralSurgeryTitle: "General Surgery",
    serviceGeneralSurgeryDescription:
      "Directory-listed under general surgery and surgical care categories. The hospital has not yet confirmed which surgical services are available, so no specific procedures are described here.",
    serviceTraumaCareTitle: "Trauma Care",
    serviceTraumaCareDescription:
      "Directory-listed trauma-care category presented as provisional information. This card does not confirm an emergency department, ambulance service or 24-hour availability.",
    serviceLaparoscopicSurgeryTitle: "General & Laparoscopic Surgery",
    serviceLaparoscopicSurgeryDescription:
      "Provisionally listed category pending hospital confirmation. No specific laparoscopic procedures, equipment or capabilities are claimed unless directly approved by the hospital.",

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
    navDoctor: "डॉक्टर",
    navMedicalServices: "वैद्यकीय सेवा",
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

    // ---------- Doctor Profile ----------
    doctorEyebrow: "आमचे डॉक्टर",
    doctorHeading: "आमच्या डॉक्टरांना भेटा",
    doctorSupporting:
      "देवगिरी हॉस्पिटलशी संबंधित वैद्यकीय व्यावसायिकांची अधिक माहिती जाणून घ्या.",
    doctorProfileBadge: "डॉक्टर प्रोफाइल",
    doctorIdentitySubline: "देवगिरी हॉस्पिटल · गेवराई (Georai), बीड",
    doctorOverviewHeading: "व्यावसायिक परिचय",
    doctorIntro1:
      "देवगिरी हॉस्पिटलच्या प्रस्तावित वेबसाइट प्रोफाइलमध्ये समाविष्ट वैद्यकीय व्यावसायिक डॉ. चेतन एस. पावार यांचा परिचय करून घ्या.",
    doctorIntro2:
      "हे प्रारूप प्रोफाइल सध्या पूर्वावलोकनासाठी तयार असलेल्या माहितीपुरते मर्यादित आहे. पात्रता, नोंदणी तपशील व प्रॅक्टिस माहिती डॉ. पावार आणि देवगिरी हॉस्पिटल यांच्या पुष्टीनंतरच प्रकाशित केली जाईल.",
    doctorInfoHeading: "प्रोफाइल माहिती",
    doctorInfoNameLabel: "नाव",
    doctorAssociationLabel: "हॉस्पिटल संलग्नता",
    doctorAssociationPending: "थेट पुष्टीच्या प्रतीक्षेत",
    doctorLocationLabel: "स्थान",
    doctorLocationValue: "गेवराई (Georai), जिल्हा बीड, महाराष्ट्र",
    doctorDemoLabel: "डेमो पूर्वावलोकन",
    doctorDemoNotice:
      "हे सध्या पूर्वावलोकन प्रोफाइल आहे. डॉ. चेतन एस. पावार आणि देवगिरी हॉस्पिटल यांच्या पुष्टीनंतरच पात्रता, नोंदणी तपशील व प्रॅक्टिस माहिती प्रकाशित केली जाईल.",

    // ---------- Medical Services ----------
    servicesEyebrow: "हॉस्पिटल सेवा",
    servicesHeading: "वैद्यकीय सेवा",
    servicesSupportingDemo:
      "खालील श्रेणी गेवराई येथील सुविधेच्या सार्वजनिक नोंदींवर आधारित आहेत. ही माहिती तात्पुरती असून उपलब्ध सेवा म्हणून दाखवण्यापूर्वी देवगिरी हॉस्पिटलच्या पुष्टीची आवश्यकता आहे.",
    servicesSupportingApproved:
      "देवगिरी हॉस्पिटलने पुष्टी केलेल्या वैद्यकीय सेवा श्रेणी.",
    servicesSupportingEmpty:
      "देवगिरी हॉस्पिटलच्या पुष्टीनंतर मंजूर वैद्यकीय सेवांची माहिती प्रकाशित केली जाईल.",
    servicesDemoLabel: "पूर्वावलोकन सूचना",
    servicesDemoNotice:
      "या सेवा श्रेणी सार्वजनिक नोंदींवरून प्रस्तावित केल्या असून हॉस्पिटलच्या पुष्टीच्या प्रतीक्षेत आहेत. यांना पुष्टी झालेल्या उपलब्ध सेवा किंवा आपत्कालीन सेवा मानू नये.",
    servicesPendingLabel: "हॉस्पिटलच्या पुष्टीच्या प्रतीक्षेत",
    servicesNoApprovedNotice:
      "देवगिरी हॉस्पिटलच्या पुष्टीनंतर मंजूर सेवांची माहिती प्रकाशित केली जाईल.",
    serviceGeneralHealthcareTitle: "सामान्य आरोग्यसेवा",
    serviceGeneralHealthcareDescription:
      "गेवराई येथील सुविधेसाठी सार्वजनिक सूचीतील सामान्य आरोग्यसेवा श्रेणी. विशिष्ट सेवा व सल्लामसलत तपशील हॉस्पिटल व्यवस्थापनाच्या पुष्टीच्या प्रतीक्षेत आहेत.",
    serviceGeneralSurgeryTitle: "जनरल सर्जरी",
    serviceGeneralSurgeryDescription:
      "जनरल सर्जरी व सर्जिकल केअर या सार्वजनिक सूचीतील श्रेणींमध्ये समाविष्ट. कोणत्या शस्त्रक्रिया सेवा उपलब्ध आहेत याची हॉस्पिटलने अद्याप पुष्टी केलेली नाही, त्यामुळे येथे कोणत्याही विशिष्ट प्रक्रियेचा उल्लेख केलेला नाही.",
    serviceTraumaCareTitle: "ट्रॉमा केअर",
    serviceTraumaCareDescription:
      "सार्वजनिक सूचीतील ट्रॉमा केअर श्रेणी तात्पुरती माहिती म्हणून दर्शवली आहे. हे कार्ड आपत्कालीन विभाग, रुग्णवाहिका सेवा किंवा २४ तास उपलब्धतेची पुष्टी करत नाही.",
    serviceLaparoscopicSurgeryTitle: "जनरल व लॅपरोस्कोपिक सर्जरी",
    serviceLaparoscopicSurgeryDescription:
      "हॉस्पिटलच्या पुष्टीच्या प्रतीक्षेत असलेली तात्पुरती नोंदणीकृत श्रेणी. हॉस्पिटलने थेट मंजुरी दिल्याशिवाय कोणत्याही विशिष्ट लॅपरोस्कोपिक प्रक्रिया, उपकरणे किंवा क्षमतांचा दावा केलेला नाही.",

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
