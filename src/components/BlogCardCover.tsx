import React from "react";
import { CheckCircle2 } from "lucide-react";

interface BlogCardCoverProps {
  index: number;
  category: string;
  highlightTitle: string;
  subtitle: string;
  checklist: string[];
  badgeText: string;
}

const THEMES = [
  {
    accentBg: "bg-teal-700",
    headerBg: "bg-teal-700",
    pillText: "text-teal-700",
    catColor: "text-rose-600",
  },
  {
    accentBg: "bg-indigo-600",
    headerBg: "bg-indigo-600",
    pillText: "text-indigo-700",
    catColor: "text-rose-600",
  },
  {
    accentBg: "bg-[#012348]",
    headerBg: "bg-[#012348]",
    pillText: "text-[#012348]",
    catColor: "text-rose-600",
  },
];

export function BlogCardCover({
  index,
  category,
  highlightTitle,
  subtitle,
  checklist,
  badgeText,
}: BlogCardCoverProps) {
  const theme = THEMES[index % THEMES.length];

  return (
    <div className="relative h-48 w-full overflow-hidden bg-slate-100 p-4">
      {/* Diagonal / right-side colored panel matching reference */}
      <div
        className={`absolute inset-y-0 right-0 w-[44%] rounded-bl-3xl ${theme.accentBg}`}
      />

      <div className="relative z-10 grid h-full grid-cols-12 items-center gap-2">
        {/* Left column: Category + Highlighted Title */}
        <div className="col-span-6 pr-1">
          <div className="text-[9px] font-extrabold uppercase tracking-wider text-slate-500">
            {category}
          </div>
          <div className="mt-1.5 inline-block rounded bg-[#FCB900] px-1.5 py-0.5 text-xs font-extrabold leading-tight text-[#012348]">
            {highlightTitle}
          </div>
          <p className="mt-1.5 text-[10px] leading-snug text-slate-600 line-clamp-2">
            {subtitle}
          </p>
        </div>

        {/* Right column: Floating checklist card */}
        <div className="col-span-6">
          <div className="rounded-xl border border-slate-200 bg-white shadow-md overflow-hidden">
            <div className={`${theme.headerBg} px-2.5 py-1.5 text-center text-[8px] font-extrabold uppercase tracking-wider text-white`}>
              BOISE GUIDE CHECKLIST
            </div>
            <div className="p-2 space-y-1">
              {checklist.slice(0, 3).map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-1 rounded bg-slate-50 px-1.5 py-1 text-[8.5px] font-semibold text-slate-700"
                >
                  <CheckCircle2 className="h-3 w-3 shrink-0 text-emerald-600" />
                  <span className="truncate">{item}</span>
                </div>
              ))}
              <div className="pt-0.5 text-center">
                <span className="inline-block rounded-full bg-emerald-50 px-2 py-0.5 text-[8px] font-extrabold uppercase text-emerald-700">
                  {badgeText}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
