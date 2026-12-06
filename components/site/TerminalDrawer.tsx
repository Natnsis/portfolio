"use client";

import { X } from "@phosphor-icons/react";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { EMAIL } from "@/lib/site";

// The shell is big; load it the first time someone opens the drawer.
const Terminal = dynamic(() => import("../Terminal"), {
  ssr: false,
  loading: () => <p className="term-glow px-5 py-4 text-[19px] text-[#3e8a55]">booting…</p>,
});

const CLOSE_MS = 280;

// A button that slides the developer terminal in from the right, over the regular site.
const TerminalButton = ({ className, children }: { className?: string; children: React.ReactNode }) => {
  const [open, setOpen] = useState(false);
  const [leaving, setLeaving] = useState(false);

  const close = () => {
    setLeaving(true);
    setTimeout(() => {
      setOpen(false);
      setLeaving(false);
    }, CLOSE_MS);
  };

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={className}>
        {children}
      </button>
      {open &&
        createPortal(
          <div className="term-drawer fixed inset-0 z-50" data-leaving={leaving ? "1" : "0"}>
            <div aria-hidden onClick={close} className="term-backdrop absolute inset-0 bg-black/55" />
            <aside
              role="dialog"
              aria-modal="true"
              aria-label="Developer terminal"
              className="term-panel absolute right-0 top-0 flex h-svh w-[min(760px,100vw)] flex-col bg-[#040a06] font-term text-[#6fe08c]"
            >
              <button
                type="button"
                onClick={close}
                aria-label="Close terminal"
                className="term-glow absolute right-[14px] top-[14px] z-10 grid h-[40px] w-[40px] place-items-center rounded-[8px] border border-[#1f5a32] text-[#8cff9f] transition-colors hover:bg-[#0f2a17]"
              >
                <X size={20} weight="bold" />
              </button>

              <header className="term-glow shrink-0 px-[26px] pb-[18px] pt-[26px]">
                <p className="text-[19px] text-[#8cff9f]">~/natnael $</p>
                <h2 className="mt-[6px] text-[clamp(40px,7vh,64px)] leading-[0.95] text-[#8cff9f]">
                  Portfolio,
                  <br />
                  typed live
                </h2>
              </header>

              <div className="term-screen relative mx-[16px] min-h-0 flex-1 overflow-hidden rounded-[16px] border border-[#173f24] bg-[#06120a]">
                <Terminal onClose={close} />
              </div>

              <footer className="term-glow flex shrink-0 items-center justify-between gap-4 px-[26px] py-[14px] text-[17px]">
                <span className="flex items-center gap-[8px] text-[#8cff9f]">
                  <span className="h-[8px] w-[8px] rounded-full bg-[#8cff9f] shadow-[0_0_8px_#8cff9f]" />
                  Natnael Sisay
                </span>
                <a href={`mailto:${EMAIL}`} className="truncate text-[#3e8a55] hover:text-[#8cff9f]">
                  {EMAIL}
                </a>
              </footer>
            </aside>
          </div>,
          document.body,
        )}
    </>
  );
};

export default TerminalButton;
