import { getWorkCase } from "../fixtures/foundry";
import { Container } from "./ui/container";
import { Eyebrow } from "./ui/badge";
import { Monogram } from "./ui/monogram";

const halcyonCase = getWorkCase("halcyon-rail");

const lead = {
  quote:
    "Two agencies wanted to talk about our purpose. Foundry turned up in week three with a name, a livery and a printed timetable.",
  name: "Erin Vasquez",
  role: `Chief Marketing Officer, ${halcyonCase.client}`,
};

/**
 * One quote, on one page. Foundry's other two client quotes now sit beside the
 * claims they support — Dan Osei inside the £14k design-systems ledger row, and
 * Priya Marlow inside the Marlow & Kite case entry — rather than pooled here and
 * repeated verbatim on three routes.
 */
export function Testimonial() {
  return (
    <section className="border-b border-border bg-muted">
      <Container className="py-20 sm:py-28 lg:py-32">
        <figure className="max-w-4xl">
          {/* No quote glyph: the pull-quote already opens with a real &ldquo;,
              and the same mark twice is a tell. Foundry opens sections with a
              mono slug, so this one does too. */}
          <Eyebrow>In their words</Eyebrow>
          <blockquote className="mt-6 font-display type-d3 text-balance text-foreground">
            {/* hang-quote pulls the opening mark outside the measure so line 1
                aligns optically with the lines under it. */}
            <p className="hang-quote">&ldquo;{lead.quote}&rdquo;</p>
          </blockquote>
          <figcaption className="mt-10 flex items-center gap-4">
            <Monogram name={lead.name} tone="accent" />
            <div className="type-small">
              <p className="font-medium text-foreground">{lead.name}</p>
              <p className="text-muted-foreground">{lead.role}</p>
            </div>
          </figcaption>
        </figure>
      </Container>
    </section>
  );
}
