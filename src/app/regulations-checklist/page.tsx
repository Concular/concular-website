import type { Metadata } from "next";
import { PageLayout } from "@/components/layout/PageLayout";
import { RegulationsChecklistForm } from "./RegulationsChecklistForm";
import { Shield, FileText, CheckCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "EU Taxonomy & Embodied Carbon Checklist | Concular",
  description:
    "Kostenlose Checkliste: Welche EU-Taxonomie- und Embodied-Carbon-Vorschriften betreffen dein Gebäudeportfolio? Jetzt herunterladen.",
  robots: { index: true, follow: true },
};

const benefits = [
  {
    icon: Shield,
    title: "Regulatorische Klarheit",
    body: "EU-Taxonomie, Gebäudeenergierichtlinie und Lieferkettensorgfaltspflichten — kompakt zusammengefasst.",
  },
  {
    icon: FileText,
    title: "DACH-spezifisch",
    body: "Fokussiert auf Deutschland, Österreich und die Schweiz mit länderspezifischen Fristen und Schwellenwerten.",
  },
  {
    icon: CheckCircle,
    title: "Sofort umsetzbar",
    body: "Prüfpunkte, die dein Team noch heute abhaken kann, um Compliance-Risiken zu minimieren.",
  },
];

export default function RegulationsChecklistPage() {
  return (
    <PageLayout>
      {/* Hero */}
      <section className="bg-brand-900 pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-brand-300 mb-4">
            Kostenloser Download
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-6">
            EU Taxonomy &amp; Embodied Carbon{" "}
            <span className="text-brand-300">Regulatory Checklist</span>
            <br />
            for DACH Building Owners
          </h1>
          <p className="text-lg text-neutral-300 max-w-2xl mx-auto">
            Erfahre, welche Vorschriften dein Gebäudeportfolio betreffen — und was du jetzt tun
            musst, um compliant zu bleiben.
          </p>
        </div>
      </section>

      {/* Content + Form */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-neutral-50">
        <div className="mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            {/* Left: benefits */}
            <div>
              <h2 className="text-2xl font-bold text-neutral-900 mb-8">
                Was ist in der Checkliste?
              </h2>
              <ul className="space-y-8">
                {benefits.map(({ icon: Icon, title, body }) => (
                  <li key={title} className="flex gap-4">
                    <div className="shrink-0 w-10 h-10 rounded-lg bg-brand-100 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-brand-800" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-neutral-900 mb-1">{title}</h3>
                      <p className="text-sm text-neutral-600 leading-relaxed">{body}</p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-10 p-4 rounded-lg bg-brand-50 border border-brand-100">
                <p className="text-sm text-brand-800 font-medium">
                  🏗️ Über 200 Asset Manager und Gebäudebesitzer vertrauen Concular für ihr
                  Compliance-Management.
                </p>
              </div>
            </div>

            {/* Right: gated form */}
            <div>
              <RegulationsChecklistForm />
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
