"use client";

import { ArrowRight, Briefcase, Envelope, Gear, House, Seal } from "@phosphor-icons/react";
import { useEffect, useState } from "react";
import { EMAIL } from "@/lib/site";

const TABS = [
  { id: "top", label: "Home", Icon: House },
  { id: "work", label: "Work", Icon: Briefcase },
  { id: "services", label: "Services", Icon: Gear },
  { id: "credentials", label: "Credentials", Icon: Seal },
  { id: "contact", label: "Contact", Icon: Envelope },
];

// Phones only: an outlined pill at the bottom; the tab for the section on screen fills
// in ink.
export const TabBar = () => {
  const [on, setOn] = useState("top");
  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setOn(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    TABS.forEach((t) => {
      const el = document.getElementById(t.id);
      if (el) seen.observe(el);
    });
    return () => seen.disconnect();
  }, []);
  return (
    <nav
      aria-label="Sections"
      className="fixed inset-x-4 bottom-4 z-40 flex justify-between rounded-full border border-n-ink bg-n-bg p-2 sm:hidden"
    >
      {TABS.map(({ id, label, Icon }) => {
        const cur = on === id;
        return (
          <a
            key={id}
            href={`#${id}`}
            aria-label={label}
            aria-current={cur ? "page" : undefined}
            onClick={() => setOn(id)}
            className={`grid h-[46px] w-[46px] place-items-center rounded-full transition-colors duration-200 ${
              cur ? "bg-n-ink text-n-bg" : "text-n-ink"
            }`}
          >
            <Icon size={21} weight={cur ? "fill" : "regular"} />
          </a>
        );
      })}
    </nav>
  );
};

// No server behind this: the line opens as a new email, already filled in.
export const MessageForm = () => {
  const [sent, setSent] = useState(false);
  const send = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const message = new FormData(e.currentTarget).get("message");
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("Hello from your portfolio")}&body=${encodeURIComponent(String(message))}`;
    setSent(true);
  };
  return (
    <form onSubmit={send} className="flex min-h-[44px] overflow-hidden rounded-full border border-n-ink">
      <input
        name="message"
        required
        aria-label="Message"
        placeholder={sent ? "Check your email app" : "Your message"}
        className="min-w-0 flex-1 bg-transparent px-4 text-[12px] text-n-ink placeholder:text-n-muted2 focus:outline-none"
      />
      <button type="submit" aria-label="Send" className="grid w-[48px] place-items-center bg-n-ink text-n-bg">
        <ArrowRight size={16} />
      </button>
    </form>
  );
};
