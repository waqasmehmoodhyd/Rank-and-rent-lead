"use client";

import React, { useState } from "react";
import { Calculator, ArrowRight, ShieldCheck } from "lucide-react";

type AreaSize = "small" | "medium" | "large";
type WaterCat = "cat1" | "cat2" | "cat3";
type SurfaceType = "drywall" | "hardwood" | "crawlspace";

const SIZE_MULT: Record<AreaSize, number> = {
  small: 1,
  medium: 1.75,
  large: 2.8,
};

const CAT_BASE: Record<WaterCat, { low: number; high: number; days: string }> = {
  cat1: { low: 1100, high: 2200, days: "2 – 3 Days" },
  cat2: { low: 2100, high: 3800, days: "3 – 4 Days" },
  cat3: { low: 3400, high: 6200, days: "4 – 6 Days" },
};

const SURFACE_ADD: Record<SurfaceType, number> = {
  drywall: 0,
  hardwood: 650,
  crawlspace: 500,
};

export function CostCalculator() {
  const [size, setSize] = useState<AreaSize>("medium");
  const [cat, setCat] = useState<WaterCat>("cat1");
  const [surface, setSurface] = useState<SurfaceType>("drywall");

  const base = CAT_BASE[cat];
  const lowEst = Math.round((base.low * SIZE_MULT[size] + SURFACE_ADD[surface]) / 50) * 50;
  const highEst = Math.round((base.high * SIZE_MULT[size] + SURFACE_ADD[surface]) / 50) * 50;

  return (
    <div className="rounded-3xl border-2 border-[#1F6BCB]/25 bg-white p-6 shadow-md sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F1FD] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#1F6BCB]">
          <Calculator className="h-3.5 w-3.5" />
          Free Interactive Tool
        </span>
        <span className="text-xs font-semibold text-slate-400">
          Boise &amp; Treasure Valley 2026 Rates
        </span>
      </div>

      <h3 className="mt-3 text-xl font-extrabold text-[#012348] sm:text-2xl">
        Boise Water Damage Restoration Cost Calculator
      </h3>
      <p className="mt-1 text-xs text-slate-600">
        Select your property conditions below for an instant Treasure Valley mitigation estimate.
      </p>

      <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
        <div>
          <label className="mb-1.5 block text-xs font-bold text-[#012348]">
            1. Affected Area Size
          </label>
          <select
            value={size}
            onChange={(e) => setSize(e.target.value as AreaSize)}
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2.5 text-xs font-semibold text-slate-800 outline-none focus:border-[#1F6BCB]"
          >
            <option value="small">1 Room (Under 200 sq ft)</option>
            <option value="medium">2–3 Rooms (200–600 sq ft)</option>
            <option value="large">Whole Floor / Basement (600+ sq ft)</option>
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-bold text-[#012348]">
            2. Water Source Category
          </label>
          <select
            value={cat}
            onChange={(e) => setCat(e.target.value as WaterCat)}
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2.5 text-xs font-semibold text-slate-800 outline-none focus:border-[#1F6BCB]"
          >
            <option value="cat1">Category 1: Clean Pipe / Supply Line</option>
            <option value="cat2">Category 2: Appliance / Sump Overflow</option>
            <option value="cat3">Category 3: Sewage / Flood Runoff</option>
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-bold text-[#012348]">
            3. Primary Surface Affected
          </label>
          <select
            value={surface}
            onChange={(e) => setSurface(e.target.value as SurfaceType)}
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2.5 text-xs font-semibold text-slate-800 outline-none focus:border-[#1F6BCB]"
          >
            <option value="drywall">Drywall &amp; Carpet</option>
            <option value="hardwood">Hardwood Floors &amp; Cabinets</option>
            <option value="crawlspace">Crawlspace / Basement Foundation</option>
          </select>
        </div>
      </div>

      <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl bg-[#012348] p-5 text-white sm:flex-row sm:items-center">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#FCB900]">
            Estimated Boise Mitigation Range
          </div>
          <div className="mt-1 text-2xl font-extrabold sm:text-3xl">
            ${lowEst.toLocaleString()} – ${highEst.toLocaleString()}
          </div>
          <div className="mt-1 flex items-center gap-1.5 text-xs text-slate-300">
            <ShieldCheck className="h-4 w-4 text-emerald-400" />
            Est. Drying Time: <strong>{base.days}</strong> • Usually covered by insurance minus deductible
          </div>
        </div>

        <a
          href="#quote-form"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#FF6900] px-5 py-3 text-xs font-bold uppercase tracking-wide text-white shadow-sm transition hover:bg-[#e55e00]"
        >
          <span>Get Exact Free Inspection</span>
          <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
}
