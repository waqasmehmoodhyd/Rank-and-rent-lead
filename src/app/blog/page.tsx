import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, BookOpen } from "lucide-react";
import { blogPosts } from "@/config/blog.config";
import { siteConfig } from "@/config/site.config";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { BlogCardCover } from "@/components/BlogCardCover";

export const metadata: Metadata = {
  title: `${siteConfig.location.city} ${siteConfig.niche.primaryService} Guides & Cost Tips | ${siteConfig.brand.name}`,
  description: `Local cost breakdowns, insurance claim checklists, and emergency prevention guides for ${siteConfig.location.city}, ${siteConfig.location.state} homeowners.`,
};

function getPostMeta(slug: string, title: string) {
  if (slug.includes("cost")) {
    return {
      category: "BOISE COST GUIDE",
      highlight: "2026 Price Breakdown",
      checklist: ["Category 1–3 Rates", "Insurance Deductible", "Xactimate Logs"],
      badge: "VERIFIED PRICING",
    };
  }
  if (slug.includes("insurance") || slug.includes("choosing")) {
    return {
      category: "INSURANCE & RIGHTS",
      highlight: "Claim Protection",
      checklist: ["Sudden vs. Gradual", "Photo Evidence", "Choose Your Own Pro"],
      badge: "IDAHO CLAIMS",
    };
  }
  if (slug.includes("mold")) {
    return {
      category: "MOLD PREVENTION",
      highlight: "24–48 Hr Mold Window",
      checklist: ["HEPA Air Scrubbing", "Thermal Moisture Check", "LGR Dehumidifiers"],
      badge: "EPA ALIGNED",
    };
  }
  return {
    category: "EMERGENCY REPAIR",
    highlight: title.split(" ").slice(0, 3).join(" "),
    checklist: ["Shut Off Main Valve", "Thermal Leak Trace", "Structural Drying"],
    badge: "BOISE LOCAL GUIDE",
  };
}

export default function BlogIndexPage() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50/70">
      <SiteHeader />

      <main className="flex-1 py-12">
        <div className="mx-auto max-w-6xl px-4">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F1FD] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#1F6BCB]">
              <BookOpen className="h-3.5 w-3.5" />
              Local Homeowner Resource Center
            </span>
            <h1 className="mt-3 text-3xl font-extrabold text-[#012348] sm:text-4xl">
              {siteConfig.location.city} Water Damage &amp; Insurance Guides
            </h1>
            <p className="mt-3 text-sm text-slate-600">
              Practical cost guides, Idaho insurance claim checklists, and rapid-response steps for Treasure Valley homeowners.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-3">
            {blogPosts.map((post, idx) => {
              const meta = getPostMeta(post.slug, post.title);
              return (
                <article
                  key={post.slug}
                  className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition hover:-translate-y-0.5 hover:shadow-lg"
                >
                  <div>
                    <Link href={`/blog/${post.slug}`} className="block">
                      <BlogCardCover
                        index={idx}
                        category={meta.category}
                        highlightTitle={meta.highlight}
                        subtitle={post.targetKeyword}
                        checklist={meta.checklist}
                        badgeText={meta.badge}
                      />
                    </Link>

                    <div className="p-6 pb-4">
                      <div className="text-[11px] font-extrabold uppercase tracking-wider text-rose-600">
                        {meta.category}
                      </div>
                      <h2 className="mt-1.5 text-lg font-extrabold leading-snug text-[#012348] group-hover:text-[#1F6BCB]">
                        <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                      </h2>
                      <p className="mt-2.5 text-xs leading-relaxed text-slate-600 line-clamp-3">
                        {post.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-slate-100 px-6 py-4">
                    <span className="text-[11px] font-medium text-slate-400">
                      {post.readTime}
                    </span>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1F6BCB] hover:text-[#FF6900]"
                    >
                      Read Full Guide
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
