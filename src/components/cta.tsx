import { ArrowRight } from "lucide-react";
import { ButtonLink } from "./ui/button";
import { Container } from "./ui/container";
import { Eyebrow } from "./ui/badge";

const details = [
  { label: "Reply time", value: "Within one working day" },
  { label: "First call", value: "30 minutes, no deck" },
  { label: "Currently booking", value: "From November, two slots" },
];

export function Cta() {
  return (
    <section id="contact" className="border-b border-border bg-background">
      <Container className="py-20 sm:py-28 lg:py-32">
        <div className="rounded-themed border border-border bg-accent p-8 sm:p-12 lg:p-16">
          <div className="grid gap-10 lg:grid-cols-[7fr_5fr] lg:items-end lg:gap-16">
            <div className="max-w-2xl">
              <Eyebrow>New business</Eyebrow>
              <h2 className="mt-5 font-display type-d3 text-balance text-foreground">
                Tell us what you&apos;re building.
              </h2>
              <p className="mt-6 type-lead text-muted-foreground">
                Bring the messy version — the half-finished deck, the name you
                are not sure about, the site you have stopped showing people.
                We will tell you honestly whether we are the right studio for it,
                and who is if we are not.
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href="mailto:hello@foundry.studio" size="lg">
                  Email the studio
                  <ArrowRight
                    className="size-4"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </ButtonLink>
                <ButtonLink href="/services" variant="secondary" size="lg">
                  Read the ledger first
                </ButtonLink>
              </div>
            </div>

            <dl className="flex flex-col gap-5 border-t border-border pt-8 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
              {details.map((detail) => (
                <div key={detail.label}>
                  <dt className="font-mono type-label text-muted-foreground">
                    {detail.label}
                  </dt>
                  <dd className="mt-2 type-body text-foreground">
                    {detail.value}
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
