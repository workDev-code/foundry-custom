import { ArrowLink } from "./ui/arrow-link";
import { Container } from "./ui/container";
import { Eyebrow } from "./ui/badge";
import { SectionHeading } from "./ui/section-heading";

/** The viaduct's geometry, declared once: the band runs from (10,44) to
 *  (290,92) and is 14 units deep, and every arch tick is cut from it. */
const RUN = { x0: 10, y0: 44, x1: 290, depth: 14 };
const SLOPE = (92 - RUN.y0) / (RUN.x1 - RUN.x0);
const deck = (x: number) => RUN.y0 + (x - RUN.x0) * SLOPE;
const piers = [38, 66, 94, 122, 150, 178, 206, 234, 262];
/** Arch 41 is the bay between two of them, and it is the only filled shape. */
const [archLeft, archRight] = [178, 206];

/**
 * The area sketch — an authored map of the four streets around the arch, drawn
 * entirely from the theme's tokens.
 *
 * It is the one drawing in Foundry that is not the mark or a monogram, and it
 * is here because invariant 9's line is about what a device *claims*, not about
 * its medium: this is information, in a figure, with a caption and a text
 * equivalent beside it — not a decorative layer imitating composition. No tiles,
 * no external service, no raster; every stroke is `currentColor` over a token
 * class, so it redraws itself in dark mode and survives a rebrand.
 *
 * Weight carries the hierarchy, exactly as it does on the page: the viaduct is
 * `--secondary-foreground` (the subject), named streets are
 * `--muted-foreground`, the minor street is a `--border` hairline, and the only
 * coral is the arch itself and the walk to the station.
 */
function ArchMap() {
  return (
    <svg
      viewBox="0 0 300 200"
      className="h-auto w-full"
      role="img"
      aria-label="Sketch map of the streets around Arch 41. The railway viaduct runs north-west to south-east across Crimscott Street; the arch is the sixth bay along, eight minutes on foot from Bermondsey station and fifteen from London Bridge."
    >
      {/* An unnamed side street: a hairline, because it is context rather than
          a route anyone will walk. */}
      <g
        className="text-border"
        stroke="currentColor"
        strokeWidth={1}
        fill="none"
      >
        <polyline points="170,121 186,166" />
      </g>

      {/* The named streets. */}
      <g
        className="text-muted-foreground"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        fill="none"
      >
        <polyline points="84,0 92,100 100,200" />
        <polyline points="96,124 290,116" />
        <polyline points="48,170 290,162" />
      </g>

      {/* The viaduct: two rules and nine piers, the way it is drawn on a plan. */}
      <g
        className="text-secondary-foreground"
        stroke="currentColor"
        strokeWidth={1.25}
        fill="none"
      >
        <line x1={RUN.x0} y1={RUN.y0} x2={RUN.x1} y2={deck(RUN.x1)} />
        <line
          x1={RUN.x0}
          y1={RUN.y0 + RUN.depth}
          x2={RUN.x1}
          y2={deck(RUN.x1) + RUN.depth}
        />
        {piers.map((x) => (
          <line key={x} x1={x} y1={deck(x)} x2={x} y2={deck(x) + RUN.depth} />
        ))}
        {/* London Bridge, where the line comes from. */}
        <rect x={20} y={deck(24)} width={9} height={9} />
        {/* Bermondsey, on the Jubilee line. */}
        <rect x={252} y={148} width={9} height={9} />
      </g>

      {/* The arch, and the walk to the station. */}
      <g className="text-accent-foreground">
        <polygon
          fill="currentColor"
          points={`${archLeft},${deck(archLeft)} ${archRight},${deck(
            archRight,
          )} ${archRight},${deck(archRight) + RUN.depth} ${archLeft},${
            deck(archLeft) + RUN.depth
          }`}
        />
        <polyline
          points="192,88 216,118 240,140 254,148"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
          strokeDasharray="2 5"
          strokeLinecap="round"
        />
        <text x={176} y={64} className="font-mono type-label" fill="currentColor">
          Arch 41
        </text>
      </g>

      {/* Labels. Uppercase, tracked and monospaced by `type-label`, like every
          other label in the theme — a map is a printed thing here too. */}
      <g className="text-muted-foreground font-mono type-label" fill="currentColor">
        <text x={86} y={16}>
          Tower Bridge Rd
        </text>
        <text x={10} y={36}>
          London Bridge
        </text>
        <text x={100} y={114}>
          Crimscott St
        </text>
        <text x={52} y={162}>
          Grange Rd
        </text>
        <text x={292} y={182} textAnchor="end">
          Bermondsey · 8 min
        </text>
        <text x={76} y={192}>
          200 m
        </text>
        <text x={286} y={12} textAnchor="middle">
          N
        </text>
      </g>

      {/* Scale bar and north point. */}
      <g
        className="text-muted-foreground"
        stroke="currentColor"
        strokeWidth={1}
        fill="none"
      >
        <polyline points="10,184 10,188 70,188 70,184" />
        <line x1={286} y1={18} x2={286} y2={38} />
        <polyline points="282,24 286,18 290,24" />
      </g>
    </svg>
  );
}

