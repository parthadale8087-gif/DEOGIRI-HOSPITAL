"use client";

import { useEffect, useState } from "react";
import { hospital } from "@/lib/site";
import { Logo } from "./Logo";
import { Navigation } from "./Navigation";
import { ResponsiveMobileMenu } from "./ResponsiveMobileMenu";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { AppointmentEnquiryButton } from "./AppointmentEnquiryButton";

/**
 * Sticky white header — Deogiri Hospital branding.
 *
 * Desktop layout: logo (left) | main navigation (centre) | Appointment
 * Enquiry action button | language selector (far right).
 *
 * Get Directions is NOT in the header — it lives inside the Location section.
 * The FAQ item is excluded from the primary header navigation; it remains
 * reachable through the website footer. On mobile, a hamburger drawer exposes
 * the navigation plus the Appointment Enquiry button.
 */
export function Header({
  activeSection,
}: {
  activeSection: string | null;
}) {
  const [scrolled, setScrolled] = useState<boolean | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      id="top"
      className={`sticky top-0 z-50 border-b bg-white/95 backdrop-blur-md transition-[box-shadow,border-color] duration-300 ${
        scrolled === true
          ? "border-line shadow-header"
          : scrolled === false
          ? "border-line/70"
          : "border-line"
      }`}
    >
      <div className="site-container flex h-[70px] items-center nav:h-[92px] xs:h-[76px] sm:h-[82px] xl:h-[96px] max-w-full overflow-hidden">
        {/* Left — hospital logo linking to the homepage */}
        <a
          href="#top"
          aria-label={`${hospital.name} — home`}
          className="shrink-0 rounded-xl"
        >
          <Logo
            alt=""
            className="h-[28px] sm:h-[58px] nav:h-[76px] xl:h-[82px]"
          />
        </a>

        {/* Centre — main navigation (FAQ excluded; available in the footer) */}
        <Navigation
          variant="desktop"
          className="hidden min-w-0 flex-1 justify-center nav:flex"
          exclude={["FAQ"]}
          activeSection={activeSection}
        />

        {/* Right — Appointment Enquiry button then language selector */}
        <div className="ml-auto flex shrink-0 items-center gap-0.5 sm:gap-1 sm:gap-3 nav:gap-6 max-w-full overflow-hidden">
          <AppointmentEnquiryButton
            size="sm"
            className="min-h-[38px] px-1 text-[7px] sm:text-[10.5px] font-semibold leading-none whitespace-normal"
          />
          <LanguageSwitcher />
          <ResponsiveMobileMenu
            activeSection={activeSection}
            exclude={["FAQ"]}
          />
        </div>
      </div>
    </header>
  );
}
