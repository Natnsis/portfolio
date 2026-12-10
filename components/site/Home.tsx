import {
  AppWindow,
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Certificate,
  Code,
  Cube,
  DeviceMobile,
  Envelope,
  HardDrives,
  MagnifyingGlass,
  MapPin,
  PencilSimple,
  RocketLaunch,
  Robot,
  Seal,
  TelegramLogo,
  Trophy,
} from "@phosphor-icons/react/dist/ssr";
import { CREDENTIALS } from "@/lib/credentials";
import { FEATURED, projectIndex } from "@/lib/featured";
import { PROJECTS } from "@/lib/projects";
import { EMAIL, PORTRAIT_URL, RESUME_URL, SOCIALS } from "@/lib/site";
import { MessageForm, TabBar } from "./HomeClient";
import { PREVIEWS } from "./Previews";
import TerminalButton from "./TerminalDrawer";

const GITHUB = SOCIALS.find((s) => s.label === "GitHub")!.href;
const TELEGRAM = SOCIALS.find((s) => s.label === "Telegram")!.href;

const NAV = [
  { label: "Home", href: "#top" },
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Credentials", href: "#credentials" },
  { label: "Contact", href: "#contact" },
];

// Each featured project's card: its stack as the subtitle, and the first link that
// goes somewhere (falling back to its source on GitHub).
const CARDS = FEATURED.map((f) => {
  const p = PROJECTS[projectIndex(f)];
  const stack = f.facts.find((x) => x.label === "Stack")?.value ?? "";
  return {
    title: f.title,
    Preview: PREVIEWS[f.preview],
    tags: stack.split(", ").slice(0, 3).join(", "),
    href: f.links.find((l) => l.href)?.href ?? p?.githubUrl,
  };
});

const SERVICES = [
  { title: "Backend Systems", Icon: HardDrives, text: "Go and Node services, queues and databases that stay up under load." },
  { title: "Web Apps", Icon: AppWindow, text: "React, Next.js and SvelteKit apps with clean, fast interfaces." },
  { title: "Mobile Apps", Icon: DeviceMobile, text: "Flutter and React Native apps for Android and iOS." },
  { title: "Bots & Tools", Icon: Robot, text: "Telegram bots, CLIs and automations that save hours every week." },
];

// Counted from the data files, so they stay true as entries are added.
const STATS = [
  { value: `${PROJECTS.length}+`, label: "Projects Shipped", Icon: Cube },
  { value: `${PROJECTS.filter((p) => p.meta.startsWith("Freelance")).length}+`, label: "Freelance Clients", Icon: Briefcase },
  { value: `${CREDENTIALS.length}`, label: "Certifications", Icon: Seal },
  { value: "1", label: "Project Award", Icon: Trophy },
];

const STEPS = [
  { title: "Research", Icon: MagnifyingGlass, text: "I learn the problem, the users and the constraints first." },
  { title: "Design", Icon: PencilSimple, text: "I plan the data, the API and the screens before any code." },
  { title: "Build", Icon: Code, text: "I ship in small, tested pieces you can see working." },
  { title: "Launch", Icon: RocketLaunch, text: "I deploy, monitor and keep improving after release." },
];

const EYEBROW = "m-0 text-[11px] font-medium uppercase tracking-[0.18em] text-n-muted2";
const H2 = "m-0 mt-2 text-[30px] font-normal leading-[1.1] tracking-[-0.03em] sm:text-[34px]";
const BTN = "inline-flex min-h-[46px] items-center whitespace-nowrap gap-3 rounded-full px-6 text-[13px] font-medium uppercase tracking-[0.08em]";
const SOLID = `${BTN} bg-n-ink text-n-bg transition-opacity hover:opacity-85`;
const OUTLINE = `${BTN} border border-n-ink transition-colors hover:bg-n-well`;
const WRAP = "mx-auto w-full max-w-[1180px] px-5 sm:px-10";

