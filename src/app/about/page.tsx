import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ShieldCheck, CheckCircle2, ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { EeatAuthorityBox } from "@/components/EeatAuthorityBox";

export const metadata: Metadata = {
  title: `About ${siteConfig.brand.name} | Boise Water Damage Matching`,
  description: `Learn how ${siteConfig.brand.name} vets local Boise & Treasure Valley water damage restoration contractors for IICRC S500 compliance and insurance claim support.`,
  alternates: {
    canonical: `https://${siteConfig.brand.domain}/about/`,
  },
};

export default function AboutPage() {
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
        name: "About",
        item: `https://${siteConfig.brand.domain}/about/`,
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

      <main className="mx-auto max-w-4xl flex-1 px-4 py-12 space-y-8">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-2xs">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F1FD] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#1F6BCB]">
            <ShieldCheck className="h-4 w-4 text-[#FF6900]" />
            About {siteConfig.brand.name}
          </span>
          <h1 className="mt-3 text-3xl font-extrabold text-[#012348]">
            Transparent Local Water Damage Matching in Boise, ID
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-slate-600">
            <strong>{siteConfig.brand.name}</strong> ({siteConfig.brand.domain}) is an independent local referral and matching platform serving homeowners and commercial property owners across Boise, Meridian, Eagle, Nampa, Caldwell, and the greater Treasure Valley.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            Unlike national aggregator marketplaces that blast your phone number to 5 competing companies at once, we route each verified inquiry to a single vetted local restoration specialist covering your exact ZIP code.
          </p>

          <h2 className="mt-8 text-lg font-extrabold text-[#012348]">
            How We Vet Local Restoration Partners
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              <span><strong>IICRC S500 Alignment:</strong> Partners use commercial LGR dehumidifiers, thermal imaging cameras, and documented moisture targets.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              <span><strong>Idaho Licensing &amp; Insurance:</strong> Active Idaho contractor registration (DOPL) and general liability coverage.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              <span><strong>Direct Insurance Documentation:</strong> Transparent Xactimate line-item estimates prepared for your homeowners insurance adjuster.</span>
            </li>
          </ul>

          <div className="mt-8 rounded-2xl border border-amber-200 bg-amber-50/60 p-4 text-xs leading-relaxed text-slate-700">
            <strong>Disclosure:</strong> {siteConfig.brand.name} is a free homeowner matching service, not a direct contracting firm. All mitigation work, drying warranties, and insurance billing agreements are performed directly by the independent local contractor assigned to your ZIP code.
          </div>

          <div className="mt-6">
            <Link
              href="/#quote-form"
              className="inline-flex items-center gap-2 rounded-full bg-[#FF6900] px-6 py-3 text-xs font-bold uppercase tracking-wide text-white hover:bg-[#e55e00]"
            >
              Request Free Local Inspection
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <EeatAuthorityBox />
      </main>

      <SiteFooter />
    </div>
  );
}
