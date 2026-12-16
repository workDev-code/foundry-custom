import { Container } from "./ui/container";
import { Eyebrow } from "./ui/badge";

const numbers = [
  { value: "[00]", label: "Dự án đã triển khai" },
  { value: "[00]", label: "Khách hàng" },
  { value: "[00]", label: "Năm kinh nghiệm" },
  { value: "[00]", label: "Ngày bàn giao trung bình" },
];

export function Manifesto() {
  return (
    <section id="studio" className="border-b border-border bg-background">
      <Container className="py-16 sm:py-20 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Eyebrow>Về chúng tôi</Eyebrow>
            <h2 className="mt-5 font-display type-d3 text-balance text-foreground">
              Chúng tôi nhận dự án, tổ chức và chịu trách nhiệm đến khi bàn giao.
            </h2>
          </div>

          <div className="max-w-2xl">
            <p className="type-lead text-foreground">
              Doanh nghiệp không cần hiểu React hay Next.js. Họ cần một website
              giúp khách hàng tin tưởng và liên hệ.
            </p>
            <p className="mt-6 type-body text-muted-foreground">
              Chúng tôi bắt đầu bằng việc hiểu mục tiêu kinh doanh, khách hàng của
              bạn là ai, và website cần làm được gì. Sau đó mới bàn đến giao diện
              và công nghệ.
            </p>
            <p className="mt-6 type-body text-muted-foreground">
              Chúng tôi giữ số lượng dự án ở mức vừa phải, để người tư vấn cũng là
              người theo dõi dự án đến cùng. Phần kỹ thuật được thực hiện bởi đội
              ngũ cộng tác theo từng phạm vi đã thống nhất.
            </p>

            <dl className="mt-12 grid grid-cols-2 gap-px border border-border bg-border sm:grid-cols-4">
              {numbers.map((item) => (
                /* flex-col-reverse renders the figure above its label while the
                   DOM keeps <dt> before <dd> — one label, announced once. */
                <div
                  key={item.label}
                  className="flex flex-col-reverse gap-2 bg-card p-5"
                >
                  <dt className="font-mono type-label text-muted-foreground">
                    {item.label}
                  </dt>
                  <dd className="font-display type-d2 tabular-nums text-foreground">
                    {item.value}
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
