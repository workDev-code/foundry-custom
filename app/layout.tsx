import type { Metadata } from "next";
import { fontClassName } from "../src/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Foundry",
  description: "Foundry is a free Tailwind agency portfolio built like a piece of editorial production. It includes a separately authored React edition and a framework-free HTML template edition, with ready static pages, Nunjucks source and vanilla JavaScript. Fraunces display type, Archivo text and IBM Plex Mono labels sit on cool steel paper with one restrained coral accent. A priced services ledger, four complete case studies, a validated enquiry form, a long-form journal and legal imprint cover eight routes including the living component guide. Twelve generated photographic plates show the work, bindery, railway arch and six fictional teammates in one coherent editorial shoot. Portraits and case evidence stay separate from names and captions, so no text crosses image pixels. Light and cold-ash dark modes share one semantic token system with computed WCAG AA pairs. The React source includes twenty-one independent sections and twelve shared primitives, two of them dialog and disclosure parts whose behaviour and structure are vendored and whose whole appearance is one editable recipe file, plus three self-hosted typefaces and four extension skills.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={fontClassName}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
