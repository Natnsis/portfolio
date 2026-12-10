import { PROJECTS } from "@/lib/projects";

// The three projects shown big on the homepage, laid out as in the design. Their
// summaries live in data/projects.json, matched by title.
//
// Adding images: put screenshot URLs in `shots`; the first is "shot 2", the second
// "shot 3". Slide 1 is always the drawn preview. A link without an href
// shows as "soon" until it has one.

export type Tone = "acc" | "s1";

export interface Featured {
  title: string;
  preview: "surge" | "prepplus" | "mereb";
  // Backdrop of the preview frame.
  tint: string;
  // The first is the status line above the title; the rest join into one line under
  // the summary.
  facts: { label: string; value: string; tone?: Tone }[];
  links: { label: string; href?: string }[];
  shots: string[];
}

export const FEATURED: Featured[] = [
  {
    title: "Surge",
    preview: "surge",
    tint: "#121417",
    facts: [
      { label: "Status", value: "Active development", tone: "s1" },
      { label: "Stack", value: "Rust, Axum, SeaORM, FFmpeg" },
      { label: "License", value: "Open source" },
    ],
    links: [{ label: "Docs" }, { label: "Source" }],
    shots: [],
  },
  {
    title: "PrepPlus",
    preview: "prepplus",
    tint: "#142240",
    facts: [
      { label: "Status", value: "Live, free for students", tone: "acc" },
      { label: "Stack", value: "Go, Flutter, SvelteKit, Neon" },
    ],
    links: [{ label: "Visit site", href: "https://prepplus.nasi.work" }, { label: "Get the app" }],
    shots: [],
  },
  {
    title: "Mereb gateway",
    preview: "mereb",
    tint: "#0F2A1D",
    facts: [
      { label: "Status", value: "In production", tone: "acc" },
      { label: "Stack", value: "Go, microservices" },
      { label: "Built at", value: "built at Pitron Tech Solutions" },
    ],
    links: [{ label: "Read case study" }],
    shots: [],
  },
];

// Where each featured project sits in PROJECTS, for its summary.
export const projectIndex = (f: Featured) => PROJECTS.findIndex((p) => p.title === f.title);
