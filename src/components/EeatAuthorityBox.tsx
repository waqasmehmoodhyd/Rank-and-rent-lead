import React from "react";
import { ShieldCheck, ExternalLink } from "lucide-react";

const AUTHORITY_LINKS = [
  {
    label: "IICRC S500 Water Damage Standard",
    url: "https://iicrc.org/s500/",
    desc: "Industry benchmark for professional structural drying & water mitigation.",
  },
  {
    label: "U.S. EPA Mold & Moisture Guide",
    url: "https://www.epa.gov/mold",
    desc: "Federal guidance on 24–48 hour mold prevention and safe cleanup.",
  },
  {
    label: "Ready.gov Flood & Water Safety",
    url: "https://www.ready.gov/floods",
    desc: "Official emergency shutoff and post-flood property safety steps.",
  },
  {
    label: "Idaho Department of Insurance",
    url: "https://doi.idaho.gov/",
    desc: "Consumer guidance on Idaho homeowners claims and contractor rights.",
  },
  {
    label: "Idaho DOPL Contractor Registration",
    url: "https://dopl.idaho.gov/con/",
    desc: "Verify active Idaho contractor registration and consumer protections.",
  },
];

export function EeatAuthorityBox() {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-2xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#012348]">
          <ShieldCheck className="h-4 w-4 text-emerald-600" />
          Standards &amp; Consumer Resources (E-E-A-T)
        </div>
        <span className="text-[11px] font-semibold text-slate-400">
          Reviewed Dec 2026 • IICRC S500 &amp; EPA Aligned
        </span>
      </div>

      <p className="mt-3 text-xs leading-relaxed text-slate-600">
        All restoration guidance on this site aligns with published federal safety and industry drying standards. Verify official guidelines directly:
      </p>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {AUTHORITY_LINKS.map((item) => (
          <a
            key={item.url}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5 transition hover:border-[#1F6BCB] hover:bg-[#E8F1FD]/40"
          >
            <div className="flex items-center justify-between gap-2 text-xs font-bold text-[#1F6BCB] group-hover:underline">
              <span>{item.label}</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0" />
            </div>
            <p className="mt-1 text-[11px] text-slate-500">{item.desc}</p>
          </a>
        ))}
      </div>
    </div>
  );
}
