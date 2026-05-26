import { LeadCaptureForm } from "@/components/forms/LeadCaptureForm";

export function LeadCaptureSection() {
  return (
    <section className="py-24 bg-brand-800" id="kontakt">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left: headline + trust copy */}
          <div className="lg:pt-4">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              Ready to turn your buildings into assets?
            </h2>
            <p className="text-lg text-brand-200 leading-relaxed mb-8">
              Book a 30-minute demo and see how Concular maps your building stock, identifies your
              compliance gaps, and builds your first material passport — live.
            </p>
            <ul className="space-y-4">
              {[
                "No commitment — explore the platform first",
                "Tailored to your role and portfolio size",
                "Response within 1 business day",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <span className="flex-shrink-0 w-5 h-5 rounded-full bg-brand-400/20 flex items-center justify-center">
                    <svg className="w-3 h-3 text-brand-300" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </span>
                  <span className="text-sm text-brand-100">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: white form card */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h3 className="text-lg font-semibold text-neutral-900 mb-6">Demo-Termin anfragen</h3>
            <LeadCaptureForm />
          </div>
        </div>
      </div>
    </section>
  );
}
