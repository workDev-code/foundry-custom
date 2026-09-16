import {
  formatProjectDuration,
  getProjectTeam,
  WORK_CASES,
} from "../fixtures/foundry";
import { ArrowLink } from "./ui/arrow-link";
import { Badge, Eyebrow } from "./ui/badge";
import { Container } from "./ui/container";
import { Plate } from "./ui/plate";
import { SectionHeading } from "./ui/section-heading";

/**
 * The ledger's foot. A printed ledger sums its column, and these are the three
 * figures the four entries above are a sample of — the same three that used to
 * be stacked on a masthead above the page, restating facts before the reader
 * had met one of them.
 */
const totals = [
  { value: "31", label: "Companies since 2016" },
  { value: "7 wks", label: "Median engagement" },
  { value: "94%", label: "Work from referral" },
];

type WorkIndexProps = {
  /**
   * `"section"` — the shared `SectionHeading` (h2). `"page"` — the ledger opens
   * the route and carries its h1 as the head above entry 01.
   */
  heading?: "section" | "page";
};

/**
 * The case ledger: the four teasers on the home page, opened out in place.
 * Each entry carries the anchor its teaser links to (/work#<slug>), so the
 * theme needs no per-case routes — a four-project studio publishes a ledger,
 * not a directory of stubs. Each entry opens on its cover plate: the artefacts
 * the copy below it claims to have made (2.4.0). The oversized index numeral
 * stays in the left rail as the ledger's index.
 *
 * 2.2.1 gave it the page head. `/work` opened with the shared masthead and
 * three stat cards, then repeated both below; entry 01's oversized coral
 * numeral is the opening device the page already owned, so the masthead folded
 * into the ledger head and the three figures went to the ledger's foot, where a
 * total belongs.
 */
