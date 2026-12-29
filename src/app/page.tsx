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
import { BeforeYourVisitSection } from "@/components/visitor-guidance/BeforeYourVisitSection";
import { Footer } from "@/components/layout/Footer";
import LocalBusinessSchema from "@/components/seo/LocalBusinessSchema";
import { useActiveSection } from "@/lib/useActiveSection";
import { useLanguage } from "@/lib/language";

const SECTION_IDS: string[] = [
  "top",
  "about",
  "doctor",
  "services",
  "appointment",
  "contact",
  "location",
  "faq",
  "visitor-guidance",
];

/**
 * Deogiri Hospital homepage composition (Prompt 5).
 *
 * Active sections: Hero (with authentic doctor photo), floating factual
 * InformationStrip, About Hospital, Doctor Profile (text-only, no photo),
 * Medical Services (with demo verification notices), Appointment Enquiry
 * (#appointment), Contact Information (#contact), Hospital Location (#location),
 * Frequently Asked Questions (#faq) and Before Your Visit (#visitor-guidance).
 * Footer renders quick links from primaryNavigation.
 *
 * Unfinished legacy sections (Patient Information, Diabetes Care) remain as
 * reusable components in the repository but are not rendered or linked on this
 * page.
 *
 * skip link → LocalBusinessSchema (JSON-LD) → Header (sticky)
 *   → main → Hero (#top content) → InformationStrip
 *   → About Hospital (#about) → Doctor Profile (#doctor)
 *   → Medical Services (#services) → Appointment Enquiry (#appointment)
 *   → Contact Information (#contact) → Hospital Location (#location)
 *   → Frequently Asked Questions (#faq) → Before Your Visit (#visitor-guidance)
 *   → Footer.
 */
export default function HomePage() {
  const { t } = useLanguage();
  const activeSection = useActiveSection(SECTION_IDS);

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
        <BeforeYourVisitSection />
      </main>

      <Footer />
    </>
  );
}
