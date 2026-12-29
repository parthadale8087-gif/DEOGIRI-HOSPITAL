import type { MetadataRoute } from "next";
import { indexationEnabled, siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!indexationEnabled) {
    // Do not advertise URLs while the site is in demo/noindex mode.
    return [];
  }

  return [
    {
      url: `${siteUrl}/`,
      lastModified: new Date("2026-12-29"),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
