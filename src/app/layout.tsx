import type { Metadata, Viewport } from "next";
import { hospital, seo, siteUrl } from "@/lib/site";
import { LanguageProvider } from "@/lib/language";
import { HtmlShell } from "./HtmlShell";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: seo.title,
    template: `%s | ${hospital.name}`,
  },
  description: seo.description,
  applicationName: hospital.name,
  category: "Healthcare",
  authors: [{ name: hospital.name }],
  creator: hospital.name,
  publisher: hospital.name,
  keywords: [...seo.keywords],
  alternates: {
    canonical: "/",
    languages: {
      "en-IN": "/",
      "mr-IN": "/",
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: hospital.name,
    title: seo.title,
    description: seo.description,
    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: seo.ogImageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: seo.title,
    description: seo.description,
    images: [{ url: "/images/og-image.png", alt: seo.ogImageAlt }],
  },
  robots: {
    index: true,
    follow: true,
  },
  formatDetection: {
    telephone: true,
    address: false,
    email: false,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0b2a66",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <LanguageProvider>
      <HtmlShell>{children}</HtmlShell>
    </LanguageProvider>
  );
}
