import { Container } from "./ui/container";
import { SectionHeading } from "./ui/section-heading";

type Note = { date: string; title: string; body: string };

const notes: Note[] = [
  {
    date: "14 January 2026",
    title: "Why the prices are on the site",
    body: "Every studio that hides its prices spends the first call finding out whether the other side can afford it. We would rather spend it on the work, so the ledger is public and the numbers are the ones we charge.",
  },
  {
    date: "3 December 2025",
    title: "We do not pitch for free",
    body: "Speculative work is paid for by every client who did not commission it. We will show you four cases, tell you what they cost and introduce you to the people who signed them off, and that is the whole pitch.",
  },
  {
    date: "6 November 2025",
    title: "The arch, in winter",
    body: "Railway arches are cold, loud twice an hour and the best studio any of us has worked in. The trains are on the ceiling, the presses are against the back wall, and the rent buys a room nobody has to book.",
  },
  {
    date: "2 October 2025",
    title: "Hiring without portfolios",
    body: "Two of the twelve arrived by writing us a note about a project of ours they thought was wrong. Portfolios show what a studio let someone ship; a paragraph shows how they think.",
  },
];

/**
 * The rest of the journal, complete at its own length.
 *
 * A hairline grid rather than a fifth ruled ledger: four notes are a set of
 * equal things, which is what the grid is for in this theme, and the ruled
 * `<ol>` stays reserved for ordered, contents-page lists (AGENTS.md
 * § Signature). Nothing here links anywhere, because there is nowhere else to
 * go — each note is finished in its cell.
 */
export function JournalNotes() {
  return (
    <section id="notes" className="border-b border-border bg-muted">
      <Container width="wide" className="py-12 sm:py-14 lg:py-16">
        <SectionHeading
          eyebrow="Shorter notes"
          title="At the length they deserved."
          lead="Eight or so a year, written when there is something to say and not before."
          className="mb-12"
        />

        <ul className="grid gap-px border border-border bg-border lg:grid-cols-2">
          {notes.map((note) => (
            <li
              key={note.title}
              className="flex flex-col gap-4 bg-card p-7 lg:p-8"
            >
              <p className="font-mono type-label text-muted-foreground">
                {note.date}
              </p>
              <h3 className="font-display type-d1 text-foreground">
                {note.title}
              </h3>
              <p className="type-small text-muted-foreground">{note.body}</p>
            </li>
          ))}
        </ul>

        <p className="mt-8 max-w-2xl type-small text-muted-foreground">
          Older notes are in the studio&rsquo;s own archive rather than on this
          page. Ask on the first call and we will send the file.
        </p>
      </Container>
    </section>
  );
}
