import { AlertCircle, ChevronDown } from "lucide-react";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

/**
 * The field family — Foundry's one form vocabulary, added in 2.2.0 with the
 * enquiry form. Before it, the theme drew no fields at all and said so.
 *
 * Three rules hold the whole family together:
 *
 *  1. **The label is a printer's slug**, like every other label in the theme —
 *     mono, tracked, uppercase, in `--secondary-foreground` so it reads at
 *     10.13:1 rather than the 6:1 of muted copy.
 *  2. **Rest and hover are one class.** Controls sit on `ramp-card`, never
 *     `bg-card` plus a ramp: the resting value has to live in the same layer as
 *     the state or the utility wins and the hover never paints.
 *  3. **An error is never colour.** The message carries an icon, says what
 *     happened and what to do, and is wired to the control with
 *     `aria-describedby` + `aria-invalid` — the border move is the third
 *     signal, not the only one.
 */

/** Every control shares this, so a field cannot drift from its neighbours.
 *
 *  The two unavailable states are surfaces, not washes — same rule as the
 *  buttons. **Disabled** takes the cool slate that already carries the theme's
 *  inactive pills and ledger header rows, so a control that is off is visible
 *  on the card AND on the muted band the enquiry form sits on; its label copy
 *  drops to `--muted-foreground` (5.90:1 light, 6.03:1 dark). Read-only is the
 *  other thing entirely: the value still matters, so it stays at
 *  `--secondary-foreground` (10.37:1 light, 12.40:1 dark) and stays selectable.
 *
 *  `enabled:` on the read-only branch is load-bearing rather than decorative —
 *  a *disabled* input matches `:read-only` too, so without it the quieter state
 *  would race the louder one. */
const control =
  "ramp-card w-full rounded-themed border px-4 type-body text-foreground placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:bg-secondary disabled:text-muted-foreground";

/** Read-only belongs only to the controls that can actually carry the
 *  attribute. `<select>` cannot, and painting it read-only-by-default is the
 *  bug the `enabled:` guard above is the other half of. */
const editable =
  "read-only:enabled:cursor-default read-only:enabled:bg-muted read-only:enabled:text-secondary-foreground";

/** A control's boundary is an affordance, so it uses `--field-border` (3.20:1
 *  at its worst ground) rather than `--border`, which is the ruled hairline the
 *  theme's ledger signature is made of and sits at 1.16-1.40:1. Two roles, two
 *  tokens — WCAG 1.4.11 applies to the first and not the second. */
const edge = (invalid?: boolean) =>
  invalid ? "border-accent-foreground" : "border-(--field-border)";

type FieldProps = {
  /** The control's id — the label points at it and the error is derived from it. */
  id: string;
  label: string;
  /** Mono note under the control. Replaced by the error when there is one. */
  hint?: string;
  error?: string;
  optional?: boolean;
  children: ReactNode;
};

/**
 * Label, control, and one line underneath. The error id is `<id>-note`, which is
 * what the caller passes to `aria-describedby` — one id whichever line is
 * showing, so the wiring does not change when the state does.
 */
export function Field({
  id,
  label,
  hint,
  error,
  optional,
  children,
}: FieldProps) {
  return (
    <div className="flex flex-col gap-2.5">
      <label
        htmlFor={id}
        className="flex items-baseline justify-between gap-3 font-mono type-label text-secondary-foreground"
      >
        {label}
        {optional ? (
          <span className="font-mono type-caption text-muted-foreground">
            Optional
          </span>
        ) : null}
      </label>
      {children}
      {error ? (
        <p
          id={`${id}-note`}
          className="flex items-start gap-1.5 font-mono type-caption text-accent-foreground"
        >
          <AlertCircle
            className="mt-0.5 size-3.5 shrink-0"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          {error}
        </p>
      ) : hint ? (
        <p
          id={`${id}-note`}
          className="font-mono type-caption text-muted-foreground"
        >
          {hint}
        </p>
      ) : null}
    </div>
  );
}

type InputProps = ComponentPropsWithoutRef<"input"> & { invalid?: boolean };

export function Input({ invalid, className = "", ...props }: InputProps) {
  return (
    <input
      aria-invalid={invalid || undefined}
      className={[control, editable, edge(invalid), "h-12", className]
        .filter(Boolean)
        .join(" ")}
      {...props}
    />
  );
}

type TextareaProps = ComponentPropsWithoutRef<"textarea"> & {
  invalid?: boolean;
};

export function Textarea({ invalid, className = "", ...props }: TextareaProps) {
  return (
    <textarea
      aria-invalid={invalid || undefined}
      className={[control, editable, edge(invalid), "min-h-36 py-3.5", className]
        .filter(Boolean)
        .join(" ")}
      {...props}
    />
  );
}

type SelectProps = ComponentPropsWithoutRef<"select"> & { invalid?: boolean };

/**
 * The one control with chrome of its own: the native menu keeps every platform
 * behaviour, `appearance-none` takes its stock arrow away, and the chevron is
 * drawn in the theme's icon weight. `pointer-events-none` on the glyph so the
 * whole control still opens the menu.
 */
export function Select({
  invalid,
  className = "",
  children,
  ...props
}: SelectProps) {
  return (
    <div className="relative">
      <select
        aria-invalid={invalid || undefined}
        className={[control, edge(invalid), "h-12 appearance-none pr-11", className]
          .filter(Boolean)
          .join(" ")}
        {...props}
      >
        {children}
      </select>
      <ChevronDown
        className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
        strokeWidth={1.5}
        aria-hidden="true"
      />
    </div>
  );
}