// An outlined hexagon with an N: the site's mark.
const Logo = () => (
  <a href="#top" className="flex items-center gap-3">
    <svg viewBox="0 0 40 44" aria-hidden className="h-[40px] w-[36px]">
      <path d="M20 2 38 12v20L20 42 2 32V12Z" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M13 30V14l14 16V14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    </svg>
    <span className="flex flex-col leading-[1.2]">
      <span className="text-[14px] font-semibold uppercase tracking-[0.14em]">Natnael Sisay</span>
      <span className="text-[10px] uppercase tracking-[0.16em] text-n-muted2">Full-Stack Developer</span>
    </span>
  </a>
);

// Thin circuit traces around the portrait.
const Circuit = ({ className }: { className: string }) => (
  <svg viewBox="0 0 200 160" aria-hidden className={`pointer-events-none absolute text-n-ink opacity-30 ${className}`}>
    <g fill="none" stroke="currentColor" strokeWidth="1">
      <path d="M0 20h70l20 20v60" />
      <path d="M120 0v40l30 30h50" />
      <path d="M40 160v-40l20-20h50" strokeDasharray="3 4" />
    </g>
    <g fill="currentColor">
      <circle cx="90" cy="100" r="3" />
      <circle cx="150" cy="70" r="3" />
      <circle cx="110" cy="100" r="3" />
    </g>
  </svg>
);

