import type { ReactNode } from "react";
import manifest from "../../theme.json";
import { Capabilities } from "../components/capabilities";
import { ClientBand } from "../components/client-band";
import { ContactDesk } from "../components/contact-desk";
import { Cta } from "../components/cta";
import { EnquiryForm } from "../components/enquiry-form";
import { Faq } from "../components/faq";
import { Hero } from "../components/hero";
import { JournalEntry } from "../components/journal-entry";
import { JournalNotes } from "../components/journal-notes";
import { LegalNotice } from "../components/legal-notice";
import { Manifesto } from "../components/manifesto";
import { OpenRoles } from "../components/open-roles";
import { PageHeader } from "../components/page-header";
import { Process } from "../components/process";
import { SelectedWork } from "../components/selected-work";
import { ServicesLedger } from "../components/services-ledger";
import { SiteFooter } from "../components/site-footer";
import { SiteHeader } from "../components/site-header";
import { TeamGrid } from "../components/team-grid";
import { Testimonial } from "../components/testimonial";
import { WorkIndex } from "../components/work-index";
import { getWorkCase, TEAM_MEMBERS } from "../fixtures/foundry";
import { ArrowLink } from "../components/ui/arrow-link";
import { Badge, Eyebrow } from "../components/ui/badge";
import { Button, ButtonLink } from "../components/ui/button";
import { Container } from "../components/ui/container";
import { DisclosureSpecimen } from "../components/ui/accordion-disclosure";
import { DialogLive, DialogSpecimen } from "../components/ui/dialog";
import { Field, Input, Select, Textarea } from "../components/ui/field";
import { FoundryMark } from "../components/ui/icons";
import { ModeToggle } from "../components/ui/mode-toggle";
import { Monogram } from "../components/ui/monogram";
import { Plate } from "../components/ui/plate";
import { SectionHeading } from "../components/ui/section-heading";

const sectionCount = manifest.components.filter(
  (component) => !component.name.startsWith("ui/"),
).length;
const primitiveCount = manifest.components.filter((component) =>
  component.name.startsWith("ui/"),
).length;
const tokenCount = Object.keys(manifest.tokens).length;

/**
 * Foundry — the living styleguide (component-showcase contract).
 *
 * Every section and primitive is rendered once, with its shipped content, inside
 * a labelled frame carrying `data-component="<manifest name>"`. That attribute
 * is the contract the screenshots pipeline captures from; the visible label and
 * the attribute come from the same string, so they cannot drift.
 *
 * Two things about this page are deliberate and documented in AGENTS.md:
 * the specimen bed is `bg-secondary` (the one surface no section band uses, so
 * every frame keeps its edge in both modes), and its opening `PageHeader` owns
 * the page's sole h1. The three route-opener specimens render at heading level
 * two without changing their visual classes.
 *
 * The page has no mode toggle of its own — the preview stage flips light and
 * dark around it — but the `ui` frame's ModeToggle specimen is the real control
 * and does flip this page when clicked. A specimen that did nothing would not
 * be the component.
 */

/* ---------------------------------------------------------------------------
   Styleguide chrome. Page-local on purpose — none of it is part of the theme's
   component inventory, so it never becomes a file in src/components/.
--------------------------------------------------------------------------- */

function Slug({ name, file }: { name: string; file: string }) {
  return (
    <div className="flex flex-col gap-1 pb-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
      <p className="font-mono type-label text-foreground">
        {name}
      </p>
      <p className="font-mono type-caption text-muted-foreground">{file}</p>
    </div>
  );
}

type FrameProps = {
  /** Must match the component's name in theme.json — it is the capture key. */
  name: string;
  file: string;
  note?: string;
  children: ReactNode;
};

function Frame({ name, file, note, children }: FrameProps) {
  return (
    <div>
      <Slug name={name} file={file} />
      {/* The frame: hairline box on the sand bed, so section backgrounds
          (bg-background and bg-muted alike) keep an edge in both modes. No
          overflow clipping — it would become the scroll container and kill the
          sticky headings in manifesto and faq. */}
      <div data-component={name} className="rounded-none border border-border">
        {children}
      </div>
      {note ? (
        <p className="mt-3 max-w-3xl type-small text-muted-foreground">
          {note}
        </p>
      ) : null}
    </div>
  );
}

/** A titled block inside the tokens panel. Named `TokenGroup` rather than
 *  `Plate` since 2.4.0: `Plate` now means one thing in this theme, the image
 *  primitive in `ui/plate.tsx`, and two Plates would be a term collision in the
 *  one file whose job is to name every part exactly once. */
