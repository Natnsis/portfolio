"use client";

import { ArrowLeft, ArrowRight, ArrowUpRight, GithubLogo, X } from "@phosphor-icons/react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { imageAt, liveUrl, type Project, PROJECTS, projectMeta } from "@/lib/projects";
import { STACK } from "@/lib/site";

const N = PROJECTS.length;
const pad = (i: number) => String(i).padStart(2, "0");
const LABEL = "text-[0.72rem] font-medium uppercase tracking-[0.1em] text-dk-mute";

// Every project in one popup with two views that swap in place: the list, and one
// project at a time (screenshot and links on the left, the story on the right,
// previous/next along the bottom). Nothing stacks. Escape steps back: project → list
// → closed; the × always closes.
const ProjectsDialog = ({ onClose }: { onClose: () => void }) => {
  const [view, setView] = useState<number | null>(null);
  const body = useRef<HTMLDivElement>(null);
  // Where the list was scrolled, so "All projects" returns to the same spot.
  const listTop = useRef(0);

  const show = (i: number | null) => {
    if (view === null && body.current) listTop.current = body.current.scrollTop;
    setView(i);
  };

  useLayoutEffect(() => {
    if (body.current) body.current.scrollTop = view === null ? listTop.current : 0;
  }, [view]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (view === null) onClose();
        else setView(null);
      } else if (view !== null && e.key === "ArrowRight") setView((view + 1) % N);
      else if (view !== null && e.key === "ArrowLeft") setView((view - 1 + N) % N);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [view, onClose]);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <div onClick={onClose} className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-[0.75rem] sm:p-[2rem]">
      <div
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={view === null ? "Projects" : PROJECTS[view].title}
        className="flex h-full max-h-[46rem] w-full max-w-[72rem] animate-[dk-open_0.25s_ease-out] flex-col border border-dk-line bg-dk-room"
      >
        <div className="flex h-[3.5rem] shrink-0 items-center justify-between gap-4 border-b border-dk-line px-[1.5rem]">
          {view === null ? (
            <p className={LABEL}>{N} projects</p>
          ) : (
            <button
              onClick={() => show(null)}
              className="-ml-[0.6rem] inline-flex items-center gap-[0.5rem] rounded-[3px] px-[0.6rem] py-[0.4rem] text-[0.85rem] font-medium hover:bg-dk-wood-2"
            >
              <ArrowLeft size={15} /> All projects
            </button>
          )}
          <div className="flex items-center gap-[1rem]">
            {view !== null && (
              <span className={LABEL}>
                {pad(view + 1)} / {pad(N)}
              </span>
            )}
            <button onClick={onClose} aria-label="Close" className="-mr-[0.5rem] grid h-[2.25rem] w-[2.25rem] place-items-center rounded-[3px] hover:bg-dk-wood-2">
              <X size={18} />
            </button>
          </div>
        </div>

        {view === null ? (
          <div ref={body} className="min-h-0 flex-1 overflow-y-auto">
            <p className="border-b border-dk-line px-[1.5rem] py-[1rem] text-[0.85rem] leading-[1.55] text-dk-mute sm:px-[2rem]">
              Some are in production, some are experiments that got out of hand. Built with {STACK.join(", ")}.
            </p>
            <ul className="divide-y divide-dk-line">
              {PROJECTS.toReversed().map((q) => {
                const { kind, year } = projectMeta(q);
                return (
                  <li key={q.title}>
                    <button
                      onClick={() => show(PROJECTS.indexOf(q))}
                      className="group flex w-full items-start justify-between gap-6 px-[1.5rem] py-[1.25rem] text-left hover:bg-dk-wood sm:px-[2rem]"
                    >
                      <span className="min-w-0">
                        <span className="flex flex-wrap items-baseline gap-x-3">
                          <span className="text-[1.0625rem] font-semibold">{q.title}</span>
                          <span className="text-[0.7812rem] text-dk-mute">
                            {kind} · {year}
                            {q.live && " · Live"}
                          </span>
                        </span>
                        <span className="mt-[0.375rem] block text-[0.8438rem] leading-[1.55] text-dk-mute">{q.summary}</span>
                        <span className="mt-[0.625rem] flex flex-wrap gap-[0.375rem]">
                          {q.tags.map((t) => (
                            <span key={t} className="rounded-[3px] border border-dk-line px-[0.5rem] py-[2px] text-[0.75rem]">
                              {t}
                            </span>
                          ))}
                        </span>
                      </span>
                      <ArrowRight size={16} className="mt-1 shrink-0 text-dk-faint transition-transform group-hover:translate-x-0.5 group-hover:text-dk-cream" />
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ) : (
          <>
            <Detail key={view} p={PROJECTS[view]} scrollRef={body} />
            <nav className="grid shrink-0 grid-cols-2 border-t border-dk-line text-left">
              <button
                onClick={() => setView((view - 1 + N) % N)}
                className="group flex items-center gap-[0.75rem] border-r border-dk-line px-[1.5rem] py-[0.9rem] hover:bg-dk-wood"
              >
                <ArrowLeft size={16} className="shrink-0 transition-transform group-hover:-translate-x-0.5" />
                <span className="min-w-0">
                  <span className="block text-[0.72rem] uppercase tracking-[0.1em] text-dk-mute">Previous</span>
                  <span className="block truncate text-[0.92rem] font-medium">{PROJECTS[(view - 1 + N) % N].title}</span>
                </span>
              </button>
              <button
                onClick={() => setView((view + 1) % N)}
                className="group flex items-center justify-end gap-[0.75rem] px-[1.5rem] py-[0.9rem] text-right hover:bg-dk-wood"
              >
                <span className="min-w-0">
                  <span className="block text-[0.72rem] uppercase tracking-[0.1em] text-dk-mute">Next</span>
                  <span className="block truncate text-[0.92rem] font-medium">{PROJECTS[(view + 1) % N].title}</span>
                </span>
                <ArrowRight size={16} className="shrink-0 transition-transform group-hover:translate-x-0.5" />
              </button>
            </nav>
          </>
        )}
      </div>
    </div>
  );
};

const Detail = ({ p, scrollRef }: { p: Project; scrollRef: React.RefObject<HTMLDivElement | null> }) => {
  const { kind, year, role } = projectMeta(p);
  const live = liveUrl(p);
  return (
    // On phones the whole view scrolls; on wide screens each column scrolls on its own.
    <div ref={scrollRef} className="grid min-h-0 flex-1 overflow-y-auto md:grid-cols-[1.15fr_1fr] md:overflow-hidden">
      <div className="border-b border-dk-line bg-dk-wood-2 p-[1rem] md:overflow-y-auto md:border-b-0 md:border-r md:p-[1.5rem]">
        {p.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={imageAt(p.image, 1400)} alt={p.title} className="h-auto w-full border border-dk-line bg-dk-paper" />
        ) : (
          <div className="grid aspect-video place-items-center text-[0.85rem] text-dk-mute">No screenshot</div>
        )}
        {(live || p.githubUrl) && (
          <div className="mt-[1rem] flex flex-wrap gap-[0.6rem]">
            {live && (
              <a
                href={live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-[2.375rem] items-center gap-[0.5rem] rounded-[3px] bg-dk-amber px-[1.25rem] text-[0.85rem] font-medium text-dk-paper hover:bg-black"
              >
                Visit site <ArrowUpRight size={14} />
              </a>
            )}
            {p.githubUrl && (
              <a
                href={p.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-[2.375rem] items-center gap-[0.5rem] rounded-[3px] border border-dk-cream px-[1.25rem] text-[0.85rem] font-medium hover:bg-dk-room"
              >
                <GithubLogo size={15} /> Source
              </a>
            )}
          </div>
        )}
      </div>

      <div className="min-h-0 p-[1.5rem] md:overflow-y-auto md:p-[2rem]">
        <p className={LABEL}>
          {kind} · {year}
        </p>
        <h2 className="mt-[0.6rem] flex flex-wrap items-center gap-x-3 gap-y-1 text-[1.9rem] font-semibold leading-tight">
          {p.title}
          {p.live && (
            <span className="inline-flex items-center gap-1.5 rounded-[3px] border border-dk-cream/60 px-[0.5rem] py-[0.1rem] text-[0.72rem] font-medium">
              <span className="h-1.5 w-1.5 rounded-full bg-dk-live" /> Live
            </span>
          )}
        </h2>
        <p className="mt-[0.75rem] text-[1rem] leading-[1.55]">{p.summary}</p>

        <dl className="mt-[1.25rem] grid grid-cols-3 border-y border-dk-line py-[0.9rem] text-[0.85rem]">
          <div>
            <dt className="text-dk-mute">Role</dt>
            <dd className="mt-0.5">{role}</dd>
          </div>
          <div>
            <dt className="text-dk-mute">Type</dt>
            <dd className="mt-0.5">{kind}</dd>
          </div>
          <div>
            <dt className="text-dk-mute">Status</dt>
            <dd className="mt-0.5">{p.live ? "Live" : "Source only"}</dd>
          </div>
        </dl>

        <h3 className={`mt-[1.4rem] ${LABEL}`}>The story</h3>
        <p className="mt-[0.5rem] text-[0.92rem] leading-[1.7] text-dk-cream/85">{p.story}</p>
        <h3 className={`mt-[1.4rem] ${LABEL}`}>How it was built</h3>
        <p className="mt-[0.5rem] text-[0.92rem] leading-[1.7] text-dk-cream/85">{p.built}</p>

        <div className="mt-[1.25rem] flex flex-wrap gap-[0.4rem]">
          {p.tags.map((t) => (
            <span key={t} className="rounded-[3px] border border-dk-line px-[0.5rem] py-[0.15rem] text-[0.78rem]">
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectsDialog;
