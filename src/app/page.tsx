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
  title: "Concular — Circular Construction OS | Digitale Materialpässe & Kreislaufwirtschaft",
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

export default function HomePage() {
  return (
    <PageLayout>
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
