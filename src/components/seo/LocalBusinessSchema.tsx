/**
 * Hospital structured data (JSON-LD) for Deogiri Hospital.
 *
 * Only factual, publicly listed details are published. No unverified telephone
 * number, map pin, opening hours, ratings, facilities, services or medical
 * claims are included.
 */
import { assets, hospital, siteUrl } from "@/lib/site";

export default function LocalBusinessSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Hospital",
    name: hospital.fullName,
    alternateName: hospital.name,
    description:
      "Deogiri Hospital, General & Surgical Trauma, is located in Georai (Gevrai), Beed district, Maharashtra.",
    url: `${siteUrl}/`,
    image: `${siteUrl}${assets.hospitalLogo.src}`,
    logo: `${siteUrl}${assets.hospitalLogo.src}`,
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "Saraswati Colony No. 1, Near Shiv Sena Office, Beed–Jalna Road",
      addressLocality: hospital.locality,
      addressRegion: hospital.state,
      postalCode: hospital.postalCode,
      addressCountry: "IN",
    },
    areaServed: ["Georai (Gevrai)", "Beed District", "Maharashtra"],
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
