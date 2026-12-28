import { useEffect, useState } from "react";

/**
 * Tracks which section of the page is currently in view using IntersectionObserver.
 *
 * @param sectionIds - Array of section element IDs to track.
 * @returns The ID of the currently active section (the one most visible in the
 * viewport), or null if none is visible.
 *
 * @remarks
 * Uses a threshold of 0.3 (30% visible) and a rootMargin that accounts for a
 * sticky header ("-10% 0% -70% 0%"). The observer is cleaned up on unmount and
 * the hook is safe to use during server-side rendering.
 */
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
      threshold: 0.3,
    };

    const observer = new IntersectionObserver((entries) => {
      // Filter to only the entries we care about and that are intersecting.
      const visibleEntries = entries.filter(
        (entry) => entry.isIntersecting && sectionIds.includes(entry.target.id)
      );

      if (visibleEntries.length === 0) {
        setActiveSection(null);
        return;
      }

      // Pick the entry with the highest intersection ratio (most visible).
      const mostVisible = visibleEntries.reduce(
        (best, current) =>
          current.intersectionRatio > best.intersectionRatio
            ? current
            : best,
        visibleEntries[0]
      );

      setActiveSection(mostVisible.target.id || null);
    }, observerOptions);

    // Observe each section element by its ID.
    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (element) {
        observer.observe(element);
      }
    });

    // Clean up the observer on unmount or when dependencies change.
    return () => {
      observer.disconnect();
    };
  }, [sectionIds]);

  return activeSection;
}

export { useActiveSection };
