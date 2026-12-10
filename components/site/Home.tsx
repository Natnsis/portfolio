import { GITHUB_URL, EMAIL, PORTRAIT_URL, RESUME_URL } from "@/lib/site";
import { ProjectList, SiteNav, ToTop } from "./HomeClient";

const LABEL = "text-[12px] uppercase tracking-[0.14em] text-n-ink";
const PILL =
  "inline-flex h-[44px] items-center rounded-full px-6 text-[13px] uppercase tracking-[0.14em]";
const BIG =
  "text-[22px] font-light leading-[1.25] tracking-[0.02em] text-n-ink";
const SMALL = "text-[12px] uppercase tracking-[0.12em] text-n-muted";
const RULE = <div className="h-px w-8 bg-n-ink" />;

const HONORS = [
  { title: "Best Final Year Project", by: "Assosa University" },
  { title: "Top 3", by: "Of informatics graduates" },
];

const FOCUS = [
  {
    title: "Fintech backends",
    text: "Go microservices for a fintech team, including connecting a payment gateway to a microfinance core banking system.",
  },
  {
    title: "Products for students",
    text: "Apps that help Ethiopian students: PrepPlus for national and exit exams, and a companion app for Assosa University.",
  },
];

// One narrow column that lets the type carry the page. About, Certificates, Contact
// and each project's details open over it.
export const Home = () => (
  <div className="min-h-screen text-[15px] leading-[1.7]">
    <div className="mx-auto flex max-w-[640px] flex-col gap-16 px-6 pt-8 pb-16">
      <header className="flex flex-wrap items-center justify-between gap-4 text-[12px] uppercase tracking-[0.14em]">
        <a href="#top" className="font-medium text-n-ink">
          nasi.work
        </a>
        <SiteNav />
      </header>

      <section id="top" className="-mt-4 flex flex-col gap-5">
        <div className="flex items-center gap-5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={PORTRAIT_URL}
            alt="Natnael Sisay"
            className="h-[72px] w-[72px] shrink-0 rounded-full bg-n-well object-cover"
          />
          <div className="flex flex-col gap-1">
            <h1 className="m-0 text-[40px] font-light leading-[1.1] tracking-[0.01em] text-n-ink max-sm:text-[32px]">
              Natnael Sisay
            </h1>
            <span className="text-[12px] uppercase tracking-[0.16em]">
              Go backends · Web &amp; mobile apps
            </span>
          </div>
        </div>
        <p className="m-0 text-[16px] text-n-ink">
          I read the docs and ship things that work.
        </p>
        {RULE}
        <p className="m-0">
          I build reliable Go backends and the web and mobile apps that run on
          them. By day that means fintech services at Pitron Tech Solutions in
          Addis Ababa. On my own, it means PrepPlus, an exam prep platform for
          Ethiopian students. Open to new work.
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            href={`mailto:${EMAIL}`}
            className={`${PILL} bg-n-ink text-n-paper transition-opacity hover:opacity-85`}
          >
            Email me
          </a>
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`${PILL} border border-n-ink text-n-ink transition-colors hover:bg-n-well`}
          >
            Resume
          </a>
        </div>
        <ul className="m-0 mt-3 grid list-none grid-cols-[repeat(auto-fit,minmax(160px,1fr))] gap-6 p-0">
          {HONORS.map((h) => (
            <li key={h.title} className="flex flex-col gap-1.5">
              <span className={BIG}>{h.title}</span>
              <span className={SMALL}>{h.by}</span>
            </li>
          ))}
        </ul>
      </section>

      <section id="focus" className="flex flex-col gap-5">
        <h2 className={`m-0 font-normal ${LABEL}`}>Focus</h2>
        <ol className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-8 p-0">
          {FOCUS.map((f, i) => (
            <li key={f.title} className="flex flex-col gap-2.5">
              <span className="text-[12px] tracking-[0.14em] text-n-muted">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className={BIG}>{f.title}</span>
              <span>{f.text}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* Room for the seat map (HomeClient.tsx) where the right margin is too narrow
          for it: a 48px column on phones, a 100px one up to 1100px wide. */}
      <section
        id="projects"
        className="flex scroll-mt-6 flex-col gap-5 max-sm:pr-8 sm:max-[1099px]:pr-[max(0px,calc(412px-50vw))]"
      >
        <ProjectList />
        <a
          href={GITHUB_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={`u-hover self-start ${LABEL}`}
        >
          All code on GitHub →
        </a>
      </section>

      <footer className="flex flex-col gap-4 text-[12px] tracking-[0.14em] text-n-muted">
        {RULE}
        <span>© 2026 Natnael Sisay</span>
      </footer>
      <ToTop />
    </div>
  </div>
);
