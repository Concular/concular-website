const features = [
  {
    title: "Digital Material Passport",
    description: "Documented and shareable record of every component — stored, searchable, accessible.",
    icon: "📋",
  },
  {
    title: "EPD Integration",
    description: "Links to verified environmental product declarations from verified EPD databases.",
    icon: "🔗",
  },
  {
    title: "Embodied Carbon Calculator",
    description: "LCA calculations aligned to EN 15978 and Level(s) framework.",
    icon: "📉",
  },
  {
    title: "BIM Connectivity",
    description: "Import from Revit, IFC, and other BIM formats — no double entry.",
    icon: "🏗️",
  },
  {
    title: "Deconstruction Planning",
    description: "Prioritise material recovery before demolition begins.",
    icon: "🔄",
  },
  {
    title: "Reporting & Export",
    description: "EU taxonomy-ready reports, investor disclosures, and third-party audit exports.",
    icon: "📊",
  },
  {
    title: "Material Marketplace",
    description: "List and discover reusable materials from trusted sources in the Concular network.",
    icon: "🏪",
  },
];

export function FeaturesSection() {
  return (
    <section className="py-24 bg-white" id="plattform">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900">
            One OS. Every stage of the building lifecycle.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-2xl border border-neutral-200 bg-neutral-50 p-6 hover:border-brand-300 hover:bg-brand-50 hover:shadow-card transition-all"
            >
              <span className="text-2xl mb-3 block" aria-hidden="true">{feature.icon}</span>
              <h3 className="text-base font-semibold text-neutral-900 mb-2">{feature.title}</h3>
              <p className="text-sm text-neutral-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
