"use client";

import { ArrowRight, ArrowUpRight, X } from "@phosphor-icons/react";
import { useCallback, useEffect, useState } from "react";
import { CREDENTIALS } from "@/lib/credentials";
import { EMAIL } from "@/lib/site";
import ProjectsDialog from "./ProjectsDialog";
import { BTN_LINE } from "./buttons";


// A plain panel over the page, closed by Escape, the × or a click outside.
const Sheet = ({ title, note, onClose, children }: { title: string; note?: string; onClose: () => void; children: React.ReactNode }) => {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div onClick={onClose} className="fixed inset-0 z-40 overflow-y-auto bg-black/40 p-3 sm:p-10">
      <div
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="mx-auto max-w-[53.75rem] border border-dk-line bg-dk-room"
      >
        <div className="flex items-start justify-between gap-4 border-b border-dk-line p-[1.5rem] sm:p-[2rem]">
          <div>
            <h2 className="text-[1.5rem] font-semibold">{title}</h2>
            {note && <p className="mt-[0.5rem] text-[0.8438rem] leading-[1.55] text-dk-mute">{note}</p>}
          </div>
          <button onClick={onClose} aria-label="Close" className="grid h-9 w-9 shrink-0 place-items-center rounded-[3px] hover:bg-dk-wood-2">
            <X size={18} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
};

// Opens every project in one popup: the list first, then one project at a time.
export const ProjectsButton = () => {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  return (
    <>
      <button onClick={() => setOpen(true)} className={BTN_LINE}>
        <ArrowUpRight size={14} /> Browse projects
      </button>
      {open && <ProjectsDialog onClose={close} />}
    </>
  );
};

export const CredentialsButton = () => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button onClick={() => setOpen(true)} className={BTN_LINE}>
        View all <ArrowRight size={14} />
      </button>
      {open && (
        <Sheet title="Credentials" note="Certificates, awards and letters. Each one opens as a PDF." onClose={() => setOpen(false)}>
          <ul className="divide-y divide-dk-line">
            {CREDENTIALS.map((c) => (
              <li key={c.title}>
                <a
                  href={c.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-6 px-[1.5rem] py-[1.125rem] hover:bg-dk-wood sm:px-[2rem]"
                >
                  <span>
                    <span className="block text-[1rem] font-semibold">{c.title}</span>
                    <span className="mt-[0.25rem] block text-[0.8438rem] text-dk-mute">{c.description}</span>
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1 text-[0.7812rem] text-dk-mute group-hover:text-dk-cream">
                    PDF <ArrowUpRight size={12} />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Sheet>
      )}
    </>
  );
};

// No mailing list here: the message goes straight into a new email.
export const MessageBox = () => {
  const [msg, setMsg] = useState("");
  const send = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("Hello from your portfolio")}&body=${encodeURIComponent(msg)}`;
  };
  return (
    <form onSubmit={send} className="mt-[1.75rem] flex flex-col gap-[0.75rem]">
      <input
        value={msg}
        onChange={(e) => setMsg(e.target.value)}
        placeholder="Your message"
        aria-label="Your message"
        className="h-[2.625rem] rounded-[3px] border border-[#5d5955] bg-transparent px-[1rem] text-[0.8438rem] text-dk-paper outline-none placeholder:text-[#8b857e] focus:border-[#a7a19a]"
      />
      <button type="submit" className="h-[2.625rem] rounded-[3px] bg-dk-paper text-[0.8438rem] font-medium text-dk-cream transition-colors hover:bg-[#3cff1f]">
        Send a message
      </button>
    </form>
  );
};
