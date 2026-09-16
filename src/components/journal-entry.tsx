import type { ReactNode } from "react";
import binderyPlate from "../assets/journal-bindery.jpg";
import { getWorkCase, TEAM_MEMBERS } from "../fixtures/foundry";
import { ArrowLink } from "./ui/arrow-link";
import { Container } from "./ui/container";
import { Eyebrow } from "./ui/badge";
import { Plate } from "./ui/plate";

const marlowCase = getWorkCase("marlow-and-kite");

const meta = [
  { label: "Published", value: "12 March 2026" },
  { label: "Written by", value: TEAM_MEMBERS["milo-vance"].name },
  { label: "Filed under", value: "Identity" },
  { label: "Read", value: "Six minutes" },
];

type JournalEntryProps = {
  /** Route opener by default; the component showcase demotes its outline. */
  headingLevel?: 1 | 2;
};

/**
 * A paragraph and the note that annotates it, on one row.
 *
 * The prose keeps its 68-character measure; the note takes the margin the
 * column used to leave empty for the whole scroll. Below `lg` the row collapses
 * and the note becomes a ruled aside under its paragraph, which is what a
 * margin note degrades to on a phone. `<aside>` because it *is* tangential —
 * the article is complete without it, which is the test for putting a thing in
 * a margin rather than in the column.
 */
function Annotated({
  term,
  note,
  children,
}: {
  term: string;
  note: string;
  children: ReactNode;
}) {
  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,36rem)_1fr] lg:items-start lg:gap-12">
      <div className="min-w-0">{children}</div>
      <aside className="border-t border-border pt-4">
        <p className="font-mono type-label text-muted-foreground">{term}</p>
        <p className="mt-3 type-small text-muted-foreground">{note}</p>
      </aside>
    </div>
  );
}

/**
 * The article layout — one long note, opened out in place, carrying the page's
 * h1 by default. It is the template a buyer copies for every post they write.
 *
 * Same doctrine as the case ledger (AGENTS.md invariant 14): a studio that
 * publishes eight notes a year does not need eight routes and a paginated
 * index. The note is complete on the page it lives on, and the four shorter
 * ones below it are complete at their own length.
 *
 * The prose column is capped at `max-w-xl` — roughly 68 characters in Archivo
 * at 16px, inside the 45–75 the contract asks for. The meta rail is the theme's
 * ledger rail doing a byline's job, and it sticks at `lg` for the same reason
 * the manifesto's heading does.
 *
 * **2.2.1 spent the margin.** Capping the measure inside a `1fr` column left
 * ~256px of nothing down the right of the whole article — a third of the page,
 * empty for the entire scroll. The measure did not move; the space beside it is
 * now doing an editorial job. Three margin notes annotate the paragraphs they
 * sit beside, and the two blocks that have a reason to be wide — the pull quote
 * and the outcome strip — run the full measure-plus-margin, so the column
 * breaks its own edge twice on purpose instead of never.
 */
