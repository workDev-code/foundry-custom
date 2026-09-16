import { ArrowLink } from "./ui/arrow-link";
import { Badge } from "./ui/badge";
import { Container } from "./ui/container";
import { SectionHeading } from "./ui/section-heading";

/* The card carries the whole role, so the link applies rather than expanding:
   Foundry has no /careers routes and a two-role studio does not need them. */
const roles = [
  {
    title: "Senior Brand Designer",
    location: "London · Arch 41, four days in",
    contract: "Permanent",
    salary: "£58–68k",
    body: "You will lead identity work from week one, present it yourself, and draw more than you deck. We are looking for someone whose portfolio has one project they are still slightly angry about.",
    href: "mailto:jobs@foundry.studio?subject=Senior%20Brand%20Designer",
  },
  {
    title: "Design Engineer",
    location: "Remote · UK or EU timezone",
    contract: "Permanent",
    salary: "£65–78k",
    body: "React, Tailwind and strong opinions about type rendering. You will own the design systems we ship to clients, and the tooling that keeps six of them from drifting apart.",
    href: "mailto:jobs@foundry.studio?subject=Design%20Engineer",
  },
];

export function OpenRoles() {
  return (
    <section id="roles" className="border-b border-border bg-muted">
      <Container className="py-12 sm:py-14 lg:py-16">
        <SectionHeading
          eyebrow="Open roles"
          title="Two seats, and a kettle that needs replacing."
          lead="We hire slowly, reply within a week, and pay for any take-home test."
          className="mb-14"
        />

        <ul className="grid gap-px border border-border bg-border lg:grid-cols-2">
          {roles.map((role) => (
            <li key={role.title} className="flex flex-col gap-6 bg-card p-7 lg:p-9">
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone="neutral">{role.contract}</Badge>
                <Badge tone="outline">{role.salary}</Badge>
              </div>
              <div>
                <h3 className="font-display type-d2 text-foreground">
                  {role.title}
                </h3>
                <p className="mt-3 font-mono type-label text-muted-foreground">
                  {role.location}
                </p>
              </div>
              <p className="type-small text-muted-foreground">
                {role.body}
              </p>
              <div className="mt-auto border-t border-border pt-6">
                <ArrowLink href={role.href}>Apply for this role</ArrowLink>
              </div>
            </li>
          ))}
        </ul>

        <p className="mt-8 max-w-2xl type-small text-muted-foreground">
          No agencies, and no speculative work as part of an application. If
          nothing here fits, write to{" "}
          <a
            href="mailto:jobs@foundry.studio"
            className="rounded-themed text-accent-foreground underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          >
            jobs@foundry.studio
          </a>{" "}
          anyway — two of the twelve arrived that way.
        </p>
      </Container>
    </section>
  );
}
