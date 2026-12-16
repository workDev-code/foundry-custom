import { getWorkCase } from "../fixtures/foundry";
import { Badge, Eyebrow } from "./ui/badge";
import { ArrowLink } from "./ui/arrow-link";
import { Container } from "./ui/container";
import { SectionHeading } from "./ui/section-heading";

type Service = {
  index: string;
  name: string;
  /** Pricing is quoted per project, never a fixed table. */
  price: string;
  duration: string;
  summary: string;
  deliverables: string[];
};

const services: Service[] = [
  {
    index: "01",
    name: "Thiết kế website doanh nghiệp",
    price: "Theo yêu cầu",
    duration: "Theo phạm vi",
    summary:
      "Website giới thiệu công ty, thương hiệu, sản phẩm và năng lực kinh doanh, dành cho công ty vừa và nhỏ.",
    deliverables: ["Thiết kế giao diện", "Tối ưu mobile", "Bàn giao"],
  },
  {
    index: "02",
    name: "Thiết kế landing page",
    price: "Theo yêu cầu",
    duration: "Theo phạm vi",
    summary:
      "Trang đích cho quảng cáo, giới thiệu sản phẩm hoặc dịch vụ, và thu thập khách hàng tiềm năng.",
    deliverables: ["Thiết kế chuyển đổi", "Form nhận yêu cầu", "Đo lường"],
  },
  {
    index: "03",
    name: "Website bán hàng",
    price: "Theo yêu cầu",
    duration: "Theo phạm vi",
    summary:
      "Giới thiệu sản phẩm, quản lý danh mục và hỗ trợ quy trình đặt hàng cho shop và thương hiệu bán lẻ.",
    deliverables: ["Danh mục sản phẩm", "Giỏ hàng", "Thanh toán"],
  },
  {
    index: "04",
    name: "Web application",
    price: "Theo yêu cầu",
    duration: "Theo phạm vi",
    summary:
      "Hệ thống đặt lịch, quản lý, dashboard và ứng dụng web theo quy trình riêng của doanh nghiệp.",
    deliverables: ["Phân tích nghiệp vụ", "Phát triển", "Tích hợp"],
  },
  {
    index: "05",
    name: "Bảo trì website",
    price: "Theo gói",
    duration: "Hàng tháng",
    summary:
      "Cập nhật nội dung, theo dõi lỗi, sao lưu và hỗ trợ kỹ thuật sau khi bàn giao.",
    deliverables: ["Cập nhật", "Sao lưu", "Hỗ trợ"],
  },
];

type ServicesLedgerProps = {
  /**
   * Which head row the ledger carries.
   *
   * `"section"` — the shared `SectionHeading` (h2), for a ledger that sits
   * inside a longer page. `"page"` — the ledger opens the route, so it carries
   * the page's own h1 as its head row above rule 01 and there is no separate
   * masthead section above it.
   */
  heading?: "section" | "page";
};

/**
 * THE SIGNATURE — the ruled ledger row. A hairline-ruled list where each row is
 * a mono index, a display-size name and a right-aligned figure, with one row
 * tinted. It recurs on `/`, `/services` and `/work`; the three instances differ
 * in what the right column carries (price · outcome · index) so the device
 * reads as a system rather than as repetition.
 *
 * The rules stay on the type area; the tint of the featured row runs to the
 * band edge instead — a highlighted entry in a printed ledger does run to the
 * trim, and it is the page's container break.
 *
 * 2.2.1 gave it the page head. `/services` used to open with the shared
 * masthead — the fifth page in a row to do so — and then repeat the ledger's
 * own from-price and duration columns as three stat cards above it. The
 * signature section now opens the page it names: eyebrow and h1 as the head
 * row, rule 01 `Brand identity · from £8k · 4–6 weeks` in the first viewport.
 */
export function ServicesLedger({ heading = "section" }: ServicesLedgerProps) {
  const opensPage = heading === "page";
  /* With no section h2 above them, the rows ARE the page's second level. The
     step still owns the size; only the tag moves. */
  const Row = opensPage ? "h2" : "h3";

  return (
    <section
      id="ledger"
      className={[
        "border-b border-border bg-muted",
        opensPage
          ? "pb-20 pt-14 sm:pb-28 sm:pt-16 lg:pb-32 lg:pt-20"
          : "py-20 sm:py-28 lg:py-32",
      ].join(" ")}
    >
      {opensPage ? (
        <Container className="mb-10 sm:mb-12">
          <Eyebrow>Dịch vụ</Eyebrow>
          <h1 className="mt-8 max-w-4xl font-display type-d3 text-balance text-foreground">
            Mỗi dự án có một bài toán khác nhau.
          </h1>
          <p className="mt-8 max-w-2xl type-lead text-muted-foreground">
            Các dịch vụ chính và cách chúng tôi tính chi phí: theo phạm vi thực tế, sau khi tìm hiểu nhu cầu.
          </p>
        </Container>
      ) : (
        <Container className="mb-14">
          <SectionHeading
            eyebrow="Dịch vụ"
            title="Năm dịch vụ chính của studio."
            lead="Chi phí được báo theo từng dự án sau khi tìm hiểu nhu cầu, phạm vi và ngân sách."
            action={<ArrowLink href="/services">Quy trình báo giá</ArrowLink>}
          />
        </Container>
      )}

      <ol>
        {services.map((service, position) => (
          <li key={service.index}>
            <Container
              className={[
                "grid gap-5 py-8 sm:py-10 lg:grid-cols-[3.5rem_1fr_16rem] lg:items-baseline lg:gap-10",
                "border-b border-border",
                position === 0 ? "border-t" : "",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              <span className="font-mono type-lead text-accent-foreground">
                {service.index}
              </span>

              <div className="min-w-0">
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
                  <Row className="font-display type-d2 text-foreground">
                    {service.name}
                  </Row>
                </div>
                <p className="mt-4 max-w-xl type-body text-muted-foreground">
                  {service.summary}
                </p>
                <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 font-mono type-label text-muted-foreground">
                  {service.deliverables.map((deliverable) => (
                    <li key={deliverable}>{deliverable}</li>
                  ))}
                </ul>
              </div>

              <div className="flex items-baseline justify-between gap-4 lg:flex-col lg:items-end lg:gap-2">
                <p className="font-display type-d2 tabular-nums text-foreground">
                  {service.price}
                </p>
                <p className="font-mono type-label text-muted-foreground">
                  {service.duration}
                </p>
              </div>
            </Container>
          </li>
        ))}
      </ol>

      <Container>
        <p className="mt-8 max-w-2xl type-small text-muted-foreground">
          Báo giá chưa bao gồm VAT và chi phí bên thứ ba (tên miền, hosting, phần mềm bản quyền). Chúng tôi không làm việc theo kiểu không có brief rõ ràng.
        </p>
      </Container>
    </section>
  );
}
