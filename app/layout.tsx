import type { Metadata, Viewport } from "next";
import "@fontsource/archivo/500.css";
import "@fontsource/archivo/700.css";
import "@fontsource/archivo/800.css";
import "@fontsource/archivo/900.css";
import "@fontsource/archivo-black/400.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "./globals.css";

const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.wavelength-electrical.co.uk";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: "Solar Panels, Batteries & EV Chargers in Sussex | Wavelength Electrical", template: "%s | Wavelength Electrical" },
  description:
    "MCS certified solar panels, home batteries, EV chargers and heat pumps across Sussex, designed and fitted by our own in-house engineers from Lancing. Free survey and itemised quote.",
  applicationName: "Wavelength Electrical",
  authors: [{ name: "Wavelength Electrical" }],
  creator: "Wavelength Electrical",
  publisher: "Wavelength Electrical",
  formatDetection: { telephone: true, address: true, email: true },
  openGraph: { type: "website", locale: "en_GB", siteName: "Wavelength Electrical" },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
    ? { verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION, other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION } : undefined } }
    : {}),
};

export const viewport: Viewport = { themeColor: "#0032A1", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <body>{children}</body>
    </html>
  );
}
