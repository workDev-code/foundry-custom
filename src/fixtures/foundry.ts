import type { StaticImageData } from "next/image";
import halcyonPlate from "../assets/case-halcyon.jpg";
import marlowPlate from "../assets/case-marlow.jpg";
import northbankPlate from "../assets/case-northbank.jpg";
import verityPlate from "../assets/case-verity.jpg";
import callumPortrait from "../assets/team-callum-reid.jpg";
import inesPortrait from "../assets/team-ines-ferreira.jpg";
import miloPortrait from "../assets/team-milo-vance.jpg";
import nadiaPortrait from "../assets/team-nadia-okonkwo.jpg";
import priyaPortrait from "../assets/team-priya-raman.jpg";
import sofiaPortrait from "../assets/team-sofia-brandt.jpg";

export type TeamMemberId =
  | "nadia-okonkwo"
  | "ines-ferreira"
  | "milo-vance"
  | "priya-raman"
  | "callum-reid"
  | "sofia-brandt";

export type TeamMember = {
  id: TeamMemberId;
  name: string;
  role: string;
  line: string;
  since: string;
  focus: string;
  portrait: { src: StaticImageData; alt: string };
  /** The founder carries the studio's accent plate; the rest alternate. */
  tone?: "secondary" | "muted" | "accent";
};

export const TEAM_MEMBERS: Record<TeamMemberId, TeamMember> = {
  "nadia-okonkwo": {
    id: "nadia-okonkwo",
    name: "Nadia Okonkwo",
    role: "Founder & Creative Director",
    line: "Started Foundry in the arch in 2016 with one client and a borrowed guillotine. Still writes the first line of every brief.",
    since: "2016",
    focus: "Identity, art direction",
    portrait: {
      src: nadiaPortrait,
      alt: "Nadia Okonkwo reviewing blank identity proofs at a plywood trestle in the Foundry studio",
    },
    tone: "accent",
  },
  "ines-ferreira": {
    id: "ines-ferreira",
    name: "Ines Ferreira",
    role: "Strategy Director",
    line: "Turns nine weeks of interviews into one sentence a board can repeat without reading it off a card.",
    since: "2018",
    focus: "Positioning, naming",
    portrait: {
      src: inesPortrait,
      alt: "Ines Ferreira sorting interview cards across a blank strategy sheet in the Foundry studio",
    },
    tone: "secondary",
  },
  "milo-vance": {
    id: "milo-vance",
    name: "Milo Vance",
    role: "Design Director",
    line: "Draws in Figma, thinks in letterpress. Owns every argument about the baseline grid, and usually wins.",
    since: "2019",
    focus: "Logotype, layout",
    portrait: {
      src: miloPortrait,
      alt: "Milo Vance checking an abstract type proof with a loupe and metal ruler in the Foundry studio",
    },
    tone: "muted",
  },
  "priya-raman": {
    id: "priya-raman",
    name: "Priya Raman",
    role: "Principal Engineer",
    line: "Ships the design system the same week it is signed off, then deletes the parts nobody used.",
    since: "2021",
    focus: "Design systems, front-end",
    portrait: {
      src: priyaPortrait,
      alt: "Priya Raman arranging printed component sheets and material cards at a Foundry trestle table",
    },
    tone: "muted",
  },
  "callum-reid": {
    id: "callum-reid",
    name: "Callum Reid",
    role: "Type & Motion",
    line: "Custom letterforms, and the six frames of motion that make them behave the same on every screen.",
    since: "2022",
    focus: "Lettering, motion",
    portrait: {
      src: callumPortrait,
      alt: "Callum Reid handling cut letterform shapes and blank storyboard cards in the Foundry studio",
    },
    tone: "secondary",
  },
  "sofia-brandt": {
    id: "sofia-brandt",
    name: "Sofia Brandt",
    role: "Studio Director",
    line: "Keeps four projects, twelve people and one very old kettle running, in roughly that order of difficulty.",
    since: "2020",
    focus: "Production, print",
    portrait: {
      src: sofiaPortrait,
      alt: "Sofia Brandt placing a blank schedule card on the Foundry studio production wall",
    },
    tone: "muted",
  },
};

