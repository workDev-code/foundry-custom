import { ArrowRight } from "lucide-react";
import type { ComponentPropsWithoutRef } from "react";

type ArrowLinkProps = ComponentPropsWithoutRef<"a">;

/**
 * Foundry's standing text link: darker coral, underlined on hover, arrow nudges.
 * It uses `text-accent-foreground` rather than `text-primary` on purpose — at
 * label sizes the bright coral is a contrast trap (see theme.css, THE CORAL
 * RULE). Never swap it for text-primary.
 *
 * No `transition-colors` here: the hover changes `text-decoration`, which does
 * not transition. The only motion is the 4px arrow nudge, at the theme's one
 * decided duration.
 */
export function ArrowLink({ className = "", children, ...props }: ArrowLinkProps) {
  return (
    <a
      className={[
        "group/arrow inline-flex items-start gap-2 rounded-themed type-small font-medium text-accent-foreground underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {children}
      {/* items-start + mt-0.5 keeps the arrow on the first line when the label
          wraps: the type-small line box is 20px, the icon 16px — a 2px offset. */}
      <ArrowRight
        className="mt-0.5 size-4 shrink-0 motion-safe:transition-transform motion-safe:duration-150 motion-safe:ease-out group-hover/arrow:translate-x-1"
        strokeWidth={1.5}
        aria-hidden="true"
      />
    </a>
  );
}
