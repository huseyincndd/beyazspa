import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import { SEO, SEO_KEYWORDS } from "@/lib/seo";
import { SITE, SITE_IMAGE } from "@/lib/site-config";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600", "700"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#4b1a89",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: SEO.title,
    template: `%s | ${SEO.titleShort}`,
  },
  description: SEO.description,
  keywords: [...SEO_KEYWORDS],
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  publisher: SITE.name,
  category: "health",
  classification: "Masaj Salonu, Spa, Wellness",
  applicationName: SITE.name,
  referrer: "origin-when-cross-origin",
  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },
  openGraph: {
    type: "website",
    locale: SEO.locale,
    url: SITE.url,
    siteName: SEO.siteName,
    title: SEO.title,
    description: SEO.ogDescription,
    images: [
      {
        url: SITE_IMAGE,
        width: 1200,
        height: 800,
        alt: SEO.imageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SEO.title,
    description: SEO.ogDescription,
    images: [SITE_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: SEO.canonical,
  },
  other: {
    "geo.region": SEO.geo.region,
    "geo.placename": SEO.geo.placename,
    "geo.position": SEO.geo.position,
    ICBM: SEO.geo.icbm,
    "content-language": "tr",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={`${poppins.variable} h-full`}>
      <body className="min-h-full antialiased">{children}</body>
    </html>
  );
}
