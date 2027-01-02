"use client";

import {
  ArrowUp,
  CaretDown,
  CaretLeft,
  CaretRight,
  DeviceMobile,
  DownloadSimple,
  GithubLogo,
  Globe,
  Monitor,
  Robot,
  Wrench,
  X,
} from "@phosphor-icons/react";
import { Fragment, useEffect, useRef, useState } from "react";
import { CREDENTIALS } from "@/lib/credentials";
import {
  imageAt,
  liveUrl,
  PROJECTS,
  projectStatus,
  type Project,
  type Shot,
} from "@/lib/projects";
import { EMAIL, SOCIALS } from "@/lib/site";
import TerminalButton from "./TerminalDrawer";

const LABEL = "text-[12px] uppercase tracking-[0.14em] text-n-ink";
const PILL =
  "inline-flex h-[44px] items-center rounded-full px-5 text-[13px] uppercase tracking-[0.14em]";
const RULE = <div className="h-px w-8 bg-n-ink" />;

// Newest first: entries are appended to the end of data/projects.json.
const LIST = [...PROJECTS].reverse();

// "https://t.me/Flawless_22_4" → "@Flawless_22_4"
const handle = (s: (typeof SOCIALS)[number]) => {
  const h = s.href.replace(/\/$/, "").split("/").pop();
  return s.label === "Telegram" || s.label === "X" ? `@${h}` : h;
};

// A native modal <dialog>: Escape and a click on the backdrop close it.
const Modal = ({
  open,
  onClose,
  label,
  head,
  wide,
  children,
}: {
  open: boolean;
  onClose: () => void;
  label: string;
  head: React.ReactNode;
  wide?: boolean;
  children: React.ReactNode;
}) => {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (open && !d?.open) d?.showModal();
    if (!open && d?.open) d.close();
  }, [open]);
  return (
    <dialog
      ref={ref}
      aria-label={label}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className={`m-auto max-h-[85vh] w-[calc(100%-48px)] overflow-y-auto rounded-[12px] bg-n-paper p-0 text-[15px] leading-[1.8] text-n-text shadow-[0_32px_80px_rgba(17,17,17,0.25)] backdrop:bg-[rgba(17,17,17,0.42)] ${
        wide ? "max-w-[clamp(560px,44vw,760px)]" : "max-w-[clamp(460px,36vw,640px)]"
      }`}
    >
      <div className={`flex flex-col gap-6 ${wide ? "p-9" : "p-8"} max-sm:p-6`}>
        <div className="flex items-start justify-between gap-4">
          {head}
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="mbtn -mt-3 -mr-3 grid h-[44px] w-[44px] shrink-0 place-items-center text-n-ink"
          >
            <X size={20} weight="light" />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
};

const Heading = ({ children }: { children: React.ReactNode }) => (
  <div className="flex flex-col gap-2">
    <span className={LABEL}>{children}</span>
    {RULE}
  </div>
);

type Panel = "about" | "certs" | "contact" | null;

