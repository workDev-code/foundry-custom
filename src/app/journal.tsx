import { Cta } from "../components/cta";
import { JournalEntry } from "../components/journal-entry";
import { JournalNotes } from "../components/journal-notes";
import { SiteFooter } from "../components/site-footer";
import { SiteHeader } from "../components/site-header";

/**
 * Foundry — journal. One note opened out in full, four written at the length
 * they deserved, and the closing panel every page carries.
 *
 * It is the only page besides the home page with no `page-header`: an article's
 * masthead *is* its opener, so `journal-entry` carries the h1 and the sheet
 * texture stays where it belongs, on the four pages that have a page header.
 */
export default function JournalPage() {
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
        <JournalEntry />
        <JournalNotes />
        <Cta />
      </main>
      <SiteFooter />
    </div>
  );
}
