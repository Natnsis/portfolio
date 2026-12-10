"use client";

import { X } from "@phosphor-icons/react";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

// The shell is big; load it the first time someone opens the drawer.
const Terminal = dynamic(() => import("../Terminal"), {
  ssr: false,
  loading: () => <p className="term-glow px-5 py-4 text-[19px] text-[#3e8a55]">booting…</p>,
});

const CLOSE_MS = 280;

// Addis Ababa time (UTC+3), ticking.
const AddisTime = () => {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  return <>{new Date(now + 3 * 3600_000).toISOString().slice(11, 19)}</>;
};

// A button that raises the developer terminal from the bottom, over the regular site.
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
              className="term-panel absolute inset-x-0 bottom-0 flex h-[min(700px,88svh)] flex-col border-t-[3px] border-double border-[#33ff66] bg-[#050a06] font-term text-[#6fe08c]"
            >
              {/* Status bar, inverse green like an old OS. */}
              <div className="flex shrink-0 items-stretch justify-between bg-[#33ff66] text-[20px] leading-none text-[#050a06] sm:text-[22px]">
                <span className="truncate px-4 py-[7px]">NASI-OS 2.6 ─ TTY1 ─ natnael@nasi.work</span>
                <span className="flex shrink-0 items-stretch">
                  <span className="hidden px-4 py-[7px] sm:block">
                    <AddisTime /> EAT
                  </span>
                  <button
                    type="button"
                    onClick={close}
                    aria-label="Close terminal"
                    className="flex items-center gap-2 bg-[#22cc55] px-4 py-[7px] transition-colors hover:bg-[#050a06] hover:text-[#33ff66]"
                  >
                    <X size={16} weight="bold" /> CLOSE
                  </button>
                </span>
              </div>

              <div className="term-screen term-glow relative min-h-0 flex-1 overflow-hidden">
                <Terminal onClose={close} />
              </div>
            </aside>
          </div>,
          document.body,
        )}
    </>
  );
};

export default TerminalButton;