// The header's links: About, Certificates and Contact open over the page, Terminal
// raises the shell from the bottom.
export const SiteNav = () => {
  const [panel, setPanel] = useState<Panel>(null);
  const [copied, setCopied] = useState(false);
  const close = () => setPanel(null);
  const NAV = "navbtn py-3 uppercase";

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {}
    setCopied(true);
  };

  return (
    <>
      <nav
        aria-label="Main"
        className="flex flex-wrap items-center gap-x-7 max-sm:gap-x-5"
      >
        <button type="button" className={NAV} onClick={() => setPanel("about")}>
          About
        </button>
        <button type="button" className={NAV} onClick={() => setPanel("certs")}>
          Certificates
        </button>
        <button
          type="button"
          className={NAV}
          onClick={() => {
            setCopied(false);
            setPanel("contact");
          }}
        >
          Contact
        </button>
        <TerminalButton className={NAV}>Terminal</TerminalButton>
      </nav>

      <Modal
        open={panel === "about"}
        onClose={close}
        label="About"
        head={<Heading>About</Heading>}
      >
        <div className="flex flex-col gap-4">
          <p className="m-0">
            I work on a fintech team in Addis Ababa, building backend
            services in Go.
          </p>
          <p className="m-0">
            I studied Computer Science at Assosa University, where I worked with
            a team of six on our final year project. I also run a Telegram
            channel where I share what I learn with developers who are starting
            out.
          </p>
        </div>
      </Modal>

      <Modal
        open={panel === "certs"}
        onClose={close}
        label="Certificates"
        head={<Heading>Certificates</Heading>}
      >
        <ul className="m-0 flex list-none flex-col p-0">
          {CREDENTIALS.map((c) => (
            <li key={c.title}>
              <a
                href={c.fileUrl}
                download
                className="mrow flex min-h-[48px] items-center justify-between gap-4 text-n-ink"
              >
                <span>{c.title}</span>
                <span className="dl inline-flex shrink-0 items-center gap-1.5 text-[12px] uppercase tracking-[0.14em] text-n-text">
                  PDF <DownloadSimple size={14} />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Modal>

      <Modal
        open={panel === "contact"}
        onClose={close}
        label="Contact"
        head={<Heading>Contact</Heading>}
      >
        <p className="m-0">Email is the best way to reach me.</p>
        <div className="flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${EMAIL}`}
            className="inline-flex h-[44px] items-center rounded-full bg-n-ink px-5 text-n-paper"
          >
            {EMAIL}
          </a>
          <button
            type="button"
            onClick={copy}
            className={`mbtn ${PILL} border border-n-ink text-n-ink`}
          >
            {copied ? "Copied" : "Copy email"}
          </button>
        </div>
        <ul className="m-0 flex list-none flex-col p-0">
          {SOCIALS.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mrow flex min-h-[44px] items-center justify-between gap-4 text-n-ink"
              >
                <span>{s.label}</span>
                <span className="dl text-[13px] text-n-muted">{handle(s)}</span>
              </a>
            </li>
          ))}
        </ul>
      </Modal>
    </>
  );
};

// What sits on a project's stage: a phone for mobile apps, a browser window for
// everything else, or the image itself when it is already a composed mockup. A
// `shot` from the project's carousel says which frame it wants.
const Mockup = ({ p, shot }: { p: Project; shot?: Shot }) => {
  const src = shot ? shot.src : imageAt(p.image, 1000);
  const frame =
    shot?.frame ??
    (shot
      ? "browser"
      : p.categories.includes("Mobile Apps") || p.categories.includes("Bots")
        ? src
          ? "none"
          : "phone"
        : "browser");
  const blank = (
    <span className="px-4 text-center text-[22px] font-light tracking-[0.02em] text-n-muted">
      {p.title}
    </span>
  );
  if (src && frame === "none")
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt=""
        loading="lazy"
        className={`device max-h-[82%] max-w-[88%] ${
          shot
            ? "!shadow-none drop-shadow-[0_24px_32px_rgba(17,17,17,0.18)]"
            : "rounded-[8px] shadow-[0_24px_48px_rgba(17,17,17,0.14)]"
        }`}
      />
    );
  if (frame === "phone")
    return (
      <div className="device w-[168px] max-sm:w-[136px] rounded-[30px] bg-n-ink p-1.5 shadow-[0_24px_48px_rgba(17,17,17,0.18)]">
        <div className="flex aspect-[9/19.5] items-center justify-center overflow-hidden rounded-[24px] bg-n-paper">
          {src ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={src}
              alt=""
              loading="lazy"
              className="h-full w-full object-cover object-top"
            />
          ) : (
            blank
          )}
        </div>
      </div>
    );
  return (
    <div className="device w-[80%] overflow-hidden rounded-[8px] bg-n-paper shadow-[0_24px_48px_rgba(17,17,17,0.14)]">
      <div className="flex h-7 items-center gap-1.5 px-3">
        {[0, 1, 2].map((i) => (
          <span key={i} className="h-2 w-2 rounded-full bg-n-faint" />
        ))}
      </div>
      <div className="flex aspect-[16/10] items-center justify-center bg-white">
        {src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={src}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover object-top"
          />
        ) : (
          blank
        )}
      </div>
    </div>
  );
};

