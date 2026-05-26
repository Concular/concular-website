import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { PageLayout } from "@/components/layout/PageLayout";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Concular – Plattform für zirkuläres Bauen",
  description:
    "Concular ist das zentrale Betriebssystem für zirkuläres Bauen und Urban Mining – für Gebäudebesitzer, Bauunternehmen, Hersteller und Berater.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://concular.de"),
  openGraph: {
    type: "website",
    locale: "de_DE",
    siteName: "Concular",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" className={`${inter.variable} h-full antialiased`}>
      <head>
        {/* GA4 placeholder – replace MEASUREMENT_ID before production */}
        {process.env.NEXT_PUBLIC_GA_ID && (
          <>
            <script
              async
              src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
            />
            <script
              dangerouslySetInnerHTML={{
                __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${process.env.NEXT_PUBLIC_GA_ID}');`,
              }}
            />
          </>
        )}
      </head>
      <body className="min-h-full flex flex-col">
          <PageLayout>{children}</PageLayout>
        </body>
    </html>
  );
}
