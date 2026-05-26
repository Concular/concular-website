const problems = [
  {
    icon: "⚖️",
    title: "Regulation is arriving",
    body: "EU taxonomy, Level(s) framework, and national embodied carbon targets are forcing the sector to document what buildings contain. Companies without material data are already being locked out of green finance.",
  },
  {
    icon: "♻️",
    title: "Value is being destroyed",
    body: "90% of demolition materials end up in landfill or downcycled — not because they have no value, but because nobody knows what they are. Every building demolished without a material passport is a missed opportunity.",
  },
  {
    icon: "📊",
    title: "Data is fragmented",
    body: "EPDs sit in PDFs. BIM models aren't updated. Material specs exist in emails. The circular economy runs on data — and right now, that data doesn't exist in a usable form.",
  },
];

export function ProblemSection() {
  return (
    <section className="py-24 bg-white" id="problem">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 leading-tight">
            Buildings hold trillions in recoverable materials.{" "}
            <span className="text-brand-800">None of it is tracked.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {problems.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl bg-neutral-50 border border-neutral-200 p-8 hover:border-brand-200 hover:shadow-card transition-all"
            >
              <span className="text-3xl mb-4 block" aria-hidden="true">{item.icon}</span>
              <h3 className="text-lg font-semibold text-neutral-900 mb-3">{item.title}</h3>
              <p className="text-base text-neutral-600 leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