// A card's screenshots, one at a time. Only the arrows at the edges move it.
const Carousel = ({ p, shots }: { p: Project; shots: Shot[] }) => {
  const [at, setAt] = useState(0);
  const go = (d: number) => setAt((i) => (i + d + shots.length) % shots.length);
  return (
    <>
      <div
        className="absolute inset-0 flex transition-transform duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)]"
        style={{ transform: `translateX(-${at * 100}%)` }}
      >
        {shots.map((s, i) => (
          <div
            key={s.src}
            aria-hidden={i !== at}
            className="flex h-full w-full shrink-0 items-center justify-center"
          >
            <Mockup p={p} shot={s} />
          </div>
        ))}
      </div>
      {[
        { d: -1, label: "Previous screenshot", Icon: CaretLeft, side: "left-3" },
        { d: 1, label: "Next screenshot", Icon: CaretRight, side: "right-3" },
      ].map(({ d, label, Icon, side }) => (
        <button
          key={d}
          type="button"
          aria-label={`${label} of ${p.title}`}
          onClick={() => go(d)}
          className={`slidebtn absolute top-1/2 ${side} z-[3] grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-n-paper text-n-ink shadow-[0_6px_16px_rgba(17,17,17,0.12)]`}
        >
          <Icon size={16} />
        </button>
      ))}
      <span className="absolute right-4 bottom-4 z-[3] rounded-full bg-n-paper px-2.5 py-1 text-[12px] leading-none tracking-[0.08em] text-n-ink">
        {at + 1} / {shots.length}
      </span>
    </>
  );
};

// "Poster Boi (Watermark Bot)" → "poster-boi-watermark-bot", the card's id.
const slug = (p: Project) =>
  p.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const KINDS = {
  mobile: { label: "Mobile", Icon: DeviceMobile },
  web: { label: "Web", Icon: Monitor },
  bot: { label: "Bot", Icon: Robot },
  tool: { label: "Tool", Icon: Wrench },
};
const kind = (p: Project) =>
  p.categories.includes("Mobile Apps")
    ? KINDS.mobile
    : p.categories.includes("Bots")
      ? KINDS.bot
      : p.categories.includes("Tools")
        ? KINDS.tool
        : KINDS.web;

