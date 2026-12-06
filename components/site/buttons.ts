// Shared button looks. Kept out of the "use client" file: a server component importing a
// plain value from there would get a client reference, not the string.
export const BTN_DARK =
  "inline-flex h-[2.375rem] items-center gap-[0.5rem] rounded-[3px] bg-dk-amber px-[1.25rem] text-[0.8438rem] font-medium text-dk-paper transition-colors hover:bg-black";
export const BTN_LINE =
  "inline-flex h-[2.375rem] items-center gap-[0.5rem] rounded-[3px] border border-dk-cream px-[1.25rem] text-[0.8438rem] font-medium transition-colors hover:bg-dk-wood-2";
