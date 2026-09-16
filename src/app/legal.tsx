import { Cta } from "../components/cta";
import { LegalNotice } from "../components/legal-notice";
import { PageHeader } from "../components/page-header";
import { SiteFooter } from "../components/site-footer";
import { SiteHeader } from "../components/site-header";

/**
 * Foundry — legal. The imprint a UK company running this site has to publish:
 * who we are, what we keep, how we invoice, what you own.
 *
 * It is linked from the footer's legal bar and from nowhere else, which is
 * where a reader looks for it.
 *
 * **This is the one page that still opens with `page-header`, and that is the
 * decision 2.2.1 made rather than the one it forgot.** The survey's own
 * conclusion is that a masthead is the right opener for a page with no better
 * device — an imprint has none, and every other route had one sitting unused two
 * screens down. Keeping it here also keeps the laid-paper sheet on a shipping
 * page (AGENTS.md invariant 9), which is the theme's one material claim. What
 * went is the three-cell facts strip, whose registered office, trading year and
 * updated date are all restated inside `legal-notice` below, and
 * `legal-notice`'s own display heading, which was a second masthead 80px under
 * the first.
 */
export default function LegalPage() {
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
        <PageHeader
          eyebrow="Legal"
          title="The terms, in full."
          lead="Company details, what we do with an enquiry, and who owns the work when the last invoice is paid."
        />
        <LegalNotice showHeading={false} />
        <Cta />
      </main>
      <SiteFooter />
    </div>
  );
}
