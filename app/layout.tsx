import type { Metadata } from "next";
import { fontClassName } from "../src/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Thiết kế website cho doanh nghiệp tại TP. Hồ Chí Minh",
  description: "Studio thiết kế và phát triển website cho doanh nghiệp vừa và nhỏ tại TP. Hồ Chí Minh: website doanh nghiệp, landing page, website bán hàng.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi" className={fontClassName}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
