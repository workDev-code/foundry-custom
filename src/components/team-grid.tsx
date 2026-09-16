import archBand from "../assets/studio-arch.jpg";
import { TEAM_ROSTER } from "../fixtures/foundry";
import { Container } from "./ui/container";
import { Eyebrow } from "./ui/badge";
import { PlateBand, PortraitPlate } from "./ui/plate";
import { SectionHeading } from "./ui/section-heading";

type TeamGridProps = {
  /**
   * `"section"` — the shared `SectionHeading` (h2) on the band above the
   * plates. `"page"` — the grid opens the route: the masthead becomes the
   * sheet's first cell, plateless and full-bleed, so the plates are the first
   * thing a reader sees rather than the third.
   */
  heading?: "section" | "page";
};

/**
 * People at work, without corporate-headshot energy: each person gets a candid
 * 4:3 environmental portrait from the same railway-arch shoot. The plates run
 * full-bleed so the six read as a contact sheet rather than avatar cards. This
 * is /team's oversized moment and its container break.
 *
 * 2.2.1 gave it the page head. `/team` opened with the shared masthead, three
 * stat cards, and then a second display heading directly under it — two
 * mastheads before a single plate. The h1 is now the sheet's own first cell,
 * ruled into the grid and set on the cell's measure rather than the container's,
 * which is what makes the plates the opening register.
 */
export function TeamGrid({ heading = "section" }: TeamGridProps) {
  const opensPage = heading === "page";
  /* The plates are the page's second level once the masthead is the sheet's
     own first cell and there is no section h2 between them. */
  const Name = opensPage ? "h2" : "h3";

  return (
    <section id="people" className="border-b border-border bg-muted">
      {opensPage ? (
        /* The plateless cell. It carries no bottom rule of its own — the
           grid's own `border-y` draws the line between it and the first
           plate, so the two read as one sheet rather than two bands. */
        <div className="border-t border-border bg-card px-7 py-12 sm:py-14 lg:py-16">
          <Eyebrow>The studio</Eyebrow>
          <h1 className="mt-8 max-w-3xl font-display type-d3 text-balance text-foreground">
            Twelve people, one railway arch.
          </h1>
          <p className="mt-8 max-w-2xl type-lead text-muted-foreground">
            The people who will be in your meetings, and what each of them does.
          </p>
        </div>
      ) : (
        <Container className="pb-14 pt-20 sm:pt-28 lg:pt-32">
          <SectionHeading
            eyebrow="The people"
            title="Six of the twelve. The other six are on a deadline."
            lead="No headshots against a brick wall; you get what we look like when we turn up."
          />
        </Container>
      )}

      <ul className="grid gap-px border-y border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
        {TEAM_ROSTER.map((person, index) => (
          <li key={person.name} className="flex flex-col bg-card">
            <PortraitPlate
              src={person.portrait.src}
              alt={person.portrait.alt}
              priority={opensPage && index === 0}
            />
            <div className="flex grow flex-col gap-4 border-t border-border p-7">
              <div>
                <Name className="font-display type-d1 text-foreground">
                  {person.name}
                </Name>
                <p className="mt-3 type-small text-accent-foreground">
                  {person.role}
                </p>
              </div>
              <p className="type-small text-muted-foreground">{person.line}</p>
              {/* A two-column spec block, not a wrapping row: labels and
                  values each hold their own column, and both labels are
                  visible rather than one being hidden behind sr-only. */}
              <dl className="mt-auto grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 border-t border-border pt-5 font-mono type-label">
                <dt className="text-muted-foreground">Since</dt>
                <dd className="tabular-nums text-secondary-foreground">
                  {person.since}
                </dd>
                <dt className="text-muted-foreground">Focus</dt>
                <dd className="text-secondary-foreground">{person.focus}</dd>
              </dl>
            </div>
          </li>
        ))}
      </ul>

      {/* The arch. The page asserts "twelve people, one railway arch" and then
          never shows the arch — 2.4.0 shows it. Full-bleed and band-shaped
          rather than framed as a plate, because this is the page opening on to
          a room, not a sheet laid on the paper. It sits AFTER the plates on
          purpose: the portrait contact sheet stays the page's opening register
          and oversized moment, and the band is the place they work in. No
          type crosses it; the caption is the paragraph beneath. */}
      <PlateBand
        src={archBand}
        alt="Two members of the studio pinning blank rust and grey paper sheets to the brick wall of a converted railway arch, seen from behind, with a long plywood trestle table carrying paper rolls and drawing tools"
      />

      <Container className="pb-20 pt-14 sm:pb-28 lg:pb-32">
        <p className="max-w-2xl type-small text-muted-foreground">
          Arch 41, Bermondsey, on a Thursday. The other six run production,
          front-end and the print desk. You meet whichever of the twelve your
          project needs on the first call.
        </p>
      </Container>
    </section>
  );
}
