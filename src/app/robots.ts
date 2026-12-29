import type { MetadataRoute } from "next";
import { indexationEnabled, siteUrl } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  if (!indexationEnabled) {
    // Demo/noindex mode until a dedicated Deogiri domain and launch approval exist.
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
    };
  }

  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
