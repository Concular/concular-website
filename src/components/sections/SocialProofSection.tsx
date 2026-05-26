/* Stats and quotes are PLACEHOLDERS — do not publish without CEO/PM approval */

export function SocialProofSection() {
  return (
    <section className="py-24 bg-white" id="referenzen">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900">
            Trusted by construction teams across the DACH region
          </h2>
        </div>

        {/* Quote placeholder */}
        <div className="max-w-3xl mx-auto mb-16">
          <blockquote className="relative rounded-2xl border-2 border-dashed border-neutral-200 bg-neutral-50 p-8">
            <span className="absolute top-3 right-4 text-xs font-semibold text-neutral-400 uppercase tracking-widest">
              Placeholder — pending approval
            </span>
            <p className="text-lg text-neutral-700 leading-relaxed italic mb-6">
              "Before Concular, we had no systematic way to document what we were demolishing.
              Now our clients get a full material inventory before we break ground — and it's
              become a differentiator in tenders."
            </p>
            <footer className="text-sm text-neutral-500">
              — Project Director, mid-size demolition company, Germany
            </footer>
          </blockquote>
        </div>

        {/* Stat placeholders */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {[
            { stat: "XX%", label: "Reduction in documentation time vs. manual process" },
            { stat: "XX", label: "Buildings documented across the Concular network" },
            { stat: "XX t", label: "Tonnes of materials identified for recovery" },
          ].map((item) => (
            <div
              key={item.label}
              className="text-center p-8 rounded-2xl border-2 border-dashed border-neutral-200 bg-neutral-50"
              aria-label={`Placeholder statistic: ${item.label}`}
            >
              <span className="text-xs font-semibold text-neutral-400 uppercase tracking-widest block mb-2">
                Pending verification
              </span>
              <p className="text-4xl font-bold text-neutral-300 mb-2">{item.stat}</p>
              <p className="text-sm text-neutral-500">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