export const TEAM_ROSTER: readonly TeamMember[] = [
  TEAM_MEMBERS["nadia-okonkwo"],
  TEAM_MEMBERS["ines-ferreira"],
  TEAM_MEMBERS["milo-vance"],
  TEAM_MEMBERS["priya-raman"],
  TEAM_MEMBERS["callum-reid"],
  TEAM_MEMBERS["sofia-brandt"],
];

export type ProjectOutcome = { value: string; label: string };

export type FoundryProject = {
  /** Also the anchor the home-page teaser rows link to: /work#<slug>. */
  slug: string;
  index: string;
  client: string;
  sector: string;
  year: string;
  durationWeeks: number;
  teamIds: readonly TeamMemberId[];
  constraint: string;
  disciplines: readonly string[];
  summary: string;
  teaserOutcome: string;
  brief: string;
  made: string;
  outcomes: readonly ProjectOutcome[];
  deliverables: readonly string[];
  /** The cover plate: the artefacts this entry claims to have produced. */
  cover: { src: StaticImageData; alt: string; caption: string };
  /** Proof sits beside the claim it supports, not pooled at the page foot. */
  proof?: { quote: string; name: string; role: string };
};

/**
 * The work and team spine. Project duration, credited people, roles, constraint,
 * outcomes and plate are authored once, then projected into the home teaser,
 * /work ledger and the Marlow & Kite journal note.
 */
const HALCYON_DURATION_WEEKS = 11;

