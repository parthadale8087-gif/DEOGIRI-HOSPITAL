"use client";

import { Header } from "@/components/layout/Header";
import { Hero } from "@/components/home/Hero";
import { InformationStrip } from "@/components/home/InformationStrip";
import { AboutHospitalSection } from "@/components/about/AboutHospitalSection";
import { DoctorProfileSection } from "@/components/doctor/DoctorProfileSection";
import { MedicalServicesSection } from "@/components/services/MedicalServicesSection";
import { AppointmentEnquirySection } from "@/components/appointment/AppointmentEnquirySection";
import { ContactSection } from "@/components/contact/ContactSection";
import { LocationSection } from "@/components/location/LocationSection";
import { FaqSection } from "@/components/faq/FaqSection";
import { PatientInformationSection } from "@/components/patient-information/PatientInformationSection";
import { Footer } from "@/components/layout/Footer";
import LocalBusinessSchema from "@/components/seo/LocalBusinessSchema";
import { useActiveSection } from "@/lib/useActiveSection";
import { useLanguage } from "@/lib/language";

/**
 * Homepage composition (Stage 4).
 *
 * Rendered sections: Hero, InformationStrip, About Hospital, Doctor Profile,
 * Medical Services, Appointment Enquiry, Contact, Location, FAQ and Patient
 * Information.
 *
 * skip link → LocalBusinessSchema (JSON-LD) → Header (sticky) → main
 *   → Hero (#top content) → InformationStrip → About Hospital (#about)
 *   → Doctor (#doctor) → Medical Services (#services)
 *   → Appointment Enquiry (#appointment) → Contact (#contact)
 *   → Location (#location) → FAQ (#faq) → Patient Information (#patient-information)
 *   → Footer.
 */
export default function HomePage() {
  const { t } = useLanguage();

  const sectionIds = [
    "top",
    "about",
    "doctor",
    "services",
    "appointment",
    "contact",
    "location",
    "faq",
    "patient-information",
  ];

  const activeSection = useActiveSection(sectionIds);

  return (
    <>
      <LocalBusinessSchema />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-primary focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
      >
        {t("skipLink")}
      </a>

      <Header activeSection={activeSection} />

      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
        <Hero />
        <div className="pb-16 sm:pb-20 lg:pb-24">
          <InformationStrip />
        </div>

        <AboutHospitalSection />
        <DoctorProfileSection />
        <MedicalServicesSection />
        <AppointmentEnquirySection />
        <ContactSection />
        <LocationSection />
        <FaqSection />
        <PatientInformationSection />
      </main>

      <Footer />
    </>
  );
}
