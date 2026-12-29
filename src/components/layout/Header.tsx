"use client";

import { useEffect, useState } from "react";
import { hospital } from "@/lib/site";
import { Logo } from "./Logo";
import { Navigation } from "./Navigation";
import { ResponsiveMobileMenu } from "./ResponsiveMobileMenu";
import { LanguageSwitcher } from "./LanguageSwitcher";

/**
 * Sticky white header: proposed Deogiri logo (left), active navigation
 * (centre), language switcher and mobile menu trigger (right). No appointment,
 * phone or WhatsApp action is active while contact verification is pending.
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
      <div className="site-container flex h-[68px] items-center nav:h-[88px] xs:h-[72px] sm:h-[80px] xl:h-[92px]">
        <a
          href="#top"
          aria-label={`${hospital.name} — home`}
          className="shrink-0 rounded-xl"
        >
          <Logo
            alt=""
            className="h-[54px] xs:h-[58px] sm:h-[64px] nav:h-[76px] xl:h-[82px]"
          />
        </a>

        <Navigation
          variant="desktop"
          className="hidden min-w-0 flex-1 justify-center nav:flex"
          activeSection={activeSection}
        />

        <div className="ml-auto flex shrink-0 items-center gap-2 sm:gap-4 nav:gap-5">
          <LanguageSwitcher />
          <ResponsiveMobileMenu activeSection={activeSection} />
        </div>
      </div>
    </header>
  );
}