export function WorkIndex({ heading = "section" }: WorkIndexProps) {
  const opensPage = heading === "page";
  /* The outline moves up a level when the ledger opens the route: with no
     section h2 above them, the entries ARE the second level. Type is unchanged
     — the step owns the size, the tag owns the outline. */
  const Client = opensPage ? "h2" : "h3";
  const Sub = opensPage ? "h3" : "h4";

  return (
    <section id="cases" className="border-b border-border bg-background">
      <Container
        className={
          opensPage
            ? "pb-20 pt-14 sm:pb-28 sm:pt-16 lg:pb-32 lg:pt-20"
            : "py-20 sm:py-28 lg:py-32"
        }
      >
        {opensPage ? (
          <div className="mb-10 sm:mb-12">
            <Eyebrow>Selected work</Eyebrow>
            <h1 className="mt-8 max-w-4xl font-display type-d3 text-balance text-foreground">
              Thirty-one companies. Four we can show you properly.
            </h1>
            <p className="mt-8 max-w-2xl type-lead text-muted-foreground">
              The constraint we were handed, what we made, and what happened
              after.
            </p>
          </div>
        ) : (
          <SectionHeading
            eyebrow="Case studies"
            title="The brief, what we made, and the number it moved."
            action={
              <ArrowLink href="/services">What each engagement costs</ArrowLink>
            }
            className="mb-14"
          />
        )}

        <ol className="border-t border-border">
          {WORK_CASES.map((project) => (
            <li
              key={project.slug}
              id={project.slug}
              /* scroll-mt clears the sticky header (h-16 / sm:h-20) when a
                 home-page teaser links straight to this entry. */
              className="scroll-mt-24 border-b border-border"
            >
              <article className="grid gap-8 py-14 sm:py-16 lg:grid-cols-[9rem_1fr] lg:gap-12">
                {/* The index. It still hangs 40px into the container gutter at
                    lg (Container is lg:px-10), so the entry breaks the page's
                    primary container rather than leaving a tall empty rail. */}
                <div className="flex items-baseline gap-4 lg:-ml-10 lg:flex-col lg:items-start lg:gap-3">
                  <p className="font-display type-d4 tabular-nums text-accent-foreground">
                    {project.index}
                  </p>
                  <p className="font-mono type-label text-muted-foreground">
                    {project.year}
                  </p>
                </div>

                <div className="min-w-0">
                  {/* The entry head: the cover and the identification on one
                      row. 2.4.0 made the cover the work rather than the numeral
                      — a studio is bought on what it can show, and the entry
                      claimed a livery system, a packaging range and a token set
                      while showing a number. The numeral keeps the index rail;
                      it was never doing the cover's job, only standing in for
                      it.

                      Side by side, not stacked: a full-measure plate at 3:2 is
                      590px tall at 1280 and becomes the page's oversized moment,
                      which belongs to the h1. At 26rem it is a cover — and the
                      row spends the horizontal space the entry already had
                      instead of pushing every fact below the fold. */}
                  <div className="grid gap-8 lg:grid-cols-[minmax(0,26rem)_1fr] lg:items-start lg:gap-12">
                    <Plate
                      src={project.cover.src}
                      alt={project.cover.alt}
                      caption={project.cover.caption}
                      priority={project.index === "01"}
                    />

                    <div className="min-w-0">
                      <Client className="font-display type-d2 text-foreground">
                        {project.client}
                      </Client>
                      <p className="mt-4 font-mono type-label text-muted-foreground">
                        {project.sector}
                      </p>

                      <ul className="mt-6 flex flex-wrap items-center gap-2">
                        {project.disciplines.map((discipline) => (
                          <li key={discipline}>
                            <Badge tone="neutral">{discipline}</Badge>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <dl className="mt-9 border-t border-border">
                    <div className="grid gap-2 border-b border-border py-4 sm:grid-cols-[9rem_1fr] sm:gap-6">
                      <dt className="font-mono type-label text-muted-foreground">
                        Duration
                      </dt>
                      <dd className="type-small tabular-nums text-foreground">
                        {formatProjectDuration(project)}
                      </dd>
                    </div>
                    <div className="grid gap-2 border-b border-border py-4 sm:grid-cols-[9rem_1fr] sm:gap-6">
                      <dt className="font-mono type-label text-muted-foreground">
                        Team
                      </dt>
                      <dd>
                        <ul className="space-y-2 type-small text-foreground">
                          {getProjectTeam(project).map((person) => (
                            <li key={person.id}>
                              {person.name} · {person.role}
                            </li>
                          ))}
                        </ul>
                      </dd>
                    </div>
                    <div className="grid gap-2 border-b border-border py-4 sm:grid-cols-[9rem_1fr] sm:gap-6">
                      <dt className="font-mono type-label text-muted-foreground">
                        Constraint
                      </dt>
                      <dd className="max-w-2xl type-small text-foreground">
                        {project.constraint}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-9 grid gap-8 lg:grid-cols-2 lg:gap-12">
                    <div>
                      <Sub className="font-mono type-label text-muted-foreground">
                        The brief
                      </Sub>
                      <p className="mt-4 type-body text-muted-foreground">
                        {project.brief}
                      </p>
                    </div>
                    <div>
                      <Sub className="font-mono type-label text-muted-foreground">
                        What we made
                      </Sub>
                      <p className="mt-4 type-body text-muted-foreground">
                        {project.made}
                      </p>
                    </div>
                  </div>

                  {/* Outcomes are the headline facts — after the client name,
                      the biggest type in the entry is the number the work
                      moved. flex-col-reverse renders the figure above its
                      label while the DOM keeps <dt> first: announced once. */}
                  <dl className="mt-10 grid grid-cols-1 gap-px border border-border bg-border sm:grid-cols-3">
                    {project.outcomes.map((outcome) => (
                      <div
                        key={outcome.label}
                        className="flex flex-col-reverse gap-2 bg-card p-6"
                      >
                        <dt className="font-mono type-label text-muted-foreground">
                          {outcome.label}
                        </dt>
                        <dd className="font-display type-d2 tabular-nums text-foreground">
                          {outcome.value}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2 font-mono type-label text-muted-foreground">
                    {project.deliverables.map((deliverable) => (
                      <li key={deliverable}>{deliverable}</li>
                    ))}
                  </ul>

                  {project.proof ? (
                    <figure className="mt-8 max-w-2xl border-t border-border pt-6">
                      <blockquote className="type-lead text-foreground">
                        <p className="hang-quote">
                          &ldquo;{project.proof.quote}&rdquo;
                        </p>
                      </blockquote>
                      <figcaption className="mt-3 font-mono type-label text-accent-foreground">
                        {project.proof.name} · {project.proof.role}
                      </figcaption>
                    </figure>
                  ) : null}
                </div>
              </article>
            </li>
          ))}
        </ol>

        {/* The totals row. It keeps the entries' `[9rem_1fr]` measure and the
            same hairline outcome strip each entry closes on, so the sum reads
            as the last line of the ledger rather than as a stat band. */}
        <div className="grid gap-8 border-b border-border py-12 lg:grid-cols-[9rem_1fr] lg:gap-12 lg:py-14">
          <p className="font-mono type-label text-muted-foreground lg:-ml-10">
            All thirty-one
          </p>
          <dl className="grid grid-cols-1 gap-px border border-border bg-border sm:grid-cols-3">
            {totals.map((total) => (
              <div
                key={total.label}
                className="flex flex-col-reverse gap-2 bg-card p-6"
              >
                <dt className="font-mono type-label text-muted-foreground">
                  {total.label}
                </dt>
                <dd className="font-display type-d2 tabular-nums text-foreground">
                  {total.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <p className="mt-8 max-w-2xl type-small text-muted-foreground">
          Twenty-seven more since 2016. A third are under NDA, a third are
          three-week naming jobs that do not survive being written up, and the
          rest we would rather show you than describe. Ask on the first call and
          we will open the folder.
        </p>
      </Container>
    </section>
  );
}
