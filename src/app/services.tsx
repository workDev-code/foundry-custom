import { Capabilities } from "../components/capabilities";
import { Cta } from "../components/cta";
import { Faq } from "../components/faq";
import { Process } from "../components/process";
import { ServicesLedger } from "../components/services-ledger";
import { SiteFooter } from "../components/site-footer";
import { SiteHeader } from "../components/site-header";

/**
 * Foundry — services. The ledger is the page; everything else supports it.
 *
 * 2.2.1 made that literally true. The page used to open with the shared
 * masthead and three stat cards — typical engagement, pricing, next opening —
 * every one of which the ledger's own duration and from-price columns states
 * again eighty pixels lower. The signature section now opens the page that
 * names it, and rule 01 is in the first viewport.
 */
export default function ServicesPage() {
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
        <ServicesLedger heading="page" />
        <Capabilities />
        <Process />
        <Faq variant="engagement" />
        <Cta />
      </main>
      <SiteFooter />
    </div>
  );
}
