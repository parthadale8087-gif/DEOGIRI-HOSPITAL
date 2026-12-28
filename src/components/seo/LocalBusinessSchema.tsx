/**
 * LocalBusiness structured data (JSON-LD) for Tawde Hospital.
 *
 * Only confirmed facts are published. The exact plot / house number is omitted
 * pending written hospital confirmation, and no opening hours, ratings,
 * facilities or medical claims are included.
 */
import { assets, hospital, siteUrl } from "@/lib/site";

export default function LocalBusinessSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Hospital",
    name: hospital.name,
    url: `${siteUrl}/`,
    image: `${siteUrl}${assets.hospitalLogo.src}`,
    logo: `${siteUrl}${assets.hospitalLogo.src}`,
    telephone: hospital.phoneHref.replace("tel:", ""),
    address: {
      "@type": "PostalAddress",
      streetAddress: "Dongargaon Road",
      addressLocality: hospital.locality,
      addressRegion: hospital.state,
      postalCode: hospital.postalCode,
      addressCountry: "IN",
    },
    areaServed: ["Hadgaon", "District Nanded", "Maharashtra"],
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
