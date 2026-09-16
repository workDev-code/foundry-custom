import { Container } from "./ui/container";
import { SectionHeading } from "./ui/section-heading";

const capabilities = [
  {
    title: "Research & positioning",
    body: "Twelve to twenty interviews with your team, your customers and the two competitors you are quietly worried about. One page of findings, not forty.",
    items: ["Stakeholder interviews", "Category audit", "Positioning statement"],
  },
  {
    title: "Naming & trademark",
    body: "A longlist you will hate, a shortlist you will argue about, and a final three that survive a UK/EU screen and a .com search.",
    items: ["Longlist", "Screening", "Registration support"],
  },
  {
    title: "Logotype & lettering",
    body: "Drawn, not chosen. Custom letterforms where the budget carries them, and a licensed pairing where it does not.",
    items: ["Wordmark", "Monogram", "Custom lettering"],
  },
  {
    title: "Colour, type & motion",
    body: "A palette checked for contrast at the values you publish, a type scale with real steps, and six frames of motion so it moves the same everywhere.",
    items: ["Palette & contrast", "Type scale", "Motion principles"],
  },
  {
    title: "Tokens & components",
    body: "The system as code: semantic tokens, a component library, and documentation that lives next to the components rather than in a folder nobody opens.",
    items: ["Design tokens", "Component library", "Usage docs"],
  },
  {
    title: "Build & handover",
    body: "Next.js and Tailwind, shipped to your repo with a half-day session for the people who inherit it. We leave; the system does not.",
    items: ["Front-end build", "CMS setup", "Handover session"],
  },
];

export function Capabilities() {
  return (
    <section id="capabilities" className="border-b border-border bg-background">
      <Container width="wide" className="py-16 sm:py-20 lg:py-24">
        <SectionHeading
          eyebrow="What's in the box"
          title="Six capabilities, mixed to fit the brief."
          lead="Every engagement draws on these; we tell you the proportion before you sign."
          className="mb-14"
        />

        <ul className="grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((capability) => (
            <li key={capability.title} className="flex flex-col gap-5 bg-card p-7 lg:p-8">
              <h3 className="font-display type-d1 text-foreground">
                {capability.title}
              </h3>
              <p className="type-small text-muted-foreground">
                {capability.body}
              </p>
              <ul className="mt-auto flex flex-col gap-2 border-t border-border pt-5 font-mono type-label text-muted-foreground">
                {capability.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
