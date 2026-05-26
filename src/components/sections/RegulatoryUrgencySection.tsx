import Link from "next/link";

export function RegulatoryUrgencySection() {
  return (
    <section className="py-24 bg-brand-900 text-white" id="compliance">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            The compliance clock is ticking.
          </h2>
          <p className="text-lg text-brand-200 leading-relaxed mb-8">
            The EU taxonomy already requires embodied carbon disclosure for sustainable finance
            classification. Level(s) benchmarks are becoming mandatory in public procurement
            across member states. National legislation is following fast.
          </p>
          <p className="text-lg text-brand-200 leading-relaxed mb-10">
            Construction companies that build material intelligence now will have a measurable
            edge over competitors who scramble at the deadline. Concular maps your compliance
            exposure — and closes it.
          </p>
          <Link
            href="/#kontakt"
            className="inline-flex items-center gap-2 text-brand-300 hover:text-white font-semibold text-base transition-colors group"
          >
            Understand your compliance requirements
            <span className="group-hover:translate-x-1 transition-transform" aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
