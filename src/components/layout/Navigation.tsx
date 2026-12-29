"use client";

import { primaryNavigation, type NavItem } from "@/lib/site";
import { useLanguage } from "@/lib/language";

type NavigationProps = {
  variant?: "desktop" | "mobile";
  /** Called after a live navigation link is activated (used to close the mobile menu). */
  onNavigate?: () => void;
  className?: string;
  /** Labels to exclude from rendering (e.g. Location when shown elsewhere). */
  exclude?: readonly string[];
  /** The ID of the currently active section, used to highlight the nav item. */
  activeSection: string | null;
};

const desktopItemBase =
  "relative inline-flex items-center whitespace-nowrap py-2 font-sans text-[11.5px] font-bold uppercase leading-none tracking-[0.11em] transition-colors duration-200 after:absolute after:bottom-0 after:left-1/2 after:h-[2px] after:-translate-x-1/2 after:rounded-full after:bg-accent after:transition-[width] after:duration-300 after:content-[''] xl:text-[11.5px] xl:tracking-[0.115em]";

/**
 * Maps the observer's section ID ("about", "doctor", …) to a nav item's href.
 * Home ("#top") stays highlighted while the hero area above the first observed
 * content section is in view (activeSection is null there).
 */
function isCurrentItem(item: NavItem, activeSection: string | null): boolean {
  if (!item.href) return false;
  if (item.href === "#top") return activeSection === null || activeSection === "top";
  return activeSection === item.href.replace(/^#/, "");
}

function desktopItemClasses(item: NavItem, activeSection: string | null): string {
  const isCurrent = isCurrentItem(item, activeSection);

  if (!item.href) {
    // Section reserved for a future stage: visible for the layout, but not a broken link.
    return `${desktopItemBase} cursor-default text-navy/70 after:hidden`;
  }

  return isCurrent
    ? `${desktopItemBase} text-primary after:w-6`
    : `${desktopItemBase} text-navy/80 after:w-0 hover:text-primary hover:after:w-6`;
}

const mobileItemBase =
  "flex w-full items-center justify-between gap-3 py-[17px] text-left font-sans text-[15px] font-semibold uppercase leading-none tracking-[0.13em] transition-colors duration-200";

function mobileItemClasses(item: NavItem, activeSection: string | null): string {
  const isCurrent = isCurrentItem(item, activeSection);

  if (!item.href) return `${mobileItemBase} cursor-default text-navy/60`;

  return isCurrent
    ? `${mobileItemBase} text-primary`
    : `${mobileItemBase} text-navy hover:text-primary`;
}

/**
 * Primary navigation shared by the desktop header and the mobile drawer.
 *
 * Only implemented and factually safe sections are linked in
 * `primaryNavigation` (Home, About Hospital, Doctor and Medical Services).
 * Items without an `href` render as disabled placeholders instead of dead
 * links.
 */
export function Navigation({
  variant = "desktop",
  onNavigate,
  className,
  exclude,
  activeSection,
}: NavigationProps) {
  const { t } = useLanguage();
  const isMobile = variant === "mobile";
  const excluded = new Set(exclude ?? []);

  return (
    <nav aria-label="Primary" className={className}>
      <ul
        className={
          isMobile
            ? "flex flex-col"
            : "flex items-center gap-x-5 xl:gap-x-7 2xl:gap-x-8"
        }
      >
        {primaryNavigation
          .filter((item) => !excluded.has(item.label))
          .map((item) => (
          <li
            key={item.label}
            className={
              isMobile
                ? "border-b border-line/80 last:border-b-0"
                : "flex items-center"
            }
          >
            {item.href ? (
              <a
                href={item.href}
                aria-current={isCurrentItem(item, activeSection) ? "page" : undefined}
                onClick={onNavigate}
                className={
                  isMobile
                    ? mobileItemClasses(item, activeSection)
                    : desktopItemClasses(item, activeSection)
                }
              >
                <span>{t(`nav${item.label.replace(/\s+/g, '')}`)}</span>
                {isMobile && isCurrentItem(item, activeSection) ? (
                  <span
                    aria-hidden="true"
                    className="size-1.5 rounded-full bg-accent"
                  />
                ) : null}
              </a>
            ) : (
              <button
                type="button"
                disabled
                title={t("navComingSoon")}
                data-planned-href={item.plannedHref}
                aria-label={`${t(`nav${item.label.replace(/\s+/g, '')}`)} (${t("navComingSoon")})`}
                className={
                  isMobile
                    ? mobileItemClasses(item, activeSection)
                    : desktopItemClasses(item, activeSection)
                }
              >
                <span>{t(`nav${item.label.replace(/\s+/g, '')}`)}</span>
                {isMobile ? (
                  <span
                    aria-hidden="true"
                    className="rounded-full bg-cream px-2.5 py-1.5 text-[9px] font-bold leading-none tracking-[0.14em] text-muted ring-1 ring-line"
                  >
                    {t("navSoon")}
                  </span>
                ) : null}
              </button>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
