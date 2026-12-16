import { ArrowRight } from "lucide-react";
import { ButtonLink } from "./ui/button";
import { Container } from "./ui/container";
import { Eyebrow } from "./ui/badge";

const facts = [
  { label: "Khu vực", value: "TP.HCM", note: "Làm việc trực tiếp và online" },
  { label: "Khách hàng", value: "Doanh nghiệp", note: "Vừa và nhỏ, cá nhân kinh doanh" },
  { label: "Báo giá", value: "Theo yêu cầu", note: "Sau khi tìm hiểu phạm vi" },
  { label: "Quy trình", value: "Rõ ràng", note: "Tư vấn, báo giá, triển khai, bàn giao" },
];

type HeroProps = {
  /** Route opener by default; the component showcase demotes its specimen. */
  headingLevel?: 1 | 2;
};

/**
 * Archetype A6 — the type-only editorial slab (ops/design/catalog-dna.md).
 *
 * Foundry has nothing legitimate to put in a right-hand column: it sells no
 * product surface, ships no photography (invariant 9), and a stock image would
 * break the theme. So it stops having a right-hand column. The H1 runs the full
 * measure at d4, a hairline rule closes it, and the deck and the CTA pair share
 * a 7/5 row beneath — which is what retires the 480 × 260px dead quadrant A2
 * left in the first screen of the product.
 *
 * The facts rail is no longer an afterthought below the fold; it is the base
 * rule of the slab, ruled top and bottom like a printed colophon strip.
 */
export function Hero({ headingLevel = 1 }: HeroProps) {
  const Heading = headingLevel === 1 ? "h1" : "h2";

  return (
    <section className="border-b border-border bg-background">
      {/* The slab is deliberately asymmetric top to bottom. The sticky bar
          already supplies 64–80px of air above the eyebrow, so a matching
          pt-32 put 128px of nothing on top of it — 208px before the first
          word. The top step is two rungs down; the bottom keeps its weight so
          the colophon strip still closes the band rather than butting the
          client row. */}
      <Container className="pb-16 pt-12 sm:pb-24 sm:pt-16 lg:pb-28 lg:pt-20">
        <Eyebrow>We build digital experiences</Eyebrow>

        <Heading className="mt-10 font-display type-d4 text-foreground">
          Website chuyên nghiệp cho <span className="text-primary">doanh nghiệp đang phát triển.</span>
        </Heading>

        <div className="mt-12 grid gap-8 border-t border-border pt-10 lg:grid-cols-[7fr_5fr] lg:items-start lg:gap-16">
          <p className="max-w-2xl type-lead text-muted-foreground">
            Từ website giới thiệu doanh nghiệp đến nền tảng bán hàng, chúng tôi
            giúp bạn biến ý tưởng thành giải pháp trực tuyến phù hợp với mục tiêu
            kinh doanh. Thiết kế theo nhu cầu thực tế, tối ưu trên điện thoại, và
            hỗ trợ triển khai đến khi bàn giao.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
            <ButtonLink href="/contact" size="lg">
              Yêu cầu tư vấn dự án
              <ArrowRight className="size-4" strokeWidth={1.5} aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="/services" variant="secondary" size="lg">
              Khám phá dịch vụ
            </ButtonLink>
          </div>
        </div>

        {/* The base rule of the slab: a ruled strip of what the studio is. */}
        {/* -mx-6 against px-6 cells so the first figure sits on the container's
            own left edge and the rules run past the type, as a printed strip. */}
        <dl className="mt-16 grid grid-cols-1 gap-px border-y border-border bg-border sm:-mx-6 sm:grid-cols-2 lg:grid-cols-4">
          {facts.map((fact) => (
            <div key={fact.label} className="bg-background px-0 py-7 sm:px-6">
              <dt className="font-mono type-label text-muted-foreground">
                {fact.label}
              </dt>
              <dd className="mt-4 font-display type-d1 tabular-nums text-foreground">
                {fact.value}
              </dd>
              <dd className="mt-2 type-small text-muted-foreground">
                {fact.note}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
