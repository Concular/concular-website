import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Vielen Dank",
  description: "Wir haben Ihre Anfrage erhalten und melden uns in Kürze.",
};

export default function DankePage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-brand-50 px-4">
      <div className="max-w-md w-full text-center">
        <div className="w-16 h-16 rounded-full bg-brand-800 flex items-center justify-center mx-auto mb-6">
          <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h1 className="text-3xl font-bold text-neutral-900 mb-4">Vielen Dank — wir melden uns!</h1>
        <p className="text-lg text-neutral-600 mb-2">Wir haben Ihre Anfrage erhalten.</p>
        <p className="text-base text-neutral-500 mb-8">
          Ein Teammitglied wird sich innerhalb eines Werktags bei Ihnen melden.
        </p>
        <Link
          href="/"
          className="inline-flex items-center justify-center bg-brand-800 text-white hover:bg-brand-700 px-6 py-3 text-base font-semibold rounded-xl transition-colors"
        >
          Zurück zur Startseite
        </Link>
      </div>
    </div>
  );
}
