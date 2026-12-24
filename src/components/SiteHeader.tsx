import React from "react";
import Link from "next/link";
import { Droplets, ArrowRight, Clock } from "lucide-react";
import { siteConfig } from "@/config/site.config";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="bg-[#012348] px-4 py-1.5 text-center text-xs font-medium text-slate-200">
        <span className="inline-flex items-center gap-1.5">
          <Clock className="h-3.5 w-3.5 text-[#FF6900]" />
          24/7 Emergency Water Damage Inquiries • {siteConfig.location.city}, {siteConfig.location.state} &amp; Treasure Valley
        </span>
      </div>

      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1F6BCB] text-white shadow-xs">
            <Droplets className="h-5 w-5" />
          </div>
          <div>
            <div className="text-base font-extrabold tracking-tight text-[#012348]">
              {siteConfig.brand.name}
            </div>
            <div className="text-[11px] font-semibold text-slate-500">
              {siteConfig.location.city}, {siteConfig.location.state} •{" "}
              {siteConfig.niche.primaryService}
            </div>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 text-sm font-semibold text-[#012348] md:flex">
          <Link
            href="/#services"
            className="rounded-full px-3.5 py-1.5 transition hover:bg-[#E8F1FD] hover:text-[#1F6BCB]"
          >
            Services
          </Link>
          <Link
            href="/#insurance"
            className="rounded-full px-3.5 py-1.5 transition hover:bg-[#E8F1FD] hover:text-[#1F6BCB]"
          >
            Insurance
          </Link>
          <Link
            href="/locations/"
            className="rounded-full px-3.5 py-1.5 transition hover:bg-[#E8F1FD] hover:text-[#1F6BCB]"
          >
            Locations
          </Link>
          <Link
            href="/blog/"
            className="rounded-full px-3.5 py-1.5 transition hover:bg-[#E8F1FD] hover:text-[#1F6BCB]"
          >
            Guides
          </Link>
          <Link
            href="/#faq"
            className="rounded-full px-3.5 py-1.5 transition hover:bg-[#E8F1FD] hover:text-[#1F6BCB]"
          >
            FAQ
          </Link>
        </nav>

        <Link
          href="/#quote-form"
          className="inline-flex items-center gap-1.5 rounded-full bg-[#FF6900] px-5 py-2.5 text-xs font-bold uppercase tracking-wide text-white shadow-sm transition hover:bg-[#e55e00]"
        >
          <span>Free Inspection</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </header>
  );
}