function TokenGroup({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <p className="pb-3 font-mono type-label text-foreground">
        {label}
      </p>
      {children}
    </div>
  );
}

/** The mono caption under a specimen. */
function Caption({ children }: { children: ReactNode }) {
  return (
    <p className="mt-3 font-mono type-caption text-muted-foreground">{children}</p>
  );
}

const showcaseCase = getWorkCase("halcyon-rail");

/* ---------------------------------------------------------------------------
   Tokens panel data. Values are never written here — each cell renders the
   variable through its semantic utility, so this page recolours with a rebrand.
--------------------------------------------------------------------------- */

const palette = [
  {
    surface: "bg-background",
    text: "text-foreground",
    name: "--background",
    pair: "--foreground",
    note: "Cool steel paper. Every page starts on it.",
  },
  {
    surface: "bg-card",
    text: "text-card-foreground",
    name: "--card",
    pair: "--card-foreground",
    note: "The only pure white: a sheet laid on the paper.",
  },
  {
    surface: "bg-muted",
    text: "text-muted-foreground",
    name: "--muted",
    pair: "--muted-foreground",
    note: "The alternating band, and quieter copy on it.",
  },
  {
    surface: "bg-secondary",
    text: "text-secondary-foreground",
    name: "--secondary",
    pair: "--secondary-foreground",
    note: "Steel wash. Ledger headers, monogram tiles, this page.",
  },
  {
    surface: "bg-accent",
    text: "text-accent-foreground",
    name: "--accent",
    pair: "--accent-foreground",
    note: "Coral tint, with the darker coral that carries small text.",
  },
  {
    surface: "bg-primary",
    text: "text-primary-foreground",
    name: "--primary",
    pair: "--primary-foreground",
    note: "The coral. Display type, fills and marks.",
  },
];

const typeScale: { role: string; classes: string; specimen: ReactNode }[] = [
  {
    role: "Display d4 — hero h1",
    classes: "font-display type-d4 · 5.0625rem / 1.05 / −0.03em",
    specimen: (
      <p className="font-display type-d4 text-foreground">
        Carry <span className="text-primary">weight.</span>
      </p>
    ),
  },
  {
    role: "Display d3 — page h1, section h2",
    classes: "font-display type-d3 · 3.375rem / 1.1 / −0.02em",
    specimen: (
      <p className="font-display type-d3 text-foreground">Published prices.</p>
    ),
  },
  {
    role: "Display d2 — row h3, figures",
    classes: "font-display type-d2 · 2.25rem / 1.2 / −0.01em",
    specimen: (
      <p className="font-display type-d2 text-foreground">
        {showcaseCase.client}
      </p>
    ),
  },
  {
    role: "Display d1 — card h3, wordmark",
    classes: "font-display type-d1 · 1.5rem / 1.25 / −0.01em",
    specimen: (
      <p className="font-display type-d1 text-foreground">Design systems</p>
    ),
  },
  {
    role: "Lead",
    classes: "type-lead · 1.125rem / 1.6",
    specimen: (
      <p className="type-lead text-muted-foreground">
        We quote a fixed price after a paid discovery, never before.
      </p>
    ),
  },
  {
    role: "Body",
    classes: "type-body · 1rem / 1.55",
    specimen: (
      <p className="type-body text-muted-foreground">
        Wordmark, palette, a type system, and the rules that keep it honest
        after we leave.
      </p>
    ),
  },
  {
    role: "Small",
    classes: "type-small · 0.875rem / 1.45",
    specimen: (
      <p className="type-small text-muted-foreground">
        Fixed price, not a day rate.
      </p>
    ),
  },
  {
    role: "Label / eyebrow",
    classes: "font-mono type-label · 0.75rem / 1.4 / +0.08em, uppercase",
    specimen: <Eyebrow>Before you ask</Eyebrow>,
  },
  {
    role: "Figures",
    classes: "font-display type-d2 tabular-nums, mono type-label metadata",
    specimen: (
      <p className="flex flex-wrap items-baseline gap-4">
        <span className="font-display type-d2 tabular-nums text-foreground">
          £8,000
        </span>
        <span className="font-mono type-label text-muted-foreground">
          4–6 wks
        </span>
      </p>
    ),
  },
];

/* ---------------------------------------------------------------------------
   The page.
--------------------------------------------------------------------------- */

