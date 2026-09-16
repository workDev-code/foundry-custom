import { ArrowUpRight } from "lucide-react";
import { WORK_CASES } from "../fixtures/foundry";
import { ArrowLink } from "./ui/arrow-link";
import { Badge } from "./ui/badge";
import { Container } from "./ui/container";
import { Plate } from "./ui/plate";
import { SectionHeading } from "./ui/section-heading";

export function SelectedWork() {
  return (
    <section id="work" className="border-b border-border bg-background">
      <Container className="py-20 sm:py-28 lg:py-32">
        <SectionHeading
          eyebrow="Selected work"
          title="Four projects that explain the studio."
          lead="Every case names the client, the year, and the number the work moved."
          action={<ArrowLink href="/work">The four cases in full</ArrowLink>}
        />

        <ol className="mt-14 border-t border-border">
          {WORK_CASES.map((project) => (
            <li key={project.client} className="border-b border-border">
              <a
                href={`/work#${project.slug}`}
                className="ramp-quiet group grid gap-6 rounded-themed py-9 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring lg:grid-cols-[4rem_1fr_20rem] lg:gap-10 lg:px-4"
              >
                <span className="font-mono type-lead text-accent-foreground">
                  {project.index}
                </span>

                <div className="min-w-0">
                  <h3 className="font-display type-d2 text-foreground">
                    {project.client}
                  </h3>
                  <p className="mt-5 max-w-2xl type-body text-muted-foreground">
                    {project.summary}
                  </p>
                  <ul className="mt-6 flex flex-wrap items-center gap-2">
                    {project.disciplines.map((discipline) => (
                      <li key={discipline}>
                        <Badge tone="neutral">{discipline}</Badge>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* The teaser's own cover — the same plate its /work entry
                    opens on, at a quarter of the size. The ruled row keeps its
                    structure: the plate sits in the third column that already
                    existed, above the figures, so the row is still a ledger
                    line and not a card. */}
                <div className="lg:pt-2 lg:text-right">
                  <Plate
                    src={project.cover.src}
                    alt={project.cover.alt}
                    className="mb-5"
                  />
                  <p className="font-mono type-label text-muted-foreground">
                    {project.year}
                  </p>
                  <p className="mt-3 type-small text-foreground">
                    {project.teaserOutcome}
                  </p>
                  <span className="mt-4 inline-flex items-start gap-2 type-small font-medium text-accent-foreground underline-offset-4 group-hover:underline">
                    Read the case
                    {/* Up-right, not right: the whole row is the link and it
                        leaves this page for the case entry on /work. Inline
                        links keep ArrowRight. */}
                    <ArrowUpRight
                      className="mt-0.5 size-4 shrink-0 motion-safe:transition-transform motion-safe:duration-150 motion-safe:ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </a>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
