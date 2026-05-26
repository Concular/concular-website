"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const navLinks = [
  { href: "/#plattform", label: "Plattform" },
  { href: "/#loesungen", label: "Lösungen" },
  { href: "/#wie-es-funktioniert", label: "Wie es funktioniert" },
  { href: "/#referenzen", label: "Referenzen" },
  { href: "/#ueber-uns", label: "Über uns" },
];

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
        scrolled || mobileOpen
          ? "bg-white border-b border-neutral-200 shadow-sm"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link
          href="/"
          className="text-lg font-bold tracking-tight text-brand-800"
          aria-label="Concular – Startseite"
        >
          Concular
        </Link>

        {/* Desktop nav */}
        <ul className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-sm font-medium text-neutral-700 hover:text-brand-800 transition-colors"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <Link
          href="/#kontakt"
          className="hidden lg:inline-flex items-center justify-center bg-brand-800 text-white hover:bg-brand-700 active:bg-brand-900 px-5 py-2.5 text-sm font-medium rounded-lg transition-colors"
        >
          Demo buchen
        </Link>

        {/* Mobile toggle */}
        <button
          type="button"
          className="lg:hidden p-2 rounded-md text-neutral-700 hover:text-brand-800"
          aria-label={mobileOpen ? "Menü schließen" : "Menü öffnen"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-neutral-200 px-4 py-6 flex flex-col gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-base font-medium text-neutral-800 hover:text-brand-800 py-1"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/#kontakt"
            className="mt-2 w-full inline-flex items-center justify-center bg-brand-800 text-white hover:bg-brand-700 px-5 py-3 text-base font-medium rounded-lg transition-colors"
            onClick={() => setMobileOpen(false)}
          >
            Demo buchen
          </Link>
        </div>
      )}
    </header>
  );
}
