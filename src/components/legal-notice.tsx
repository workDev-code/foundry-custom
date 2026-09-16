import { ArrowLink } from "./ui/arrow-link";
import { Container } from "./ui/container";
import { SectionHeading } from "./ui/section-heading";

type Clause = { label: string; title: string; body: string };

const clauses: Clause[] = [
  {
    label: "Who we are",
    title: "Foundry Studio Ltd",
    body: "Twelve people in Arch 41, Bermondsey, trading since 2016. The six on the studio page are the ones you meet; the other six keep the projects moving.",
  },
  {
    label: "What we keep",
    title: "One inbox, one repository",
    body: "Enquiries live in the studio inbox and project files in a private repository. We hold both for the engagement plus two years, then delete them, and sooner if you ask.",
  },
  {
    label: "Cookies",
    title: "None, and no banner",
    body: "No analytics, no pixels, nothing to dismiss. The only thing this site stores on your machine is whether you asked for dark mode.",
  },
  {
    label: "Invoicing",
    title: "Thirds, on thirty-day terms",
    body: "A third to book the slot, a third at direction sign-off, a third on handover. No day rates and no timesheets to argue about.",
  },
  {
    label: "Ownership",
    title: "Yours on final payment",
    body: "Outright, including the source files and the working drawings. We ask only to show the work in our portfolio, and we wait as long as you need.",
  },
  {
    label: "Complaints",
    title: "Sofia, inside five days",
    body: "Write to hello@foundry.studio and mark it for the studio director. A named person answers inside five working days, and it is never a form.",
  },
];

const registry = [
  { label: "Registered office", value: "Arch 41, Crimscott Street, London SE1 3JU" },
  { label: "VAT", value: "GB 214 8871 05" },
  { label: "This page updated", value: "March 2026" },
];

/**
 * The imprint. A studio running this theme as its own site has to publish its
 * registered details somewhere, and a page of dense grey type is the usual
 * answer — so this one is set like the rest of the theme instead: six clauses
 * in a hairline grid, then the company number at display size.
 *
 * The number is the page's oversized moment and it is deliberately proportional
 * rather than tabular: a standalone display figure, not a column of them
 * (themes/CONTRACT.md § Type scale).
 *
 * `showHeading` is `false` on `/legal`, and that is the whole of 2.2.1 here:
 * the page's masthead is the last surviving `page-header` in the theme, and a
 * second display heading 80px under it was the doubled lid the page-variety
 * survey was written about. The clause grid now starts where the masthead ends.
 */
type LegalNoticeProps = {
  /** `false` when a page-header already introduces the page. */
  showHeading?: boolean;
};

export function LegalNotice({ showHeading = true }: LegalNoticeProps) {
  /* On /legal the section heading is suppressed and the page masthead is the
     h1, so the clauses are the page's second level. */
  const Clause = showHeading ? "h3" : "h2";

  return (
    <section id="terms" className="border-b border-border bg-muted">
      <Container width="wide" className="py-12 sm:py-14 lg:py-16">
        {showHeading ? (
          <SectionHeading
            eyebrow="The small print"
            title="What we keep, what you own."
            lead="Six answers, and none of them need a solicitor to read."
            action={<ArrowLink href="/contact">Ask us anything else</ArrowLink>}
            className="mb-12"
          />
        ) : null}

        <ul className="grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {clauses.map((clause) => (
            <li
              key={clause.label}
              className="flex flex-col gap-4 bg-card p-7 lg:p-8"
            >
              <p className="font-mono type-label text-muted-foreground">
                {clause.label}
              </p>
              <Clause className="font-display type-d1 text-foreground">
                {clause.title}
              </Clause>
              <p className="type-small text-muted-foreground">{clause.body}</p>
            </li>
          ))}
        </ul>

        <div className="mt-12 grid gap-10 border-t border-border pt-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="font-mono type-label text-muted-foreground">
              Company number
            </p>
            <p className="mt-4 font-display type-d4 text-accent-foreground">
              09942310
            </p>
            <p className="mt-4 max-w-sm type-small text-muted-foreground">
              Foundry Studio Ltd, registered in England and Wales. The number on
              every invoice we send is this one.
            </p>
          </div>

          <dl className="grid gap-px self-start border border-border bg-border">
            {registry.map((entry) => (
              <div
                key={entry.label}
                className="flex flex-col gap-1.5 bg-card p-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
              >
                <dt className="font-mono type-label text-muted-foreground">
                  {entry.label}
                </dt>
                <dd className="type-small text-foreground">{entry.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </section>
  );
}
