"use client";

import { useEffect, useState } from "react";
import { hospital } from "@/lib/site";
import { Logo } from "./Logo";
import { Navigation } from "./Navigation";
import { ResponsiveMobileMenu } from "./ResponsiveMobileMenu";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { HeaderAppointmentButton } from "./HeaderAppointmentButton";

/**
 * Sticky white header: logo (left), primary navigation (centre, all seven
 * items), appointment enquiry button and language switcher (right).
 * A soft shadow appears once the page is scrolled.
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
      className={`sticky top-0 z-50 border-b bg-white/92 backdrop-blur-md transition-[box-shadow,border-color] duration-300 ${
        scrolled === true
          ? "border-line shadow-header"
          : scrolled === false
          ? "border-line/70"
          : "border-line"
      }`}
    >
      <div className="site-container flex h-[68px] items-center nav:h-[92px] xs:h-[72px] sm:h-[80px] xl:h-[96px]">
        <a
          href="#top"
          aria-label={`${hospital.name} — home`}
          className="shrink-0 rounded-xl"
        >
          <Logo
            alt=""
            className="h-[56px] xs:h-[60px] sm:h-[68px] nav:h-[92px] xl:h-[96px]"
          />
        </a>

        {/* Centre: all seven navigation items in one horizontal row. */}
        <Navigation
          variant="desktop"
          className="hidden min-w-0 flex-1 justify-center nav:flex"
          activeSection={activeSection}
        />

        {/* Right side: appointment button then language selector. */}
        <div className="ml-auto flex shrink-0 items-center gap-2 sm:gap-4 nav:gap-5">
          <HeaderAppointmentButton />
          <LanguageSwitcher />
          <ResponsiveMobileMenu activeSection={activeSection} />
        </div>
      </div>
    </header>
  );
}
