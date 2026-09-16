import { Container } from "./ui/container";
import { Disclosure } from "./ui/accordion-disclosure";
import { Eyebrow } from "./ui/badge";

type QuestionSet = "engagement" | "working";

type Question = { q: string; a: string };

const sets: Record<QuestionSet, { eyebrow: string; title: string; items: Question[] }> = {
  engagement: {
    eyebrow: "Before you ask",
    title: "The questions that come up on the first call.",
    items: [
      {
        q: "What does a brand cost?",
        a: "The ledger above is honest about where it starts. A small identity for a founder-led company lands near £8k. A full identity for a funded company, with naming and a design system, usually runs £24k to £60k. We quote a fixed price after a paid two-week discovery, never before — a number given without the discovery is a guess dressed as a quote.",
      },
      {
        q: "Who actually does the work?",
        a: "The six people on the studio page, plus six more who keep projects moving. We do not subcontract the thinking, and the person who pitched your project is the person who draws it. If that changes mid-project, we tell you the day it changes.",
      },
      {
        q: "What if we only need part of it?",
        a: "Common, and fine. Roughly a third of our work is a design system for a brand somebody else made, or a website for an identity we did not draw. We will say so if we think the part you want will not survive without the part you skipped.",
      },
      {
        q: "How far ahead are you booked?",
        a: "Usually six to ten weeks. We hold four project slots and two are open from November. Discovery can start sooner — it does not need the full studio.",
      },
      {
        q: "Do you work with in-house teams?",
        a: "Most of our best work is alongside one. We run the system and the hard calls; your team runs the volume. The handover session is built for exactly this, and the retainer exists for the year afterwards.",
      },
      {
        q: "Will you pitch for free?",
        a: "No. Not for a logo, not for a homepage, not for a chance at a bigger project later. Speculative work is paid for by every client who did not commission it, and we would rather not run a studio like that.",
      },
    ],
  },
  working: {
    eyebrow: "Working together",
    title: "How the practical side works.",
    items: [
      {
        q: "How do you invoice?",
        a: "A third to book the slot, a third at the direction sign-off, a third on handover. Thirty-day terms, no day rates, no timesheets to argue about.",
      },
      {
        q: "Who owns the work?",
        a: "You do, on final payment — outright, including the source files and the working drawings. We ask only to show it in our portfolio, and we will wait as long as you need before we do.",
      },
      {
        q: "Where do you work?",
        a: "Arch 41 in Bermondsey, four days a week. We travel for kick-off and for the reveal; everything between runs on a shared repo and a Thursday call.",
      },
      {
        q: "What happens after handover?",
        a: "Ninety days on call, included. After that, the studio retainer buys a day a week of everyone, with one month’s notice on either side.",
      },
    ],
  },
};

type FaqProps = { variant?: QuestionSet };

/**
 * The objection list, on `ui/accordion-disclosure` since 2.10.0.
 *
 * Still a native `<details>`, still keyboard operable with the script switched
 * off, still the same ruled row — the part renders the element this section
 * already used and the recipe beside it is the surface this section already
 * shipped. What arrived with the swap is the row that was missing: **Escape
 * closes the answer and puts focus back on the question**, and a `+` inside a
 * `+` would close only the inner one. Neither was true here at 2.9.2, and
 * `grep -rn "Escape" src/` returned nothing.
 *
 * Two question sets ship; pick one per page with the `variant` prop.
 */
export function Faq({ variant = "engagement" }: FaqProps) {
  const set = sets[variant];

  return (
    <section id="faq" className="border-b border-border bg-background">
      <Container className="py-20 sm:py-28 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Eyebrow>{set.eyebrow}</Eyebrow>
            <h2 className="mt-5 font-display type-d3 text-balance text-foreground">
              {set.title}
            </h2>
          </div>

          <div className="border-t border-border">
            {/* The row, the ramp, the printed index and the ring at its one
                offset are all in the recipe beside the part
                (`ui/accordion-disclosure.tsx`); this section decides only which
                questions get asked. */}
            {set.items.map((item) => (
              <Disclosure key={item.q} summary={item.q} headingLevel={3}>
                <p>{item.a}</p>
              </Disclosure>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
