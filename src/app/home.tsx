import { ClientBand } from "../components/client-band";
import { Cta } from "../components/cta";
import { Hero } from "../components/hero";
import { Manifesto } from "../components/manifesto";
import { SelectedWork } from "../components/selected-work";
import { ServicesLedger } from "../components/services-ledger";
import { SiteFooter } from "../components/site-footer";
import { SiteHeader } from "../components/site-header";
import { Testimonial } from "../components/testimonial";

/** Foundry — home. Pure composition; every design decision lives in theme.css. */
export default function HomePage() {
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
        <Hero />
        <ClientBand />
        <SelectedWork />
        <ServicesLedger />
        <Manifesto />
        <Testimonial />
        <Cta />
      </main>
      <SiteFooter />
    </div>
  );
}
