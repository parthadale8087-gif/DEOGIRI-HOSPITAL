import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { assets, hospital, indexationEnabled, seo, siteUrl } from "@/lib/site";
import { Fraunces, Manrope } from "next/font/google";
import { LanguageProvider } from "@/lib/language";
import { HtmlShell } from "./HtmlShell";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal"],
  variable: "--font-fraunces",
  display: "swap",
  fallback: ["Fraunces", "Iowan Old Style", "Palatino Linotype", "Georgia", "serif"],
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
  fallback: [
    "Manrope",
    "ui-sans-serif",
    "system-ui",
    "-apple-system",
    "Segoe UI",
    "sans-serif",
  ],
});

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
    index: indexationEnabled,
    follow: indexationEnabled,
  },
  formatDetection: {
    telephone: false,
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
  themeColor: "#12345A",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" className={`${fraunces.variable} ${manrope.variable}`}>
      <body className="flex min-h-screen flex-col bg-white font-sans text-ink antialiased">
        <LanguageProvider>
          <HtmlShell>{children}</HtmlShell>
        </LanguageProvider>
      </body>
    </html>
  );
}