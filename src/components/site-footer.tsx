import { Container } from "./ui/container";
import { FoundryMark } from "./ui/icons";

const columns = [
  {
    title: "Studio",
    links: [
      { label: "Selected work", href: "/work" },
      { label: "Services", href: "/services" },
      { label: "The people", href: "/team" },
      { label: "Journal", href: "/journal" },
      { label: "Open roles", href: "/team#roles" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Brand identity", href: "/services#ledger" },
      { label: "Naming & verbal identity", href: "/services#ledger" },
      { label: "Design systems", href: "/services#ledger" },
      { label: "Websites", href: "/services#ledger" },
    ],
  },
  {
    title: "Contact",
    links: [
      { label: "hello@foundry.studio", href: "mailto:hello@foundry.studio" },
      { label: "+44 20 7946 0912", href: "tel:+442079460912" },
      { label: "Arch 41, Bermondsey", href: "/contact#arch" },
      { label: "New business enquiries", href: "/contact" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-muted">
      <Container className="py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_2fr]">
          <div className="max-w-sm">
            <a
              href="/"
              className="inline-flex items-center gap-2.5 rounded-themed text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              {/* The footer sits on bg-muted, so the mark uses the darker coral. */}
              <FoundryMark className="size-6 text-accent-foreground" />
              <span data-brand-name className="font-display type-d1">
                Foundry
              </span>
            </a>
            <p className="mt-5 type-small text-muted-foreground">
              A twelve-person brand and digital studio in a railway arch in
              Bermondsey. Identities, design systems and the websites that carry
              them. Four projects at a time, since 2016.
            </p>
            <p className="mt-6 flex items-center gap-2 font-mono type-caption text-muted-foreground">
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-primary"
              />
              Two slots open from November
            </p>
          </div>

          <div className="grid gap-10 sm:grid-cols-3">
            {columns.map((column) => (
              <nav key={column.title} aria-label={column.title}>
                <h2 className="font-mono type-label text-foreground">
                  {column.title}
                </h2>
                <ul className="mt-5 flex flex-col gap-3">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="rounded-themed type-small text-muted-foreground foundry-ink underline-offset-4 hover:text-foreground hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex flex-wrap items-baseline gap-x-4 gap-y-2 font-mono type-caption text-muted-foreground">
            <span>© 2026 Foundry Studio Ltd. Registered in England, 09942310.</span>
            <a
              href="/legal"
              className="rounded-themed text-secondary-foreground foundry-ink underline-offset-4 hover:text-foreground hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              Legal &amp; privacy
            </a>
          </p>
          <p className="font-mono type-caption text-muted-foreground">
            Set in Fraunces, Archivo and IBM Plex Mono. Made in Bermondsey, SE1.
          </p>
        </div>
      </Container>
    </footer>
  );
}
