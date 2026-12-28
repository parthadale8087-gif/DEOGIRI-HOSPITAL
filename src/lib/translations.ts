/**
 * Bilingual translation dictionary — English (en) and Marathi (mr).
 *
 * Only visitor-facing UI copy is translated. Proper nouns (hospital name,
 * doctor name), telephone numbers, registration numbers, qualification codes
 * and medical terms that have no confirmed Marathi rendering are preserved in
 * English to avoid misleading or inaccurate medical translations.
 *
 * Marathi copy uses natural Devanagari phrasing suitable for visitors in
 * Hadgaon and Nanded, Maharashtra. All Marathi medical copy should be reviewed
 * by the hospital before publication.
 */

export type Language = "en" | "mr";

export const LANGUAGES: readonly { code: Language; label: string; dir: "ltr" | "rtl" }[] = [
  { code: "en", label: "EN", dir: "ltr" },
  { code: "mr", label: "मराठी", dir: "ltr" },
];

export const LANGUAGE_STORAGE_KEY = "tawde-hospital-language";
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
    navMedicalServices: "Medical Services",
    navAppointment: "Appointment",
    navContact: "Contact",
    navLocation: "Location",
    navComingSoon: "Coming soon",
    navSoon: "Soon",

    // ---------- Header / language ----------
    headerOpenMenu: "Open menu",
    headerCloseMenu: "Close menu",
    headerAppointmentEnquiry: "APPOINTMENT ENQUIRY",
    headerCallHospital: "CALL HOSPITAL",
    languageSwitcherLabel: "Switch language",
    languageEnglish: "EN",
    languageMarathi: "मराठी",

    // ---------- Skip link ----------
    skipLink: "Skip to main content",

    // ---------- Hero ----------
    heroEyebrow: "TAWDE HOSPITAL · HADGAON · NANDED",
    heroH1Part1: "Tawde",
    heroH1Part2: "Hospital",
    heroH1Part3: "",
    heroDescription:
      "Tawde Hospital is located in Hadgaon, Nanded district, and is associated with Dr. Pradip Tawde, a listed Pulmonologist and Chest Physician.",
    heroLocationPill: "DONGARGAON ROAD · HADGAON · NANDED",
    heroSupport: "Respiratory & Chest Healthcare",
    heroCallHospital: "CALL HOSPITAL",
    heroAboutHospital: "ABOUT HOSPITAL",
    heroPublicContact: "Public hospital contact:",

    // ---------- Doctor summary card (hero) ----------
    cardAssociatedDoctor: "Associated Doctor",

    // ---------- Information strip ----------
    stripHospital: "Hospital",
    stripAssociatedDoctor: "Associated Doctor",
    stripListedMedicalSpeciality: "Listed Medical Speciality",
    stripLocation: "Location",

    // ---------- About Hospital ----------
    aboutEyebrow: "About Hospital",
    aboutHeading: "About Tawde Hospital",
    aboutIntro1:
      "Tawde Hospital is a private hospital located on Dongargaon Road in Hadgaon, Nanded district, Maharashtra. It is associated with Dr. Pradip Tawde, who is listed as a Pulmonologist and Chest Physician.",
    aboutIntro2:
      "Tawde Hospital provides hospital information, details about the associated doctor, respiratory-health speciality information and ways for visitors to contact the hospital.",
    aboutAssociationLabel: "Associated Doctor",
    aboutAssociationPrefix: "Listed speciality: ",
    aboutAssociationNote:
      "Qualifications and registration details are published only after hospital verification.",
    aboutLocationSummary: "Hadgaon, District Nanded, Maharashtra, India.",

    // ---------- Doctor Profile ----------
    doctorEyebrow: "Doctor Profile",
    doctorListedSpecialityLabel: "Listed Medical Speciality",
    doctorIntro1:
      "Dr. Pradip Tawde is listed as a Pulmonologist and Chest Physician at Tawde Hospital, Hadgaon. His listed professional focus is pulmonology — respiratory and chest-related healthcare.",
    doctorIntro2:
      "For consultation availability and appointment enquiries, please contact Tawde Hospital directly.",
    doctorQualificationsHeading: "Educational Qualifications",
    doctorQualificationListedLabel: "Listed qualification",
    doctorQualificationsPlaceholder: "Diploma",
    doctorRegistrationHeading: "Professional Registration",
    doctorRegistrationNote:
      "Registration details are published only after hospital verification.",
    registrationMedicalCouncil: "Medical council",
    registrationRegistrationNumber: "Registration number",
    registrationRegistrationYear: "Registration year",
    doctorAssociationHeading: "Associated Hospital",
    doctorName: "Dr. Pradip Tawde",
    doctorPhotoCaption:
      "Dr. Pradip Tawde, Pulmonologist and Chest Physician, Tawde Hospital, Hadgaon",

    // ---------- Diabetes Care ----------
    diabetesEyebrow: "Diabetes Care",
    diabetesHeading: "Diabetes Care",
    diabetesIntroduction:
      "Tawde Hospital's listed professional focus is pulmonology — respiratory and chest-related healthcare. For details about consultations and currently offered services, please contact the hospital directly.",
    diabetesFocusLabel: "Hospital Focus",
    diabetesEnquiryHeading: "Need Hospital Information?",
    diabetesEnquiryText:
      "Contact Tawde Hospital for information about consultation availability and currently offered services.",
    diabetesEnquiryButton: "CALL HOSPITAL",

    // ---------- Medical Services ----------
    servicesEyebrow: "Medical Services & Consultation",
    servicesHeading: "Medical Services & Consultation",
    servicesSupporting:
      "Tawde Hospital, Hadgaon is associated with Dr. Pradip Tawde, a listed Pulmonologist and Chest Physician. The hospital's listed professional focus is pulmonology — respiratory and chest-related healthcare.",
    servicesEducational:
      "This information is general and educational only — it is not personal medical advice. Please consult a qualified clinician for diagnosis or treatment.",
    servicesConsultationHeading: "Consultation Information",
    servicesContactHospital: "CONTACT HOSPITAL",
    servicesNote:
      "For information about currently available consultations and services, please contact the hospital directly.",
    consultationInformationLabel: "Consultation information",
    consultationCallHospital: "Call Tawde Hospital at +91 93594 53235",
    servicesArea0Title: "Pulmonology Consultation",
    servicesArea0Classification: "Pulmonology",
    servicesArea0Description:
      "Consultation for respiratory and chest-related healthcare with a listed Pulmonologist and Chest Physician.",
    servicesArea1Title: "Chest and Respiratory Health Consultation",
    servicesArea1Classification: "Respiratory Health",
    servicesArea1Description:
      "Evaluation and consultation for chest and breathing concerns as part of listed pulmonology care.",
    servicesArea2Title: "Consultation for Cough and Breathing Concerns",
    servicesArea2Classification: "Breathing Concerns",
    servicesArea2Description:
      "Assessment and guidance for persistent cough, shortness of breath and related respiratory symptoms.",

    // ---------- Contact ----------
    contactEyebrow: "Contact",
    contactHeading: "Contact Tawde Hospital",
    contactIntro:
      "Tawde Hospital is located on Dongargaon Road in Hadgaon, District Nanded, Maharashtra – 431712. For hospital information, appointment enquiries or directions, please call the public hospital contact number.",
    contactPhoneLabel: "Public hospital contact number",
    contactAddressLabel: "General location",
    enquiryNote:
      "For appointment enquiries and directions, please call the public hospital contact number.",
    contactAddress:
      "Dongargaon Road, Hadgaon, District Nanded, Maharashtra – 431712.",

    // ---------- Appointment Enquiry ----------
    appointmentEyebrow: "Appointment Enquiry",
    appointmentHeading: "Need a Consultation?",
    appointmentSupporting:
      "Contact Tawde Hospital to enquire about a consultation with Dr. Pradip Tawde, a listed Pulmonologist and Chest Physician. Send us a message on WhatsApp to request an appointment.",
    appointmentCallButton: "CALL HOSPITAL",
    appointmentEnquiry: "Book Appointment on WhatsApp",
    appointmentWhatsAppButton: "Request Appointment on WhatsApp",
    appointmentNote:
      "Enquiring about an appointment does not automatically confirm a booking. Please call the hospital to confirm availability and timings.",

    // ---------- Location ----------
    locationEyebrow: "Location",
    locationHeading: "Find Our Hospital",
    locationIntro:
      "Visit Tawde Hospital, located on Dongargaon Road, Hadgaon, District Nanded, Maharashtra – 431712.",
    locationAddressLabel: "General location",
    locationAddress:
      "Dongargaon Road, Hadgaon, District Nanded, Maharashtra – 431712.",
    hospitalAddressLabel: "Hospital address",
    openInGoogleMaps: "Open in Google Maps",
    getDirections: "Get Directions",

    // ---------- FAQ ----------
    faqEyebrow: "Frequently Asked Questions",
    faqHeading: "Frequently Asked Questions",
    faqIntro:
      "Common questions about Tawde Hospital, answered using the information available. If your question is not listed here, please call the hospital.",
    faqCallToAction: "Still need help? Call the hospital.",
    faqQ1: "Where is Tawde Hospital located?",
    faqA1:
      "Tawde Hospital is located on Dongargaon Road, Hadgaon, District Nanded, Maharashtra, India – 431712.",
    faqQ2: "How can I contact Tawde Hospital?",
    faqA2:
      "You can call the public hospital contact number +91 93594 53235.",
    faqQ3: "How can I enquire about an appointment?",
    faqA3:
      "Call the hospital using its public contact number to enquire about appointment availability.",
    faqQ4: "Which doctor is associated with Tawde Hospital?",
    faqA4:
      "Dr. Pradip Tawde is the associated doctor at Tawde Hospital, listed as a Pulmonologist and Chest Physician.",
    faqQ5: "What is the medical focus of the hospital?",
    faqA5:
      "The hospital's listed professional focus is pulmonology — respiratory and chest-related healthcare.",
    faqQ6: "Which languages are listed for the doctor?",
    faqA6: "Marathi, Hindi and English are listed for Dr. Pradip Tawde.",
    faqQ7: "What should I bring when visiting?",
    faqA7:
      "You may wish to bring any relevant previous prescriptions and medical reports, if available. This is a general suggestion, not a mandatory hospital policy.",
    faqQ8: "How can I find the hospital?",
    faqA8:
      "Tawde Hospital is on Dongargaon Road, Hadgaon, District Nanded. Use the Get Directions link to open the location in Google Maps.",

    // ---------- Patient Information ----------
    patientEyebrow: "Patient Information",
    patientHeading: "Visitor Guidance",
    patientIntro:
      "Helpful information to prepare for contacting or visiting Tawde Hospital.",
    patientAddress: "Hospital address",
    patientContact: "Hospital contact number",
    patientBring: "Bring previous prescriptions and reports, if available.",
    patientBringNote:
      "This is a general suggestion, not a mandatory hospital policy.",
    patientConfirm: "Confirm consultation availability and timings.",
    patientConfirmNote:
      "Please call the hospital to confirm availability before visiting.",
    patientLocation: "Find the hospital",
    patientLocationNote: "Visit the Location section for directions.",

    // ---------- About Hospital card ----------
    cardHospitalType: "Hospital Type",
    cardAddress: "Address",
    cardTelephone: "Telephone",

    // ---------- Footer ----------
    footerDescription:
      "Tawde Hospital, Dongargaon Road, Hadgaon, District Nanded — respiratory and chest healthcare with Dr. Pradip Tawde, Pulmonologist and Chest Physician.",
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
    navMedicalServices: "वैद्यकीय सेवा",
    navAppointment: "अपॉइंटमेंट",
    navContact: "संपर्क",
    navLocation: "स्थान",
    navComingSoon: "लवकरच येणार",
    navSoon: "लवकरच",

    // ---------- Header / language ----------
    headerOpenMenu: "मेनू उघडा",
    headerCloseMenu: "मेनू बंद करा",
    headerAppointmentEnquiry: "अपॉइंटमेंट विचार",
    headerCallHospital: "रुग्णालयाला कॉल करा",
    languageSwitcherLabel: "भाषा बदला",
    languageEnglish: "EN",
    languageMarathi: "मराठी",

    // ---------- Skip link ----------
    skipLink: "मुख्य मजकुरा कडे जा",

    // ---------- Hero ----------
    heroEyebrow: "तावडे हॉस्पिटल · हदगाव · नांदेड",
    heroH1Part1: "तावडे",
    heroH1Part2: "हॉस्पिटल",
    heroH1Part3: "",
    heroDescription:
      "तावडे हॉस्पिटल नांदेड जिल्ह्यातील हदगाव येथे स्थित आहे व डॉ. प्रदीप तावडे यांच्याशी संबंधित आहे, ज्यांची नोंदविलेली विशेषता छाती आणि श्वसन वैद्यकीय (पल्मोनॉलॉजी) आहे.",
    heroLocationPill: "डोंगरगाव रोड · हदगाव · नांदेड",
    heroSupport: "श्वसन व छाती आरोग्य सेवा",
    heroCallHospital: "रुग्णालयाला कॉल करा",
    heroAboutHospital: "हॉस्पिटलबद्दल",
    heroPublicContact: "सार्वजनिक रुग्णालय संपर्क:",

    // ---------- Doctor summary card (hero) ----------
    cardAssociatedDoctor: "संबद्ध डॉक्टर",

    // ---------- Information strip ----------
    stripHospital: "रुग्णालय",
    stripAssociatedDoctor: "संबद्ध डॉक्टर",
    stripListedMedicalSpeciality: "नोंदविलेली वैद्यकीय विशेषता",
    stripLocation: "स्थान",

    // ---------- About Hospital ----------
    aboutEyebrow: "हॉस्पिटलबद्दल",
    aboutHeading: "तावडे हॉस्पिटल बद्दल",
    aboutIntro1:
      "तावडे हॉस्पिटल हा नांदेड जिल्ह्यातील हदगाव येथील डोंगरगाव रोड वर स्थित एक खासगी रुग्णालय आहे. हा हॉस्पिटल डॉ. प्रदीप तावडे यांच्याशी संबंधित आहे, ज्यांची नोंदविलेली वैद्यकीय विशेषता छाती आणि श्वसन वैद्यकीय (पल्मोनॉलॉजी) आहे.",
    aboutIntro2:
      "तावडे हॉस्पिटल रुग्णालयाची माहिती, संबद्ध डॉक्टरांची तपशील, श्वसन-आरोग्य विशेषतेची माहिती आणि रुग्णालयाशी संपर्क साधण्याचे मार्ग प्रदान करते.",
    aboutAssociationLabel: "संबद्ध डॉक्टर",
    aboutAssociationPrefix: "नोंदविलेली वैद्यकीय विशेषता: ",
    aboutAssociationNote:
      "पात्रता आणि नोंदणीची तपशील रुग्णालयाची पडताळणी झाल्यावर प्रकाशित केली जाणार आहे.",
    aboutLocationSummary: "हदगाव, जिल्हा नांदेड, महाराष्ट्र, भारत.",

    // ---------- Doctor Profile ----------
    doctorEyebrow: "डॉक्टर प्रोफाइल",
    doctorListedSpecialityLabel: "नोंदविलेली वैद्यकीय विशेषता",
    doctorIntro1:
      "डॉ. प्रदीप तावडे यांची नोंद हदगाव येथील तावडे हॉस्पिटलमध्ये छाती आणि श्वसन वैद्यकीय (पल्मोनॉलॉजी) तज्ञ म्हणून आहे. त्यांची नोंदविलेली व्यावसायिक विशेषता श्वसन व छाती-संबंधित आरोग्यसेवा ही आहे.",
    doctorIntro2:
      "सल्ल्यासाठी रुग्णालयाशी थेट संपर्क साधा.",
    doctorQualificationsHeading: "शैक्षणिक पात्रता",
    doctorQualificationListedLabel: "नोंदविलेली पात्रता",
    doctorQualificationsPlaceholder: "डिप्लोमा",
    doctorRegistrationHeading: "व्यावसायिक नोंदणी",
    doctorRegistrationNote:
      "नोंदणीची तपशील रुग्णालयाची पडताळणी झाल्यावरच प्रकाशित केली जाणार आहे.",
    registrationMedicalCouncil: "वैद्यकीय परिषद",
    registrationRegistrationNumber: "नोंदणी क्रमांक",
    registrationRegistrationYear: "नोंदणी वर्ष",
    doctorAssociationHeading: "संबद्ध रुग्णालय",
    doctorName: "डॉ. प्रदीप तावडे",
    doctorPhotoCaption:
      "डॉ. प्रदीप तावडे, छाती आणि श्वसन वैद्यकीय तज्ञ, तावडे हॉस्पिटल, हदगाव",

    // ---------- Diabetes Care ----------
    diabetesEyebrow: "मधुमेह देखभाल",
    diabetesHeading: "मधुमेह देखभाल",
    diabetesIntroduction:
      "तावडे हॉस्पिटलची नोंदविलेली व्यावसायिक विशेषता श्वसन — छाती आणि श्वसन-संबंधित आरोग्यसेवा ही आहे. सल्ला आणि सध्या दिल्या जाणाऱ्या सेवांबद्दल तपशीलासाठी, कृपया रुग्णालयाशी थेट संपर्क साधा.",
    diabetesFocusLabel: "रुग्णालयाचे लक्ष",
    diabetesEnquiryHeading: "हॉस्पिटलची माहिती हवी आहे का?",
    diabetesEnquiryText:
      "सल्ला उपलब्धता आणि सध्या दिल्या जाणाऱ्या सेवांबद्दल माहितीसाठी तावडे हॉस्पिटलशी संपर्क साधा.",
    diabetesEnquiryButton: "रुग्णालयाला कॉल करा",

    // ---------- Medical Services ----------
    servicesEyebrow: "वैद्यकीय सेवा आणि सल्ला",
    servicesHeading: "वैद्यकीय सेवा आणि सल्ला",
    servicesSupporting:
      "तावडे हॉस्पिटल, हदगाव डॉ. प्रदीप तावडे यांच्याशी संबंधित आहे, जे छाती आणि श्वसन वैद्यकीय (पल्मोनॉलॉजी) तज्ञ आहेत. रुग्णालयाची नोंदविलेली व्यावसायिक विशेषता श्वसन व छाती-संबंधित आरोग्यसेवा ही आहे.",
    servicesEducational:
      "ही माहिती फक्त सामान्य आणि शैक्षणिक आहे — ती वैयक्तिक वैद्यकीय सल्ला नाही. निदान किंवा उपचारासाठी पात्र वैद्यकाशी सल्ला घ्या.",
    servicesConsultationHeading: "सल्ला माहिती",
    servicesContactHospital: "रुग्णालयाशी संपर्क साधा",
    servicesNote:
      "सध्या उपलब्ध सल्ला आणि सेवांबद्दल माहितीसाठी, कृपया रुग्णालयाशी थेट संपर्क साधा.",
    consultationInformationLabel: "सल्ला माहिती",
    consultationCallHospital: "तावडे हॉस्पिटलला कॉल करा +91 93594 53235",
    servicesArea0Title: "श्वसन तज्ज्ञ सल्ला",
    servicesArea0Classification: "श्वसन वैद्यकीय",
    servicesArea0Description:
      "छाती आणि श्वसन-संबंधित आरोग्यसेबाबत छाती आणि श्वसन वैद्यकीय तज्ञांसोबत सल्ला.",
    servicesArea1Title: "छाती आणि श्वसन आरोग्य सल्ला",
    servicesArea1Classification: "श्वसन आरोग्य",
    servicesArea1Description:
      "छाती व श्वसनाशी संबंधित समस्यांचा आढावा आणि सल्ला, यादीतील श्वसन तज्ज्ञ काळजीअंतर्गत.",
    servicesArea2Title: "खोकला आणि श्वसन घेण्यात अडथळा सल्ला",
    servicesArea2Classification: "श्वसन त्रास",
    servicesArea2Description:
      "लगतचं खोकला, श्वसन घेण्यात त्रास आणि संबंधित श्वसन लक्षणांचा आढावा व मार्गदर्शन.",

    // ---------- Contact ----------
    contactEyebrow: "संपर्क",
    contactHeading: "तावडे हॉस्पिटलशी संपर्क साधा",
    contactIntro:
      "तावडे हॉस्पिटल नांदेड जिल्ह्यातील हदगाव येथील डोंगरगाव रोड वर स्थित आहे. रुग्णालयाची माहिती, अपॉइंटमेंट विचार किंवा दिशांसाठी, कृपया सार्वजनिक रुग्णालय संपर्क क्रमांकावर कॉल करा.",
    contactPhoneLabel: "सार्वजनिक रुग्णालय संपर्क क्रमांक",
    contactAddressLabel: "सामान्य ठिकाण",
    enquiryNote:
      "अपॉइंटमेंट विचार आणि दिशांसाठी, कृपया सार्वजनिक रुग्णालय संपर्क क्रमांकावर कॉल करा.",
    contactAddress:
      "डोंगरगाव रोड, हदगाव, जिल्हा नांदेड, महाराष्ट्र – 431712.",

    // ---------- Appointment Enquiry ----------
    appointmentEyebrow: "अपॉइंटमेंट विचार",
    appointmentHeading: "सल्ल्यासाठी हवा आहे का?",
    appointmentSupporting:
      "सल्ल्यासाठी तावडे हॉस्पिटलशी संपर्क साधा. हा हॉस्पिटल डॉ. प्रदीप तावडे यांच्याशी संबंधित आहे, जे छाती आणि श्वसन वैद्यकीय (पल्मोनॉलॉजी) तज्ञ आहेत. अपॉइंटमेंट विचारासाठी सार्वजनिक रुग्णालय संपर्क क्रमांक उपलब्ध आहे.",
    appointmentCallButton: "रुग्णालयाला कॉल करा",
    appointmentEnquiry: "व्हॉट्सऍपवर अपॉइंटमेंट बुक करा",
    appointmentWhatsAppButton: "व्हॉट्सऍपवर अपॉइंटमेंट मागवा",
    appointmentNote:
      "अपॉइंटमेंट विचार करल्याने बुकिंग अंतिम रूपे निश्चित होत नाही. उपलब्धता आणि वेळा पुष्टी करण्यासाठी कृपया रुग्णालयाला कॉल करा.",

    // ---------- Location ----------
    locationEyebrow: "स्थान",
    locationHeading: "आमचे हॉस्पिटल शोधा",
    locationIntro:
      "तावडे हॉस्पिटलला भेट द्या, हा नांदेड जिल्ह्यातील हदगाव येथील डोंगरगाव रोड वर स्थित आहे, महाराष्ट्र – 431712.",
    locationAddressLabel: "सामान्य ठिकाण",
    locationAddress:
      "डोंगरगाव रोड, हदगाव, जिल्हा नांदेड, महाराष्ट्र – 431712.",
    hospitalAddressLabel: "रुग्णालयाचा पत्ता",
    openInGoogleMaps: "Google Maps मध्ये उघडा",
    getDirections: "दिशा मिळवा",

    // ---------- FAQ ----------
    faqEyebrow: "सामान्य प्रश्न",
    faqHeading: "सामान्य प्रश्न",
    faqIntro:
      "तावडे हॉस्पिटलाबद्दल सामान्य प्रश्नांची उत्तरे, उपलब्ध माहितीवर आधारित. तुमचा प्रश्न यादीत नसेल, तर कृपया रुग्णालयाला कॉल करा.",
    faqCallToAction: "मदत हवी आहे का? रुग्णालयाला कॉल करा.",
    faqQ1: "तावडे हॉस्पिटल कुठे स्थित आहे?",
    faqA1:
      "तावडे हॉस्पिटल महाराष्ट्र, भारत – 431712, जिल्हा नांदेड, हदगाव येथील डोंगरगाव रोड वर स्थित आहे.",
    faqQ2: "मी तावडे हॉस्पिटलशी कशी संपर्क साधू शकतो?",
    faqA2:
      "तुम्ही सार्वजनिक रुग्णालय संपर्क क्रमांक +91 93594 53235 वर कॉल करू शकता.",
    faqQ3: "मी अपॉइंटमेंटसाठी कसे विचारू शकतो?",
    faqA3:
      "अपॉइंटमेंट उपलब्धतेबद्दल विचारण्यासाठी रुग्णालयाच्या सार्वजनिक संपर्क क्रमांकावर कॉल करा.",
    faqQ4: "तावडे हॉस्पिटलशी कोणता डॉक्टर संबंधित आहे?",
    faqA4:
      "डॉ. प्रदीप तावडे हे तावडे हॉस्पिटलशी संबंधित आहेत, ज्यांची नोंदविलेली वैद्यकीय विशेषता छाती आणि श्वसन वैद्यकीय (पल्मोनॉलॉजी) आहे.",
    faqQ5: "हॉस्पिटलचे वैद्यकीय लक्ष काय आहे?",
    faqA5:
      "हॉस्पिटलची नोंदविलेली व्यावसायिक विशेषता श्वसन — छाती आणि श्वसन-संबंधित आरोग्यसेवा ही आहे.",
    faqQ6: "डॉक्टरासाठी कोणती भाषा नोंदविली आहेत?",
    faqA6: "डॉ. प्रदीप तावडे साठी मराठी, हिंदी आणि इंग्रजी नोंदविली आहेत.",
    faqQ7: "भेट देताना मी काय आणले पाहिजे?",
    faqA7:
      "जर उपलब्ध असते तर तुमचे मागील प्रसंग आणि वैद्यकीय अहवाल आणू शकता. ही एक सामान्य सूचना आहे, अनिवार्य रुग्णालय धोरण नाही.",
    faqQ8: "मी हॉस्पिटल कशाला शोधू शकतो?",
    faqA8:
      "तावडे हॉस्पिटल हदगाव, जिल्हा नांदेड येथील डोंगरगाव रोड वर आहे. Google Maps मध्ये स्थान उघडण्यासाठी दिशा मिळवा लिंक वापरा.",

    // ---------- Patient Information ----------
    patientEyebrow: "रुग्ण माहिती",
    patientHeading: "भेट देणार्यांसाठी मार्गदर्शन",
    patientIntro:
      "तावडे हॉस्पिटलशी संपर्क साधण्यासाठी किंवा भेट देण्यासाठी उपयुक्त माहिती.",
    patientAddress: "रुग्णालयाचा पत्ता",
    patientContact: "रुग्णालयाचा संपर्क क्रमांक",
    patientBring: "जर उपलब्ध असते तर मागील प्रसंग आणि अहवाल आणा.",
    patientBringNote:
      "ही एक सामान्य सूचना आहे, अनिवार्य रुग्णालय धोरण नाही.",
    patientConfirm: "सल्ला उपलब्धता आणि वेळा पुष्टी करा.",
    patientConfirmNote:
      "भेट देण्यापूर्वी उपलब्धता पुष्टी करण्यासाठी कृपया रुग्णालयाला कॉल करा.",
    patientLocation: "हॉस्पिटल शोधा",
    patientLocationNote: "दिशांसाठी स्थान विभागाला भेट द्या.",

    // ---------- Footer ----------
    footerDescription:
      "तावडे हॉस्पिटल, डोंगरगाव रोड, हदगाव, जिल्हा नांदेड — डॉ. प्रदीप तावडे यांच्यासोबत छाती आणि श्वसन आरोग्य सेवा.",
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
