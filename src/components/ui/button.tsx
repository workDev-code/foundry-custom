import type { ComponentProps, ComponentPropsWithoutRef } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-themed font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

/* Off, and it looks off: the variant's own colour dimmed, and no pointer. */
const off = "disabled:pointer-events-none disabled:opacity-60";

/* Working, which is not the same thing as off. A pending control keeps its
   label — the buyer reads "Sending the enquiry", not a spinner — and swaps its
   variant colour for the theme's inactive slate (--secondary-foreground on
   --secondary: 9.96:1 light, 11.75:1 dark). It is composed INSTEAD of the
   variant rather than after it, because two background utilities of equal
   specificity leave the winner to Tailwind's ordering rather than to us.
   Foundry's motion personality is near-static, so nothing spins: the state is
   carried by the surface, the label, the cursor and `aria-busy`. */
const working =
  "border border-border bg-secondary text-secondary-foreground disabled:cursor-progress";

/* Colour states come from the theme's state ramp (theme.css), never from an
   alpha wash: `bg-primary/90` moves lightness, chroma and hue at once, and on
   Foundry's coral it also moved the deep-brown label's contrast. The ramp moves
   L only — +0.06 hover, +0.12 active — so the label goes 5.50 → 6.91 → 8.56. */
const variants: Record<ButtonVariant, string> = {
  primary: "ramp-primary text-primary-foreground",
  secondary: "border border-border text-foreground ramp-card",
  ghost: "text-foreground ramp-quiet",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-9 px-3.5 type-small",
  md: "h-11 px-5 type-small",
  lg: "h-13 px-7 type-body",
};

export function buttonClasses(
  variant: ButtonVariant = "primary",
  size: ButtonSize = "md",
  className = "",
  pending = false,
): string {
  return [base, pending ? working : `${off} ${variants[variant]}`, sizes[size], className]
    .filter(Boolean)
    .join(" ");
}

/* `ComponentProps`, not `ComponentPropsWithoutRef`: under React 19 a function
   component takes `ref` as an ordinary prop, and `ui/dialog` needs one on the
   control that opened a layer so focus can go back to it (CONTRACT B2.2). The
   `WithoutRef` form said the opposite and was the only thing stopping it. */
type ButtonProps = ComponentProps<"button"> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** The action is in flight. The control stays labelled, announces itself with
   *  `aria-busy` and stops accepting a second press — a submit button that can
   *  be pressed twice is the double-submit the buyer inherits. */
  pending?: boolean;
};

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  type = "button",
  pending = false,
  disabled = false,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || pending}
      aria-busy={pending || undefined}
      className={buttonClasses(variant, size, className, pending)}
      {...props}
    />
  );
}

type ButtonLinkProps = ComponentPropsWithoutRef<"a"> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

export function ButtonLink({
  variant = "primary",
  size = "md",
  className = "",
  ...props
}: ButtonLinkProps) {
  return <a className={buttonClasses(variant, size, className)} {...props} />;
}