// A seat map of the projects, like picking a seat on a train: two seats, the aisle,
// two seats. Each seat jumps to its project; the one on screen is lit, and ones a
// filter hides can't be picked. Shown faded in the right margin while the list is on
// screen, at full strength on hover. On wide screens it sits in the middle of the
// margin, but never more than 64px from the column.
const SeatMap = ({
  shown,
  current,
  open,
  onPick,
}: {
  shown: boolean;
  current?: string;
  open: Set<string>;
  onPick: (p: Project) => void;
}) => {
  const rows = Math.ceil(LIST.length / 4);
  const at = LIST.findIndex((p) => p.title === current);
  return (
    <aside
      aria-label="Jump to a project"
      className={`fixed top-1/2 right-1 z-30 flex -translate-y-1/2 flex-col gap-4 p-2 transition-opacity duration-300 sm:max-[1099px]:right-3 min-[1100px]:right-[max(16px,calc((100vw-clamp(640px,50vw,900px))/4-104px),calc((100vw-clamp(640px,50vw,900px))/2-272px))] min-[1100px]:w-[208px] min-[1100px]:p-4 ${
        shown
          ? "opacity-40 focus-within:opacity-100 hover:opacity-100"
          : "pointer-events-none opacity-0"
      }`}
    >
      <div className="hidden items-baseline justify-between text-[12px] uppercase tracking-[0.14em] min-[1100px]:flex">
        <span className="text-n-ink">Projects</span>
        <span className="text-n-muted">
          {at + 1} / {LIST.length}
        </span>
      </div>
      <div className="hidden justify-around rounded-[10px] bg-n-bg py-1 text-n-muted min-[1100px]:flex">
        {Object.values(KINDS).map(({ label, Icon }) => (
          <span
            key={label}
            tabIndex={0}
            aria-label={label}
            className="tiphost relative grid h-7 w-7 place-items-center"
          >
            <Icon size={15} weight="light" />
            <span role="tooltip" className="seat-tip">
              {label}
            </span>
          </span>
        ))}
      </div>
      {/* Seats fill in order: one column on phones, two on mid screens. On wide ones
          each sits at its own row and column: two, the aisle, two. */}
      <div className="grid grid-cols-[28px] gap-1.5 sm:grid-cols-[32px_32px] sm:gap-2 min-[1100px]:grid-cols-[32px_32px_1fr_32px_32px]">
        {/* The aisle, pointing the way the list scrolls. */}
        <span
          aria-hidden
          className="hidden flex-col items-center justify-center text-n-faint min-[1100px]:flex"
          style={{ gridColumn: 3, gridRow: `1 / span ${rows}` }}
        >
          <CaretDown size={14} weight="fill" className="text-n-muted" />
          <CaretDown size={14} weight="fill" />
        </span>
        {LIST.map((p, i) => {
          const { label, Icon } = kind(p);
          const on = p.title === current;
          return (
            <button
              key={p.title}
              type="button"
              aria-label={`${p.title}, ${label}`}
              aria-current={on ? "true" : undefined}
              disabled={!open.has(p.title)}
              onClick={() => onPick(p)}
              style={
                {
                  "--row": Math.floor(i / 4) + 1,
                  "--col": (i % 4) + (i % 4 < 2 ? 1 : 2),
                } as React.CSSProperties
              }
              className={`seat relative grid h-[26px] w-[28px] place-items-center sm:h-[30px] sm:w-[32px] ${"min-[1100px]:[grid-column:var(--col)] min-[1100px]:[grid-row:var(--row)]"} rounded-[12px_12px_5px_5px] border transition-[background-color,color,transform] duration-200 disabled:cursor-not-allowed disabled:opacity-35 ${
                on
                  ? "border-n-ink bg-white text-n-ink"
                  : "border-transparent bg-n-well text-n-muted hover:bg-n-well-hover hover:text-n-ink"
              }`}
            >
              <Icon size={15} weight={on ? "regular" : "light"} />
              <span role="tooltip" className="seat-tip">
                {p.title}
              </span>
            </button>
          );
        })}
      </div>
    </aside>
  );
};

