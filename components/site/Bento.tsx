import { ArrowRight, ArrowUpRight, DownloadSimple, Heart } from "@phosphor-icons/react/dist/ssr";
import { CREDENTIALS } from "@/lib/credentials";
import { PROJECTS } from "@/lib/projects";
import { EMAIL, PORTRAIT_URL, RESUME_URL, SOCIALS } from "@/lib/site";
import { CredentialsButton, MessageBox, ProjectsButton } from "./BentoClient";
import { BTN_DARK } from "./buttons";
import Halftone from "./Halftone";
import TerminalButton from "./TerminalDrawer";

const GITHUB = SOCIALS.find((s) => s.label === "GitHub")!.href;
const LINKEDIN = SOCIALS.find((s) => s.label === "LinkedIn")!.href;

const DISCIPLINES = ["Full-stack web", "Go backends", "Mobile apps", "Bots & tools"];

// Sizes are in rem: on wide screens the root font size follows the viewport (see
// globals.css), so the whole grid scales to fit one screen without scrolling.

const Label = ({ children, dark }: { children: React.ReactNode; dark?: boolean }) => (
  <p className={`text-[0.72rem] font-medium uppercase tracking-[0.1em] ${dark ? "text-[#8b857e]" : "text-dk-mute"}`}>{children}</p>
);

const Chip = ({ children }: { children: React.ReactNode }) => (
  <span className="inline-flex h-[1.875rem] items-center rounded-[3px] border border-dk-cream/70 px-[0.75rem] text-[0.78rem]">
    {children}
  </span>
);

// A ring of text turning around my photo, with a green "online" dot on the photo.
const Badge = () => {
  const ring = "Read the docs · ship things that work · ";
  return (
    <span className="relative grid h-[6.5rem] w-[6.5rem] shrink-0 place-items-center sm:h-[9rem] sm:w-[9rem]">
      <svg aria-hidden viewBox="0 0 160 160" className="absolute inset-0 animate-[dk-spin_24s_linear_infinite] motion-reduce:animate-none">
        <defs>
          <path id="dk-ring" d="M80 80m-64 0a64 64 0 1 1 128 0a64 64 0 1 1-128 0" />
        </defs>
        <text style={{ fontSize: 12.5, letterSpacing: "0.06em" }} fill="currentColor">
          <textPath href="#dk-ring" textLength={398}>
            {ring}
          </textPath>
        </text>
      </svg>
      <span className="relative h-[3.6rem] w-[3.6rem] sm:h-[5rem] sm:w-[5rem]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={PORTRAIT_URL} alt="Natnael Sisay" className="h-full w-full rounded-full object-cover" />
        <span
          title="Open to new work"
          className="absolute bottom-[0.1rem] right-[0.1rem] h-[0.7rem] w-[0.7rem] rounded-full sm:bottom-[0.2rem] sm:right-[0.2rem] sm:h-[0.85rem] sm:w-[0.85rem] bg-dk-live ring-[3px] ring-dk-room"
        />
      </span>
    </span>
  );
};

// Every light cell: sand at rest, its own pastel on hover.
const cell = (hover: string) =>
  `group relative flex flex-col bg-dk-room p-[1.5rem] transition-colors duration-300 sm:p-[2rem] ${hover}`;

