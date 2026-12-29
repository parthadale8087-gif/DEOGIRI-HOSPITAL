import { useEffect, useState } from "react";

/**
 * Tracks which section of the page is currently in view using IntersectionObserver.
 *
 * @param sectionIds - Array of section element IDs to track.
 * @returns The ID of the currently active section (the one most visible in the
 * viewport), or null if none is visible.
 *
 * @remarks
 * Observes a narrow band below the sticky header using the established
 * rootMargin "-10% 0% -70% 0%". A zero threshold is used because these tall
 * page sections can never reach a 30% intersection ratio inside that band.
 * Whenever a section enters or leaves the band, each section's current
 * geometry is compared against the same band and the most visible section is
 * returned. The observer is cleaned up on unmount and the hook is safe to use
 * during server-side rendering.
 */
const ROOT_MARGIN_TOP_RATIO = 0.1;
const ROOT_MARGIN_BOTTOM_RATIO = 0.7;

function useActiveSection(sectionIds: string[]): string | null {
  const [activeSection, setActiveSection] = useState<string | null>(null);

  useEffect(() => {
    // Guard against server-side rendering where `window` is not defined.
    if (typeof window === "undefined") {
      return;
    }

    const observerOptions: IntersectionObserverInit = {
      root: null,
      rootMargin: "-10% 0% -70% 0%",
      threshold: 0,
    };

    const updateActiveSection = () => {
      const viewportHeight = window.innerHeight;
      const bandTop = viewportHeight * ROOT_MARGIN_TOP_RATIO;
      const bandBottom =
        viewportHeight * (1 - ROOT_MARGIN_BOTTOM_RATIO);

      let activeId: string | null = null;
      let highestRatio = 0;

      for (const id of sectionIds) {
        if (id === "top") continue;

        const element = document.getElementById(id);
        if (!element) continue;

        const rect = element.getBoundingClientRect();
        if (rect.height <= 0) continue;

        const visibleHeight = Math.max(
          0,
          Math.min(rect.bottom, bandBottom) - Math.max(rect.top, bandTop),
        );
        const ratio = visibleHeight / rect.height;

        if (ratio > highestRatio) {
          highestRatio = ratio;
          activeId = id;
        }
      }

      setActiveSection(activeId);
    };

    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => sectionIds.includes(entry.target.id))) {
        updateActiveSection();
      }
    }, observerOptions);

    // Observe each section element by its ID.
    sectionIds.forEach((id) => {
      if (id === "top") return;
      const element = document.getElementById(id);
      if (element) {
        observer.observe(element);
      }
    });

    // Resolve the initial state once observation has started.
    updateActiveSection();

    // Clean up the observer on unmount or when dependencies change.
    return () => {
      observer.disconnect();
    };
  }, [sectionIds]);

  return activeSection;
}

export { useActiveSection };
