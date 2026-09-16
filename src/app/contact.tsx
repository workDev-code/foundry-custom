import { ContactDesk } from "../components/contact-desk";
import { Cta } from "../components/cta";
import { EnquiryForm } from "../components/enquiry-form";
import { Faq } from "../components/faq";
import { SiteFooter } from "../components/site-footer";
import { SiteHeader } from "../components/site-header";

/**
 * Foundry — contact. The three desks and the arch first, the objections after
 * them, then the form for anyone who would rather write a paragraph than pick
 * an address.
 *
 * 2.1.0 shipped this page with no form and an argument for it; 2.2.0 ships the
 * form and retired the argument (AGENTS.md invariant 14). The desks stayed:
 * a form is one way in, and a studio that answers its own phone should not hide
 * the number behind a text box.
 *
 * `process` left the page in the same change. Sections alternate
 * background → muted → background down every Foundry page, and a sixth section
 * cannot alternate between two `bg-background` bookends; the phases are already
 * on `/services`, and the form is worth more here than a second showing of them.
 *
 * **2.2.1 removed the masthead and reordered the three that were left**, and
 * the order is forced rather than chosen. The masthead's three cards (where we
 * are · discovery · next opening) were restated by the desks and the ledger, so
 * they went; that leaves `contact-desk` (muted), `faq` (background) and
 * `enquiry-form` (muted) before `cta`, and the alternation admits exactly one
 * sequence. Desks → objections → form is the sequence, and it reads as one: the
 * three fastest ways in are in viewport one, the four questions a buyer has
 * before writing are answered next, and the form is the last thing before the
 * closing panel — with `mailto:` and `tel:` links carrying anyone who never
 * wanted a text box at all.
 */
export default function ContactPage() {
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
        <ContactDesk heading="page" />
        <Faq variant="working" />
        <EnquiryForm />
        <Cta />
      </main>
      <SiteFooter />
    </div>
  );
}
