import { WORK_CASES } from "../fixtures/foundry";
import { Container } from "./ui/container";

const clients = [
  ...WORK_CASES.map((project) => project.client),
  "Aldous Coffee",
  "Tessellate",
  "Field & Furrow",
  "Ostrom Capital",
];

export function ClientBand() {
  return (
    <section className="border-b border-border bg-muted">
      <Container width="wide" className="py-14 sm:py-16">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:gap-14">
          <p className="max-w-xs font-mono type-label text-muted-foreground">
            Thirty-one companies since 2016, eight of them twice
          </p>
          <ul className="grid grow grid-cols-2 gap-x-8 gap-y-5 sm:grid-cols-3 lg:grid-cols-4">
            {clients.map((client) => (
              <li
                key={client}
                className="font-display type-d1 text-secondary-foreground"
              >
                {client}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
