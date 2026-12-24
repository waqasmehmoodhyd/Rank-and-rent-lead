import React from "react";
import type { Metadata } from "next";
import { siteConfig } from "@/config/site.config";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: `Privacy Policy | ${siteConfig.brand.name}`,
  description: `Privacy Policy and consumer data protection practices for ${siteConfig.brand.name} in ${siteConfig.location.city}, ${siteConfig.location.state}.`,
};

export default function PrivacyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <SiteHeader />
      <main className="mx-auto max-w-3xl flex-1 px-4 py-12">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-2xs">
          <h1 className="text-2xl font-extrabold text-[#012348]">Privacy Policy</h1>
          <p className="mt-2 text-xs text-slate-400">Last Updated: December 2026</p>
          <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-600">
            <p>
              <strong>{siteConfig.brand.name}</strong> operates as a local matching platform connecting property owners in {siteConfig.location.city}, {siteConfig.location.stateFull} with independent, vetted water damage restoration contractors.
            </p>
            <h2 className="text-base font-bold text-[#012348]">Information We Collect</h2>
            <p>
              When you submit a service request form, we collect your name, phone number, ZIP code, service type, and optional property notes, along with timestamped consent records (IP address and browser metadata) for compliance verification.
            </p>
            <h2 className="text-base font-bold text-[#012348]">How We Use Your Information</h2>
            <p>
              Your inquiry is shared exclusively with a matched local restoration contractor serving your ZIP code so they can contact you directly regarding your estimate or inspection. We do not sell your personal data to unrelated third-party marketers.
            </p>
            <h2 className="text-base font-bold text-[#012348]">Opt-Out & Data Requests</h2>
            <p>
              You may opt out of SMS or follow-up communications at any time by replying STOP or emailing {siteConfig.brand.email}.
            </p>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