const LinkIcon = ({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={label}
    className="ico grid h-[40px] w-[40px] place-items-center rounded-full text-n-ink"
  >
    {children}
  </a>
);

const Card = ({
  p,
  onOpen,
  onTag,
}: {
  p: Project;
  onOpen: () => void;
  onTag: (t: string) => void;
}) => {
  const live = liveUrl(p);
  return (
    <li
      id={slug(p)}
      data-title={p.title}
      className="proj flex scroll-mt-8 flex-col gap-5"
    >
      <div className="stage relative flex h-[400px] items-center justify-center overflow-hidden rounded-[8px] bg-n-well max-sm:h-[320px]">
        <button
          type="button"
          aria-label={`Show details for ${p.title}`}
          onClick={onOpen}
          className="peekbtn absolute inset-0 z-[2] rounded-[8px]"
        >
          <span className="peek absolute bottom-4 left-4 inline-flex h-8 items-center rounded-full bg-n-ink px-3.5 text-[12px] uppercase tracking-[0.14em] text-n-paper">
            View details
          </span>
        </button>
        {p.shots && p.shots.length > 1 ? (
          <Carousel p={p} shots={p.shots} />
        ) : (
          <Mockup p={p} shot={p.shots?.[0]} />
        )}
      </div>
      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between gap-3">
          <h3 className="m-0 flex items-center gap-2.5 text-[17px] font-medium tracking-[0.04em] text-n-ink">
            {p.logo && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={p.logo} alt="" className="h-5 w-auto" />
            )}
            {p.title}
          </h3>
          <span className="shrink-0 rounded-full border border-n-text px-3 py-[5px] text-[12px] leading-none tracking-[0.08em]">
            {projectStatus(p)}
          </span>
        </div>
        <p className="m-0">{p.summary}</p>
        <div className="flex min-h-[40px] items-center justify-between gap-3">
          <div className="min-w-0 [clip-path:inset(-8px_-8px_-8px_-6px)]">
            <div className="-ml-3 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[12px] uppercase tracking-[0.14em] text-n-muted">
              {p.tags.map((t) => (
                // Each tag carries the dot before it; the dot that starts a line sits
                // past the left edge and is clipped.
                <span key={t} className="flex items-center gap-2">
                  <span aria-hidden className="w-1 text-center text-n-faint">
                    ·
                  </span>
                  <button
                    type="button"
                    aria-label={`Filter projects by ${t}`}
                    onClick={() => onTag(t)}
                    className="tagbtn py-1.5 uppercase"
                  >
                    {t}
                  </button>
                </span>
              ))}
            </div>
          </div>
          <div className="-mr-2.5 flex shrink-0 items-center">
            {live && (
              <LinkIcon href={live} label={`Open live site: ${p.title}`}>
                <Globe size={18} weight="light" />
              </LinkIcon>
            )}
            {p.githubUrl && (
              <LinkIcon
                href={p.githubUrl}
                label={`Source on GitHub: ${p.title}`}
              >
                <GithubLogo size={18} weight="light" />
              </LinkIcon>
            )}
          </div>
        </div>
      </div>
    </li>
  );
};

