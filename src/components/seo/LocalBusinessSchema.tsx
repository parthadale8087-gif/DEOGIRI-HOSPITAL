/**
 * LocalBusiness structured data (JSON-LD) for Mane Hospital & Diabetes Care
 * Unit.
 *
 * Only confirmed facts are published. The exact plot / house number is omitted
 * pending written hospital confirmation, and no opening hours, ratings,
 * facilities or medical claims are included.
 */
import { hospital, siteUrl } from "@/lib/site";

export default function LocalBusinessSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Hospital",
    name: hospital.name,
    url: `${siteUrl}/`,
    image: `${siteUrl}/images/og-image.png`,
    logo: `${siteUrl}/images/mane-logo-display.png`,
    telephone: "+919403040106",
    address: {
      "@type": "PostalAddress",
      addressLocality: hospital.locality,
      addressRegion: hospital.state,
      postalCode: hospital.postalCode,
      addressCountry: "IN",
    },
    areaServed: ["Gevrai", "District Beed", "Maharashtra"],
  } as const;

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
      }}
    />
  );
}
