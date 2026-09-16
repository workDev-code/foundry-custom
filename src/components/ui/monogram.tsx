type MonogramSize = "sm" | "md" | "block";
type MonogramTone = "secondary" | "muted" | "accent";

const inlineSizes: Record<"sm" | "md", string> = {
  sm: "size-10 rounded-themed type-small",
  md: "size-14 rounded-themed type-lead",
};

const tones: Record<MonogramTone, string> = {
  secondary: "bg-secondary text-secondary-foreground",
  muted: "bg-muted text-secondary-foreground",
  accent: "bg-accent text-accent-foreground",
};

type MonogramProps = {
  /** Full name; the first letter of the first two words becomes the monogram. */
  name: string;
  size?: MonogramSize;
  tone?: MonogramTone;
  className?: string;
};

export function initialsOf(name: string): string {
  return name
    .split(" ")
    .slice(0, 2)
    .map((part) => part.charAt(0))
    .join("");
}

/**
 * Compact attributions use initials as a cast slug of type. Decorative: the
 * person's name is always adjacent in real text, so the tile is aria-hidden.
 *
 * `size="block"` remains available to buyers as a typographic fallback when a
 * team has no portrait. It is deliberately not an avatar scaled up: the
 * initials are cropped hard against the left and bottom edges of a 4:3 plate.
 */
export function Monogram({
  name,
  size = "md",
  tone = "secondary",
  className = "",
}: MonogramProps) {
  if (size === "block") {
    return (
      <span
        aria-hidden="true"
        className={[
          "@container relative block aspect-4/3 w-full select-none overflow-hidden rounded-none",
          tones[tone],
          className,
        ]
          .filter(Boolean)
          .join(" ")}
      >
        <span className="absolute bottom-0 left-0 font-display type-slug">
          {initialsOf(name)}
        </span>
      </span>
    );
  }

  return (
    <span
      aria-hidden="true"
      className={[
        "flex shrink-0 select-none items-center justify-center font-display",
        inlineSizes[size],
        tones[tone],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {initialsOf(name)}
    </span>
  );
}
