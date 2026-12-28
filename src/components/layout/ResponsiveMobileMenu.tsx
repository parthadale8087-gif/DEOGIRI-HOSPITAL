"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { createPortal } from "react-dom";
import { MapPin, Menu, PhoneCall, X } from "lucide-react";
import { assets, hospital } from "@/lib/site";
import { pillButtonBase, primaryPill } from "@/lib/styles";
import { Logo } from "./Logo";
import { Navigation } from "./Navigation";
import { useLanguage } from "@/lib/language";

/** Width (px) from which the desktop navigation takes over — mirrors the `nav` breakpoint. */
const DESKTOP_QUERY = "(min-width: 1200px)";

/**
 * Hamburger trigger + accessible slide-in menu for phones and tablets.
 * Rendered on the client only from the trigger click onwards, so the dialog is
 * never in the DOM (or tab order) while closed.
 */
export function ResponsiveMobileMenu({
  activeSection,
}: {
  activeSection: string | null;
}) {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={t("headerOpenMenu")}
        className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-line bg-white text-navy transition-colors duration-200 hover:border-primary/40 hover:bg-cream hover:text-primary nav:hidden"
      >
        <Menu aria-hidden="true" className="size-5" strokeWidth={2} />
      </button>

      {/* Portalled to <body>: the header's backdrop-filter would otherwise become
          the containing block for this fixed overlay and collapse it to header height. */}
      {open
        ? createPortal(<MobileMenuDialog onClose={close} activeSection={activeSection} />, document.body)
        : null}
    </>
  );
}

function MobileMenuDialog({ onClose, activeSection }: { onClose: () => void; activeSection: string | null }) {
  const { t } = useLanguage();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Scroll lock, initial focus, focus restoration, Escape and viewport changes.
  useEffect(() => {
    const previouslyFocused =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const desktopQuery = window.matchMedia(DESKTOP_QUERY);
    const handleViewportChange = (event: MediaQueryListEvent) => {
      if (event.matches) onClose();
    };
    desktopQuery.addEventListener("change", handleViewportChange);

    return () => {
      document.body.style.overflow = previousOverflow;
      desktopQuery.removeEventListener("change", handleViewportChange);
      previouslyFocused?.focus({ preventScroll: true });
    };
  }, [onClose]);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      event.stopPropagation();
      onClose();
      return;
    }

    if (event.key !== "Tab") return;

    // Keep keyboard focus inside the open dialog.
    const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
    );
    if (!focusable || focusable.length === 0) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  return (
    <div
      className="fixed inset-0 z-[70] nav:hidden"
      onKeyDown={handleKeyDown}
    >
      {/* Backdrop: clicking outside the panel closes the menu. */}
      <button
        type="button"
        tabIndex={-1}
        aria-label={t("headerCloseMenu")}
        onClick={onClose}
        className="absolute inset-0 h-full w-full cursor-default bg-navy/50 backdrop-blur-[3px] motion-safe:animate-fade-in"
      />

      <div
        ref={dialogRef}
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        className="absolute inset-y-0 right-0 flex w-[min(88vw,390px)] flex-col bg-white shadow-[-30px_0_80px_-30px_rgba(11,31,63,0.5)] motion-safe:animate-drawer-in"
      >
        <div className="flex items-center justify-between gap-4 border-b border-line/80 px-6 py-4">
          <Logo
            alt={assets.hospitalLogo.alt}
            className="h-[56px] xs:h-[60px] sm:h-[68px]"
            loading="lazy"
          />
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={t("headerCloseMenu")}
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-line text-navy transition-colors duration-200 hover:border-primary/40 hover:bg-cream hover:text-primary"
          >
            <X aria-hidden="true" className="size-5" strokeWidth={2} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto overscroll-contain px-6 py-4">
          <Navigation variant="mobile" onNavigate={onClose} activeSection={activeSection} />

          <div className="mt-6 rounded-[24px] bg-cream p-5 ring-1 ring-line">
            <p className="text-[10px] font-bold uppercase leading-none tracking-[0.17em] text-accent">
              {t("contactHospitalCardLabel")}
            </p>
            <a
              href={hospital.phoneHref}
              onClick={onClose}
              className="mt-2.5 inline-flex min-h-11 items-center gap-2.5 font-display text-[24px] font-semibold leading-none tracking-[-0.01em] text-navy transition-colors duration-200 hover:text-primary"
            >
              <PhoneCall
                aria-hidden="true"
                className="size-[19px] shrink-0 text-primary"
                strokeWidth={2}
              />
              <span>{hospital.phoneDisplay}</span>
            </a>
            <p className="mt-2 text-[12px] leading-relaxed text-muted">
              {t("publicContactNumberCaption")}
            </p>

            <a
              href={hospital.phoneHref}
              onClick={onClose}
              className={`${pillButtonBase} ${primaryPill} mt-4 min-h-[50px] w-full px-5 py-3.5 text-[11.5px] tracking-[0.1em]`}
            >
              <PhoneCall
                aria-hidden="true"
                className="size-[16px] shrink-0"
                strokeWidth={2}
              />
              <span>{t("callHospital")}</span>
            </a>
          </div>

          <div className="mt-6 space-y-3 border-t border-line/80 pt-5 text-[13px] leading-relaxed">
            <p className="flex items-start gap-2.5 text-muted">
              <MapPin
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0 text-primary"
                strokeWidth={1.9}
              />
              <span>{hospital.addressLines.join(" ")}</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