export default function ComponentsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background font-sans text-foreground antialiased">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-themed focus:bg-primary focus:px-4 type-small focus:py-2 focus:font-medium focus:text-primary-foreground"
      >
        Skip to content
      </a>

      {/* site-header, in context — the frame is the capture key, not a box. */}
      <div data-component="site-header">
        <SiteHeader />
      </div>
      <div className="border-b border-border bg-secondary">
        <Container width="wide">
          <p className="py-2.5 font-mono type-label text-muted-foreground">
            site-header · src/components/site-header.tsx
          </p>
        </Container>
      </div>

      <main id="main" className="flex-1">
        <PageHeader
          eyebrow="Design system"
          title="Every part, and where it lives."
          lead={`${sectionCount} sections, ${primitiveCount} primitives and ${tokenCount} tokens, rendered from the theme.css that ships with the download.`}
          facts={[
            { label: "Sections", value: String(sectionCount) },
            { label: "Primitives", value: String(primitiveCount) },
            { label: "Tokens", value: `${tokenCount}, two modes` },
          ]}
        />

        {/* ---- Tokens ---------------------------------------------------- */}
        <section className="border-b border-border bg-secondary">
          <Container width="wide" className="py-16 sm:py-20">
            <SectionHeading
              eyebrow="The palette"
              title={`${tokenCount} tokens, two modes.`}
              lead="Every value below is read from theme.css at render time, so a rebrand recolours this page with the theme."
            />

            <div className="mt-12 flex flex-col gap-12">
              <TokenGroup label="Every token">
                <div className="grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
                  {palette.map((entry) => (
                    <div key={entry.name} className="bg-card p-5">
                      <div
                        className={`flex h-20 items-end rounded-none border border-border p-3 ${entry.surface}`}
                      >
                        <span className={`font-mono type-caption ${entry.text}`}>
                          Aa
                        </span>
                      </div>
                      <p className="mt-4 font-mono type-label text-foreground">
                        {entry.name}
                      </p>
                      <p className="mt-1.5 font-mono type-caption text-muted-foreground">
                        {entry.pair}
                      </p>
                      <p className="mt-3 type-small text-muted-foreground">
                        {entry.note}
                      </p>
                    </div>
                  ))}

                  {/* Hairline and focus ring: neither is a text colour. */}
                  <div className="bg-card p-5">
                    <div className="flex h-20 items-center justify-center rounded-none border border-border bg-muted">
                      <span className="size-8 rounded-themed bg-secondary outline-2 outline-offset-2 outline-ring" />
                    </div>
                    <p className="mt-4 font-mono type-label text-foreground">
                      --border
                    </p>
                    <p className="mt-1.5 font-mono type-caption text-muted-foreground">
                      --ring
                    </p>
                    <p className="mt-3 type-small text-muted-foreground">
                      Hairlines rule the page. The ring is the darker coral, so
                      focus survives every surface.
                    </p>
                  </div>

                  {/* The three tokens that are not colour. */}
                  <div className="bg-card p-5">
                    <div className="flex h-20 items-center gap-3 rounded-none border border-border bg-muted px-4">
                      <span className="size-10 rounded-themed bg-secondary" />
                      <span className="size-10 rounded-none bg-secondary" />
                      <span className="size-1.5 rounded-full bg-primary" />
                    </div>
                    <p className="mt-4 font-mono type-label text-foreground">
                      --radius 0.25rem
                    </p>
                    <p className="mt-1.5 font-mono type-caption text-muted-foreground">
                      --font-sans · --font-mono
                    </p>
                    <p className="mt-3 type-small text-muted-foreground">
                      One radius, nearly square. Round is for status dots and
                      nothing else.
                    </p>
                  </div>
                </div>
              </TokenGroup>

              <TokenGroup label="Type scale">
                <dl className="rounded-none border border-border bg-card">
                  {typeScale.map((row) => (
                    <div
                      key={row.role}
                      className="flex flex-col gap-4 border-b border-border p-5 last:border-b-0 sm:p-6 lg:flex-row lg:items-baseline lg:gap-8"
                    >
                      <dt className="font-mono type-label text-muted-foreground lg:w-40 lg:shrink-0">
                        {row.role}
                      </dt>
                      <dd className="min-w-0 flex-1">
                        {row.specimen}
                        <Caption>{row.classes}</Caption>
                      </dd>
                    </div>
                  ))}
                </dl>
              </TokenGroup>

              <TokenGroup label="Shape, rules and focus">
                <div className="grid gap-px border border-border bg-border lg:grid-cols-3">
                  <div className="bg-card p-6">
                    <p className="type-small text-muted-foreground">
                      Chips, cards and buttons share one radius; full-bleed
                      plates are square; the dot is a status dot.
                    </p>
                    <div className="mt-5 flex items-end gap-5">
                      <div>
                        <span className="block size-12 rounded-themed bg-secondary" />
                        <Caption>rounded-themed</Caption>
                      </div>
                      <div>
                        <span className="block size-12 rounded-none bg-secondary" />
                        <Caption>rounded-none</Caption>
                      </div>
                      <div>
                        <span className="block size-1.5 rounded-full bg-primary" />
                        <Caption>rounded-full</Caption>
                      </div>
                    </div>
                  </div>

                  <div className="bg-card p-6">
                    <p className="type-small text-muted-foreground">
                      Sets of equal things sit in a hairline grid. Ordered lists
                      sit in ruled rows.
                    </p>
                    <div className="mt-5 grid grid-cols-2 gap-px border border-border bg-border">
                      <span className="h-10 bg-card" />
                      <span className="h-10 bg-card" />
                      <span className="h-10 bg-card" />
                      <span className="h-10 bg-card" />
                    </div>
                    <Caption>gap-px on bg-border, bg-card tiles</Caption>
                    <div className="mt-5 border-t border-border">
                      <p className="border-b border-border py-2.5 type-small text-muted-foreground">
                        Ruled row
                      </p>
                      <p className="border-b border-border py-2.5 type-small text-muted-foreground">
                        Ruled row
                      </p>
                    </div>
                    <Caption>border-t on the list, border-b on each item</Caption>
                  </div>

                  <div className="bg-card p-6">
                    <p className="type-small text-muted-foreground">
                      Three offsets, one per element type. Drawn here; in use
                      they appear on keyboard focus only.
                    </p>
                    <div className="mt-5 flex flex-col gap-6">
                      <div>
                        <span className="inline-flex h-9 items-center rounded-themed border border-border bg-card px-3.5 type-small text-foreground outline-2 outline-offset-2 outline-ring">
                          Control
                        </span>
                        <Caption>outline-offset-2</Caption>
                      </div>
                      <div>
                        <span className="block rounded-themed bg-muted p-3 type-small text-foreground -outline-offset-2 outline-2 outline-ring">
                          Full-bleed row
                        </span>
                        <Caption>-outline-offset-2</Caption>
                      </div>
                      <div>
                        <span className="rounded-themed type-small font-medium text-accent-foreground underline underline-offset-4 outline-2 outline-offset-4 outline-ring">
                          Inline link
                        </span>
                        <Caption>outline-offset-4</Caption>
                      </div>
                    </div>
                  </div>
                </div>
              </TokenGroup>
            </div>
          </Container>
        </section>

        {/* ---- Sections -------------------------------------------------- */}
        <section className="border-b border-border bg-secondary">
          <Container width="wide" className="py-16 sm:py-20">
            <SectionHeading
              eyebrow="The inventory"
              title={`${sectionCount} sections, one file each.`}
              lead="Each frame is the real component with its shipped content, labelled with the file it lives in."
            />

            <div className="mt-12 flex flex-col gap-14">
              <Frame
                name="hero"
                file="src/components/hero.tsx"
                note="Carries the h1 on the home page; this nested specimen keeps the same type and renders an h2."
              >
                <Hero headingLevel={2} />
              </Frame>

              <Frame name="client-band" file="src/components/client-band.tsx">
                <ClientBand />
              </Frame>

              <Frame
                name="selected-work"
                file="src/components/selected-work.tsx"
                note="Each row links to the matching entry on the work page."
              >
                <SelectedWork />
              </Frame>

              <Frame
                name="work-index"
                file="src/components/work-index.tsx"
                note="Every entry is anchored, which is why the theme has no per-case routes. The totals row closes the ledger; heading=&quot;page&quot; puts the route's h1 above entry 01."
              >
                <WorkIndex />
              </Frame>

              <Frame
                name="services-ledger"
                file="src/components/services-ledger.tsx"
                note="Shown with its section heading. Pass heading=&quot;page&quot; and the ledger carries the route's h1 as its own head row, which is how /services opens."
              >
                <ServicesLedger />
              </Frame>

              <Frame name="manifesto" file="src/components/manifesto.tsx">
                <Manifesto />
              </Frame>

              <Frame name="testimonial" file="src/components/testimonial.tsx">
                <Testimonial />
              </Frame>

              <Frame name="capabilities" file="src/components/capabilities.tsx">
                <Capabilities />
              </Frame>

              <Frame name="process" file="src/components/process.tsx">
                <Process />
              </Frame>

              <Frame
                name="faq"
                file="src/components/faq.tsx"
                note="The variant prop switches between the engagement and working question sets."
              >
                <Faq variant="engagement" />
              </Frame>

              <Frame
                name="team-grid"
                file="src/components/team-grid.tsx"
                note="Six 4:3 initials plates are followed by the studio photograph. On /team the heading=&quot;page&quot; variant makes the masthead the sheet's plateless first cell."
              >
                <TeamGrid />
              </Frame>

              <Frame name="open-roles" file="src/components/open-roles.tsx">
                <OpenRoles />
              </Frame>

              <Frame
                name="contact-desk"
                file="src/components/contact-desk.tsx"
                note="Three desks in a hairline grid, then the arch and the drawn area map. It opens /contact, where heading=&quot;page&quot; swaps this h2 for the route's h1 on a shorter lid."
              >
                <ContactDesk />
              </Frame>

              <Frame
                name="enquiry-form"
                file="src/components/enquiry-form.tsx"
                note="A client island: validation on submit and on leaving a field, designed error and success states, and the POST boundary printed under the button."
              >
                <EnquiryForm />
              </Frame>

              <Frame
                name="journal-entry"
                file="src/components/journal-entry.tsx"
                note="The article layout carries the h1 on /journal; this nested specimen shifts its headline to h2 and subheads to h3."
              >
                <JournalEntry headingLevel={2} />
              </Frame>

              <Frame
                name="journal-notes"
                file="src/components/journal-notes.tsx"
                note="Four notes finished in place — a hairline grid, not a fifth ruled ledger."
              >
                <JournalNotes />
              </Frame>

              <Frame
                name="legal-notice"
                file="src/components/legal-notice.tsx"
                note="The imprint: six clauses and the company number at display size. /legal renders it with showHeading false, under the page masthead."
              >
                <LegalNotice />
              </Frame>

              <Frame
                name="page-header"
                file="src/components/page-header.tsx"
                note="The masthead, shown with its optional facts strip and an h2 because it is nested. /legal and this page's opener keep the default h1."
              >
                <PageHeader
                  headingLevel={2}
                  eyebrow="The small print"
                  title="The terms, in full."
                  lead="Company details, what we do with an enquiry, and who owns the work when the last invoice is paid."
                  facts={[
                    { label: "Registered office", value: "Arch 41, Bermondsey" },
                    { label: "Trading since", value: "2016" },
                    { label: "Updated", value: "March 2026" },
                  ]}
                />
              </Frame>

              <Frame
                name="cta"
                file="src/components/cta.tsx"
                note="Defines the contact anchor every page links to."
              >
                <Cta />
              </Frame>
            </div>
          </Container>
        </section>

        {/* ---- Primitives ------------------------------------------------ */}
        <section className="border-b border-border bg-secondary">
          <Container width="wide" className="py-16 sm:py-20">
            <SectionHeading
              eyebrow="Shared parts"
              title="Ten of twelve, one frame."
              lead="The pieces every section imports: buttons, links, chips, fields, the mode toggle, monograms, plates and the heading block."
            />

            <div className="mt-12">
              <Slug name="ui" file="src/components/ui/*.tsx" />
              <div
                data-component="ui"
                className="rounded-none border border-border bg-background"
              >
                <div className="flex flex-col gap-5 border-b border-border p-6 sm:p-8 lg:flex-row lg:gap-8">
                  <p className="font-mono type-label text-muted-foreground lg:w-40 lg:shrink-0">
                    Button · variants
                  </p>
                  <div className="flex min-w-0 flex-1 flex-wrap items-start gap-6">
                    <div>
                      <Button>Start a project</Button>
                      <Caption>primary</Caption>
                    </div>
                    <div>
                      <Button variant="secondary">See the ledger</Button>
                      <Caption>secondary</Caption>
                    </div>
                    <div>
                      <Button variant="ghost">See all work</Button>
                      <Caption>ghost</Caption>
                    </div>
                    <div>
                      <Button disabled>Start a project</Button>
                      <Caption>disabled</Caption>
                    </div>
                    <div>
                      <Button pending>Sending the enquiry</Button>
                      <Caption>pending · aria-busy</Caption>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-5 border-b border-border p-6 sm:p-8 lg:flex-row lg:gap-8">
                  <p className="font-mono type-label text-muted-foreground lg:w-40 lg:shrink-0">
                    Button · sizes
                  </p>
                  <div className="flex min-w-0 flex-1 flex-wrap items-start gap-6">
                    <div>
                      <Button size="sm">Start a project</Button>
                      <Caption>sm · h-9</Caption>
                    </div>
                    <div>
                      <Button size="md">Start a project</Button>
                      <Caption>md · h-11</Caption>
                    </div>
                    <div>
                      <Button size="lg">Start a project</Button>
                      <Caption>lg · h-13</Caption>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-5 border-b border-border p-6 sm:p-8 lg:flex-row lg:gap-8">
                  <p className="font-mono type-label text-muted-foreground lg:w-40 lg:shrink-0">
                    Links
                  </p>
                  <div className="flex min-w-0 flex-1 flex-wrap items-start gap-8">
                    <div>
                      <ButtonLink href="#contact" variant="secondary">
                        Start a project
                      </ButtonLink>
                      <Caption>ButtonLink · ui/button.tsx</Caption>
                    </div>
                    <div>
                      <ArrowLink href="#ledger">See the ledger</ArrowLink>
                      <Caption>ArrowLink · ui/arrow-link.tsx</Caption>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-5 border-b border-border p-6 sm:p-8 lg:flex-row lg:gap-8">
                  <p className="font-mono type-label text-muted-foreground lg:w-40 lg:shrink-0">
                    Badge · tones
                  </p>
                  <div className="flex min-w-0 flex-1 flex-wrap items-start gap-6">
                    <div>
                      <Badge>Most requested</Badge>
                      <Caption>accent</Caption>
                    </div>
                    <div>
                      <Badge tone="neutral">Design systems</Badge>
                      <Caption>neutral</Caption>
                    </div>
                    <div>
                      <Badge tone="outline">2024</Badge>
                      <Caption>outline</Caption>
                    </div>
                    <div>
                      <Badge tone="solid">Two slots</Badge>
                      <Caption>solid</Caption>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-5 border-b border-border p-6 sm:p-8 lg:flex-row lg:gap-8">
                  <p className="font-mono type-label text-muted-foreground lg:w-40 lg:shrink-0">
                    Eyebrow
                  </p>
                  <div className="min-w-0 flex-1">
                    <Eyebrow>Brand and digital studio</Eyebrow>
                    <Caption>ui/badge.tsx · the printer&apos;s slug</Caption>
                  </div>
                </div>

                <div className="flex flex-col gap-5 border-b border-border p-6 sm:p-8 lg:flex-row lg:gap-8">
                  <p className="font-mono type-label text-muted-foreground lg:w-40 lg:shrink-0">
                    Field · states
                  </p>
                  <div className="grid min-w-0 flex-1 gap-6 sm:grid-cols-2">
                    <Field
                      id="specimen-email"
                      label="Email"
                      hint="The resting state, with its note."
                    >
                      <Input
                        id="specimen-email"
                        type="email"
                        defaultValue="priya@marlowandkite.co.uk"
                      />
                    </Field>
                    <Field
                      id="specimen-invalid"
                      label="Email"
                      error="That address has a typo in it. Check it and send it again."
                    >
                      <Input
                        id="specimen-invalid"
                        type="email"
                        defaultValue="priya@marlowandkite"
                        invalid
                        aria-describedby="specimen-invalid-note"
                      />
                    </Field>
                    <Field
                      id="specimen-readonly"
                      label="Reference"
                      hint="Read-only: the value still matters, so it stays legible."
                    >
                      <Input
                        id="specimen-readonly"
                        defaultValue="ENQ-2041"
                        readOnly
                        aria-describedby="specimen-readonly-note"
                      />
                    </Field>
                    <Field
                      id="specimen-disabled"
                      label="Budget"
                      hint="Disabled: the state every control takes while the enquiry is sending."
                    >
                      <Select id="specimen-disabled" defaultValue="£24k–£60k" disabled>
                        <option>£10k–£24k</option>
                        <option>£24k–£60k</option>
                      </Select>
                    </Field>
                    <Field id="specimen-budget" label="Budget">
                      <Select id="specimen-budget" defaultValue="£24k–£60k">
                        <option>£10k–£24k</option>
                        <option>£24k–£60k</option>
                      </Select>
                    </Field>
                    <Field
                      id="specimen-brief"
                      label="What you’re making"
                      hint="One paragraph is plenty. Deadlines help."
                    >
                      <Textarea
                        id="specimen-brief"
                        rows={3}
                        className="min-h-24"
                        defaultValue="A second brand for the trade side of the business, launching with the spring catalogue."
                        aria-describedby="specimen-brief-note"
                      />
                    </Field>
                    <div className="self-end">
                      <Caption>
                        ui/field.tsx · Field, Input, Textarea, Select
                      </Caption>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-5 border-b border-border p-6 sm:p-8 lg:flex-row lg:gap-8">
                  <p className="font-mono type-label text-muted-foreground lg:w-40 lg:shrink-0">
                    ModeToggle
                  </p>
                  <div className="min-w-0 flex-1">
                    <ModeToggle />
                    <Caption>
                      ui/mode-toggle.tsx · the live control — it flips this page
                      too, because a specimen that did nothing would not be the
                      component
                    </Caption>
                  </div>
                </div>

                <div className="flex flex-col gap-5 border-b border-border p-6 sm:p-8 lg:flex-row lg:gap-8">
                  <p className="font-mono type-label text-muted-foreground lg:w-40 lg:shrink-0">
                    Monogram
                  </p>
                  <div className="flex min-w-0 flex-1 flex-wrap items-end gap-8">
                    <div>
                      <Monogram
                        name={TEAM_MEMBERS["nadia-okonkwo"].name}
                        size="sm"
                      />
                      <Caption>sm</Caption>
                    </div>
                    <div>
                      <Monogram
                        name={TEAM_MEMBERS["ines-ferreira"].name}
                        size="md"
                      />
                      <Caption>md</Caption>
                    </div>
                    <div className="w-40">
                      <Monogram
                        name={TEAM_MEMBERS["milo-vance"].name}
                        size="block"
                        tone="accent"
                      />
                      <Caption>block · accent</Caption>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-5 border-b border-border p-6 sm:p-8 lg:flex-row lg:gap-8">
                  <p className="font-mono type-label text-muted-foreground lg:w-40 lg:shrink-0">
                    Plate
                  </p>
                  <div className="min-w-0 flex-1">
                    <div className="max-w-sm">
                      <Plate
                        src={showcaseCase.cover.src}
                        alt={showcaseCase.cover.alt}
                        caption={showcaseCase.cover.caption}
                      />
                    </div>
                    <Caption>
                      ui/plate.tsx · every image in the theme comes through this
                      file. A photograph is framed as an inserted sheet — hairline,
                      card ground, mono caption underneath — and no type ever sits
                      over one. PlateBand is the same asset full-bleed, used once,
                      for the arch on /studio.
                    </Caption>
                  </div>
                </div>

                <div className="flex flex-col gap-5 border-b border-border p-6 sm:p-8 lg:flex-row lg:gap-8">
                  <p className="font-mono type-label text-muted-foreground lg:w-40 lg:shrink-0">
                    SectionHeading
                  </p>
                  <div className="min-w-0 flex-1">
                    <SectionHeading
                      eyebrow="Selected work"
                      title="Four we can show you."
                      lead="Eyebrow, display heading, lead and an optional action on one baseline row."
                      action={<ArrowLink href="#cases">The cases in full</ArrowLink>}
                    />
                    <Caption>ui/section-heading.tsx</Caption>
                  </div>
                </div>

                <div className="flex flex-col gap-5 border-b border-border p-6 sm:p-8 lg:flex-row lg:gap-8">
                  <p className="font-mono type-label text-muted-foreground lg:w-40 lg:shrink-0">
                    FoundryMark
                  </p>
                  <div className="min-w-0 flex-1">
                    <FoundryMark className="size-6 text-primary" />
                    <Caption>
                      ui/icons.tsx · the one hand-drawn SVG, strokeWidth 1.5
                    </Caption>
                  </div>
                </div>

                <div className="flex flex-col gap-5 p-6 sm:p-8 lg:flex-row lg:gap-8">
                  <p className="font-mono type-label text-muted-foreground lg:w-40 lg:shrink-0">
                    Container
                  </p>
                  <div className="min-w-0 flex-1">
                    <p className="type-small text-muted-foreground">
                      One gutter for every section: px-5 at 375, px-8 from 640,
                      px-10 from 1024.
                    </p>
                    <Caption>prose 48rem · default 72rem · wide 80rem</Caption>
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* ---- Library parts --------------------------------------------- */}
        <section className="border-b border-border bg-secondary">
          <Container width="wide" className="py-16 sm:py-20">
            <SectionHeading
              eyebrow="On the library"
              title="Two parts, refined here."
              lead="The dialog and the disclosure. Structure and behaviour are vendored from our component library and never edited; the recipe file beside each one is Foundry's, and is the whole of what you see."
            />

            <div className="mt-12 flex flex-col gap-14">
              {/* Spelled out rather than passed through `Frame`, and it has to be:
                  `lib/pipeline/check.ts` scans the source for the literal
                  `data-component="ui/dialog"`, and an attribute a helper composes
                  from a prop is invisible to it. The shape below is `Frame`'s,
                  which is why the two read the same on the page. */}
              <div>
                <Slug name="ui/dialog" file="src/components/ui/dialog.tsx" />
                <div data-component="ui/dialog" className="rounded-none border border-border">
                <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[1.5fr_1fr] lg:gap-10">
                  <div data-state="default">
                    <p className="pb-4 font-mono type-label text-muted-foreground">
                      default · the plate, no layer
                    </p>
                    <DialogSpecimen
                      title="Move the Halcyon reveal?"
                      meta="Case 02 · booked for 14 March"
                      description="The date moves for everyone on the project, and Northbank sees it the same morning."
                      footer={
                        <p className="font-mono type-label text-muted-foreground">
                          The working plate is beside it
                        </p>
                      }
                    >
                      <p>
                        Two weeks of press are booked against the old date. Ines
                        has to be told before the studio is.
                      </p>
                    </DialogSpecimen>
                  </div>
                  {/* The live pane is one button, and the specimen beside it is
                      four hundred pixels tall. The keyboard note lives in this
                      column rather than in a band under both, so the column has
                      something in it and the frame has two parts instead of
                      three. */}
                  <div data-state="live" className="flex flex-col items-start">
                    <p className="pb-4 font-mono type-label text-muted-foreground">
                      live · the real layer
                    </p>
                    <DialogLive />
                    <p className="mt-6 border-t border-border pt-6 type-small text-muted-foreground">
                      Enter and Space open it. Tab is held inside the plate while
                      it is up, the page behind stops scrolling, and Escape hands
                      focus back to the button. The live plate is an alertdialog,
                      so its one sentence is read out when focus arrives rather
                      than sitting in a band.
                    </p>
                    <Caption>
                      sizes sm 28rem · md 36rem · lg 42rem · tones neutral and
                      critical
                    </Caption>
                  </div>
                </div>
                </div>
                <p className="mt-3 max-w-3xl type-small text-muted-foreground">
                  The plate on the left is the surface with no layer around it,
                  which is what the camera photographs. The control beside it
                  opens the real one.
                </p>
              </div>

              <div>
                <Slug
                  name="ui/accordion-disclosure"
                  file="src/components/ui/accordion-disclosure.tsx"
                />
                <div
                  data-component="ui/accordion-disclosure"
                  className="rounded-none border border-border"
                >
                <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-2 lg:gap-10">
                  <div data-state="closed">
                    <p className="pb-4 font-mono type-label text-muted-foreground">
                      closed
                    </p>
                    <div className="border-t border-border">
                      <DisclosureSpecimen
                        open={false}
                        headingLevel={3}
                        summary="Will you pitch for free?"
                      >
                        <p>
                          No. Speculative work is paid for by every client who did
                          not commission it.
                        </p>
                      </DisclosureSpecimen>
                    </div>
                  </div>
                  <div data-state="open">
                    <p className="pb-4 font-mono type-label text-muted-foreground">
                      open · with the optional qualifier
                    </p>
                    <div className="border-t border-border">
                      <DisclosureSpecimen
                        open
                        headingLevel={3}
                        summary="How far ahead are you booked?"
                        meta="2 slots"
                      >
                        <p>
                          Usually six to ten weeks. Discovery can start sooner; it
                          does not need the full studio.
                        </p>
                      </DisclosureSpecimen>
                    </div>
                  </div>
                </div>
                <div className="border-t border-border p-6 sm:p-8">
                  <p className="max-w-2xl type-small text-muted-foreground">
                    Enter and Space open a row, and Escape from inside the answer
                    closes it and puts focus back on the question. A row inside a
                    row closes only the inner one. The element is a native
                    details, so all of it works with the script switched off
                    except the Escape.
                  </p>
                  <Caption>
                    no axes · the open state is a shape change, never a colour
                  </Caption>
                </div>
                </div>
                <p className="mt-3 max-w-3xl type-small text-muted-foreground">
                  The FAQ's mechanism and the header menu's, one part with two
                  recipes. Both panes are the real component with its state
                  pinned, not a drawing of it.
                </p>
              </div>
              {/* @tt-ui frames */}
            </div>
          </Container>
        </section>
      </main>

      <div className="border-b border-border bg-secondary">
        <Container width="wide">
          <p className="py-2.5 font-mono type-label text-muted-foreground">
            site-footer · src/components/site-footer.tsx
          </p>
        </Container>
      </div>
      <div data-component="site-footer">
        <SiteFooter />
      </div>
    </div>
  );
}
