import React from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site.config";

export function SiteFooter() {
  const topAreas = siteConfig.location.neighborhoods.slice(0, 6);

  return (
    <footer className="bg-[#012348] text-slate-300">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-12 md:grid-cols-4">
        <div>
          <h3 className="text-base font-extrabold text-white">{siteConfig.brand.name}</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-300/80">
            Connecting {siteConfig.location.city} &amp; Treasure Valley property owners directly with vetted local water damage &amp; structural drying specialists.
          </p>
          <p className="mt-3 text-xs font-semibold text-[#FCB900]">
            {siteConfig.brand.trustBadge}
          </p>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-white">Services</h4>
          <ul className="mt-3 space-y-2 text-sm">
            {siteConfig.services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="hover:text-[#FCB900]">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-white">
            {siteConfig.location.city} Service Areas
          </h4>
          <ul className="mt-3 space-y-2 text-sm">
            {topAreas.map((n) => (
              <li key={n.slug}>
                <Link href={`/water-damage-restoration/${n.slug}/`} className="hover:text-[#FCB900]">
                  {n.name}, {siteConfig.location.state}
                </Link>
              </li>
            ))}
            <li className="pt-1">
              <Link href="/locations/" className="text-xs font-bold text-[#FCB900] hover:underline">
                All {siteConfig.location.neighborhoods.length} Locations Directory →
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-white">
            Resources &amp; Help
          </h4>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link href="/about/" className="hover:text-[#FCB900]">
                About {siteConfig.brand.name}
              </Link>
            </li>
            <li>
              <Link href="/blog/" className="hover:text-[#FCB900]">
                Boise Water Damage Guides
              </Link>
            </li>
            <li>
              <Link href="/#insurance" className="hover:text-[#FCB900]">
                Insurance Claim Rights
              </Link>
            </li>
            <li>
              <Link href="/privacy/" className="hover:text-[#FCB900]">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms/" className="hover:text-[#FCB900]">
                Terms of Service
              </Link>
            </li>
          </ul>
          <Link
            href="/#quote-form"
            className="mt-5 inline-block rounded-full bg-[#FF6900] px-5 py-2.5 text-xs font-bold uppercase tracking-wide text-white hover:bg-[#e55e00]"
          >
            Request Free Quote
          </Link>
        </div>
      </div>

      <div className="border-t border-white/10 px-4 py-4 text-center text-xs text-slate-400">
        © 2026 {siteConfig.brand.name}. All rights reserved. • Serving {siteConfig.location.city}, {siteConfig.location.state}
      </div>
    </footer>
  );
}
