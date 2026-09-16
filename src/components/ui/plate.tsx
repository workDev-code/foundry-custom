import type { StaticImageData } from "next/image";

type PlateProps = {
  /** Statically imported asset — `width`/`height` ride along, so no CLS. */
  src: StaticImageData;
  /** Required. Describes the artefact, never the composition. */
  alt: string;
  /** The mono slug beneath the plate. Omitted on decorative uses. */
  caption?: string;
  /** Layout aspect. Every shipped asset is 3:2 (plate) or 16:9 (band). */
  ratio?: "3/2" | "16/9";
  /** `eager` for the first plate above the fold on a route. */
  priority?: boolean;
  className?: string;
};

/**
 * A photographic plate, framed as an inserted sheet.
 *
 * Foundry's imagery rule, and the reason this is a primitive rather than a
 * bare `<img>`: **a photograph in this theme is evidence, not decoration.** It
 * appears only where the copy has already made a claim it can support — the
 * artefacts of a case study, the arch the studio page names. So every plate
 * gets the same three things and nothing else: a hairline, the card ground
 * showing at the edge, and a mono caption that says what the reader is looking
 * at. That frame is the theme's existing "inserted sheet on top of the paper"
 * idea (`--card`), which is what lets one asset serve both modes: on the steel
 * paper the plate is a sheet laid down, on the dark ground it is a lit plate on
 * a dark bench.
 *
 * **No type ever sits over a plate.** That is a rule, not a coincidence: it is
 * what keeps Foundry free of scrim tokens and of any AA case computed against
 * pixels instead of tokens. The caption sits under the frame, on the section's
 * own ground, where the ordinary contrast table governs it.
 *
 * `object-cover` plus a fixed aspect box means the subject survives 375 through
 * 1920 without an `object-position` per breakpoint — the shoot sheet
 * (ops/design/foundry-ground-2026-08-14.md) centres every subject for exactly
 * this reason.
 */
export function Plate({
  src,
  alt,
  caption,
  ratio = "3/2",
  priority = false,
  className = "",
}: PlateProps) {
  const box = ratio === "16/9" ? "aspect-[16/9]" : "aspect-[3/2]";

  return (
    <figure className={className}>
      <div
        className={`overflow-hidden rounded-themed border border-border bg-card ${box}`}
      >
        {/* Plain <img>: the standalone zip must not depend on next/image's
            loader config, and the static import already carries the intrinsic
            size that stops layout shift. */}
        <img
          src={src.src}
          width={src.width}
          height={src.height}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          className="size-full object-cover"
        />
      </div>
      {caption ? (
        <figcaption className="mt-3 font-mono type-label text-muted-foreground">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

/**
 * The same photograph, run full-bleed as a band rather than framed as a sheet.
 *
 * One use only — the arch on `/studio`. A band has no hairline and no card
 * ground because it is not a sheet laid on the page; it is the page opening on
 * to a room. Its caption sits in the section below it, so the rule about type
 * never crossing a photograph still holds.
 */
export function PlateBand({
  src,
  alt,
  className = "",
}: {
  src: StaticImageData;
  alt: string;
  className?: string;
}) {
  return (
    <img
      src={src.src}
      width={src.width}
      height={src.height}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={`aspect-[16/9] w-full object-cover sm:aspect-[21/9] ${className}`}
    />
  );
}

/**
 * A full-cell 4:3 portrait for the studio contact sheet. The surrounding grid
 * owns the rule, so this variant has no second frame or caption. Person facts
 * remain on the solid card below rather than crossing image pixels.
 */
export function PortraitPlate({
  src,
  alt,
  priority = false,
}: {
  src: StaticImageData;
  alt: string;
  priority?: boolean;
}) {
  return (
    <img
      src={src.src}
      width={src.width}
      height={src.height}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      className="aspect-4/3 w-full object-cover"
    />
  );
}
