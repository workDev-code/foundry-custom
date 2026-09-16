import type { ReactNode } from "react";
import { Eyebrow } from "./badge";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  lead?: string;
  /** Optional right-hand action (a link, a button) on the same baseline row. */
  action?: ReactNode;
  className?: string;
};

/**
 * The opener every Foundry section shares: mono slug, display h2 at d3,
 * optional lede. Keeping it here is what makes the type scale one decision
 * instead of fifteen — the step carries its own size, leading, tracking and
 * weight, so no caller picks any of them.
 */
export function SectionHeading({
  eyebrow,
  title,
  lead,
  action,
  className = "",
}: SectionHeadingProps) {
  return (
    <div
      className={[
        "flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="max-w-2xl">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="mt-5 font-display type-d3 text-balance text-foreground">
          {title}
        </h2>
        {lead ? (
          <p className="mt-6 type-lead text-muted-foreground">{lead}</p>
        ) : null}
      </div>
      {action ? <div className="shrink-0 lg:pb-2">{action}</div> : null}
    </div>
  );
}
