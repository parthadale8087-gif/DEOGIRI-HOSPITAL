import type { Metadata, Viewport } from "next";
import { assets, hospital, seo, siteUrl } from "@/lib/site";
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
        url: assets.hospitalLogo.src,
        width: assets.hospitalLogo.width,
        height: assets.hospitalLogo.height,
        alt: assets.hospitalLogo.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: seo.title,
    description: seo.description,
    images: [{ url: assets.hospitalLogo.src, alt: assets.hospitalLogo.alt }],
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
  icons: [
    {
      url: "/icon.png",
      sizes: "128x128",
      type: "image/png",
    },
    {
      url: "/apple-icon.png",
      sizes: "180x180",
      type: "image/png",
      rel: "apple-touch-icon",
    },
  ],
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
