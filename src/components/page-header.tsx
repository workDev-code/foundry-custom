import laidPaper from "../assets/laid-paper.jpg";
import { Container } from "./ui/container";
import { Eyebrow } from "./ui/badge";

/**
 * The sheet. A grayscale photograph of laid printmaking paper used as a
 * LUMINANCE MASK over a token-coloured layer — the image supplies shape only,
 * every pixel of colour comes from `--foreground`. So one asset serves both
 * modes (light: ink settles into the tooth; dark: the same tooth catches the
 * light) and a rebrand carries it, because there is no colour baked in.
 *
 * Deliberately unprefixed: `mask-image` and `mask-mode` shipped together in
 * every engine, so a browser that would ignore `mask-mode` and paint a flat
 * wash never sees `mask-image` either — it gets no layer at all, which is the
 * correct degradation.
 *
 * **The second mask layer is the 2.2.1 fix, and it is invariant 9 enforced
 * rather than bent.** The sheet was full-bleed on the section and therefore
 * stopped dead on the section's bottom edge — which is a lawful boundary, but
 * the band below it is `bg-muted`, a *different* warm tint, so the reader saw
 * two edges in one place: the texture running out, and the ground changing.
 * That doubled line is exactly the false edge the invariant bans. The ramp
 * takes the relief to zero over the band's last third, so the texture is gone
 * before the boundary arrives and only the ordinary section rule is left.
 *
 * Composited with `intersect`, so the alpha ramp can only ever *remove*
 * relief — the paper's own luminance still supplies every level the layer has,
 * and every contrast pair measured against the full-strength composite still
 * holds as the worst case.
 */
const sheet = {
  // `currentColor` rather than a literal black: an alpha mask reads only the
  // alpha channel, so any opaque colour does the job — and the theme has no
  // raw colours in components (invariant 2), including inside a mask.
  maskImage: `url(${laidPaper.src}), linear-gradient(to bottom, currentColor 0%, currentColor 64%, transparent 100%)`,
  maskMode: "luminance, alpha",
  maskSize: "cover, 100% 100%",
  maskPosition: "center, top",
  maskRepeat: "no-repeat, no-repeat",
  maskComposite: "intersect",
} as const;

type Fact = { label: string; value: string };

type PageHeaderProps = {
  eyebrow: string;
  title: string;
  lead: string;
  /** Optional hairline strip of key facts under the lead. */
  facts?: Fact[];
  /** Route opener by default; a nested showcase specimen can use level two. */
  headingLevel?: 1 | 2;
};

/** The editorial opener for every page that is not the home page. */
export function PageHeader({
  eyebrow,
  title,
  lead,
  facts,
  headingLevel = 1,
}: PageHeaderProps) {
  const Heading = headingLevel === 1 ? "h1" : "h2";

  return (
    <section className="relative isolate border-b border-border bg-background">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-foreground/10"
        style={sheet}
      />
      <Container className="pb-16 pt-16 sm:pb-20 sm:pt-24 lg:pb-24 lg:pt-28">
        <Eyebrow>{eyebrow}</Eyebrow>
        <Heading className="mt-8 max-w-4xl font-display type-d3 text-balance text-foreground">
          {title}
        </Heading>
        <p className="mt-8 max-w-2xl type-lead text-muted-foreground">
          {lead}
        </p>

        {facts?.length ? (
          <dl className="mt-14 grid grid-cols-1 gap-px border border-border bg-border sm:grid-cols-3">
            {facts.map((fact) => (
              <div key={fact.label} className="bg-card p-6">
                <dt className="font-mono type-label text-muted-foreground">
                  {fact.label}
                </dt>
                <dd className="mt-3 font-display type-d1 tabular-nums text-foreground">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        ) : null}
      </Container>
    </section>
  );
}
