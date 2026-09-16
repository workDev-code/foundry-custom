"use client";

import { Check } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Button } from "./ui/button";
import { Container } from "./ui/container";
import { Dialog } from "./ui/dialog";
import { Field, Input, Select, Textarea } from "./ui/field";

/**
 * The enquiry form — Foundry's second client island, and the section that
 * retired the theme's no-form position (AGENTS.md invariant 14).
 *
 * The old argument was that a form with no field family, no JavaScript and no
 * backend is a control that does nothing. Two of those three were our
 * constraints rather than the buyer's, and the third is answered by declaring
 * the boundary instead of refusing to draw the control: the element carries a
 * real `action` and `method`, the demo stops before the POST, and the mono line
 * under the button says so. A studio that publishes its prices can publish its
 * endpoint.
 *
 * **Wiring it is one line.** Replace the `send()` timer in `onSubmit` with
 * `event.currentTarget.submit()` to let the declared POST through, or with a
 * `fetch` to your own route. Everything around it — validation, focus movement,
 * the submitting, error and success states — is already what you want.
 *
 * The submitting state is the reason the timer exists at all. A real enquiry
 * takes a round trip, and the three seconds a buyer's first visitor spends
 * looking at a pressed button are the ones a template usually leaves undesigned:
 * the fieldset goes inert, the button says what it is doing and refuses a second
 * press, and `aria-live` narrates the change. Swap the timer for your `await`
 * and the state layer is already built.
 *
 * Validation is deliberately quiet: a field is only judged after it has been
 * left once, or after the first submit. Nobody is shouted at for a field they
 * have not typed in yet.
 *
 * ── THE DISCARD, AND WHY IT IS A LAYER ────────────────────────────────────
 * Added at 2.10.0 with `ui/dialog`, and it is the only irreversible thing this
 * theme can do. Emptying five fields a visitor typed by hand is not undoable
 * and not worth a receipt afterwards, so it is asked before rather than
 * reported after: an `alertdialog` whose consequence is the `aria-describedby`
 * target, so it is announced on arrival instead of sitting in a coloured band
 * only a sighted reader meets (CONTRACT B6.3).
 *
 * The safe answer takes focus. `ui/dialog` moves focus to the first focusable
 * in the surface, which is the header's close control, so this call site names
 * `initialFocus` instead: a reader who opened the question by accident and
 * pressed Enter has kept their eleven lines.
 *
 * **`ui/confirm-dialog` was not adopted**, and the reason is in
 * `AGENTS.md § Component library`: it is the same layer plus a typed gate, and
 * a portfolio has nothing whose name a visitor should have to type. The two
 * behaviours it would have brought for free are three props here.
 */

const ORDER = ["name", "email", "budget", "brief"] as const;
type Required = (typeof ORDER)[number];
type FieldName = Required | "company";

type Values = Record<FieldName, string>;
type Notes = Partial<Record<Required, string>>;

const EMPTY: Values = { name: "", email: "", company: "", budget: "", brief: "" };

/** Ranges, not a price list: the ledger's floor is £8k and the FAQ's full
 *  identity band is £24k–£60k, so the options have to contain both. */
const budgets = [
  "Not sure yet",
  "Under £10k",
  "£10k–£24k",
  "£24k–£60k",
  "Over £60k",
];

const steps = [
  {
    term: "Inside a day",
    body: "Nadia replies herself. If it is not work for us, she says so and names a studio it is for.",
  },
  {
    term: "Then a call",
    body: "Thirty minutes, no deck. We ask what the work has to do and what it has already cost you.",
  },
  {
    term: "Then a number",
    body: "A fixed price, after a paid discovery at £2,400 that is credited against the project.",
  },
];

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(values: Values): Notes {
  const notes: Notes = {};

  if (!values.name.trim()) {
    notes.name = "We need a name to reply to. A first name is enough.";
  }

  if (!values.email.trim()) {
    notes.email = "We need an address to send the reply to.";
  } else if (!EMAIL.test(values.email.trim())) {
    notes.email = "That address has a typo in it. Check it and send it again.";
  }

  if (!values.budget) {
    notes.budget = "Pick a range. Not sure yet is a real answer.";
  }

  if (values.brief.trim().length < 20) {
    notes.brief = "Tell us what the work is. One paragraph is plenty.";
  }

  return notes;
}

/** idle → sending → sent. The middle one is the state this form exists to show. */
type Status = "idle" | "sending" | "sent";

