import type { Metadata } from "next";
import { PageLayout } from "@/components/layout/PageLayout";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProblemSection } from "@/components/sections/ProblemSection";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { RegulatoryUrgencySection } from "@/components/sections/RegulatoryUrgencySection";
import { MidPageCTA } from "@/components/sections/MidPageCTA";
import { FeaturesSection } from "@/components/sections/FeaturesSection";
import { AudienceSection } from "@/components/sections/AudienceSection";
import { LeadCaptureSection } from "@/components/sections/LeadCaptureSection";
import { SocialProofSection } from "@/components/sections/SocialProofSection";

export const metadata: Metadata = {
  title: { absolute: "Concular — Circular Construction OS" },
  description:
    "Concular ist das Betriebssystem für zirkuläres Bauen. Digitale Materialpässe, EPD-Integration, Embodied Carbon Tracking und EU-Taxonomy-Compliance für Gebäudebesitzer, Bauunternehmen und Berater.",
  openGraph: {
    title: "Concular — Every building is a material bank",
    description:
      "Turn any building into a documented material bank — traceable, recoverable, and regulation-ready.",
    url: "https://concular.de",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Concular — Circular Construction OS" }],
  },
  alternates: {
    canonical: "https://concular.de",
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Concular",
  url: "https://concular.de",
  logo: "https://concular.de/og-image.png",
  description:
    "Concular ist das zentrale Betriebssystem für zirkuläres Bauen und Urban Mining.",
  sameAs: ["https://www.linkedin.com/company/concular"],
};

const softwareJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Concular",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  description:
    "Digitale Materialpässe, EPD-Integration, Embodied Carbon Tracking und EU-Taxonomy-Compliance für die Baubranche.",
  url: "https://concular.de",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "EUR",
    description: "Demo auf Anfrage",
  },
};

export default function HomePage() {
  return (
    <PageLayout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareJsonLd) }}
      />
      <HeroSection />
      <ProblemSection />
      <HowItWorksSection />
      <RegulatoryUrgencySection />
      <MidPageCTA />
      <FeaturesSection />
      <AudienceSection />
      <LeadCaptureSection />
      <SocialProofSection />
    </PageLayout>
  );
}
