import { getWorkCase } from "../fixtures/foundry";
import { Badge, Eyebrow } from "./ui/badge";
import { ArrowLink } from "./ui/arrow-link";
import { Container } from "./ui/container";
import { SectionHeading } from "./ui/section-heading";

const verityCase = getWorkCase("verity-health");

type Service = {
  index: string;
  name: string;
  price: string;
  duration: string;
  summary: string;
  deliverables: string[];
  /** One row is called out as the studio's most requested engagement. */
  featured?: boolean;
  /** Proof sits beside the claim it supports, not pooled at the page foot. */
  proof?: { quote: string; name: string; role: string };
};

const services: Service[] = [
  {
    index: "01",
    name: "Brand identity",
    price: "from £8k",
    duration: "4–6 weeks",
    summary:
      "Wordmark, palette, a type system, and the rules that keep it honest after we leave.",
    deliverables: ["Logotype", "Type & colour", "Guidelines"],
  },
  {
    index: "02",
    name: "Naming & verbal identity",
    price: "from £4k",
    duration: "2–3 weeks",
    summary:
      "A name that clears a trademark screen, and a voice that survives a legal review intact.",
    deliverables: ["Longlist", "Screening", "Tone of voice"],
  },
  {
    index: "03",
    name: "Design systems",
    price: "from £14k",
    duration: "6–8 weeks",
    summary:
      "Tokens, components and documentation your engineers will actually open on a Tuesday.",
    deliverables: ["Tokens", "Component library", "Handover"],
    featured: true,
    proof: {
      quote:
        "The design system paid for itself in a quarter. Our engineers stopped arguing about spacing and started shipping.",
      name: "Dan Osei",
      role: `VP Engineering, ${verityCase.client}`,
    },
  },
  {
    index: "04",
    name: "Websites",
    price: "from £18k",
    duration: "8–12 weeks",
    summary:
      "Designed and built. Next.js and Tailwind, with a CMS your marketing team can hold.",
    deliverables: ["Design", "Build", "CMS"],
  },
  {
    index: "05",
    name: "Editorial & print",
    price: "from £5k",
    duration: "2–4 weeks",
    summary:
      "Reports, catalogues, and the annual that nobody in the building dreads laying out.",
    deliverables: ["Art direction", "Layout", "Print management"],
  },
  {
    index: "06",
    name: "Studio retainer",
    price: "£6k / month",
    duration: "rolling",
    summary:
      "A day a week of the whole studio, for the year after launch. One month’s notice, either way.",
    deliverables: ["Standing slot", "Priority queue", "Quarterly review"],
  },
];

type ServicesLedgerProps = {
  /**
   * Which head row the ledger carries.
   *
   * `"section"` — the shared `SectionHeading` (h2), for a ledger that sits
   * inside a longer page. `"page"` — the ledger opens the route, so it carries
   * the page's own h1 as its head row above rule 01 and there is no separate
   * masthead section above it.
   */
  heading?: "section" | "page";
};

/**
 * THE SIGNATURE — the ruled ledger row. A hairline-ruled list where each row is
 * a mono index, a display-size name and a right-aligned figure, with one row
 * tinted. It recurs on `/`, `/services` and `/work`; the three instances differ
 * in what the right column carries (price · outcome · index) so the device
 * reads as a system rather than as repetition.
 *
 * The rules stay on the type area; the tint of the featured row runs to the
 * band edge instead — a highlighted entry in a printed ledger does run to the
 * trim, and it is the page's container break.
 *
 * 2.2.1 gave it the page head. `/services` used to open with the shared
 * masthead — the fifth page in a row to do so — and then repeat the ledger's
 * own from-price and duration columns as three stat cards above it. The
 * signature section now opens the page it names: eyebrow and h1 as the head
 * row, rule 01 `Brand identity · from £8k · 4–6 weeks` in the first viewport.
 */
export function ServicesLedger({ heading = "section" }: ServicesLedgerProps) {
  const opensPage = heading === "page";
  /* With no section h2 above them, the rows ARE the page's second level. The
     step still owns the size; only the tag moves. */
  const Row = opensPage ? "h2" : "h3";

  return (
    <section
      id="ledger"
      className={[
        "border-b border-border bg-muted",
        opensPage
          ? "pb-20 pt-14 sm:pb-28 sm:pt-16 lg:pb-32 lg:pt-20"
          : "py-20 sm:py-28 lg:py-32",
      ].join(" ")}
    >
      {opensPage ? (
        <Container className="mb-10 sm:mb-12">
          <Eyebrow>Services</Eyebrow>
          <h1 className="mt-8 max-w-4xl font-display type-d3 text-balance text-foreground">
            Published prices, because you asked.
          </h1>
          <p className="mt-8 max-w-2xl type-lead text-muted-foreground">
            Six engagements, what each starts at, and how long it takes.
          </p>
        </Container>
      ) : (
        <Container className="mb-14">
          <SectionHeading
            eyebrow="Services"
            title="Six things we do, and what they cost."
            lead="Real starting prices, not ‘pricing on application’, fixed after a paid discovery."
            action={<ArrowLink href="/services">How an engagement runs</ArrowLink>}
          />
        </Container>
      )}

      <ol>
        {services.map((service, position) => (
          <li
            key={service.index}
            className={service.featured ? "bg-accent" : undefined}
          >
            <Container
              className={[
                "grid gap-5 py-8 sm:py-10 lg:grid-cols-[3.5rem_1fr_16rem] lg:items-baseline lg:gap-10",
                "border-b border-border",
                position === 0 ? "border-t" : "",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              <span className="font-mono type-lead text-accent-foreground">
                {service.index}
              </span>

              <div className="min-w-0">
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
                  <Row className="font-display type-d2 text-foreground">
                    {service.name}
                  </Row>
                  {service.featured ? (
                    <Badge tone="solid">Most requested</Badge>
                  ) : null}
                </div>
                <p className="mt-4 max-w-xl type-body text-muted-foreground">
                  {service.summary}
                </p>
                <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 font-mono type-label text-muted-foreground">
                  {service.deliverables.map((deliverable) => (
                    <li key={deliverable}>{deliverable}</li>
                  ))}
                </ul>
                {service.proof ? (
                  <figure className="mt-6 max-w-xl border-t border-border pt-5">
                    <blockquote className="type-body text-foreground">
                      <p>&ldquo;{service.proof.quote}&rdquo;</p>
                    </blockquote>
                    <figcaption className="mt-3 font-mono type-label text-accent-foreground">
                      {service.proof.name} · {service.proof.role}
                    </figcaption>
                  </figure>
                ) : null}
              </div>

              <div className="flex items-baseline justify-between gap-4 lg:flex-col lg:items-end lg:gap-2">
                <p className="font-display type-d2 tabular-nums text-foreground">
                  {service.price}
                </p>
                <p className="font-mono type-label text-muted-foreground">
                  {service.duration}
                </p>
              </div>
            </Container>
          </li>
        ))}
      </ol>

      <Container>
        <p className="mt-8 max-w-2xl type-small text-muted-foreground">
          Prices exclude VAT, print and third-party licences. Discovery is £2,400
          and comes off the project fee if you go ahead. Charities and B Corps
          pay 80%; we do not do spec work at any price.
        </p>
      </Container>
    </section>
  );
}