type Desk = {
  label: string;
  address: string;
  href: string;
  body: string;
  /** The bottom-ruled line, and it carries one kind of thing: when you hear back. */
  answer: string;
};

const desks: Desk[] = [
  {
    label: "New business",
    address: "hello@foundry.studio",
    href: "mailto:hello@foundry.studio",
    body: "Nadia reads this one herself; there is no new business team. A paragraph and a budget range beat a brief.",
    answer: "Answered within one working day",
  },
  {
    label: "Jobs",
    address: "jobs@foundry.studio",
    href: "mailto:jobs@foundry.studio",
    body: "The two open roles, and the unsolicited note that got two of the twelve hired. Sofia opens all of it.",
    answer: "Answered within a week",
  },
  {
    label: "Everything else",
    address: "+44 20 7946 0912",
    href: "tel:+442079460912",
    body: "The phone on the workbench. Press, students, suppliers, and anyone who would rather talk than type.",
    answer: "Answered Mon to Thu, 9 to 6",
  },
];

/**
 * The contact page's inventory block: three desks as a hairline grid, then the
 * arch itself as a ruled entry beneath them.
 *
 * It is deliberately NOT a fourth instance of the ledger signature. Three desks
 * are a set of equal things, which is what the hairline grid is for in this
 * theme; the ruled `<ol>` stays reserved for ordered, contents-page lists, and
 * a device carried by four sections has stopped being a signature.
 *
 * 2.2.1 gave it the page head. `/contact` opened with the shared masthead and
 * three stat cards — where we are, the discovery fee, the next opening — and
 * the desks below already answered two of the three, in more useful words.
 * The desks now open the page, on a deliberately short lid: eyebrow, h1, one
 * line, and all three cells inside the first viewport.
 */
type ContactDeskProps = {
  /**
   * `"section"` — the shared `SectionHeading` (h2), with the link to the
   * people who reply. `"page"` — the desks open the route and the block carries
   * the page's h1, at the quiet padding step so the grid lands in viewport one.
   */
  heading?: "section" | "page";
};

