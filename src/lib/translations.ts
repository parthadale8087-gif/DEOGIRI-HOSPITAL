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
    navAppointment: "Appointment",
    navContact: "Contact",
    navLocation: "Location",
    navComingSoon: "Coming soon",
    navSoon: "Soon",

    // ---------- Header / language ----------
    headerOpenMenu: "Open menu",
    headerCloseMenu: "Close menu",
    languageSwitcherLabel: "Switch language",
    headerAppointmentEnquiry: "Appointment Enquiry",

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
    heroCallHospital: "Call Hospital",
    heroAboutHospital: "About Hospital",
    heroPublicContactLabel: "Public Hospital Contact",

    // ---------- Doctor summary card (hero) ----------
    cardDoctor: "Doctor",

    // ---------- Information strip ----------
    stripHospital: "Hospital",
    stripAssociatedDoctor: "Associated Doctor",
    stripHospitalInformation: "Hospital Information",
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

    // ---------- Appointment Enquiry ----------
    appointmentEyebrow: "Appointment Enquiry",
    appointmentHeading: "Request an Appointment",
    appointmentSupporting:
      "Share your preferred consultation date and time. Our team will review your enquiry and respond through the hospital's confirmed contact channel.",
    appointmentDemoBadge: "DEMO PREVIEW",
    appointmentSideHeading: "Planning your visit",
    appointmentSideIntro:
      "Choose a date and time that works for you. We'll confirm your appointment through our official channel.",
    appointmentSidePoint1: "Preferred consultation date and time",
    appointmentSidePoint2: "No advance payment required",
    appointmentSidePoint3: "Confirmed through official channel",
    appointmentSideFooter: "Deogiri Hospital · Georai (Gevrai), Beed",
    appointmentPreviewBadge: "Preview mode",
    appointmentFormHeading: "Request an Appointment",
    appointmentFormIntro:
      "Fill in your details below. All fields are required. Click Send Enquiry on WhatsApp to open your enquiry in WhatsApp, then review and send it.",
    appointmentNameLabel: "Patient Name",
    appointmentWhatsAppSubmitButton: "Send Enquiry on WhatsApp",
    appointmentWhatsAppNote:
      "Your enquiry details will open in WhatsApp. Please review the message and tap Send to submit your enquiry.",
    appointmentNameHint:
      "Enter the patient's full name as it appears on ID.",
    appointmentNamePlaceholder: "e.g. Ramesh Kulkarni",
    appointmentMobileLabel: "Mobile Number",
    appointmentMobileHint:
      "Enter a 10-digit mobile number.",
    appointmentDateLabel: "Preferred Date",
    appointmentDateHint: "Choose a date today or later.",
    appointmentTimeLabel: "Preferred Time",
    appointmentTimeHint: "Select a consultation time slot.",
    appointmentRequiredNote: "All fields are required.",
    appointmentSubmitButton: "Send Enquiry",
    appointmentCheckingButton: "Sending…",
    appointmentDemoLabel: "Demo notice",
    appointmentDemoMessage:
      "This is a website preview. Appointment enquiries are not currently being submitted. The hospital's official contact channel will be enabled after confirmation.",
    appointmentSubmittedMessage: "Thank you. Your enquiry has been recorded.",
    appointmentErrorNameRequired: "Please enter the patient's name.",
    appointmentErrorNameInvalid: "Please enter a valid name.",
    appointmentErrorMobileRequired: "Please enter a mobile number.",
    appointmentErrorMobileInvalid:
      "Please enter a valid 10-digit Indian mobile number.",
    appointmentErrorDateRequired: "Please select a preferred date.",
    appointmentErrorDateInvalid: "Please enter a valid date.",
    appointmentErrorDatePast:
      "Please choose today's date or a later date.",
    appointmentErrorTimeRequired: "Please select a preferred time.",
    appointmentErrorTimeInvalid: "Please enter a valid time.",

    // ---------- Contact ----------
    contactEyebrow: "Contact Information",
    contactHeading: "Get in Touch",
    contactSupportingDemo:
      "Reach Deogiri Hospital using the directory-listed details below. Contact numbers are awaiting hospital confirmation and are not yet active for calls or WhatsApp.",
    contactSupportingApproved:
      "Reach Deogiri Hospital using the verified contact details below.",
    contactIdentityBadge: "Hospital Identity",
    contactAddressLabel: "Address",
    addressPendingLabel: "Awaiting hospital confirmation",
    contactNumbersEyebrow: "Directory Listed Numbers",
    contactNumbersHeading: "Contact Numbers",
    contactDirectoryListedLabel: "Directory listed",
    contactApprovedNumberLabel: "Approved number",
    contactPendingLabel: "Pending confirmation",
    contactDemoLabel: "Demo notice",
    contactDemoNotice:
      "The primary number below is active for calls. The other directory-listed number awaits hospital confirmation before it is used for calls or WhatsApp.",
    contactApprovedEmpty: "No approved contact numbers are available yet.",
    contactAppointmentHeading: "Need an appointment?",
    contactAppointmentNote: "Request an appointment through our enquiry form.",
    contactAppointmentCta: "Request Appointment",

    // ---------- Location ----------
    locationEyebrow: "Hospital Location",
    locationHeading: "Find Our Hospital",
    locationSupporting:
      "Visit Deogiri Hospital at the address below. The exact map pin and entrance are awaiting hospital confirmation.",
    locationInfoEyebrow: "Hospital Information",
    locationAddressLabel: "Address",
    locationAddressNote:
      "Address is publicly listed and awaiting hospital confirmation.",
    locationMapEyebrow: "Map Preview",
    locationMapHeading: "Find Our Hospital on Google Maps",
    locationMapPendingBadge: "Location pending",
    locationMapPending: "Exact Google Maps location pending hospital confirmation.",
    locationMapPendingDetail:
      "The hospital's precise map pin and entrance have not yet been verified. Get Directions is disabled until the location is confirmed.",
    locationMapTitle: "Deogiri Hospital location",
    locationDirectionsDisabledNote:
      "Get Directions will be enabled once the exact map location is confirmed by the hospital.",
    locationDirectionsNote:
      "Directions use the publicly listed hospital address. Please confirm the exact entrance with the hospital.",
    getDirections: "Get Directions",

    // ---------- FAQ ----------
    faqEyebrow: "Frequently Asked Questions",
    faqHeading: "Frequently Asked Questions",
    faqIntro:
      "Find helpful information about Deogiri Hospital, its location and the available enquiry process.",
    faqQ1: "Where is Deogiri Hospital located?",
    faqA1:
      "Deogiri Hospital is located at Saraswati Colony No. 1, Near Shiv Sena Office, Beed–Jalna Road, Georai (Gevrai), Beed, Maharashtra – 431127, India. This address is publicly listed and is awaiting direct confirmation from the hospital.",
    faqQ2: "Which doctor is featured on the website?",
    faqA2:
      "Dr. Chetan S. Pawar is the doctor featured in this proposed website profile for Deogiri Hospital. Qualifications, registration details and practice information will be published only after confirmation from Dr. Pawar and the hospital.",
    faqQ3: "What medical services are associated with the hospital?",
    faqA3:
      "The proposed website currently presents directory-listed categories such as general healthcare, general surgery and trauma care. These are provisional and the actual services must be confirmed with hospital management. No unverified services or procedures are promised.",
    faqQ4: "How can I request an appointment?",
    faqA4:
      "The website includes an appointment enquiry interface where you can share your preferred date and time. However, the submission channel is not yet activated, so appointments cannot be submitted or confirmed online at this time.",
    faqQ5: "What are the hospital timings?",
    faqA5:
      "Official operating and consultation timings are awaiting confirmation from hospital management. Conflicting directory listings are not published. Please contact the hospital directly for current timings.",
    faqQ6: "What are the consultation fees?",
    faqA6:
      "Official consultation fees have not yet been confirmed by Deogiri Hospital. Any fee figures seen in third-party directories are not approved for publication here.",
    faqQ7: "How can I contact the hospital?",
    faqA7:
      "Public directory listings contain contact numbers for Deogiri Hospital, but these numbers require hospital confirmation before they are activated for calls or WhatsApp. Please check back once the hospital has verified its official contact details.",
    faqQ8: "How can I find the hospital?",
    faqA8:
      "Deogiri Hospital is listed at Saraswati Colony No. 1, Near Shiv Sena Office, Beed–Jalna Road, Georai (Gevrai), Beed, Maharashtra – 431127, India. The exact Google Maps pin and hospital entrance are awaiting hospital confirmation and are not shown on this website until verified.",
    faqCallToAction:
      "For confirmed appointment, contact and location details, please check back once the hospital has verified its official information.",

    // ---------- Visitor Guidance ----------
    visitorEyebrow: "Before Your Visit",
    visitorHeading: "Before Your Visit",
    visitorIntro:
      "Helpful information to review before visiting Deogiri Hospital. All details are pending hospital confirmation.",
    visitorLocationLabel: "Hospital location",
    visitorLocation:
      "Saraswati Colony No. 1, Near Shiv Sena Office, Beed–Jalna Road, Georai (Gevrai), Beed, Maharashtra – 431127, India. This address is publicly listed and awaiting direct hospital confirmation.",
    visitorDocumentsLabel: "Previous medical documents",
    visitorDocuments:
      "You may bring previous prescriptions and relevant medical reports, if available, to help the doctor understand your medical history. This is a general suggestion, not a mandatory hospital requirement.",
    visitorAppointmentLabel: "Appointment enquiries",
    visitorAppointment:
      "The online appointment enquiry interface is currently in DEMO mode and is not submitting requests. The hospital's official contact channel will be enabled after confirmation.",
    visitorTimingsLabel: "Visit timings",
    visitorTimings:
      "Official visit and consultation timings need to be confirmed directly with hospital management. Please contact the hospital for current timings before planning your visit.",
    visitorContactLabel: "Contact information",
    visitorContact:
      "The contact numbers listed publicly need hospital verification before they are activated for calls or WhatsApp. Verified contact details will be published once confirmed by the hospital.",

    // ---------- Need More Information ----------
    needMoreInfoHeading: "Need More Information?",
    needMoreInfoMessage:
      "Official contact, appointment and location details for Deogiri Hospital are awaiting hospital confirmation. Verified information will be published here once approved.",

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
    navAppointment: "अपॉइंटमेंट",
    navContact: "संपर्क",
    navLocation: "स्थान",
    navComingSoon: "लवकरच येणार",
    navSoon: "लवकरच",

    // ---------- Header / language ----------
    headerOpenMenu: "मेनू उघडा",
    headerCloseMenu: "मेनू बंद करा",
    languageSwitcherLabel: "भाषा बदला",
    headerAppointmentEnquiry: "अपॉइंटमेंट विचारपूस",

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
    heroCallHospital: "हॉस्पिटलला कॉल करा",
    heroAboutHospital: "हॉस्पिटलचे परिचय",
    heroPublicContactLabel: "सार्वजनिक हॉस्पिटल संपर्क",

    // ---------- Doctor summary card (hero) ----------
    cardDoctor: "डॉक्टर",

    // ---------- Information strip ----------
    stripHospital: "हॉस्पिटल",
    stripAssociatedDoctor: "संबंधित डॉक्टर",
    stripHospitalInformation: "हॉस्पिटल माहिती",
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

    // ---------- Appointment Enquiry ----------
    appointmentEyebrow: "अपॉइंटमेंट विचारपूस",
    appointmentHeading: "अपॉइंटमेंट मागवा",
    appointmentSupporting:
      "आपली पसंतीची सल्लामसलतची तारीख व वेळ शेअर करा. आमची टीम तुमच्या विचारपूसची तपासणी करेल व हॉस्पिटलच्या पडताळलेल्या संपर्क माध्यमाद्वारे उत्तर देईल.",
    appointmentDemoBadge: "डेमो पूर्वावलोकन",
    appointmentSideHeading: "तुमची भेट नियोजित करा",
    appointmentSideIntro:
      "तुमच्यासाठी योग्य असलेली तारीख व वेळ निवडा. आम्ही आमच्या अधिकृत माध्यमाद्वारे तुमचे अपॉइंटमेंट पुष्टीकृत करू.",
    appointmentSidePoint1: "पसंतीची सल्लामसलतची तारीख व वेळ",
    appointmentSidePoint2: "कोणत्याही अग्रिम पेमेंटची आवश्यकता नाही",
    appointmentSidePoint3: "अधिकृत माध्यमाद्वारे पुष्टीकृत",
    appointmentSideFooter: "देवगिरी हॉस्पिटल · गेवराई (Georai), बीड",
    appointmentPreviewBadge: "पूर्वावलोकन मोड",
    appointmentFormHeading: "अपॉइंटमेंट मागवा",
    appointmentFormIntro:
      "खालील तपशील भरा. सर्व फील्ड्स आवश्यक आहेत. 'व्हॉट्सऍपवर विचारपूस पाठवा' दाबा, तुमची विचारपूस व्हॉट्सऍपमध्ये उघडेल. कृपया तपासून पाठवा.",
    appointmentNameLabel: "रुग्णाचे नाव",
    appointmentWhatsAppSubmitButton: "व्हॉट्सऍपवर विचारपूस पाठवा",
    appointmentWhatsAppNote:
      "तुमची विचारपूसची तपशील व्हॉट्सऍपमध्ये उघडतील. कृपया संदेशची तपासणी करा व पाठवण्यासाठी 'पाठवा' दाबा.",
    appointmentNameHint: "रुग्णाचे पूर्ण नाव जसे ओळखपत्रावर आहे तसेच प्रविष्ट करा.",
    appointmentNamePlaceholder: "उदा. रमेश कुलकर्णी",
    appointmentMobileLabel: "मोबाईल क्रमांक",
    appointmentMobileHint:
      "१० अंकी मोबाईल क्रमांक प्रविष्ट करा.",
    appointmentDateLabel: "पसंतीची तारीख",
    appointmentDateHint: "आजची किंवा त्यानंतरची तारीख निवडा.",
    appointmentTimeLabel: "पसंतीची वेळ",
    appointmentTimeHint: "सल्लामसलत वेळेस्लॉट निवडा.",
    appointmentRequiredNote: "सर्व फील्ड्स आवश्यक आहेत.",
    appointmentSubmitButton: "विचारपूस पाठवा",
    appointmentCheckingButton: "पाठवत आहे…",
    appointmentDemoLabel: "डेमो सूचना",
    appointmentDemoMessage:
      "ही वेबसाइट पूर्वावलोकन आहे. सध्या अपॉइंटमेंट विचारपूस सादर केल्या जात नाहीत. हॉस्पिटलचे अधिकृत संपर्क माध्यम पुष्टीनंतर सक्षम केले जाईल.",
    appointmentSubmittedMessage: "धन्यवाद. तुमची विचारपूस नोंदवली गेली आहे.",
    appointmentErrorNameRequired: "कृपया रुग्णाचे नाव प्रविष्ट करा.",
    appointmentErrorNameInvalid: "कृपया वैध नाव प्रविष्ट करा.",
    appointmentErrorMobileRequired: "कृपया मोबाईल क्रमांक प्रविष्ट करा.",
    appointmentErrorMobileInvalid:
      "कृपया वैध १० अंकी भारतीय मोबाईल क्रमांक प्रविष्ट करा.",
    appointmentErrorDateRequired: "कृपया पसंतीची तारीख निवडा.",
    appointmentErrorDateInvalid: "कृपया वैध तारीख प्रविष्ट करा.",
    appointmentErrorDatePast: "कृपया आजची किंवा त्यानंतरची तारीख निवडा.",
    appointmentErrorTimeRequired: "कृपया पसंतीची वेळ निवडा.",
    appointmentErrorTimeInvalid: "कृपया वैध वेळ प्रविष्ट करा.",

    // ---------- Contact ----------
    contactEyebrow: "संपर्क माहिती",
    contactHeading: "संपर्क साधा",
    contactSupportingDemo:
      "खालील सार्वजनिक नोंदीच्या तपशीलाद्वारे देवगिरी हॉस्पिटलशी संपर्क साधा. संपर्क क्रमांक हॉस्पिटलच्या पुष्टीच्या प्रतीक्षेत आहेत व सध्या कॉल किंवा व्हाट्सअपसाठी सक्रिय नाहीत.",
    contactSupportingApproved:
      "खालील पडताळलेले संपर्क तपशील वापरून देवगिरी हॉस्पिटलशी संपर्क साधा.",
    contactIdentityBadge: "हॉस्पिटल ओळख",
    contactAddressLabel: "पत्ता",
    addressPendingLabel: "हॉस्पिटलच्या पुष्टीच्या प्रतीक्षेत",
    contactNumbersEyebrow: "सार्वजनिक नोंदीची क्रमांक",
    contactNumbersHeading: "संपर्क क्रमांक",
    contactDirectoryListedLabel: "सार्वजनिक नोंद",
    contactApprovedNumberLabel: "मंजूर क्रमांक",
    contactPendingLabel: "पुष्टीच्या प्रतीक्षेत",
    contactDemoLabel: "डेमो सूचना",
    contactDemoNotice:
      "खालील प्राथमिक क्रमांक कॉलसाठी सक्रिय आहे. इतर सार्वजनिक नोंदीचा क्रमांक हॉस्पिटलच्या पुष्टीच्या प्रतीक्षेत आहे, त्यानंतरच तो कॉल किंवा व्हॉट्सअपसाठी वापरला जाईल.",
    contactApprovedEmpty: "सध्या कोणताही मंजूर संपर्क क्रमांक उपलब्ध नाही.",
    contactAppointmentHeading: "अपॉइंटमेंट हवे आहे का?",
    contactAppointmentNote: "विचारपूस फॉर्मद्वारे अपॉइंटमेंट मागवा.",
    contactAppointmentCta: "अपॉइंटमेंट मागवा",

    // ---------- Location ----------
    locationEyebrow: "हॉस्पिटल स्थान",
    locationHeading: "आमचे हॉस्पिटल शोधा",
    locationSupporting:
      "खालील पत्त्यावर देवगिरी हॉस्पिटलला भेट द्या. खऱ्या मॅप पिन व प्रवेशद्वाराची पुष्टी हॉस्पिटलच्या प्रतीक्षेत आहे.",
    locationInfoEyebrow: "हॉस्पिटल माहिती",
    locationAddressLabel: "पत्ता",
    locationAddressNote:
      "पत्ता सार्वजनिक नोंदीत आहे व हॉस्पिटलच्या पुष्टीच्या प्रतीक्षेत आहे.",
    locationMapEyebrow: "मॅप पूर्वावलोकन",
    locationMapHeading: "गूगल मॅप्सवर आमचे हॉस्पिटल शोधा",
    locationMapPendingBadge: "स्थान प्रतीक्षेत",
    locationMapPending: "खऱ्या गूगल मॅप्स स्थानाची पुष्टी हॉस्पिटलच्या प्रतीक्षेत आहे.",
    locationMapPendingDetail:
      "हॉस्पिटलचे अचूक मॅप पिन व प्रवेशद्वार अद्याप पडताळलेले नाहीत. स्थान पुष्टीकृत होईपर्यंत दिशा मिळवा (Get Directions) निष्क्रिय आहे.",
    locationMapTitle: "देवगिरी हॉस्पिटल स्थान",
    locationDirectionsDisabledNote:
      "दिशा मिळवा (Get Directions) हॉस्पिटलद्वारे खऱ्या मॅप स्थानाची पुष्टी केल्यावर सक्षम केले जाईल.",
    locationDirectionsNote:
      "दिशासाठी सार्वजनिक सूचीमधील हॉस्पिटलचा पत्ता वापरला जातो. कृपया हॉस्पिटलशी अचूक प्रवेशद्वाराची पुष्टी करा.",
    getDirections: "दिशा मिळवा",

    // ---------- FAQ ----------
    faqEyebrow: "अवारंकार्य व एकवार विचारले जाणारे प्रश्न",
    faqHeading: "अवारंकार्य व एकवार विचारले जाणारे प्रश्न",
    faqIntro:
      "देवगिरी हॉस्पिटल, त्यांचा स्थान व उपलब्ध विचारपूस प्रक्रियेबद्दल उपयुक्त माहिती खालीलप्रमाणे आहे.",
    faqQ1: "देवगिरी हॉस्पिटल कुठे स्थित आहे?",
    faqA1:
      "देवगिरी हॉस्पिटल सरस्वती कॉलनी नं. १, शिवसेना कार्यालयाजवळ, बीड–जालना रस्ता, गेवराई (Gevrai), बीड, महाराष्ट्र – 431127, भारत येथे स्थित आहे. हा पत्ता सार्वजनिक सूचीमध्ये आहे व हॉस्पिटलकडून थेट पुष्टीच्या प्रतीक्षेत आहे.",
    faqQ2: "वेबसाइटवर कोणता डॉक्टर दर्शविलेला आहे?",
    faqA2:
      "डॉ. चेतन एस. पावार देवगिरी हॉस्पिटलच्या प्रस्तावित वेबसाइट प्रोफाइलमध्ये समाविष्ट असलेले डॉक्टर आहेत. पात्रता, नोंदणी तपशील व प्रॅक्टिस माहिती डॉ. पावार आणि हॉस्पिटलकडून पुष्टी झाल्यावरच प्रकाशित केली जाईल.",
    faqQ3: "हॉस्पिटलशी कोणती वैद्यकीय सेवा संबंधित आहे?",
    faqA3:
      "प्रस्तावित वेबसाइटवर सध्या सार्वजनिक नोंदीच्या श्रेणी दर्शवल्या आहेत जसे की सामान्य आरोग्यसेवा, जनरल सर्जरी व ट्रॉमा केअर. ही तात्पुरती श्रेणी असून वास्तविक सेवा हॉस्पिटल व्यवस्थापनाकडून पुष्टीकृत केली पाहिजे. कोणतीही असत्यापित सेवा किंवा प्रक्रियेचा वादा केला जात नाही.",
    faqQ4: "मला अपॉइंटमेंट कसा मागता येईल?",
    faqA4:
      "वेबसाइटवर अपॉइंटमेंट विचारपूस इंटरफेस उपलब्ध आहे जिथे आपली पसंतीची तारीख व वेळ शेअर केली जाऊ शकते. परंतु सादरीकरण चॅनल सध्या सक्षम केलेले नाही, त्यामुळे ऑनलाइन अपॉइंटमेंट सादर किंवा पुष्टीकृत केला जाऊ शकत नाही.",
    faqQ5: "हॉस्पिटलचे वेळ काय आहे?",
    faqA5:
      "हॉस्पिटलचे अधिकृत संचालन व सल्लामसलत वेळ हॉस्पिटल व्यवस्थापनाकडून पुष्टीच्या प्रतीक्षेत आहे. विरोधित सार्वजनिक नोदीची वेळ प्रकाशित केली जात नाही. सध्याच्या वेळेसाठी कृपया हॉस्पिटलशी थेट संपर्क साधा.",
    faqQ6: "सल्लामसलत फी काय आहे?",
    faqA6:
      "देवगिरी हॉस्पिटलकडून अधिकृत सल्लामसलत फी अद्याप पुष्टीकृत केलेली नाही. तिसऱ्या पक्षाच्या निर्देशिकेत दिसलेली कोणतीही फी येथे प्रकाशित करण्यास मंजूर नाही.",
    faqQ7: "मी हॉस्पिटलशी कसा संपर्क साधू शकतो?",
    faqA7:
      "सार्वजनिक नोदीच्या नोंदींमध्ये देवगिरी हॉस्पिटलचे संपर्क क्रमांक आहेत, परंतु या क्रमांकांना कॉल किंवा व्हाट्सअपसाठी सक्षम करण्यापूर्वी हॉस्पिटलची पुष्टी आवश्यक आहे. हॉस्पिटलकडून त्यांचे अधिकृत संपर्क तपशील पुष्टीकृत झाल्यावर कृपया पुन्हा तपासा.",
    faqQ8: "मी हॉस्पिटल कसे शोधू शकतो?",
    faqA8:
      "देवगिरी हॉस्पिटल सरस्वती कॉलनी नं. १, शिवसेना कार्यालयाजवळ, बीड–जालना रस्ता, गेवराई (Gevrai), बीड, महाराष्ट्र – 431127, भारत या पत्त्यावर सूचीबद्ध आहे. खऱ्या गूगल मॅप पिन व हॉस्पिटल प्रवेशद्वाराची पुष्टी हॉस्पिटलकडून प्रतीक्षेत आहे व पुष्टीपर्यंत वेबसाइटवर दर्शविले जात नाही.",
    faqCallToAction:
      "पुष्टीकृत अपॉइंटमेंट, संपर्क व स्थान तपशीलासाठी, हॉस्पिटलकडून अधिकृत माहिती पुष्टीकृत होईपर्यंत कृपया पुन्हा तपासा.",

    // ---------- Visitor Guidance ----------
    visitorEyebrow: "आपली भेटपूर्वी",
    visitorHeading: "आपली भेटपूर्वी",
    visitorIntro:
      "देवगिरी हॉस्पिटलला भेट देण्यापूर्वी तपासण्यासाठी उपयुक्त माहिती. सर्व तपशील हॉस्पिटल पुष्टीच्या प्रतीक्षेत आहेत.",
    visitorLocationLabel: "हॉस्पिटल स्थान",
    visitorLocation:
      "सरस्वती कॉलनी नं. १, शिवसेना कार्यालयाजवळ, बीड–जालना रस्ता, गेवराई (Gevrai), बीड, महाराष्ट्र – 431127, भारत. हा पत्ता सार्वजनिक सूचीमध्ये आहे व हॉस्पिटलकडून थेट पुष्टीच्या प्रतीक्षेत आहे.",
    visitorDocumentsLabel: "मागील वैद्यकीय कागदपत्रे",
    visitorDocuments:
      "जर उपलब्ध असतील, तर आपले मागील औषधोपचार सल्ला व संबंधित वैद्यकीय अहवाल आणू शकता, जेणेकरून डॉक्टराला तुमचा वैद्यकीय इतिहास समजून घेता येईल. हे एक सामान्य सुझाव आहे, हॉस्पिटलची आवश्यकता नाही.",
    visitorAppointmentLabel: "अपॉइंटमेंट विचारपूस",
    visitorAppointment:
      "ऑनलाइन अपॉइंटमेंट विचारपूस इंटरफेस सध्या डेमो मोडमध्ये आहे व विचारपूस सादर करत नाही. हॉस्पिटलचं अधिकृत संपर्क चॅनल पुष्टीनंतर सक्षम केले जाईल.",
    visitorTimingsLabel: "भेटीच्या वेळ",
    visitorTimings:
      "ऑफिशियल भेट व सल्लामसलत वेळ हॉस्पिटल व्यवस्थापनाकडून थेट पुष्टीकृत केली पाहिजे. भेट नियोजित करण्यापूर्वी सध्याच्या वेळेसाठी हॉस्पिटलशी संपर्क साधा.",
    visitorContactLabel: "संपर्क माहिती",
    visitorContact:
      "सार्वजनिकरित्या नोंदवलेले संपर्क क्रमांक कॉल किंवा व्हाट्सअपसाठी सक्षम करण्यापूर्वी हॉस्पिटलकडून पडताळले जाणे आवश्यक आहे. पडताळलेले संपर्क तपशील हॉस्पिटलकडून पुष्टीकृत झाल्यावर प्रकाशित केले जाईल.",

    // ---------- Need More Information ----------
    needMoreInfoHeading: "अधिक माहितीची आवश्यकता आहे का?",
    needMoreInfoMessage:
      "देवगिरी हॉस्पिटलच्या अधिकृत संपर्क, अपॉइंटमेंट व स्थान तपशील हॉस्पिटल पुष्टीच्या प्रतीक्षेत आहेत. मंजूरी मिळाल्यानंतर पडताळलेली माहिती येथे प्रकाशित केली जाईल.",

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
