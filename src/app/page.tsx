"use client";

import { Header } from "@/components/layout/Header";
import { Hero } from "@/components/home/Hero";
import { InformationStrip } from "@/components/home/InformationStrip";
import { AboutHospitalSection } from "@/components/about/AboutHospitalSection";
import { DoctorProfileSection } from "@/components/doctor/DoctorProfileSection";
import { DiabetesCareSection } from "@/components/diabetes-care/DiabetesCareSection";
import { MedicalServicesSection } from "@/components/services/MedicalServicesSection";
import { ContactSection } from "@/components/contact/ContactSection";
import { LocationSection } from "@/components/location/LocationSection";
import { Footer } from "@/components/layout/Footer";
import LocalBusinessSchema from "@/components/seo/LocalBusinessSchema";
import { useLanguage } from "@/lib/language";

/**
 * Homepage composition.
 *
 * skip link → LocalBusinessSchema (JSON-LD) → Header (sticky) → main
 *   → Hero (#top content) → InformationStrip → About Hospital (#about)
 *   → Doctor (#doctor) → Diabetes Care (#diabetes-care) → Medical Services
 *   (#services) → Contact (#contact) → Location (#location) → Footer.
 *
 * Section order matches the primary navigation: Home → About Hospital →
 * Doctor → Diabetes Care → Services → Contact → Location. Location is the
 * last main content section and the Footer sits at the absolute bottom.
 */
export default function HomePage() {
  const { t } = useLanguage();

  return (
    <>
      <LocalBusinessSchema />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-primary focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
      >
        {t("skipLink")}
      </a>

      <Header />

      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
        <Hero />
        <div className="pb-16 sm:pb-20 lg:pb-24">
          <InformationStrip />
        </div>

        <AboutHospitalSection />
        <DoctorProfileSection />

        <DiabetesCareSection />
        <MedicalServicesSection />
        <ContactSection />
        <LocationSection />
      </main>

      <Footer />
    </>
  );
}
