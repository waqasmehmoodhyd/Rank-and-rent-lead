import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { MapPin, ArrowRight, ShieldCheck } from "lucide-react";
import { getLocationsByRegion, SERVICE_SLUG } from "@/config/locations-data";
import { siteConfig } from "@/config/site.config";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { EeatAuthorityBox } from "@/components/EeatAuthorityBox";

export const metadata: Metadata = {
  title: `Treasure Valley Water Damage Service Locations | ${siteConfig.brand.name}`,
  description: `Browse all 12 Ada County and Canyon County service locations for emergency water damage restoration, extraction, and structural drying in Boise, ID.`,
  alternates: {
    canonical: `https://${siteConfig.brand.domain}/locations/`,
  },
  openGraph: {
    title: `Treasure Valley Water Damage Service Locations | ${siteConfig.brand.name}`,
    description: `Directory of all 12 Boise, Meridian, Eagle, Nampa & Treasure Valley water damage restoration service areas.`,
    url: `https://${siteConfig.brand.domain}/locations/`,
    images: [`https://${siteConfig.brand.domain}/images/boise-water-mitigation.svg`],
  },
};

export default function LocationsDirectoryPage() {
  const grouped = getLocationsByRegion();
  const regions = Object.entries(grouped);

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `https://${siteConfig.brand.domain}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Locations",
        item: `https://${siteConfig.brand.domain}/locations/`,
      },
    ],
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50/70">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <SiteHeader />

      <main className="flex-1 py-12">
        <div className="mx-auto max-w-6xl px-4 space-y-12">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F1FD] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#1F6BCB]">
              <ShieldCheck className="h-4 w-4 text-[#FF6900]" />
              Treasure Valley Service Directory
            </span>
            <h1 className="mt-3 text-3xl font-extrabold text-[#012348] sm:text-4xl">
              Water Damage Restoration Locations Across Boise &amp; Treasure Valley
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Select your city or neighborhood below to view local pricing notes, ZIP code coverage, county regulations, and request a free local moisture inspection.
            </p>
          </div>

          {regions.map(([regionName, cities]) => (
            <section key={regionName} className="space-y-5">
              <div className="border-b border-slate-200 pb-3">
                <h2 className="text-2xl font-extrabold text-[#012348]">
                  {regionName}, Idaho ({cities.length} Cities)
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {cities.map((loc) => (
                  <Link
                    key={loc.slug}
                    href={`/${SERVICE_SLUG}/${loc.slug}/`}
                    className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs transition hover:border-[#1F6BCB] hover:shadow-md"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="flex items-center gap-2 text-base font-extrabold text-[#012348] group-hover:text-[#1F6BCB]">
                          <MapPin className="h-4 w-4 text-[#FF6900]" />
                          {loc.city}, {loc.state}
                        </h3>
                        <span className="rounded-full bg-[#E8F1FD] px-2.5 py-0.5 text-[11px] font-mono font-bold text-[#1F6BCB]">
                          {loc.zipCodes[0]}
                        </span>
                      </div>
                      <p className="mt-2.5 text-xs leading-relaxed text-slate-600">
                        {loc.uniqueRiskSummary}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs font-bold text-[#1F6BCB]">
                      <span>{loc.nearbyNeighborhoods.slice(0, 2).join(", ")}</span>
                      <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          ))}

          <EeatAuthorityBox />
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