// Every project, filterable by its tags (click one on any card), each opening its
// details over the page.
export const ProjectList = () => {
  const [filters, setFilters] = useState<string[]>([]);
  const [open, setOpen] = useState<Project | null>(null);
  const [shown, setShown] = useState<Project | null>(null);
  const list = useRef<HTMLUListElement>(null);
  const [inList, setInList] = useState(false);
  const [current, setCurrent] = useState<string>();

  // The seat map shows while the list crosses the middle of the screen.
  useEffect(() => {
    const seen = new IntersectionObserver(
      ([e]) => setInList(e.isIntersecting),
      {
        rootMargin: "-50% 0px -50% 0px",
      },
    );
    if (list.current) seen.observe(list.current);
    return () => seen.disconnect();
  }, []);

  const add = (t: string) => setFilters((f) => (f.includes(t) ? f : [...f, t]));
  const show = (p: Project) => {
    setShown(p);
    setOpen(p);
  };
  const matches = LIST.filter((p) => filters.every((t) => p.tags.includes(t)));

  // The card in the middle of the screen is the seat that is lit.
  useEffect(() => {
    const seen = new IntersectionObserver(
      (es) =>
        es.forEach(
          (e) =>
            e.isIntersecting &&
            setCurrent((e.target as HTMLElement).dataset.title),
        ),
      { rootMargin: "-50% 0px -50% 0px" },
    );
    Array.from(list.current?.children ?? []).forEach((el) => seen.observe(el));
    return () => seen.disconnect();
  }, [filters]);
  const live = shown && liveUrl(shown);
  const links = shown
    ? [
        live && { label: "Live site", href: live },
        shown.githubUrl && { label: "GitHub", href: shown.githubUrl },
      ].filter((l): l is { label: string; href: string } => !!l)
    : [];

  return (
    <>
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <h2 className={`m-0 font-normal ${LABEL}`}>Projects</h2>
        <span className="text-[12px] tracking-[0.14em] text-n-muted">
          {filters.length
            ? `Showing ${matches.length} of ${LIST.length}`
            : `${LIST.length} builds · keep scrolling`}
        </span>
      </div>

      {filters.length > 0 && (
        <div className="-mt-2 flex flex-wrap items-center gap-2">
          {filters.map((t) => (
            <button
              key={t}
              type="button"
              aria-label={`Remove filter ${t}`}
              onClick={() => setFilters((f) => f.filter((x) => x !== t))}
              className="chip inline-flex h-8 items-center rounded-full border border-n-ink px-3.5 text-[12px] uppercase tracking-[0.14em] text-n-ink"
            >
              {t}
              <X size={12} className="x" />
            </button>
          ))}
          <button
            type="button"
            onClick={() => setFilters([])}
            className="clearbtn px-1 py-2 text-[12px] uppercase tracking-[0.14em] text-n-muted"
          >
            Clear
          </button>
        </div>
      )}
      {filters.length > 0 && matches.length === 0 && (
        <p className="m-0">
          No project uses all of these yet. Remove a filter to see more.
        </p>
      )}

      <ul ref={list} className="m-0 flex list-none flex-col gap-14 p-0">
        {matches.map((p) => (
          <Card key={p.title} p={p} onOpen={() => show(p)} onTag={add} />
        ))}
      </ul>

      <SeatMap
        shown={inList}
        current={current}
        open={new Set(matches.map((p) => p.title))}
        onPick={(p) =>
          document.getElementById(slug(p))?.scrollIntoView({ block: "start" })
        }
      />

      <Modal
        open={!!open}
        onClose={() => setOpen(null)}
        label="Project details"
        wide
        head={
          <div className="flex flex-col gap-2.5">
            <span className="text-[12px] uppercase tracking-[0.14em] text-n-muted">
              {shown?.meta}
            </span>
            <span className="flex items-center gap-3 text-[30px] font-light leading-[1.15] tracking-[0.03em] text-n-ink">
              {shown?.logo && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={shown.logo} alt="" className="h-8 w-auto" />
              )}
              {shown?.title}
            </span>
            {RULE}
          </div>
        }
      >
        <p className="m-0">{shown?.story}</p>
        {shown?.shots && shown.shots.length > 1 && (
          // One row at a fixed height, so wide page shots and tall phone screens sit
          // side by side; it scrolls sideways when they don't fit.
          <div className="-mx-1 flex gap-3 overflow-x-auto px-1 pb-2">
            {shown.shots.slice(1).map(({ src }) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={src}
                src={src}
                alt=""
                loading="lazy"
                className="h-[200px] w-auto shrink-0 rounded-[8px] bg-n-well"
              />
            ))}
          </div>
        )}
        <div className="flex flex-col gap-3">
          <span className={LABEL}>Built with</span>
          <span>{shown?.built}</span>
        </div>
        {links.length > 0 && (
          <div className="flex flex-wrap gap-2.5">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`${PILL} border border-n-ink text-n-ink hover:bg-n-well`}
              >
                {l.label}
              </a>
            ))}
          </div>
        )}
      </Modal>
    </>
  );
};

// Bottom right, once the hero is off screen: back to the top of the page.
export const ToTop = () => {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const check = () => setShown(scrollY > innerHeight);
    check();
    addEventListener("scroll", check, { passive: true });
    return () => removeEventListener("scroll", check);
  }, []);
  return (
    <button
      type="button"
      aria-label="Back to top"
      tabIndex={shown ? 0 : -1}
      onClick={() => scrollTo({ top: 0 })}
      className={`mbtn fixed right-5 bottom-5 z-40 grid h-[44px] w-[44px] place-items-center rounded-full border border-n-ink bg-n-paper text-n-ink transition-[opacity,transform,background-color] duration-300 hover:bg-n-well ${
        shown ? "opacity-100" : "pointer-events-none translate-y-2 opacity-0"
      }`}
    >
      <ArrowUp size={18} weight="light" />
    </button>
  );
};