export function EnquiryForm() {
  const [values, setValues] = useState<Values>(EMPTY);
  const [seen, setSeen] = useState<Partial<Record<Required, boolean>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [asking, setAsking] = useState(false);
  const [discarded, setDiscarded] = useState(false);
  const discardTrigger = useRef<HTMLButtonElement>(null);
  const keepWriting = useRef<HTMLButtonElement>(null);
  const sending = status === "sending";
  const sent = status === "sent";
  /** There is something to discard. The control appears only then — the same
   *  rest/filled rule a search field's clear button follows. */
  const filled = Object.values(values).some((value) => value.trim() !== "");

  /* The trigger stops existing the moment the fields empty, so the layer's own
     focus return finds a detached node and correctly declines to focus it
     (CONTRACT B2.3). The destination is named here instead, and it is the field
     a visitor starting again starts in. `getElementById` rather than a ref
     because `onSubmit` two lines down already reaches the controls that way. */
  useEffect(() => {
    if (!discarded) return;
    setDiscarded(false);
    document.getElementById("enquiry-name")?.focus();
  }, [discarded]);

  function discard() {
    setValues(EMPTY);
    setSeen({});
    setAsking(false);
    setDiscarded(true);
  }

  const notes = validate(values);
  /** A note is only shown once the field has been left, or once submit ran. */
  const shown = (field: Required): string | undefined =>
    seen[field] ? notes[field] : undefined;

  const set = (field: FieldName) => (value: string) =>
    setValues((current) => ({ ...current, [field]: value }));

  const leave = (field: Required) => () =>
    setSeen((current) => ({ ...current, [field]: true }));

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    setSeen({ name: true, email: true, budget: true, brief: true });

    const first = ORDER.find((field) => notes[field]);
    if (first) {
      document.getElementById(`enquiry-${first}`)?.focus();
      return;
    }

    // The submit boundary. The demo stops here and says so; see the note above
    // the component for the one line that sends it for real. The timer stands
    // in for the round trip so the submitting state is a state you can see
    // rather than a prop nobody ever passes.
    setStatus("sending");
    window.setTimeout(() => setStatus("sent"), 900);
  }

  return (
    <section id="enquiry" className="border-b border-border bg-muted">
      <Container className="py-12 sm:py-14 lg:py-16">
        <div className="grid gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
          <div>
            {/* A legend, not a masthead. Until 2.2.1 this was a full
                `SectionHeading` at d3 — a second display heading of the same
                size as the page's own, one screen under it. A form's head is
                the label on the form: it sits in the form's own column, at d1,
                with the instruction under it in small. */}
            <h2 className="font-display type-d1 text-foreground">
              Tell us what you’re making.
            </h2>
            <p className="mt-3 max-w-md type-small text-muted-foreground">
              Four fields, and a paragraph in the last one beats a polished
              brief.
            </p>

            <div className="mt-8" aria-live="polite">
            {sent ? (
              <div className="rounded-themed border border-border bg-card p-7 sm:p-9">
                <p className="flex items-center gap-2 font-mono type-label text-accent-foreground">
                  <Check className="size-4" strokeWidth={1.5} aria-hidden="true" />
                  Sent
                </p>
                <h3 className="mt-5 font-display type-d1 text-foreground">
                  That is enough to start.
                </h3>
                <p className="mt-4 max-w-lg type-body text-muted-foreground">
                  Nadia sees this before anyone else does. Expect a reply inside
                  one working day, and a call in the same week if it looks like
                  a fit.
                </p>
                <div className="mt-7 flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
                  <p className="font-mono type-caption text-muted-foreground">
                    Demo form · POST /api/enquiries once you wire it
                  </p>
                  <Button
                    variant="secondary"
                    onClick={() => {
                      setValues(EMPTY);
                      setSeen({});
                      setStatus("idle");
                    }}
                  >
                    Send another
                  </Button>
                </div>
              </div>
            ) : (
              <form
                action="/api/enquiries"
                method="post"
                noValidate
                onSubmit={onSubmit}
                aria-busy={sending || undefined}
              >
                {/* One `disabled` on the fieldset takes every control in it out
                    of reach while the request is in flight — the browser's own
                    mechanism, so it also stops a keyboard user tabbing into a
                    field whose value is already on its way. Preflight has
                    already stripped the fieldset's border and padding; `min-w-0`
                    is the one thing it needs back, because a fieldset defaults
                    to `min-width: min-content` and would otherwise refuse to let
                    the grid inside it shrink at 375. */}
                <fieldset
                  disabled={sending}
                  className="flex min-w-0 flex-col gap-6"
                >
                <div className="grid gap-6 sm:grid-cols-2">
                  <Field id="enquiry-name" label="Your name" error={shown("name")}>
                    <Input
                      id="enquiry-name"
                      name="name"
                      autoComplete="name"
                      value={values.name}
                      invalid={Boolean(shown("name"))}
                      aria-describedby={shown("name") ? "enquiry-name-note" : undefined}
                      onChange={(event) => set("name")(event.target.value)}
                      onBlur={leave("name")}
                    />
                  </Field>

                  <Field id="enquiry-email" label="Email" error={shown("email")}>
                    <Input
                      id="enquiry-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={values.email}
                      invalid={Boolean(shown("email"))}
                      aria-describedby={shown("email") ? "enquiry-email-note" : undefined}
                      onChange={(event) => set("email")(event.target.value)}
                      onBlur={leave("email")}
                    />
                  </Field>

                  <Field id="enquiry-company" label="Company" optional>
                    <Input
                      id="enquiry-company"
                      name="company"
                      autoComplete="organization"
                      value={values.company}
                      onChange={(event) => set("company")(event.target.value)}
                    />
                  </Field>

                  <Field
                    id="enquiry-budget"
                    label="Budget"
                    error={shown("budget")}
                    hint="Ranges are fine. It sets the shape, not the price."
                  >
                    <Select
                      id="enquiry-budget"
                      name="budget"
                      value={values.budget}
                      invalid={Boolean(shown("budget"))}
                      aria-describedby="enquiry-budget-note"
                      onChange={(event) => {
                        set("budget")(event.target.value);
                        setSeen((current) => ({ ...current, budget: true }));
                      }}
                      onBlur={leave("budget")}
                    >
                      <option value="">Pick a range</option>
                      {budgets.map((band) => (
                        <option key={band} value={band}>
                          {band}
                        </option>
                      ))}
                    </Select>
                  </Field>
                </div>

                <Field
                  id="enquiry-brief"
                  label="What you’re making"
                  error={shown("brief")}
                  hint="One paragraph is plenty. Deadlines help."
                >
                  <Textarea
                    id="enquiry-brief"
                    name="brief"
                    rows={6}
                    value={values.brief}
                    invalid={Boolean(shown("brief"))}
                    aria-describedby="enquiry-brief-note"
                    onChange={(event) => set("brief")(event.target.value)}
                    onBlur={leave("brief")}
                  />
                </Field>

                </fieldset>

                {/* The boundary line sits UNDER the controls, not opposite
                    them. It was opposite a single submit until 2.10.0 and it
                    fitted; with the discard beside it the pair is 389px of a
                    579px column at 1280, so `sm:justify-between` wrapped the
                    ghost button under the primary one and indented its label by
                    its own padding — a stacking accident on the page this theme
                    is photographed on. The line is a note about where the demo
                    stops, not a second action, so it takes its own line and the
                    two controls keep one baseline at every width. */}
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Button type="submit" size="lg" pending={sending}>
                    {sending ? "Sending the enquiry" : "Send the enquiry"}
                  </Button>
                  {filled && !sending ? (
                    <Button
                      ref={discardTrigger}
                      variant="ghost"
                      size="lg"
                      onClick={() => setAsking(true)}
                    >
                      Discard this enquiry
                    </Button>
                  ) : null}
                </div>
                <p className="mt-4 font-mono type-caption text-muted-foreground">
                  Demo form · POST /api/enquiries once you wire it
                </p>
              </form>
            )}

            {/* Outside the `<form>` on purpose. Rendered inside it, the plate
                would be a descendant of a fieldset this component disables
                while a submit is in flight, and a disabled fieldset takes every
                control in the layer with it. */}
            <Dialog
              open={asking}
              onClose={() => setAsking(false)}
              triggerRef={discardTrigger}
              initialFocus={keepWriting}
              role="alertdialog"
              tone="critical"
              size="sm"
              title="Discard the enquiry?"
              meta="Nothing has been sent"
              description="Everything you have typed goes with it, and there is no copy of it anywhere else."
              footer={
                <>
                  <Button
                    variant="ghost"
                    className="text-accent-foreground"
                    onClick={discard}
                  >
                    Discard it
                  </Button>
                  <Button ref={keepWriting} onClick={() => setAsking(false)}>
                    Keep writing
                  </Button>
                </>
              }
            />
            </div>
          </div>

          <aside>
            <h3 className="font-mono type-label text-muted-foreground">
              What happens next
            </h3>
            <dl className="mt-6 border-t border-border">
              {steps.map((step) => (
                <div key={step.term} className="border-b border-border py-5">
                  <dt className="font-display type-d1 text-foreground">
                    {step.term}
                  </dt>
                  <dd className="mt-2 type-small text-muted-foreground">
                    {step.body}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 type-small text-muted-foreground">
              No pitch, no spec work, and nothing to pay before the discovery.
            </p>
          </aside>
        </div>
      </Container>
    </section>
  );
}
