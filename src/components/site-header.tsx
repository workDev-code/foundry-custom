import { NavDisclosure } from "./ui/accordion-disclosure";
import { ButtonLink } from "./ui/button";
import { Container } from "./ui/container";
import { FoundryMark } from "./ui/icons";
import { ModeToggle } from "./ui/mode-toggle";

const nav = [
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "Studio", href: "/team" },
  { label: "Journal", href: "/journal" },
  { label: "Contact", href: "/contact" },
];

/**
 * Sticky header. The menu is still a native <details> disclosure — keyboard
 * operable with no JavaScript — but since 2.10.0 it is `ui/accordion-disclosure`
 * rather than a bare element, which is what finally closes it on **Escape** and
 * puts focus back on the control that opened it. It was the row this theme was
 * failing (ops/design/components/foundry.md §7 partial 5, defect 5): a
 * positioned panel over content that a keyboard reader could open and not
 * close. Outside-press dismissal is still absent and is declared as a gap in
 * AGENTS.md rather than quietly implied — the part holds no layer, and giving a
 * marketing header one is a decision the theme has not made.
 *
 * The bar now has two islands: the mode toggle, and this.
 *
 * The desktop breakpoint moved from `md` to `lg` in 2.2.0, and it is
 * arithmetic rather than taste: five nav items, the toggle and the button
 * measure ~735px against the 704px a 768 viewport leaves inside the gutter.
 * The availability line waits for `xl` for the same reason — it was already
 * wrapping to two lines at 768 before any of this was added.
 *
 * The toggle sits in the bar at every width and is NOT repeated inside the
 * menu: two controls carrying one `aria-pressed` state is a bug wearing polish.
 */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between gap-4 sm:h-20 sm:gap-6">
        <a
          href="/"
          className="flex items-center gap-2.5 rounded-themed text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
        >
          <FoundryMark className="size-6 text-primary" />
          <span data-brand-name className="font-display type-d1">
            Foundry
          </span>
          <span className="sr-only">, a brand and digital studio</span>
        </a>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="ramp-quiet inline-flex h-9 items-center rounded-themed px-3 type-small text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          {/* The availability line fills the space the nav vacates between 768
              and 1024, steps aside when the five nav items arrive, and comes
              back when there is room for both. Three breakpoints for one
              element is fussy on paper and correct on screen: a tablet header
              holding a wordmark and two icon buttons reads unfinished. */}
          <span className="hidden items-center gap-2 font-mono type-caption text-muted-foreground md:flex lg:hidden xl:flex">
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full bg-primary"
            />
            Booking from November
          </span>

          <ModeToggle />

          <div className="hidden md:block">
            <ButtonLink href="/contact" size="sm">
              Start a project
            </ButtonLink>
          </div>

          {/* The width decision is this call site's, not the recipe's: the same
              part with the same surface is the right control at 375 and the
              wrong one at 1280. */}
          <div className="lg:hidden">
            <NavDisclosure summary="Menu">
              <nav aria-label="Mobile">
                <ul className="flex flex-col">
                  {nav.map((item) => (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        className="ramp-quiet flex h-11 items-center rounded-themed px-3 type-small text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="mt-3 flex flex-col gap-3 border-t border-border pt-3">
                <p className="flex items-center gap-2 px-3 font-mono type-caption text-muted-foreground">
                  <span
                    aria-hidden="true"
                    className="size-1.5 rounded-full bg-primary"
                  />
                  Booking from November
                </p>
                <ButtonLink href="/contact" size="sm" className="w-full">
                  Start a project
                </ButtonLink>
              </div>
            </NavDisclosure>
          </div>
        </div>
      </Container>
    </header>
  );
}