export function JournalEntry({ headingLevel = 1 }: JournalEntryProps) {
  const Heading = headingLevel === 1 ? "h1" : "h2";
  const Subheading = headingLevel === 1 ? "h2" : "h3";

  return (
    <section id="note" className="border-b border-border bg-background">
      <Container className="py-20 sm:py-28 lg:py-32">
        <article>
          <header>
            <Eyebrow>Journal</Eyebrow>
            <Heading className="mt-8 max-w-3xl font-display type-d4 text-balance text-foreground">
              Keep the wordmark.
            </Heading>
            <p className="mt-8 max-w-2xl type-lead text-muted-foreground">
              {marlowCase.client}&rsquo;s logotype was drawn by hand in 1984.
              Keeping it was the whole job; replacing it would have been the
              easy one.
            </p>
          </header>

          <div className="mt-14 grid gap-10 border-t border-border pt-12 lg:mt-16 lg:grid-cols-[9rem_1fr] lg:gap-12">
            <dl className="flex flex-wrap gap-x-8 gap-y-5 lg:sticky lg:top-28 lg:flex-col lg:self-start">
              {meta.map((entry) => (
                <div key={entry.label}>
                  <dt className="font-mono type-label text-muted-foreground">
                    {entry.label}
                  </dt>
                  <dd className="mt-1.5 type-small text-foreground">
                    {entry.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="min-w-0">
              <p className="max-w-xl type-body text-muted-foreground">
                The bindery on Clerkenwell Road has been in one family since
                1953 and in one typeface since 1984, when Priya Marlow&rsquo;s
                grandfather paid a lettering artist forty pounds to draw the
                name on a trade card. It has been stamped into every cover the
                workshop has bound ever since. When the brief reached us it was
                about none of that: the trade counter shut at five, two thirds
                of the enquiries arrived after ten at night, and the website
                took payment by emailing an invoice the following morning.
              </p>

              <Subheading className="mt-12 max-w-xl font-display type-d1 text-foreground">
                The instinct is to redraw everything
              </Subheading>
              <div className="mt-5">
                <Annotated
                  term="In the plan chest"
                  note="The four marks we drew instead are in a drawer in the arch. Two of them are good; neither of them is theirs."
                >
                  <p className="type-body text-muted-foreground">
                    A studio that is paid to make things has an obvious bias,
                    and the honest version of it is this: a new mark is easier
                    to present, easier to justify and much easier to charge for.
                    It also lets us skip the part of the job where we have to
                    work out what the old one was doing right. Nobody
                    commissions a rebrand hoping the answer is that most of it
                    should stay.
                  </p>
                </Annotated>
              </div>
              <div className="mt-5">
                <Annotated
                  term="The eleven"
                  note="We paid each of them for the hour. Forty pounds, which is what the logotype cost in 1984."
                >
                  <p className="type-body text-muted-foreground">
                    So we started by drawing the counter-argument. We set the
                    1984 logotype beside four replacements of our own and put
                    all five in front of eleven customers who had spent more
                    than £400 with the bindery in the previous year. Nobody
                    chose ours. Two people described the original as
                    &ldquo;the one my ledger has on it&rdquo;, which is not
                    brand recall, it is ownership.
                  </p>
                </Annotated>
              </div>

              {/* The bench the article is about. It sits between the two
                  halves of the argument — after "the instinct is to redraw",
                  before "what changed instead" — because that is the beat where
                  a reader wants to see the thing being discussed. It runs the
                  full measure-plus-margin width, the same break the pull quote
                  below it takes, so the article breaks its column twice in the
                  same way rather than in two different ways. */}
              <Plate
                src={binderyPlate}
                alt="A tray of loose metal type slugs beside a stack of blank bound signatures with graphite cloth spines and a rust ribbon marker"
                caption={`${marlowCase.client}'s bindery bench, Clerkenwell`}
                className="mt-12"
              />

              {/* d2, not d3: the headline above is the page's one oversized moment,
                  and a six-line pull quote at the next step up was competing
                  with it rather than punctuating the column. It runs the full
                  width of measure plus margin, so the quote is the one place
                  the article breaks its own column — which is what a pull quote
                  is for. */}
              <blockquote className="mt-12 border-t border-border pt-8 font-display type-d2 text-balance text-foreground">
                <p className="hang-quote">
                  &ldquo;A mark that has survived forty-one years has already
                  won an argument we were not in the room for.&rdquo;
                </p>
              </blockquote>

              <Subheading className="mt-12 max-w-xl font-display type-d1 text-foreground">
                What changed instead
              </Subheading>
              <div className="mt-5">
                <Annotated
                  term="The ampersand"
                  note="Rebuilt rather than traced; three decades of photocopying had closed it. It is the only glyph in the logotype that is ours."
                >
                  <p className="type-body text-muted-foreground">
                    We redrew the logotype rather than replacing it: the same
                    letterforms, cut as outlines from a 600 dpi scan of a 1991
                    die stamp, with the spacing corrected and the ampersand
                    rebuilt where three decades of photocopying had eaten it.
                    Set at 14px on a phone it now holds together, which the
                    traced version we were given never did.
                  </p>
                </Annotated>
              </div>
              <p className="mt-5 max-w-xl type-body text-muted-foreground">
                Everything around it is new. A second type system carries the
                product copy so the logotype never has to do a job it was not
                drawn for. The packaging survives a courier rather than a
                counter. And the shop takes money at midnight, which is when the
                people who love this bindery are awake.
              </p>

              <Subheading className="mt-12 max-w-xl font-display type-d1 text-foreground">
                The number it moved
              </Subheading>
              <dl className="mt-6 grid grid-cols-1 gap-px border border-border bg-border sm:grid-cols-3">
                {marlowCase.outcomes.map((outcome) => (
                  <div
                    key={outcome.label}
                    className="flex flex-col-reverse gap-2 bg-card p-5"
                  >
                    <dt className="font-mono type-label text-muted-foreground">
                      {outcome.label}
                    </dt>
                    <dd className="font-display type-d2 tabular-nums text-foreground">
                      {outcome.value}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-8 max-w-xl type-body text-muted-foreground">
                None of that is an argument for keeping every old mark. Most of
                them are old rather than good, and the test is whether anyone
                outside the company would notice it going. Ask eleven customers.
                If they shrug, draw something better.
              </p>

              <p className="mt-9">
                <ArrowLink href="/work#marlow-and-kite">
                  The case in full, with what we made
                </ArrowLink>
              </p>
            </div>
          </div>
        </article>
      </Container>
    </section>
  );
}
