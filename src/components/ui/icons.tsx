import type { SVGProps } from "react";

/**
 * Foundry's mark: a struck square — a cast form with the pour channel still on
 * it. Inherits currentColor, so it recolours with the token it sits in.
 *
 * This is the only hand-drawn SVG in the theme — identity is bespoke, UI
 * iconography is not. Every other icon is a named import from `lucide-react`,
 * drawn at `strokeWidth={1.5}` to match the weight of this mark. Do not add
 * other SVGs to this file, and do not re-export lucide icons through it.
 */
export function FoundryMark({
  className = "size-6",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
      {...props}
    >
      <path d="M4.5 4.5h15v15h-15z" />
      <path d="M4.5 9.75h9.75M4.5 15h6" />
    </svg>
  );
}
