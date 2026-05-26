const steps = [
  {
    number: "01",
    title: "Capture",
    body: "Create a digital material inventory of any building — new or existing. Concular's structured data templates and BIM import mean the work takes hours, not weeks.",
  },
  {
    number: "02",
    title: "Certify",
    body: "Link every material to EPD data, calculate embodied carbon, and generate a digital material passport that meets EU taxonomy and Level(s) requirements.",
  },
  {
    number: "03",
    title: "Circulate",
    body: "When a building is renovated or demolished, your material passport becomes a roadmap for recovery. Know what materials are available, where they are, and what can be recovered — before a single wall comes down.",
  },
];

export function HowItWorksSection() {
  return (
    <section className="py-24 bg-brand-50" id="wie-es-funktioniert">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900">
            From material inventory to circular asset in 3 steps
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connector line — desktop only */}
          <div className="hidden md:block absolute top-12 left-1/3 right-1/3 h-0.5 bg-brand-200 -translate-y-1/2" aria-hidden="true" />

          {steps.map((step) => (
            <div key={step.number} className="relative flex flex-col items-center text-center md:items-start md:text-left">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-800 text-white text-xl font-bold mb-6 relative z-10 shadow-lg">
                {step.number}
              </div>
              <h3 className="text-xl font-semibold text-neutral-900 mb-3">{step.title}</h3>
              <p className="text-base text-neutral-600 leading-relaxed">{step.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
