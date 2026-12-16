import { Cta } from "../components/cta";
import { Hero } from "../components/hero";
import { Manifesto } from "../components/manifesto";
import { ServicesLedger } from "../components/services-ledger";
import { SiteFooter } from "../components/site-footer";
import { SiteHeader } from "../components/site-header";

/** [TÊN STUDIO] — trang chủ. Chỉ ghép section; thiết kế nằm trong theme.css. */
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
        <ServicesLedger />
        <Manifesto />
        <Cta />
      </main>
      <SiteFooter />
    </div>
  );
}
