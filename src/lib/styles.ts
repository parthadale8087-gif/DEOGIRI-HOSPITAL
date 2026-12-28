/**
 * Reusable class tokens for pill-shaped call-to-action links.
 * Keeps the header, hero and mobile-menu buttons visually consistent.
 * Size and tracking are passed per usage so narrow layouts scale gracefully.
 */

export const pillButtonBase =
  "inline-flex items-center justify-center gap-2.5 rounded-full text-center font-sans font-bold uppercase leading-none transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-out motion-safe:hover:-translate-y-0.5";

/** Tawde primary action — deep healthcare blue, used for primary "Call Hospital" actions. */
export const primaryPill =
  "bg-primary text-white shadow-cta-blue hover:bg-primary-strong";

/** Quiet secondary action on light surfaces. */
export const secondaryPill =
  "border border-navy/15 bg-white/85 text-navy hover:border-primary/45 hover:bg-white hover:text-primary";
