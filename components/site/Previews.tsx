// Small drawn previews of each featured project: slide 1 of its gallery. Their colors
// are the projects' own, so they stay the same in both themes.

const SURGE_BARS = [70, 34, 82, 52, 18, 26, 48, 40, 26, 70, 30, 18, 40, 44, 18, 26, 82, 82, 26, 44, 26, 40, 82, 18, 48, 30, 26, 44, 52, 52, 30, 18, 30, 30];
// The last few bars are "now" and full strength; the rest are history.
const SURGE_PAST = 26;

const Surge = () => (
  <div className="flex min-h-[180px] w-[min(380px,82%)] flex-col gap-[10px] rounded-[14px] bg-[#0C0D0F] px-4 py-[14px] font-code text-[13px]">
    <span className="text-[#8E9299]">
      $ <span className="text-[#F2F2F0]">surge ingest</span> --source obs --record
    </span>
    <span className="inline-flex items-center gap-2 text-[#FF6B6B]">
      <span className="h-[7px] w-[7px] rounded-full bg-[#FF6B6B]" />
      LIVE · recording
    </span>
    <div className="flex h-[100px] items-end gap-[3px]">
      {SURGE_BARS.map((h, i) => (
        <span key={i} className="flex-1 rounded-[2px] bg-[#3DDC97]" style={{ height: `${h}%`, opacity: i < SURGE_PAST ? 0.35 : 1 }} />
      ))}
    </div>
  </div>
);

const PrepPlus = () => (
  <div className="flex min-h-[180px] w-[min(380px,82%)] flex-col gap-2 rounded-[14px] bg-[#142240] px-4 py-[14px] text-[13px] text-[#DCE6FA]">
    <div className="flex justify-between font-code text-[11px] text-[#9DB2DA]">
      <span>Exit exam · mock</span>
      <span>12 / 50</span>
    </div>
    <div className="h-1 rounded-[2px] bg-[#1F3360]">
      <div className="h-full w-[24%] rounded-[2px] bg-[#6E8BFF]" />
    </div>
    {["Network layer", "Transport layer", "Session layer"].map((a, i) => (
      <span
        key={a}
        className={`flex items-center gap-[10px] rounded-lg px-[10px] py-[7px] ${i === 1 ? "bg-[#2B4A8A] text-white" : "bg-[#1A2A4D] text-[#C9D6F2]"}`}
      >
        <span className="font-code text-[11px] opacity-80">{"ABC"[i]}</span>
        {a}
      </span>
    ))}
  </div>
);

const MEREB_ROWS = [
  ["Loan repayment", "200 OK"],
  ["Savings deposit", "200 OK"],
  ["Bulk verification", "200 OK"],
  ["Bulk payout", "queued"],
];

const Mereb = () => (
  <div className="flex min-h-[180px] w-[min(380px,82%)] flex-col rounded-[14px] bg-[#0F2A1D] px-4 py-3 text-[13px]">
    <span className="pb-1 font-code text-[11px] text-[#8CC2A4]">gateway → core banking</span>
    {MEREB_ROWS.map(([what, status]) => (
      <span key={what} className="flex items-center justify-between py-[6px]">
        <span className="text-[#D6F0E1]">{what}</span>
        <span className={`font-code text-[11px] ${status === "queued" ? "text-[#F5B83D]" : "text-[#3DDC97]"}`}>{status}</span>
      </span>
    ))}
  </div>
);

export const PREVIEWS = { surge: Surge, prepplus: PrepPlus, mereb: Mereb };
