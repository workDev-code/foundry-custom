import { Container } from "./ui/container";
import { FoundryMark } from "./ui/icons";

const columns = [
  {
    title: "Studio",
    links: [
      { label: "Dự án", href: "/work" },
      { label: "Dịch vụ", href: "/services" },
      { label: "Về chúng tôi", href: "/team" },
      { label: "Kiến thức", href: "/journal" },
      { label: "Tuyển dụng", href: "/team#roles" },
    ],
  },
  {
    title: "Dịch vụ",
    links: [
      { label: "Thiết kế website doanh nghiệp", href: "/services#ledger" },
      { label: "Thiết kế landing page", href: "/services#ledger" },
      { label: "Website bán hàng", href: "/services#ledger" },
      { label: "Web application", href: "/services#ledger" },
    ],
  },
  {
    title: "Liên hệ",
    links: [
      { label: "[Email của studio]", href: "/contact" },
      { label: "[Số điện thoại / Zalo]", href: "/contact" },
      { label: "TP. Hồ Chí Minh", href: "/contact#arch" },
      { label: "Gửi yêu cầu tư vấn", href: "/contact" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-muted">
      <Container className="py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_2fr]">
          <div className="max-w-sm">
            <a
              href="/"
              className="inline-flex items-center gap-2.5 rounded-themed text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              {/* The footer sits on bg-muted, so the mark uses the darker coral. */}
              <FoundryMark className="size-6 text-accent-foreground" />
              <span data-brand-name className="font-display type-d1">
                [TÊN STUDIO]
              </span>
            </a>
            <p className="mt-5 type-small text-muted-foreground">
              Studio thiết kế và phát triển website cho doanh nghiệp vừa và nhỏ
              tại TP. Hồ Chí Minh. Tiếp nhận yêu cầu, tư vấn phạm vi và chịu trách
              nhiệm triển khai.
            </p>
            <p className="mt-6 flex items-center gap-2 font-mono type-caption text-muted-foreground">
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-primary"
              />
              Nhận tư vấn dự án mới
            </p>
          </div>

          <div className="grid gap-10 sm:grid-cols-3">
            {columns.map((column) => (
              <nav key={column.title} aria-label={column.title}>
                <h2 className="font-mono type-label text-foreground">
                  {column.title}
                </h2>
                <ul className="mt-5 flex flex-col gap-3">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="rounded-themed type-small text-muted-foreground foundry-ink underline-offset-4 hover:text-foreground hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex flex-wrap items-baseline gap-x-4 gap-y-2 font-mono type-caption text-muted-foreground">
            <span>© 2026 [Tên pháp lý của studio]. Bảo lưu mọi quyền.</span>
            <a
              href="/legal"
              className="rounded-themed text-secondary-foreground foundry-ink underline-offset-4 hover:text-foreground hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              Điều khoản & bảo mật
            </a>
          </p>
          <p className="font-mono type-caption text-muted-foreground">
            Thiết kế tại TP. Hồ Chí Minh.
          </p>
        </div>
      </Container>
    </footer>
  );
}