export const Bento = () => (
  // Rows share the screen by the design's proportions but never squeeze below their
  // content, so a cramped screen scrolls a little instead of clipping text.
  // On wide, short screens the grid may stretch to 1.7× its height so it doesn't sit
  // in a narrow column with empty sides.
  <div className="flex min-h-svh items-center justify-center p-[0.75rem] md:p-[2.5rem]">
    <main className="grid w-full max-w-[85rem] grid-cols-1 md:max-w-[calc(min(100svh-5rem,61.6rem)*1.7)] gap-px border border-dk-line bg-dk-line md:h-[min(calc(100svh-5rem),61.6rem)] md:grid-cols-[306fr_304fr_422fr_328fr] md:grid-rows-[minmax(min-content,270fr)_minmax(min-content,270fr)_minmax(min-content,258fr)_minmax(min-content,188fr)]">
      {/* Name */}
      <section className={`${cell("hover:bg-[#eee5d6]")} md:col-span-2`}>
        <Label>Full-stack developer</Label>
        <div className="mt-[0.6rem] flex flex-1 items-center justify-between gap-4">
          <h1 className="font-display text-[clamp(2.1rem,9.5vw,3.5rem)] font-bold leading-[0.98] tracking-[-0.035em] md:text-[3.9rem]">
            Natnael
            <br />
            Sisay
          </h1>
          <span className="-mr-[0.4rem] text-dk-cream">
            <Badge />
          </span>
        </div>
        <div className="mt-[0.9rem] flex flex-wrap gap-[0.625rem]">
          <Chip>Open to new work</Chip>
          <Chip>Ethiopia</Chip>
        </div>
      </section>

      {/* Find me */}
      <section className={cell("hover:bg-[#f7dbe3]")}>
        <Label>Find me</Label>
        <div className="mt-auto pt-8">
          <h2 className="text-[1.375rem] font-semibold">GitHub</h2>
          <p className="mt-[0.5rem] text-[0.85rem] text-dk-mute">Source for most of what I&apos;ve built</p>
          <a href={GITHUB} target="_blank" rel="noopener noreferrer" className={`${BTN_DARK} mt-[1.375rem]`}>
            → @Natnsis
          </a>
        </div>
      </section>

      {/* Work with me: the halftone field gathers under the cursor */}
      <section className="group/panel relative flex min-h-[34rem] flex-col overflow-hidden bg-dk-panel p-[1.5rem] text-dk-paper sm:p-[2rem] md:row-span-3">
        <Halftone />
        <div className="relative flex items-start justify-between">
          <Label dark>Open to work</Label>
          <a href={`mailto:${EMAIL}`} aria-label="Email me" className="-mr-[0.3rem] -mt-[0.3rem] text-[#8b857e] hover:text-dk-paper">
            <ArrowUpRight size={22} weight="light" />
          </a>
        </div>
        <div className="relative mt-auto pt-10">
          <h2 className="text-[1.875rem] font-semibold leading-[1.15]">
            Work
            <br />
            with me
          </h2>
          <p className="mt-[1rem] text-[0.9rem] leading-[1.6] text-[#a7a19a]">
            Open to freelance work, full-time roles, and good conversations about hard problems.
          </p>
          <div className="mt-[1.25rem] flex flex-wrap gap-[0.625rem]">
            {DISCIPLINES.map((d) => (
              <span
                key={d}
                className="inline-flex h-[1.875rem] items-center rounded-[3px] border border-[#5d5955] px-[0.75rem] text-[0.78rem] text-[#d9d3cc] transition-colors duration-300 group-hover/panel:border-dk-paper group-hover/panel:bg-dk-paper group-hover/panel:text-dk-cream"
              >
                {d}
              </span>
            ))}
          </div>
          <MessageBox />
        </div>
        <p className="relative mt-8 text-[0.72rem] text-[#6f6a65]">
          I read every message —{" "}
          {SOCIALS.filter((s) => s.label === "Telegram" || s.label === "X").map((s, i) => (
            <span key={s.label}>
              {i > 0 && " · "}
              <a href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-dk-paper">
                {s.label}
              </a>
            </span>
          ))}
        </p>
      </section>

      {/* LinkedIn */}
      <section className={cell("hover:bg-[#c9f1f4]")}>
        <div className="flex items-start justify-between">
          <Label>LinkedIn</Label>
          <a
            href={LINKEDIN}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="-mr-[0.3rem] -mt-[0.3rem] text-dk-faint hover:text-dk-cream"
          >
            <ArrowUpRight size={22} weight="light" />
          </a>
        </div>
        <Heart
          aria-hidden
          size={18}
          weight="fill"
          className="mt-[0.9rem] scale-50 text-[#e8457c] opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100"
        />
        <div className="mt-auto">
          <h2 className="text-[1.5rem] font-semibold">
            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer">
              Let&apos;s connect
            </a>
          </h2>
          <p className="mt-[0.6rem] text-[0.85rem] leading-[1.55] text-dk-mute">Work history, experience, and what I&apos;m up to.</p>
        </div>
      </section>

      {/* About */}
      <section className={`${cell("hover:bg-[#ece4f0]")} md:col-span-2`}>
        <Label>About</Label>
        <h2 className="mt-[1.4rem] text-[1.3rem] font-semibold leading-[1.4]">
          I read the docs and
          <br />
          ship things that work.
        </h2>
        <p className="mt-[1rem] max-w-[41rem] text-[0.9rem] leading-[1.7] text-dk-mute">
          I&apos;m a full-stack developer who researches before building, communicates openly, and adapts fast to whatever
          the project throws at me. Solo or with a team, I bring ideas, honest feedback, and a real drive to ship quality
          software.
        </p>
      </section>

      {/* Projects */}
      <section className={cell("hover:bg-[#f7f0c3]")}>
        <Label>Projects</Label>
        <h2 className="mt-[1.1rem] text-[1.3rem] font-semibold">{PROJECTS.length} builds</h2>
        <p className="mt-[0.5rem] text-[0.85rem] leading-[1.5] text-dk-mute">
          Web apps, mobile apps, bots and tools. Each one has the full story.
        </p>
        <div className="mt-auto pt-5">
          <ProjectsButton />
        </div>
      </section>

      {/* Resume */}
      <section className={cell("hover:bg-[#fbe3cc]")}>
        <Label>Resume</Label>
        <h2 className="mt-[1.1rem] text-[1.3rem] font-semibold">Resume</h2>
        <p className="mt-[0.5rem] text-[0.85rem] leading-[1.5] text-dk-mute">Experience, stack and education, as a PDF</p>
        <div className="mt-auto pt-5">
          <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" className={BTN_DARK}>
            <DownloadSimple size={15} /> Download
          </a>
        </div>
      </section>

      {/* Contact */}
      <section className={cell("hover:bg-[#ddd2fb]")}>
        <Label>Contact</Label>
        <div className="mt-auto pt-8">
          <a href={`mailto:${EMAIL}`} className="block break-all text-[1.06rem] font-semibold hover:underline">
            {EMAIL}
          </a>
          <a href={`mailto:${EMAIL}`} className={`${BTN_DARK} mt-[1rem]`}>
            Say hello <ArrowRight size={14} />
          </a>
        </div>
      </section>

      {/* Credentials */}
      <section className={`${cell("hover:bg-[#e3f1cf]")} gap-5 md:col-span-4 md:flex-row md:items-start md:justify-between`}>
        <div className="min-w-0">
          <Label>Credentials</Label>
          <h2 className="mt-[1.1rem] text-[1.5rem] font-semibold">Papers & proof</h2>
          <p className="mt-[0.6rem] max-w-[68rem] text-[0.9rem] leading-[1.65] text-dk-mute">
            {CREDENTIALS.length} documents: {CREDENTIALS.map((c) => c.title).join(", ")}. Each one opens as a PDF.
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-[0.75rem] md:mt-[1.9rem]">
          <TerminalButton className="text-[0.78rem] text-dk-mute underline-offset-4 hover:text-dk-cream hover:underline">
            Terminal view
          </TerminalButton>
          <CredentialsButton />
        </div>
      </section>
    </main>
  </div>
);