export const Home = () => (
  // Scaled by --page-zoom (layout.tsx) so wide screens fill up instead of leaving empty sides.
  <div className="min-h-screen pb-[96px] text-[15px] leading-[1.6] [zoom:var(--page-zoom,1)] sm:pb-0">
    <TabBar />

    <header className={`${WRAP} flex items-center justify-between gap-6 py-6`}>
      <Logo />
      <nav aria-label="Main" className="hidden items-center gap-8 text-[11px] font-medium uppercase tracking-[0.12em] lg:flex">
        {NAV.map((n, i) => (
          <a
            key={n.label}
            href={n.href}
            className={i === 0 ? "border-b border-n-ink pb-1" : "pb-1 text-n-muted hover:text-n-ink"}
          >
            {n.label}
          </a>
        ))}
      </nav>
      <div className="flex items-center gap-2">
        <TerminalButton className="inline-flex min-h-[42px] items-center rounded-full border border-n-ink px-4 text-[12px] font-medium tracking-[0.06em] transition-colors hover:bg-n-well">
          &gt;_
        </TerminalButton>
        <a href="#contact" className={`${SOLID} min-h-[42px] max-sm:hidden`}>
          Let&apos;s Talk <ArrowRight size={16} />
        </a>
      </div>
    </header>

    {/* Hero */}
    <main id="top" className={`${WRAP} relative grid scroll-mt-6 items-center gap-10 pt-6 lg:grid-cols-[1fr_1fr] lg:pt-10`}>
      {/* Scroll rail down the left edge. */}
      <div aria-hidden className="absolute top-10 left-0 hidden h-[300px] flex-col items-center gap-2 lg:flex">
        <span className="h-[110px] border-l border-dashed border-n-muted2" />
        <span className="h-3 w-3 rounded-full border border-n-ink" />
        <span className="h-[60px] border-l border-n-ink" />
        <span className="h-2 w-2 rounded-full bg-n-ink" />
        <span className="h-[80px] border-l border-dashed border-n-muted2" />
      </div>

      <div className="flex flex-col gap-6 lg:pl-12">
        <p className={EYEBROW}>Full-stack development that ships</p>
        <h1 className="m-0 text-[38px] font-normal leading-[1.12] tracking-[-0.035em] sm:text-[50px]">
          I build reliable software that is fast, clear and built to last.
        </h1>
        <p className="m-0 max-w-[460px] text-[14px] text-n-muted">
          I&apos;m Natnael Sisay, a full-stack developer building backend systems, clean interfaces and scalable
          applications in Go, TypeScript and Flutter.
        </p>
        <div className="flex flex-wrap gap-4 pt-2">
          <a href="#work" className={SOLID}>
            View My Work <ArrowRight size={16} />
          </a>
          <a href="#contact" className={OUTLINE}>
            Let&apos;s Work Together <ArrowRight size={16} />
          </a>
        </div>
      </div>

      <div className="relative mx-auto aspect-square w-full max-w-[520px]">
        <div className="absolute inset-[6%] rounded-full bg-n-well" />
        <Circuit className="top-0 -left-[14%] w-[45%]" />
        <Circuit className="right-[-6%] bottom-[18%] w-[38%] -scale-x-100" />
        <p aria-hidden className="absolute top-[4%] right-0 m-0 text-right text-[10px] uppercase leading-[1.6] tracking-[0.16em] text-n-muted2">
          Go &gt; TypeScript
          <br />
          Backend &gt; Interface
        </p>
        <span aria-hidden className="absolute top-[2%] right-[-2%] text-[22px] font-light leading-none">
          +
        </span>
        <span
          aria-hidden
          className="absolute top-[18%] right-[0%] h-[18px] w-[42px] opacity-50"
          style={{ backgroundImage: "radial-gradient(var(--n-ink) 1.2px, transparent 1.4px)", backgroundSize: "8px 8px" }}
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={PORTRAIT_URL}
          alt="Natnael Sisay"
          className="absolute bottom-0 left-1/2 h-[86%] w-[72%] -translate-x-1/2 rounded-t-full border border-b-0 border-n-ink object-cover grayscale"
        />
      </div>
    </main>

    {/* Selected work */}
    <section id="work" className={`${WRAP} scroll-mt-6 border-t border-n-ink pt-12 pb-20`}>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className={EYEBROW}>Selected work</p>
          <h2 className={H2}>Featured Projects</h2>
        </div>
        <a
          href={GITHUB}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[40px] items-center gap-3 text-[11px] font-medium uppercase tracking-[0.12em]"
        >
          View all projects <ArrowRight size={16} />
        </a>
      </div>
      <ul className="m-0 mt-8 grid list-none grid-cols-1 gap-5 p-0 md:grid-cols-3">
        {CARDS.map(({ title, Preview, tags, href }) => {
          const body = (
            <>
              <div className="flex aspect-[3/2] items-center justify-center overflow-hidden border-b border-n-ink bg-n-well [&>div]:scale-[0.8]">
                <Preview />
              </div>
              <div className="flex items-center justify-between gap-3 px-5 py-4">
                <div className="min-w-0">
                  <h3 className="m-0 text-[13px] font-medium uppercase tracking-[0.06em]">{title}</h3>
                  <p className="m-0 text-[12px] text-n-muted2">{href ? tags : `${tags} · coming soon`}</p>
                </div>
                {href && (
                  <ArrowRight size={18} className="shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
                )}
              </div>
            </>
          );
          return (
            <li key={title} className="overflow-hidden rounded-[24px] border border-n-ink">
              {href ? (
                <a href={href} target="_blank" rel="noopener noreferrer" className="group block">
                  {body}
                </a>
              ) : (
                body
              )}
            </li>
          );
        })}
      </ul>
    </section>

    {/* Services */}
    <section id="services" className={`${WRAP} grid scroll-mt-6 gap-10 pb-20 lg:grid-cols-[200px_1fr]`}>
      <div>
        <p className={EYEBROW}>What I do</p>
        <h2 className={H2}>Services</h2>
      </div>
      <ul className="m-0 grid list-none grid-cols-1 gap-8 p-0 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
        {SERVICES.map(({ title, Icon, text }) => (
          <li key={title} className="flex flex-col gap-4 lg:border-l lg:border-n-ink lg:px-6 lg:first:border-l-0 lg:first:pl-0">
            <div className="flex items-center gap-3">
              <span className="grid h-[40px] w-[40px] shrink-0 place-items-center rounded-full border border-n-ink">
                <Icon size={18} />
              </span>
              <h3 className="m-0 text-[15px] font-medium">{title}</h3>
            </div>
            <p className="m-0 text-[13px] text-n-muted">{text}</p>
          </li>
        ))}
      </ul>
    </section>

    {/* Numbers, on a full-width band. */}
    <section aria-label="In numbers" className="border-y border-n-ink bg-n-well">
      <ul className={`${WRAP} m-0 grid list-none grid-cols-2 gap-y-10 py-12 lg:grid-cols-4`}>
        {STATS.map(({ value, label, Icon }) => (
          <li key={label} className="flex flex-col items-center gap-2 text-center lg:border-l lg:border-n-ink lg:first:border-l-0">
            <Icon size={28} weight="light" />
            <span className="text-[40px] font-light leading-[1.1] tracking-[-0.04em]">{value}</span>
            <span className="text-[12px] uppercase tracking-[0.08em] text-n-muted">{label}</span>
          </li>
        ))}
      </ul>
    </section>

    {/* Credentials, where a testimonial slider would go. */}
    <section id="credentials" className={`${WRAP} grid scroll-mt-6 gap-10 py-20 lg:grid-cols-[260px_1fr]`}>
      <div>
        <p className={EYEBROW}>Proof of work</p>
        <h2 className={H2}>Credentials</h2>
      </div>
      <ul className="m-0 flex snap-x snap-mandatory list-none gap-5 overflow-x-auto p-0 pb-4 [scrollbar-width:thin]">
        {CREDENTIALS.map((c) => (
          <li
            key={c.title}
            className="flex w-[min(340px,82vw)] shrink-0 snap-start flex-col gap-5 rounded-[24px] border border-n-ink p-6"
          >
            <span aria-hidden className="text-[34px] leading-[0.6] text-n-muted2">
              &ldquo;
            </span>
            <p className="m-0 flex-1 text-[13px] text-n-muted">{c.description}</p>
            <div className="flex items-center gap-3">
              <span className="grid h-[44px] w-[44px] shrink-0 place-items-center rounded-full bg-n-ink text-n-bg">
                <Certificate size={20} />
              </span>
              <div className="min-w-0">
                <p className="m-0 text-[13px] font-medium">{c.title}</p>
                <a
                  href={c.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.08em] text-n-muted2 hover:text-n-ink"
                >
                  View certificate <ArrowUpRight size={12} />
                </a>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>

    {/* Process */}
    <section id="process" className={`${WRAP} grid scroll-mt-6 gap-10 pb-20 lg:grid-cols-[200px_1fr]`}>
      <div>
        <p className={EYEBROW}>My process</p>
        <h2 className={H2}>How I Work</h2>
      </div>
      <ol className="m-0 grid list-none grid-cols-2 gap-8 p-0 lg:grid-cols-4">
        {STEPS.map(({ title, Icon, text }, i) => (
          <li key={title} className="relative flex flex-col items-center gap-2 text-center">
            <span className="absolute top-0 left-0 grid h-[32px] w-[32px] place-items-center rounded-full border border-n-ink text-[11px]">
              {String(i + 1).padStart(2, "0")}
            </span>
            {i < STEPS.length - 1 && (
              <span aria-hidden className="absolute top-[22px] right-[-28%] hidden w-[40%] border-t border-dashed border-n-muted2 lg:block" />
            )}
            <Icon size={26} weight="light" className="mt-3" />
            <h3 className="m-0 mt-3 text-[14px] font-medium">{title}</h3>
            <p className="m-0 max-w-[190px] text-[12px] text-n-muted">{text}</p>
          </li>
        ))}
      </ol>
    </section>

    {/* Contact band */}
    <section id="contact" className="mx-2 scroll-mt-6 rounded-[32px] border border-n-ink bg-n-well sm:mx-6">
      <div className={`${WRAP} grid items-center gap-10 py-12 lg:grid-cols-[1.1fr_1.6fr_auto]`}>
        <div className="flex flex-col gap-5">
          <p className={EYEBROW}>Let&apos;s create something great</p>
          <h2 className="m-0 text-[26px] font-normal leading-[1.2] tracking-[-0.03em]">
            Have a project in mind?
            <br />
            I&apos;d love to hear about it.
          </h2>
          <a href={`mailto:${EMAIL}`} className={`${SOLID} self-start`}>
            Let&apos;s Talk <ArrowRight size={16} />
          </a>
        </div>
        <ul className="m-0 grid list-none grid-cols-1 gap-6 p-0 sm:grid-cols-3 lg:border-l lg:border-n-ink lg:pl-10">
          {[
            { label: "Email", value: EMAIL, href: `mailto:${EMAIL}`, Icon: Envelope },
            { label: "Telegram", value: "@Flawless_22_4", href: TELEGRAM, Icon: TelegramLogo },
            { label: "Location", value: "Addis Ababa, Ethiopia", Icon: MapPin },
          ].map(({ label, value, href, Icon }) => (
            <li key={label} className="flex items-start gap-3">
              <Icon size={20} weight="light" className="mt-0.5 shrink-0" />
              <div className="min-w-0">
                <p className="m-0 text-[13px] font-medium">{label}</p>
                {href ? (
                  <a href={href} className="break-all text-[12px] text-n-muted hover:text-n-ink">
                    {value}
                  </a>
                ) : (
                  <p className="m-0 text-[12px] text-n-muted">{value}</p>
                )}
              </div>
            </li>
          ))}
        </ul>
        {/* The terminal, as a little screen you can open. */}
        <TerminalButton className="group flex w-full flex-col gap-2 rounded-[20px] border border-n-ink bg-n-ink p-4 text-left font-code text-[12px] text-n-bg lg:w-[220px]">
          <span className="flex gap-1.5">
            <span className="h-2 w-2 rounded-full bg-n-bg/40" />
            <span className="h-2 w-2 rounded-full bg-n-bg/40" />
            <span className="h-2 w-2 rounded-full bg-n-bg/40" />
          </span>
          <span className="text-n-bg/60">Prefer a shell?</span>
          <span>
            $ open terminal<span className="ml-1 inline-block h-[13px] w-[7px] translate-y-[2px] bg-n-bg group-hover:animate-pulse" />
          </span>
        </TerminalButton>
      </div>
    </section>

    <footer className={`${WRAP} pt-16 pb-8`}>
      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1.6fr]">
        <Logo />
        <div className="flex flex-col gap-2 text-[12px]">
          <p className={EYEBROW}>Navigation</p>
          {NAV.slice(0, 4).map((n) => (
            <a key={n.label} href={n.href} className="text-n-muted hover:text-n-ink">
              {n.label}
            </a>
          ))}
        </div>
        <div className="flex flex-col gap-2 text-[12px]">
          <p className={EYEBROW}>Resources</p>
          <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" className="text-n-muted hover:text-n-ink">
            Resume
          </a>
          <a href="#credentials" className="text-n-muted hover:text-n-ink">
            Credentials
          </a>
          <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="text-n-muted hover:text-n-ink">
            Source code
          </a>
          <a href="#contact" className="text-n-muted hover:text-n-ink">
            Contact
          </a>
        </div>
        <div className="flex flex-col gap-2 text-[12px]">
          <p className={EYEBROW}>Follow</p>
          {SOCIALS.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="text-n-muted hover:text-n-ink">
              {s.label}
            </a>
          ))}
        </div>
        <div className="flex flex-col gap-3">
          <p className={EYEBROW}>Say hello</p>
          <p className="m-0 text-[12px] text-n-muted">Got a question or an idea? Send a line straight to my inbox.</p>
          <MessageForm />
        </div>
      </div>
      <div className="mt-12 flex flex-wrap justify-between gap-2 border-t border-n-ink pt-5 text-[11px] text-n-muted2">
        <span>© 2026 Natnael Sisay. All rights reserved.</span>
        <span>Addis Ababa, Ethiopia</span>
      </div>
    </footer>
  </div>
);
