import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Concular — Circular Construction OS",
    template: "%s | Concular — Circular Construction OS",
  },
  description:
    "Concular ist das zentrale Betriebssystem für zirkuläres Bauen und Urban Mining – für Gebäudebesitzer, Bauunternehmen, Hersteller und Berater.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://concular.de"),
  openGraph: {
    type: "website",
    locale: "de_DE",
    siteName: "Concular",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Concular — Circular Construction OS" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
      {process.env.NEXT_PUBLIC_GA_ID && (
        <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />
      )}
    </html>
  );
}
