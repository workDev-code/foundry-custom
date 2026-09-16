import { ClientBand } from "../components/client-band";
import { Cta } from "../components/cta";
import { SiteFooter } from "../components/site-footer";
import { SiteHeader } from "../components/site-header";
import { WorkIndex } from "../components/work-index";

/**
 * Foundry — work. The case ledger; the client roster corroborates it.
 *
 * 2.2.1 put the ledger first. The masthead that used to open the page carried
 * `31 companies / 7 weeks / 94% referral` as three cards, and entry 01's
 * oversized coral `01` — the page's real opening device — sat under all of it.
 * The three figures are now the ledger's totals row, and the roster reads as
 * corroboration after the four cases rather than as a lid before them.
 */
export default function WorkPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background font-sans text-foreground antialiased">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-themed focus:bg-primary focus:px-4 type-small focus:py-2 focus:font-medium focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" className="flex-1">
        <WorkIndex heading="page" />
        <ClientBand />
        <Cta />
      </main>
      <SiteFooter />
    </div>
  );
}
