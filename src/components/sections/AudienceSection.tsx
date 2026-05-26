"use client";

import { useState } from "react";
import Link from "next/link";

const audiences = [
  {
    id: "asset",
    label: "Gebäudebesitzer & Asset Manager",
    headline: "Know what's in your portfolio — before the regulator asks.",
    body: "Concular creates digital material passports that protect asset value, satisfy EU taxonomy reporting, and make green refinancing possible.",
    points: ["EU taxonomy-ready documentation", "SFDR disclosure support", "Material passport for each asset", "Green financing evidence"],
  },
  {
    id: "construction",
    label: "Bau- & Rückbauunternehmen",
    headline: "Stop leaving value in the rubble.",
    body: "Concular documents building materials before demolition so you know what can be recovered, resold, or reused — and proves it to your clients.",
    points: ["Pre-demolition material audit", "Recovery value assessment", "Client reporting & documentation", "Circular compliance proof"],
  },
  {
    id: "architects",
    label: "Architekturbüros & Ingenieurbüros",
    headline: "Specify once. Track forever.",
    body: "Concular connects your material choices to EPD data and embodied carbon calculations — integrated with your BIM workflow.",
    points: ["BIM import (Revit, IFC)", "EPD data linkage", "LCA calculations per EN 15978", "Embodied carbon reporting"],
  },
  {
    id: "consultants",
    label: "Beratung",
    headline: "Advise with evidence.",
    body: "Concular's platform gives your clients the material intelligence they need to make circular economy commitments they can actually keep.",
    points: ["Client-ready material reports", "Regulatory gap analysis", "Benchmarking across portfolio", "Audit-ready export"],
  },
  {
    id: "manufacturers",
    label: "Hersteller",
    headline: "Your products deserve a digital identity.",
    body: "Concular connects your EPDs and circularity credentials directly to specifiers who are already looking for verified sustainable materials.",
    points: ["EPD profile integration", "Marketplace visibility", "Circular credential documentation", "Specifier access"],
  },
];

export function AudienceSection() {
  const [activeId, setActiveId] = useState(audiences[0].id);
  const active = audiences.find((a) => a.id === activeId) ?? audiences[0];

  return (
    <section className="py-24 bg-neutral-50" id="loesungen">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900">Built for every role in the building lifecycle</h2>
        </div>

        {/* Tab bar */}
        <div className="flex flex-wrap gap-2 justify-center mb-10" role="tablist" aria-label="Zielgruppen">
          {audiences.map((a) => (
            <button
              key={a.id}
              role="tab"
              aria-selected={a.id === activeId}
              aria-controls={`panel-${a.id}`}
              onClick={() => setActiveId(a.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                a.id === activeId
                  ? "bg-brand-800 text-white"
                  : "bg-white text-neutral-700 border border-neutral-200 hover:border-brand-300 hover:text-brand-800"
              }`}
            >
              {a.label}
            </button>
          ))}
        </div>

        {/* Panel */}
        <div
          id={`panel-${active.id}`}
          role="tabpanel"
          className="bg-white rounded-2xl border border-neutral-200 shadow-card p-8 md:p-12"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            <div>
              <h3 className="text-2xl font-bold text-neutral-900 mb-4">{active.headline}</h3>
              <p className="text-base text-neutral-600 leading-relaxed mb-6">{active.body}</p>
              <Link
                href="/#kontakt"
                className="inline-flex items-center justify-center bg-brand-800 text-white hover:bg-brand-700 px-6 py-3 text-sm font-semibold rounded-lg transition-colors"
              >
                Demo buchen
              </Link>
            </div>
            <ul className="space-y-3">
              {active.points.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span className="flex-shrink-0 mt-0.5 w-5 h-5 rounded-full bg-brand-100 flex items-center justify-center">
                    <svg className="w-3 h-3 text-brand-700" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </span>
                  <span className="text-sm text-neutral-700">{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
