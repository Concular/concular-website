import Link from "next/link";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center bg-brand-800 overflow-hidden">
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-brand-900 via-brand-800 to-brand-700 opacity-90" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="max-w-3xl">
          <h1 className="text-4xl sm:text-5xl lg:text-display-xl font-bold text-white leading-tight tracking-tight">
            Every building is a material bank.{" "}
            <span className="text-brand-300">Concular helps you open the vault.</span>
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-brand-100 max-w-2xl leading-relaxed">
            Turn any building into a documented material bank — traceable, recoverable, and regulation-ready.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <Link
              href="/#kontakt"
              className="inline-flex items-center justify-center bg-white text-brand-800 hover:bg-brand-50 active:bg-brand-100 px-8 py-4 text-base font-semibold rounded-xl transition-colors shadow-lg hover:shadow-xl"
            >
              Demo buchen
            </Link>
            <Link
              href="/#wie-es-funktioniert"
              className="inline-flex items-center justify-center border border-white/30 text-white hover:bg-white/10 active:bg-white/20 px-8 py-4 text-base font-semibold rounded-xl transition-colors"
            >
              Wie es funktioniert
            </Link>
          </div>
        </div>

        {/* Trust bar */}
        <div className="mt-16 pt-8 border-t border-white/10">
          <div className="flex flex-col sm:flex-row gap-6 sm:gap-12">
            <TrustItem text="EU Taxonomy compliant documentation" />
            <TrustItem text="EPD data from verified construction databases" />
          </div>
        </div>
      </div>
    </section>
  );
}

function TrustItem({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-2.5">
      <span className="flex-shrink-0 w-5 h-5 rounded-full bg-brand-400/30 flex items-center justify-center">
        <svg className="w-3 h-3 text-brand-300" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
        </svg>
      </span>
      <span className="text-sm text-brand-200">{text}</span>
    </div>
  );
}
