import React from "react";
import type { Metadata } from "next";
import { siteConfig } from "@/config/site.config";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: `Terms of Service | ${siteConfig.brand.name}`,
  description: `Terms of Service for ${siteConfig.brand.name} local matching platform.`,
};

export default function TermsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <SiteHeader />
      <main className="mx-auto max-w-3xl flex-1 px-4 py-12">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-2xs">
          <h1 className="text-2xl font-extrabold text-[#012348]">Terms of Service</h1>
          <p className="mt-2 text-xs text-slate-400">Last Updated: December 2026</p>
          <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-600">
            <p>
              By using <strong>{siteConfig.brand.name}</strong> ({siteConfig.brand.domain}), you acknowledge that we provide a free referral and matching service connecting homeowners with independent local restoration contractors in {siteConfig.location.city}, {siteConfig.location.state}.
            </p>
            <h2 className="text-base font-bold text-[#012348]">No Direct Contracting</h2>
            <p>
              All inspections, water extraction, structural drying, and insurance billing agreements are entered directly between you and the independent local contractor assigned to your request.
            </p>
            <h2 className="text-base font-bold text-[#012348]">Estimates & Coverage</h2>
            <p>
              Cost ranges published on this website are informational estimates only. Final pricing and insurance coverage depend on your specific property loss and policy terms.
            </p>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
