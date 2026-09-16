import { Container } from "./ui/container";
import { SectionHeading } from "./ui/section-heading";

const phases = [
  {
    index: "01",
    title: "Read the room",
    window: "Week 1–2",
    body: "Interviews with your team, your customers and your two nearest competitors. We come back with one page: what you are, what you are not, and the thing nobody in the building has said out loud.",
    output: "Positioning page · fixed quote",
  },
  {
    index: "02",
    title: "Draw the line",
    window: "Week 2–4",
    body: "Three directions, presented in context — on a sign, on a phone, on an invoice. You choose one. We do not come back with a fourth; that is a decision, not a menu.",
    output: "Three routes · one signed direction",
  },
  {
    index: "03",
    title: "Build it out",
    window: "Week 4–8",
    body: "The system: logotype, type scale, colour with real contrast numbers, layout, motion, components. Documented as we go, in the open, in a repo you already have access to.",
    output: "Working system · living documentation",
  },
  {
    index: "04",
    title: "Hand it over",
    window: "Week 8+",
    body: "Source files, a written system and a half-day session with the people who will run it. Then a quarter of on-call, because the first quarter is when systems break.",
    output: "Handover session · 90 days on call",
  },
];

export function Process() {
  return (
    <section id="process" className="border-b border-border bg-muted">
      <Container className="py-12 sm:py-14 lg:py-16">
        <SectionHeading
          eyebrow="How it runs"
          title="Four phases. No stage gates you didn't ask for."
          lead="An eight-week identity looks like this; longer projects stretch phase three and nothing else."
          className="mb-14"
        />

        <ol className="grid gap-px border border-border bg-border lg:grid-cols-4">
          {phases.map((phase) => (
            <li key={phase.index} className="flex flex-col gap-5 bg-card p-7 lg:p-8">
              <div className="flex items-baseline justify-between gap-4">
                <span className="font-mono type-small text-accent-foreground">
                  {phase.index}
                </span>
                <span className="font-mono type-label text-muted-foreground">
                  {phase.window}
                </span>
              </div>
              <h3 className="font-display type-d1 text-foreground">
                {phase.title}
              </h3>
              <p className="type-small text-muted-foreground">
                {phase.body}
              </p>
              <p className="mt-auto border-t border-border pt-5 font-mono type-label text-secondary-foreground">
                {phase.output}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
