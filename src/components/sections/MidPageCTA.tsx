import Link from "next/link";

export function MidPageCTA() {
  return (
    <section className="py-16 bg-brand-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <h2 className="text-xl sm:text-2xl font-semibold text-brand-900">
            Ready to map your compliance exposure?
          </h2>
          <Link
            href="/#kontakt"
            className="flex-shrink-0 inline-flex items-center justify-center bg-brand-800 text-white hover:bg-brand-700 active:bg-brand-900 px-8 py-3.5 text-base font-semibold rounded-xl transition-colors shadow-md hover:shadow-lg whitespace-nowrap"
          >
            Book a free 30-minute assessment
          </Link>
        </div>
      </div>
    </section>
  );
}
