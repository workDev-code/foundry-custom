import { Cta } from "../components/cta";
import { Manifesto } from "../components/manifesto";
import { OpenRoles } from "../components/open-roles";
import { SiteFooter } from "../components/site-footer";
import { SiteHeader } from "../components/site-header";
import { TeamGrid } from "../components/team-grid";

/**
 * Foundry — studio. People first, manifesto second, open roles last.
 *
 * 2.2.1 made "people first" mean the plates. The page used to open with the
 * shared masthead, three stat cards and then a second display heading before a
 * first portrait appeared; the h1 is now the plate sheet's own first cell and
 * the six slugs are the opening register — which is what the theme has instead
 * of photography.
 */
export default function TeamPage() {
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
        <TeamGrid heading="page" />
        <Manifesto />
        <OpenRoles />
        <Cta />
      </main>
      <SiteFooter />
    </div>
  );
}