export function ContactDesk({ heading = "section" }: ContactDeskProps) {
  const opensPage = heading === "page";
  /* The desks and the arch are the page's second level when the block opens
     the route; their own sub-heads follow them up one step. */
  const Head = opensPage ? "h2" : "h3";
  const Sub = opensPage ? "h3" : "h4";

  return (
    <section id="desks" className="border-b border-border bg-muted">
      {opensPage ? (
        <Container className="mb-10 pt-14 sm:mb-12 sm:pt-16 lg:pt-20">
          <Eyebrow>Contact</Eyebrow>
          <h1 className="mt-8 max-w-4xl font-display type-d3 text-balance text-foreground">
            Three desks. Someone reads all three.
          </h1>
          <p className="mt-8 max-w-2xl type-lead text-muted-foreground">
            Pick the closest desk, or send the form below; a rough note beats a
            polished brief.
          </p>
        </Container>
      ) : (
        <Container className="pt-16 sm:pt-20 lg:pt-24">
          <SectionHeading
            eyebrow="Where to write"
            title="Three desks. Someone reads all three."
            lead="Pick the closest one; a rough note beats a polished brief."
            action={<ArrowLink href="/team">The people who reply</ArrowLink>}
            className="mb-14"
          />
        </Container>
      )}

      {/* The grid runs one container step wider than the heading above it, so
          the inventory reads as a band rather than as three cards sharing the
          measure of the prose. */}
      <Container width="wide">
        <ul className="grid gap-px border border-border bg-border lg:grid-cols-3">
          {desks.map((desk) => (
            <li
              key={desk.label}
              className="flex flex-col gap-5 bg-card p-7 lg:p-8"
            >
              <p className="font-mono type-label text-muted-foreground">
                {desk.label}
              </p>
              {/* tabular-nums because this column stacks: a phone number sits
                  under two email addresses and the digits should hold a rhythm. */}
              <Head className="font-display type-d1 tabular-nums text-foreground">
                <a
                  href={desk.href}
                  className="rounded-themed underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                >
                  {desk.address}
                </a>
              </Head>
              <p className="type-small text-muted-foreground">{desk.body}</p>
              <p className="mt-auto border-t border-border pt-5 font-mono type-label text-secondary-foreground">
                {desk.answer}
              </p>
            </li>
          ))}
        </ul>
      </Container>

      <Container className="pb-16 sm:pb-20 lg:pb-24">
        {/* The arch. Its numeral is the page's one oversized moment and its
            container break: at lg it hangs 40px into the container gutter
            (Container is lg:px-10), the same move work-index makes with a case
            index. It is proportional rather than tabular — a standalone display
            figure, not a column of them (themes/CONTRACT.md § Type scale). */}
        <div
          id="arch"
          className="mt-14 grid scroll-mt-24 gap-8 border-t border-border pt-14 lg:mt-16 lg:grid-cols-[9rem_1fr] lg:gap-12 lg:pt-16"
        >
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2 lg:-ml-10 lg:flex-col lg:items-start lg:gap-3">
            <p className="font-display type-d4 text-accent-foreground">41</p>
            <p className="font-mono type-label text-muted-foreground">
              The arch
            </p>
          </div>

          <div className="min-w-0">
            <Head className="font-display type-d1 text-foreground">
              Arch 41, Crimscott Street
            </Head>
            <p className="mt-4 font-mono type-label text-muted-foreground">
              Bermondsey · London SE1
            </p>

            <div className="mt-9 grid gap-10 lg:grid-cols-[5fr_4fr] lg:gap-12">
              <div className="flex flex-col gap-8">
                <div>
                  <Sub className="font-mono type-label text-muted-foreground">
                    Getting here
                  </Sub>
                  <p className="mt-4 type-body text-muted-foreground">
                    Bermondsey on the Jubilee line is eight minutes on foot and
                    London Bridge is fifteen. There is no sign on the door; the
                    bell is marked 41, and it is the only one on the row that
                    works.
                  </p>
                </div>
                <div>
                  <Sub className="font-mono type-label text-muted-foreground">
                    Before you come
                  </Sub>
                  <p className="mt-4 type-body text-muted-foreground">
                    Write first. Half the studio is usually out at a press or on
                    a shoot, and the arch is a working room rather than a
                    reception with a sofa in it.
                  </p>
                </div>
              </div>

              {/* The drawn map. It repeats no fact the prose beside it does not
                  already carry, which is what makes it decorative to a screen
                  reader and useful to everyone else. */}
              <figure className="flex flex-col">
                <div className="rounded-themed border border-border bg-card p-5 sm:p-6">
                  <ArchMap />
                </div>
                <figcaption className="mt-4 font-mono type-label text-muted-foreground">
                  Arch 41 · Crimscott Street · SE1
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
