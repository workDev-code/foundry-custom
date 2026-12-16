import { ArrowRight } from "lucide-react";
import { ButtonLink } from "./ui/button";
import { Container } from "./ui/container";
import { Eyebrow } from "./ui/badge";

const details = [
  { label: "Phản hồi", value: "Trong một ngày làm việc" },
  { label: "Buổi đầu", value: "Tư vấn ngắn, không cần slide" },
  { label: "Cần chuẩn bị", value: "Mô tả sơ bộ về dự án" },
];

export function Cta() {
  return (
    <section id="contact" className="border-b border-border bg-background">
      <Container className="py-20 sm:py-28 lg:py-32">
        <div className="rounded-themed border border-border bg-accent p-8 sm:p-12 lg:p-16">
          <div className="grid gap-10 lg:grid-cols-[7fr_5fr] lg:items-end lg:gap-16">
            <div className="max-w-2xl">
              <Eyebrow>Nhận tư vấn</Eyebrow>
              <h2 className="mt-5 font-display type-d3 text-balance text-foreground">
                Bạn đang cần website cho việc gì?
              </h2>
              <p className="mt-6 type-lead text-muted-foreground">
                Chưa cần biết đủ chi tiết kỹ thuật. Chỉ cần cho chúng tôi biết bạn
                kinh doanh gì, website hiện tại (nếu có) đang gặp vấn đề gì, và bạn
                muốn website giúp điều gì. Nếu không phù hợp, chúng tôi sẽ nói rõ.
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href="/contact" size="lg">
                  Gửi yêu cầu tư vấn
                  <ArrowRight
                    className="size-4"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </ButtonLink>
                <ButtonLink href="/services" variant="secondary" size="lg">
                  Xem dịch vụ trước
                </ButtonLink>
              </div>
            </div>

            <dl className="flex flex-col gap-5 border-t border-border pt-8 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
              {details.map((detail) => (
                <div key={detail.label}>
                  <dt className="font-mono type-label text-muted-foreground">
                    {detail.label}
                  </dt>
                  <dd className="mt-2 type-body text-foreground">
                    {detail.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Container>
    </section>
  );
}
