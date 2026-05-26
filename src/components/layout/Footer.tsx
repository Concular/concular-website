import Link from "next/link";

const footerLinks = {
  Plattform: [
    { label: "Materialpass", href: "/plattform#materialpass" },
    { label: "Gebäudeinventar", href: "/plattform#inventar" },
    { label: "Berichtsmodul", href: "/plattform#berichte" },
    { label: "Marketplace", href: "/plattform#marketplace" },
  ],
  Lösungen: [
    { label: "Gebäudebesitzer", href: "/loesungen#eigentuemer" },
    { label: "Bauunternehmen", href: "/loesungen#bauunternehmen" },
    { label: "Hersteller", href: "/loesungen#hersteller" },
    { label: "Berater", href: "/loesungen#berater" },
  ],
  Unternehmen: [
    { label: "Über uns", href: "/ueber-uns" },
    { label: "Blog", href: "/blog" },
    { label: "Karriere", href: "/karriere" },
    { label: "Kontakt", href: "/#kontakt" },
  ],
  Rechtliches: [
    { label: "Datenschutz", href: "/datenschutz" },
    { label: "Impressum", href: "/impressum" },
    { label: "AGB", href: "/agb" },
    { label: "Cookie-Einstellungen", href: "#cookie" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-footer-bg text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 lg:gap-12">
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-xs font-semibold uppercase tracking-widest text-brand-300 mb-4">
                {category}
              </h3>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-neutral-400 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm font-bold text-white">Concular</p>
          <p className="text-xs text-neutral-500">
            © {new Date().getFullYear()} Concular GmbH. Alle Rechte vorbehalten.
          </p>
        </div>
      </div>
    </footer>
  );
}
