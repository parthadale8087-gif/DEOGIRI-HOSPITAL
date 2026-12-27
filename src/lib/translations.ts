/**
 * Bilingual translation dictionary — English (en) and Marathi (mr).
 *
 * Only visitor-facing UI copy is translated. Proper nouns (hospital name,
 * doctor name), telephone numbers, registration numbers, qualification codes
 * and medical terms that have no confirmed Marathi rendering are preserved in
 * English to avoid misleading or inaccurate medical translations.
 *
 * Marathi copy uses natural Devanagari phrasing suitable for visitors in
 * Gevrai and Beed, Maharashtra. All Marathi medical copy should be reviewed
 * by the hospital before publication.
 */

export type Language = "en" | "mr";

export const LANGUAGES: readonly { code: Language; label: string; dir: "ltr" | "rtl" }[] = [
  { code: "en", label: "EN", dir: "ltr" },
  { code: "mr", label: "मराठी", dir: "ltr" },
];

export const LANGUAGE_STORAGE_KEY = "mane-hospital-language";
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
 * Complete translation dictionary.
 */
export const translations: Record<Language, Record<string, string>> = {
  en: {
    // ---------- Navigation ----------
    navHome: "Home",
    navAboutHospital: "About Hospital",
    navDoctor: "Doctor",
    navDiabetesCare: "Diabetes Care",
    navServices: "Services",
    navContact: "Contact",
    navLocation: "Location",
    navComingSoon: "Coming soon",
    navSoon: "Soon",

    // ---------- Header / language ----------
    headerOpenMenu: "Open menu",
    headerCloseMenu: "Close menu",
    headerAppointmentEnquiry: "APPOINTMENT ENQUIRY",
    languageSwitcherLabel: "Switch language",
    languageEnglish: "EN",
    languageMarathi: "मराठी",

    // ---------- Skip link ----------
    skipLink: "Skip to main content",

    // ---------- Hero ----------
    heroEyebrow: "Mane Hospital & Diabetes Care Unit",
    heroH1Part1: "Mane",
    heroH1Part2: "Hospital",
    heroH1Part3: "& Diabetes Care Unit",
    heroDescription:
      "Hospital information and diabetes-care consultation details in Gevrai, District Beed.",
    heroLocationPill: "TAKADGAON ROAD · GEVRAI · DISTRICT BEED",
    heroContactHospital: "APPOINTMENT & ENQUIRY",
    heroCallHospital: "Call Hospital",
    heroPublicContact: "Public hospital contact:",

    // ---------- Doctor summary card (hero) ----------
    cardAssociatedDoctor: "Associated Doctor",

    // ---------- Information strip ----------
    stripHospital: "Hospital",
    stripPrimaryFocus: "Primary Focus",
    stripListedMedicalSpeciality: "Listed Medical Speciality",
    stripLocation: "Location",

    // ---------- About Hospital ----------
    aboutEyebrow: "About Hospital",
    aboutHeading: "Mane Hospital & Diabetes Care Unit",
    aboutIntro1:
      "Mane Hospital & Diabetes Care Unit is located on Takadgaon Road in Gevrai (Georai), Taluka Georai, District Beed, Maharashtra – 431127. The hospital is publicly identified with a focus on Diabetes Care and is associated with Dr. Dhananjay Mane, whose listed medical speciality is Endocrinology.",
    aboutIntro2:
      "For hospital information, appointment enquiries or directions, please call the public hospital contact number listed alongside the hospital's location.",
    aboutAssociationLabel: "Associated Doctor",
    aboutAssociationPrefix: "Listed medical speciality: ",
    aboutAssociationNote:
      "Associated with Mane Hospital & Diabetes Care Unit, Gevrai.",
    aboutDoctorProfileLink: "View doctor profile",
    aboutLocationLink: "See location",

    // ---------- Doctor Profile ----------
    doctorEyebrow: "Doctor Profile",
    doctorListedSpecialityLabel: "Listed Medical Speciality",
    doctorIntro1:
      "Dr. Dhananjay Mane is the associated doctor at Mane Hospital & Diabetes Care Unit, Takadgaon Road, Gevrai, District Beed, Maharashtra. His listed medical speciality is Endocrinology.",
    doctorIntro2:
      "His listed qualifications are MBBS and Diploma. For consultation availability and appointment enquiries, please contact Mane Hospital & Diabetes Care Unit directly.",
    doctorQualificationsHeading: "Educational Qualifications",
    doctorQualificationListedLabel: "Listed qualification",
    doctorQualificationsPlaceholder: "Diploma",
    doctorRegistrationHeading: "Professional Registration",
    doctorRegistrationNote:
      "Council, registration number and year as listed for Dr. Dhananjay Mane.",
    registrationMedicalCouncil: "Medical council",
    registrationRegistrationNumber: "Registration number",
    registrationRegistrationYear: "Registration year",
    doctorAssociationHeading: "Associated Hospital",
    doctorName: "Dr. Dhananjay Mane",
    doctorPhotoCaption:
      "Associated doctor, Mane Hospital & Diabetes Care Unit, Gevrai",

    // ---------- Diabetes Care ----------
    diabetesEyebrow: "Diabetes Care",
    diabetesHeading: "Diabetes Care",
    diabetesIntroduction:
      "Diabetes Care is the primary publicly identified focus of Mane Hospital & Diabetes Care Unit, Gevrai. The hospital is associated with Dr. Dhananjay Mane, whose listed medical speciality is Endocrinology. For details about consultations and currently offered services, please contact the hospital directly.",
    diabetesFocusLabel: "Hospital Focus",
    diabetesEnquiryHeading: "Need Hospital Information?",
    diabetesEnquiryText:
      "Contact Mane Hospital & Diabetes Care Unit for information about consultation availability and currently offered services.",
    diabetesEnquiryButton: "CALL HOSPITAL",

    // ---------- Medical Services ----------
    servicesEyebrow: "Medical Services & Consultation",
    servicesHeading: "Medical Services & Consultation",
    servicesSupporting:
      "Information about the hospital's publicly identified focus and associated medical speciality.",
    servicesEducational:
      "Diabetes care and endocrinology concern blood-sugar regulation and hormone health. This information is general and educational only — it is not personal medical advice. Please consult a qualified clinician for diagnosis or treatment.",
    servicesConsultationHeading: "Consultation Information",
    servicesContactHospital: "CONTACT HOSPITAL",
    servicesNote:
      "For information about currently available consultations and services, please contact the hospital directly.",
    consultationInformationLabel: "Consultation information",
    consultationCallHospital: "Call Mane Hospital & Diabetes Care Unit at +91 94030 40106",
    servicesArea0Title: "Diabetes Care",
    servicesArea0Classification: "Hospital Focus",
    servicesArea0Description:
      "Diabetes Care is the primary publicly identified focus of Mane Hospital & Diabetes Care Unit, Gevrai.",
    servicesArea1Title: "Endocrinology",
    servicesArea1Classification: "Listed Doctor Speciality",
    servicesArea1Description:
      "Endocrinology is the speciality listed in association with Dr. Dhananjay Mane at Mane Hospital & Diabetes Care Unit.",

    // ---------- Contact ----------
    contactEyebrow: "Contact",
    contactHeading: "Contact Mane Hospital & Diabetes Care Unit",
    contactIntro:
      "Mane Hospital & Diabetes Care Unit is located on Takadgaon Road, Gevrai (Georai), Taluka Georai, District Beed, Maharashtra – 431127. For hospital information, appointment enquiries or directions, please call the public hospital contact number.",
    contactPhoneLabel: "Public hospital contact number",
    contactAddressLabel: "General location",
    enquiryNote:
      "For appointment enquiries and directions, please call the public hospital contact number.",
    contactAddress:
      "Takadgaon Road, Gevrai, Taluka Georai, District Beed, Maharashtra – 431127.",

    // ---------- Location ----------
    locationEyebrow: "Location",
    locationHeading: "Find Our Hospital",
    locationIntro:
      "Visit Mane Hospital & Diabetes Care Unit, located on Takadgaon Road, Gevrai, District Beed.",
    locationAddressLabel: "General location",
    locationAddress:
      "Takadgaon Road, Gevrai, Taluka Georai, District Beed, Maharashtra – 431127.",
    hospitalAddressLabel: "Hospital address",
    openInGoogleMaps: "Open in Google Maps",
    getDirections: "Get Directions",

    // ---------- Footer ----------
    footerDescription:
      "Mane Hospital & Diabetes Care Unit, Gevrai — with Diabetes Care as the hospital's primary publicly identified focus.",
    footerQuickLinksHeading: "Quick Links",
    footerContactHeading: "Contact",
    footerLocationHeading: "Location",
    footerRights: "All rights reserved.",

    // ---------- Common / shared ----------
    contactHospital: "Contact Hospital",
    callHospital: "Call Hospital",
    publicHospitalContact: "Public hospital contact number",
    associatedDoctor: "Associated Doctor",
    contactHospitalCardLabel: "Contact Hospital",
    publicContactNumberCaption: "Public hospital contact number.",
    addressMapPinLabel: "General location",
    closeMenu: "Close menu",
    openMenu: "Open menu",
  },

  mr: {
    // ---------- Navigation ----------
    navHome: "मुख्यपृष्ठ",
    navAboutHospital: "हॉस्पिटलचे परिचय",
    navDoctor: "डॉक्टर",
    navDiabetesCare: "मधुमेह देखभाल",
    navServices: "सेवा",
    navContact: "संपर्क",
    navLocation: "स्थान",
    navComingSoon: "लवकरच येणार",
    navSoon: "लवकरच",

    // ---------- Header / language ----------
    headerOpenMenu: "मेनू उघडा",
    headerCloseMenu: "मेनू बंद करा",
    headerAppointmentEnquiry: "अपॉइंटमेंट विचार",
    languageSwitcherLabel: "भाषा बदला",
    languageEnglish: "EN",
    languageMarathi: "मराठी",

    // ---------- Skip link ----------
    skipLink: "मुख्य मजकुरा कडे जा",

    // ---------- Hero ----------
    heroEyebrow: "माने हॉस्पिटल आणि मधुमेह देखभाल युनिट",
    heroH1Part1: "माने",
    heroH1Part2: "हॉस्पिटल",
    heroH1Part3: "& मधुमेह देखभाल युनिट",
    heroDescription:
      "गेवरई, जिल्हा बीड येथील रुग्णालय माहिती आणि मधुमेह-देखभाल सल्ला तपशिल.",
    heroLocationPill: "ताकडगाव रस्ता · गेवरई · जिल्हा बीड",
    heroContactHospital: "अपॉइंटमेंट आणि विचार",
    heroCallHospital: "रुग्णालयाला कॉल करा",
    heroPublicContact: "सार्वजनिक रुग्णालय संपर्क:",

    // ---------- Doctor summary card (hero) ----------
    cardAssociatedDoctor: "संबद्ध डॉक्टर",

    // ---------- Information strip ----------
    stripHospital: "रुग्णालय",
    stripPrimaryFocus: "मुख्य विशेषता",
    stripListedMedicalSpeciality: "नोंदविलेली वैद्यकीय विशेषता",
    stripLocation: "स्थान",

    // ---------- About Hospital ----------
    aboutEyebrow: "हॉस्पिटलबद्दल",
    aboutHeading: "माने हॉस्पिटल आणि मधुमेह देखभाल युनिट",
    aboutIntro1:
      "माने हॉस्पिटल आणि मधुमेह देखभाल युनिट ताकडगाव रोड, गेवरई (गेओराई), तालुका गेवरई, जिल्हा बीड, महाराष्ट्र – 431127 येथे स्थित आहे. हे रुग्णालय मधुमेह देखभाल या विषयावर सार्वजनिकरित्या ओळखले जाते आणि डॉ. धनंजय माने यांच्याशी संबंधित आहे, ज्यांची नोंदविलेली वैद्यकीय विशेषता एंडोक्रिनोलॉजी आहे.",
    aboutIntro2:
      "रुग्णालयाची माहिती, अपॉइंटमेंट विचार किंवा दिशांसाठी, कृपया रुग्णालयाच्या ठिकाणासोबत दिलेल्या सार्वजनिक रुग्णालय संपर्क क्रमांकावर कॉल करा.",
    aboutAssociationLabel: "संबद्ध डॉक्टर",
    aboutAssociationPrefix: "नोंदविलेली वैद्यकीय विशेषता: ",
    aboutAssociationNote:
      "माने हॉस्पिटल आणि मधुमेह देखभाल युनिट, गेवरई यांच्याशी संबंधित.",
    aboutDoctorProfileLink: "डॉक्टरांचे प्रोफाइल पहा",
    aboutLocationLink: "स्थान पहा",

    // ---------- Doctor Profile ----------
    doctorEyebrow: "डॉक्टर प्रोफाइल",
    doctorListedSpecialityLabel: "नोंदविलेली वैद्यकीय विशेषता",
    doctorIntro1:
      "डॉ. धनंजय माने हे माने हॉस्पिटल आणि मधुमेह देखभाल युनिट, ताकडगाव रोड, गेवरई, जिल्हा बीड, महाराष्ट्र येथील संबद्ध डॉक्टर आहेत. त्यांची नोंदविलेली वैद्यकीय विशेषता एंडोक्रिनोलॉजी आहे.",
    doctorIntro2:
      "त्यांची नोंदविलेली शैक्षणिक पात्रता MBBS आणि डिप्लोमा आहे. सल्ल्याची उपलब्धता आणि अपॉइंटमेंट विचारासाठी, कृपया माने हॉस्पिटल आणि मधुमेह देखभाल युनिटशी थेट संपर्क साधा.",
    doctorQualificationsHeading: "शैक्षणिक पात्रता",
    doctorQualificationListedLabel: "नोंदविलेली पात्रता",
    doctorQualificationsPlaceholder: "डिप्लोमा",
    doctorRegistrationHeading: "व्यावसायिक नोंदणी",
    doctorRegistrationNote:
      "डॉ. धनंजय माने यांच्यासाठी नोंदविलेली वैद्यकीय परिषद, नोंदणी क्रमांक आणि वर्ष.",
    registrationMedicalCouncil: "वैद्यकीय परिषद",
    registrationRegistrationNumber: "नोंदणी क्रमांक",
    registrationRegistrationYear: "नोंदणी वर्ष",
    doctorAssociationHeading: "संबद्ध रुग्णालय",
    doctorName: "डॉ. धनंजय माने",
    doctorPhotoCaption:
      "संबद्ध डॉक्टर, माने हॉस्पिटल आणि मधुमेह देखभाल युनिट, गेवरई",

    // ---------- Diabetes Care ----------
    diabetesEyebrow: "मधुमेह देखभाल",
    diabetesHeading: "मधुमेह देखभाल",
    diabetesIntroduction:
      "मधुमेह देखभाल हे माने हॉस्पिटल आणि मधुमेह देखभाल युनिट, गेवरई यांचे प्राथमिक सार्वजनिकरित्या ओळखले जाणारे लक्ष आहे. हे रुग्णालय डॉ. धनंजय माने यांच्याशी संबंधित आहे, ज्यांची नोंदविलेली वैद्यकीय विशेषता एंडोक्रिनोलॉजी आहे. सल्ला आणि सध्या दिल्या जाणाऱ्या सेवांबद्दल तपशीलासाठी, कृपया रुग्णालयाशी थेट संपर्क साधा.",
    diabetesFocusLabel: "रुग्णालयाचे लक्ष",
    diabetesEnquiryHeading: "हॉस्पिटलची माहिती हवी आहे का?",
    diabetesEnquiryText:
      "सल्ला उपलब्धता आणि सध्या दिल्या जाणाऱ्या सेवांबद्दल माहितीसाठी माने हॉस्पिटल आणि मधुमेह देखभाल युनिटशी संपर्क साधा.",
    diabetesEnquiryButton: "रुग्णालयाला कॉल करा",

    // ---------- Medical Services ----------
    servicesEyebrow: "वैद्यकीय सेवा आणि सल्ला",
    servicesHeading: "वैद्यकीय सेवा आणि सल्ला",
    servicesSupporting:
      "रुग्णालयाच्या सार्वजनिकरित्या ओळखल्या जाणाऱ्या लक्ष आणि संबद्ध वैद्यकीय विशेषता याबद्दल माहिती.",
    servicesEducational:
      "मधुमेह देखभाल आणि एंडोक्रिनोलॉजी हे रक्तातील साखरेचे नियमन आणि हार्मोन आरोग्याशी संबंधित आहेत. ही माहिती फक्त सामान्य आणि शैक्षणिक आहे — ती वैयक्तिक वैद्यकीय सल्ला नाही. निदान किंवा उपचारासाठी पात्र वैद्यकाशी सल्ला घ्या.",
    servicesConsultationHeading: "सल्ला माहिती",
    servicesContactHospital: "रुग्णालयाशी संपर्क साधा",
    servicesNote:
      "सध्या उपलब्ध सल्ला आणि सेवांबद्दल माहितीसाठी, कृपया रुग्णालयाशी थेट संपर्क साधा.",
    consultationInformationLabel: "सल्ला माहिती",
    consultationCallHospital: "माने हॉस्पिटल आणि मधुमेह देखभाल युनिटला कॉल करा +91 94030 40106",
    servicesArea0Title: "मधुमेह देखभाल",
    servicesArea0Classification: "रुग्णालयाचे लक्ष",
    servicesArea0Description:
      "मधुमेह देखभाल हे माने हॉस्पिटल आणि मधुमेह देखभाल युनिट, गेवरई यांचे प्राथमिक सार्वजनिकरित्या ओळखले जाणारे लक्ष आहे.",
    servicesArea1Title: "एंडोक्रिनोलॉजी",
    servicesArea1Classification: "डॉक्टरांची नोंदविलेली वैद्यकीय विशेषता",
    servicesArea1Description:
      "एंडोक्रिनोलॉजी ही डॉ. धनंजय माने यांच्याशी संबंधित, माने हॉस्पिटल आणि मधुमेह देखभाल युनिट येथे नोंदविलेली वैद्यकीय विशेषता आहे.",

    // ---------- Contact ----------
    contactEyebrow: "संपर्क",
    contactHeading: "माने हॉस्पिटल आणि मधुमेह देखभाल युनिटशी संपर्क साधा",
    contactIntro:
      "माने हॉस्पिटल आणि मधुमेह देखभाल युनिट ताकडगाव रोड, गेवरई (गेओराई), तालुका गेवरई, जिल्हा बीड, महाराष्ट्र – 431127 येथे स्थित आहे. रुग्णालयाची माहिती, अपॉइंटमेंट विचार किंवा दिशांसाठी, कृपया सार्वजनिक रुग्णालय संपर्क क्रमांकावर कॉल करा.",
    contactPhoneLabel: "सार्वजनिक रुग्णालय संपर्क क्रमांक",
    contactAddressLabel: "सामान्य ठिकाण",
    enquiryNote:
      "अपॉइंटमेंट विचार आणि दिशांसाठी, कृपया सार्वजनिक रुग्णालय संपर्क क्रमांकावर कॉल करा.",
    contactAddress:
      "ताकडगाव रोड, गेवरई, तालुका गेवरई, जिल्हा बीड, महाराष्ट्र – 431127.",

    // ---------- Location ----------
    locationEyebrow: "स्थान",
    locationHeading: "आमचे हॉस्पिटल शोधा",
    locationIntro:
      "ताकडगाव रोड, गेवरई, जिल्हा बीड येथे स्थित माने हॉस्पिटल आणि मधुमेह देखभाल युनिटला भेट द्या.",
    locationAddressLabel: "सामान्य ठिकाण",
    locationAddress:
      "ताकडगाव रोड, गेवरई, तालुका गेवरई, जिल्हा बीड, महाराष्ट्र – 431127.",
    hospitalAddressLabel: "रुग्णालयाचा पत्ता",
    openInGoogleMaps: "Google Maps मध्ये उघडा",
    getDirections: "दिशा मिळवा",

    // ---------- Footer ----------
    footerDescription:
      "माने हॉस्पिटल आणि मधुमेह देखभाल युनिट, गेवरई — मधुमेह देखभाल हे रुग्णालयाचे सार्वजनिकरित्या ओळखले जाणारे प्राथमिक लक्ष.",
    footerQuickLinksHeading: "महत्त्वाचे दुवे",
    footerContactHeading: "संपर्क",
    footerLocationHeading: "स्थान",
    footerRights: "सर्व हक्क राखीव.",

    // ---------- Common / shared ----------
    contactHospital: "रुग्णालयाशी संपर्क साधा",
    callHospital: "रुग्णालयाला कॉल करा",
    publicHospitalContact: "सार्वजनिक रुग्णालय संपर्क क्रमांक",
    associatedDoctor: "संबद्ध डॉक्टर",
    contactHospitalCardLabel: "रुग्णालयाशी संपर्क साधा",
    publicContactNumberCaption: "सार्वजनिक रुग्णालय संपर्क क्रमांक.",
    addressMapPinLabel: "सामान्य ठिकाण",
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
