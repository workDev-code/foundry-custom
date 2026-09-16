import { Container } from "./ui/container";
import { Eyebrow } from "./ui/badge";

const numbers = [
  { value: "31", label: "Companies since 2016" },
  { value: "4", label: "Projects at a time" },
  { value: "94%", label: "Of work from referral" },
  { value: "7 wks", label: "Median engagement" },
];

export function Manifesto() {
  return (
    <section id="studio" className="border-b border-border bg-background">
      <Container className="py-16 sm:py-20 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Eyebrow>The studio</Eyebrow>
            <h2 className="mt-5 font-display type-d3 text-balance text-foreground">
              We sell the twenty minutes after the reveal.
            </h2>
          </div>

          <div className="max-w-2xl">
            <p className="type-lead text-foreground">
              Most studios sell process — a diagram with five arrows and a word
              like <em>immersion</em> in the middle of it.
            </p>
            <p className="mt-6 type-body text-muted-foreground">
              We sell the twenty minutes after the reveal, when the room goes
              quiet and somebody finally says: that&apos;s us. Everything before
              it is in service of that moment — the interviews, the three hundred
              rejected wordmarks, the argument about the baseline grid that ran
              until nine on a Thursday.
            </p>
            <p className="mt-6 type-body text-muted-foreground">
              We are twelve people in a railway arch. We take four projects at a
              time, which means the person who pitched your work is the person
              who draws it. There is no new business team. There is Nadia, and
              she answers her own email.
            </p>

            <dl className="mt-12 grid grid-cols-2 gap-px border border-border bg-border sm:grid-cols-4">
              {numbers.map((item) => (
                /* flex-col-reverse renders the figure above its label while the
                   DOM keeps <dt> before <dd> — one label, announced once. */
                <div
                  key={item.label}
                  className="flex flex-col-reverse gap-2 bg-card p-5"
                >
                  <dt className="font-mono type-label text-muted-foreground">
                    {item.label}
                  </dt>
                  <dd className="font-display type-d2 tabular-nums text-foreground">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Container>
    </section>
  );
}
