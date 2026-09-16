import type { ComponentPropsWithoutRef } from "react";

type BadgeTone = "accent" | "neutral" | "outline" | "solid";

const tones: Record<BadgeTone, string> = {
  accent: "bg-accent text-accent-foreground",
  neutral: "bg-secondary text-secondary-foreground",
  outline: "border border-border text-muted-foreground",
  solid: "bg-primary text-primary-foreground",
};

type BadgeProps = ComponentPropsWithoutRef<"span"> & { tone?: BadgeTone };

/**
 * Small chip. Foundry's chips are square-cornered (`rounded-themed`) — the pill
 * is not part of this theme's radius language; `rounded-full` is reserved for
 * status dots and nothing else.
 */
export function Badge({
  tone = "accent",
  className = "",
  ...props
}: BadgeProps) {
  return (
    <span
      className={[
        "inline-flex items-center gap-1.5 rounded-themed px-2.5 py-1 font-mono type-caption",
        tones[tone],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    />
  );
}

/**
 * Foundry's section label: monospaced, tracked out, darker coral. It reads as a
 * printer's slug above the display heading. Size, case and tracking all come
 * from `type-label`, so no author picks a tracking value by hand.
 */
export function Eyebrow({
  className = "",
  ...props
}: ComponentPropsWithoutRef<"p">) {
  return (
    <p
      className={["font-mono type-label text-accent-foreground", className]
        .filter(Boolean)
        .join(" ")}
      {...props}
    />
  );
}