export const WORK_CASES: readonly FoundryProject[] = [
  {
    slug: "halcyon-rail",
    index: "01",
    client: "Halcyon Rail",
    sector: "Overnight rail · Zürich",
    year: "2026",
    durationWeeks: HALCYON_DURATION_WEEKS,
    teamIds: ["nadia-okonkwo", "ines-ferreira", "milo-vance"],
    constraint: "The livery had to fit the coachbuilder's fixed panel spec.",
    disciplines: ["Naming", "Identity", "Wayfinding"],
    summary:
      "Naming, identity and a livery system for Europe's first all-night sleeper network, from a spreadsheet title to painted carriages in eleven weeks.",
    teaserOutcome: "Berth bookings up 34% in the first quarter after launch",
    brief:
      "Europe's first all-night sleeper network had eleven weeks, four operating territories and a working title on a spreadsheet, Project Nightjar, that legal had already refused twice. The first carriages were in the paint shop before the name existed.",
    made:
      "A name that cleared a trademark screen in four jurisdictions, a livery system drawn to the coachbuilder's panel spec rather than to a moodboard, and wayfinding that has to work at 03:40 for someone who has just woken up and cannot find the buffet car.",
    outcomes: [
      { value: "+34%", label: "Berth bookings, first quarter" },
      {
        value: `${HALCYON_DURATION_WEEKS} wks`,
        label: "Brief to painted carriage",
      },
      { value: "9", label: "Stations rebadged" },
    ],
    deliverables: [
      "Name",
      "Trademark screening",
      "Logotype",
      "Livery system",
      "Wayfinding",
      "Ticketing UI",
    ],
    cover: {
      src: halcyonPlate,
      alt: "Three painted aluminium livery panels in rust and graphite laid beside a folded carriage elevation drawing and an open paint-chip fan",
      caption: "Livery panels, carriage elevation, paint standards",
    },
  },
  {
    slug: "marlow-and-kite",
    index: "02",
    client: "Marlow & Kite",
    sector: "Bookbinding · Clerkenwell, London",
    year: "2025",
    durationWeeks: 10,
    teamIds: ["nadia-okonkwo", "milo-vance", "sofia-brandt"],
    constraint: "The hand-drawn 1984 wordmark had to remain.",
    disciplines: ["Identity", "E-commerce", "Packaging"],
    summary:
      "A forty-one-year-old bookbinder rebuilt for people who buy at midnight. We kept the 1984 wordmark and rebuilt everything around it.",
    teaserOutcome: "Online now 61% of revenue, up from 12%",
    brief:
      "Forty-one years of hand-bound ledgers, a trade counter that shut at five, and a website that took payment by emailing an invoice the next morning. Two thirds of the enquiries arrived after ten at night, from people who were never going to make it to Clerkenwell.",
    made:
      "We kept the 1984 wordmark. It was drawn by hand and it is better than anything we would have made. We rebuilt everything around it: a second type system, a packaging range that survives a courier, and a shop that takes money at midnight.",
    outcomes: [
      { value: "61%", label: "Of revenue online, from 12%" },
      { value: "2.4×", label: "Average order value" },
      { value: "1984", label: "Wordmark redrawn, not replaced" },
    ],
    deliverables: [
      "Identity extension",
      "Type system",
      "Packaging",
      "Store build",
      "Product copy",
    ],
    cover: {
      src: marlowPlate,
      alt: "Two cloth-bound ledgers stacked beside a folded rust paper wrap, a bone folder and a spool of linen thread",
      caption: "Cloth binding, courier wrap, hand tools",
    },
    proof: {
      quote:
        "They redrew a wordmark my grandfather commissioned in 1984, and it somehow still looks like ours.",
      name: "Priya Marlow",
      role: "Managing Director, Marlow & Kite",
    },
  },
  {
    slug: "verity-health",
    index: "03",
    client: "Verity Health",
    sector: "Clinical software · Leeds",
    year: "2025",
    durationWeeks: 12,
    teamIds: ["ines-ferreira", "milo-vance", "priya-raman"],
    constraint: "Four products had to migrate without pausing releases.",
    disciplines: ["Design system", "Front-end"],
    summary:
      "One design system across four products and eleven engineering teams, shipped as tokens and components rather than a 90-page PDF nobody opens.",
    teaserOutcome: "Feature parity across products in two releases",
    brief:
      "Four products, eleven engineering teams, and three competing button components that all answered to the same name. Nothing shared could ship without a fortnight of reconciliation, and the previous attempt at a system was a ninety-page PDF nobody opened twice.",
    made:
      "Tokens first, in the repo, versioned. Then components, then documentation that lives beside the code instead of in a design tool. We wrote the migration codemods too, because a system nobody can adopt is a slide deck with better spacing.",
    outcomes: [
      { value: "11", label: "Teams on one system" },
      { value: "2", label: "Releases to feature parity" },
      { value: "312", label: "Duplicate components retired" },
    ],
    deliverables: [
      "Token set",
      "Component library",
      "Codemods",
      "Docs site",
      "Team handover",
    ],
    cover: {
      src: verityPlate,
      alt: "A stack of printed component spec sheets showing empty layout frames, with a rust index tab and a mechanical pencil",
      caption: "Component specs, token index, migration notes",
    },
  },
  {
    slug: "northbank-press",
    index: "04",
    client: "Northbank Press",
    sector: "Publishing · Manchester",
    year: "2024",
    durationWeeks: 12,
    teamIds: ["sofia-brandt", "milo-vance", "priya-raman"],
    constraint: "Rights terms had to travel with every archive record.",
    disciplines: ["Website", "Editorial", "Front-end"],
    summary:
      "An editorial platform that treats a ninety-year archive as inventory: 40,000 pieces, searchable, licensable, and earning.",
    teaserOutcome: "Archive licensing became a third revenue line",
    brief:
      "A ninety-year archive, forty thousand photographs, plates and features, sat on a server that two people knew how to search, and one of them had retired. The publisher was paying to store an asset it had no way to sell.",
    made:
      "An editorial platform that treats the archive as inventory: everything catalogued, everything searchable, rights and licence terms attached to the record rather than kept in a filing cabinet down the corridor. The public site is the shop window; the licensing desk is the business.",
    outcomes: [
      { value: "40,000", label: "Pieces catalogued" },
      { value: "18%", label: "Of revenue from licensing, year two" },
      { value: "3rd", label: "Revenue line created" },
    ],
    deliverables: [
      "Editorial site",
      "Archive search",
      "Rights model",
      "CMS",
      "Front-end build",
    ],
    cover: {
      src: northbankPlate,
      alt: "Five archival prints fanned across a bench with cotton handling gloves, a rust filing card and the corner of a grey archive box",
      caption: "Archive prints, handling kit, rights cards",
    },
  },
];

export function getProjectTeam(project: FoundryProject): readonly TeamMember[] {
  return project.teamIds.map((id) => TEAM_MEMBERS[id]);
}

export function formatProjectDuration(project: FoundryProject): string {
  return `${project.durationWeeks} weeks`;
}

export function getWorkCase(slug: FoundryProject["slug"]): FoundryProject {
  const project = WORK_CASES.find((entry) => entry.slug === slug);
  if (!project) {
    throw new Error(`Unknown Foundry project fixture: ${slug}`);
  }
  return project;
}
