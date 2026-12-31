import React from "react";
import Link from "next/link";
import {
  CheckCircle2,
  MapPin,
  ShieldCheck,
  FileCheck2,
  ArrowRight,
  Wrench,
  Send,
  UserCheck,
  ClipboardList,
  Clock,
  Award,
  ListOrdered,
} from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { blogPosts } from "@/config/blog.config";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { LeadCaptureForm } from "@/components/LeadCaptureForm";
import { FaqAccordion } from "@/components/FaqAccordion";
import { EeatAuthorityBox } from "@/components/EeatAuthorityBox";
import { BlogCardCover } from "@/components/BlogCardCover";
import { CostCalculator } from "@/components/CostCalculator";

const DIFFERENCE_CARDS = [
  {
    title: "24/7 RAPID RESPONSE",
    desc: "Water spreads every hour. Submit your request anytime—day, night, or weekend.",
    border: "border-[#FF6900]",
    iconBg: "bg-orange-50 text-[#FF6900]",
    Icon: Clock,
  },
  {
    title: "IICRC & EPA CERTIFIED",
    desc: "Matched local teams follow IICRC S500 drying standards and EPA-approved sanitization.",
    border: "border-[#FCB900]",
    iconBg: "bg-amber-50 text-amber-600",
    Icon: Award,
  },
  {
    title: "FREE INSPECTIONS",
    desc: "Zero-obligation moisture assessment and transparent restoration estimate.",
    border: "border-[#1F6BCB]",
    iconBg: "bg-[#E8F1FD] text-[#1F6BCB]",
    Icon: ShieldCheck,
  },
  {
    title: "DIRECT INSURANCE DOCS",
    desc: "Thermal moisture maps, photos, and Xactimate estimates built for your adjuster.",
    border: "border-[#012348]",
    iconBg: "bg-slate-100 text-[#012348]",
    Icon: FileCheck2,
  },
];

const INSURANCE_CARRIERS = [
  "State Farm",
  "Allstate",
  "USAA",
  "Farmers Insurance",
  "Liberty Mutual",
  "Progressive",
  "Travelers",
  "Nationwide",
];

const COST_TABLE_ROWS = [
  {
    category: "Category 1 (Clean Water)",
    examples: "Burst supply line, frozen pipe, water heater leak",
    range: "$1,200 – $2,800",
    timeline: "2 – 3 Days",
  },
  {
    category: "Category 2 (Gray Water)",
    examples: "Dishwasher leaking, washing machine overflow, sump backup",
    range: "$2,800 – $5,500",
    timeline: "3 – 4 Days",
  },
  {
    category: "Category 3 (Black Water)",
    examples: "Sewage backup, Boise River snowmelt / groundwater intrusion",
    range: "$4,500 – $9,500+",
    timeline: "4 – 6 Days",
  },
];

export default function HomePage() {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: siteConfig.brand.name,
    description: siteConfig.niche.emergencySubheadline,
    url: `https://${siteConfig.brand.domain}/`,
    email: "contact@dryboise.com",
    sameAs: [
      "https://about.me/dryboise",
      "https://www.crunchbase.com/organization/dryboise",
    ],
    knowsAbout: [
      "Water Damage Restoration",
      "Emergency Water Extraction",
      "IICRC S500 Structural Drying",
      "Mold Remediation and Prevention",
      "Xactimate Insurance Documentation",
    ],
    areaServed: [
      { "@type": "City", name: "Boise, ID" },
      { "@type": "City", name: "Meridian, ID" },
      { "@type": "City", name: "Eagle, ID" },
      { "@type": "City", name: "Nampa, ID" },
      { "@type": "City", name: "Caldwell, ID" },
      { "@type": "City", name: "Garden City, ID" },
      { "@type": "City", name: "Kuna, ID" },
      { "@type": "City", name: "Star, ID" },
      { "@type": "City", name: "Middleton, ID" },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: siteConfig.globalFaqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <SiteHeader />

      <main className="flex-1 pb-20 md:pb-0">
        {/* HERO SECTION */}
        <section className="bg-gradient-to-br from-[#012348] via-[#0a3566] to-[#1F6BCB] py-14 text-white md:py-20">
          <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold text-blue-100">
                <ShieldCheck className="h-4 w-4 text-[#FCB900]" />
                {siteConfig.brand.trustBadge}
              </div>

              <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">
                {siteConfig.niche.emergencyHeadline}
              </h1>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
                Looking for a trusted{" "}
                <strong className="text-white">water damage restoration company in Boise, ID</strong>?
                Submit your ZIP code and issue below to get matched with a vetted local{" "}
                <strong className="text-white">water mitigation</strong> specialist for fast water removal and flood damage repair.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-2xl bg-white/10 p-4">
                  <UserCheck className="h-5 w-5 text-[#FCB900]" />
                  <div className="mt-2 text-sm font-bold">Area-Matched Pro</div>
                  <div className="text-xs text-slate-300">Serving your exact ZIP</div>
                </div>
                <div className="rounded-2xl bg-white/10 p-4">
                  <FileCheck2 className="h-5 w-5 text-[#FCB900]" />
                  <div className="mt-2 text-sm font-bold">Insurance Ready</div>
                  <div className="text-xs text-slate-300">Xactimate claim docs</div>
                </div>
                <div className="rounded-2xl bg-white/10 p-4">
                  <Wrench className="h-5 w-5 text-[#FCB900]" />
                  <div className="mt-2 text-sm font-bold">No Middleman Fee</div>
                  <div className="text-xs text-slate-300">100% free estimate</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <LeadCaptureForm />
            </div>
          </div>
        </section>

        {/* QUICK ON-PAGE TABLE OF CONTENTS */}
        <section className="border-b border-slate-200 bg-slate-50/80 py-4">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-4 text-xs">
            <span className="inline-flex items-center gap-1.5 font-extrabold uppercase tracking-wider text-[#012348]">
              <ListOrdered className="h-4 w-4 text-[#FF6900]" />
              On This Page:
            </span>
            <a href="#how-it-works" className="rounded-full bg-white px-3 py-1 font-semibold text-[#1F6BCB] border border-slate-200 hover:border-[#1F6BCB]">
              4-Stage Mitigation Process
            </a>
            <a href="#services" className="rounded-full bg-white px-3 py-1 font-semibold text-[#1F6BCB] border border-slate-200 hover:border-[#1F6BCB]">
              Boise Water Removal Services
            </a>
            <a href="#cost-table" className="rounded-full bg-white px-3 py-1 font-semibold text-[#1F6BCB] border border-slate-200 hover:border-[#1F6BCB]">
              Boise Cost &amp; Timeline Table
            </a>
            <a href="#insurance" className="rounded-full bg-white px-3 py-1 font-semibold text-[#1F6BCB] border border-slate-200 hover:border-[#1F6BCB]">
              Insurance Rights
            </a>
            <a href="#areas" className="rounded-full bg-white px-3 py-1 font-semibold text-[#1F6BCB] border border-slate-200 hover:border-[#1F6BCB]">
              12 Treasure Valley Areas
            </a>
            <a href="#faq" className="rounded-full bg-white px-3 py-1 font-semibold text-[#1F6BCB] border border-slate-200 hover:border-[#1F6BCB]">
              Boise FAQs
            </a>
          </div>
        </section>

        {/* WHAT YOU CAN EXPECT */}
        <section className="mx-auto max-w-6xl px-4 py-14">
          <div className="text-center max-w-2xl mx-auto">
            <span className="inline-block rounded-full border border-slate-300 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#012348]">
              What You Can Expect
            </span>
            <h2 className="mt-3 text-2xl font-extrabold text-[#012348] sm:text-3xl">
              Why Boise Homeowners Choose {siteConfig.brand.name}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {DIFFERENCE_CARDS.map((card) => {
              const Icon = card.Icon;
              return (
                <div
                  key={card.title}
                  className={`rounded-2xl border-2 bg-white p-6 shadow-2xs transition hover:shadow-md ${card.border}`}
                >
                  <div
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-full ${card.iconBg}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-sm font-extrabold uppercase tracking-wide text-[#012348]">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                    {card.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* HOW IT WORKS + VISUAL DIAGRAM WITH SEO ALT */}
        <section id="how-it-works" className="bg-[#E8F1FD]/60 py-14">
          <div className="mx-auto max-w-6xl px-4">
            <div className="text-center max-w-2xl mx-auto">
              <span className="inline-block rounded-full border border-[#1F6BCB]/30 bg-white px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#1F6BCB]">
                Our Process
              </span>
              <h2 className="mt-3 text-2xl font-extrabold text-[#012348] sm:text-3xl">
                How Boise Water Damage Repair &amp; Local Matching Works
              </h2>
            </div>

            <div className="mt-8 overflow-hidden rounded-3xl border border-slate-200 bg-white p-3 shadow-xs">
              <img
                src="/images/boise-water-mitigation.svg"
                alt="4-stage water damage restoration and water mitigation process in Boise, ID following IICRC S500 standards"
                width={800}
                height={420}
                className="h-auto w-full rounded-2xl object-cover"
              />
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              <div className="rounded-3xl bg-white p-6 text-center shadow-2xs">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#E8F1FD] text-[#1F6BCB]">
                  <ClipboardList className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-base font-bold text-[#012348]">1. Submit Your Query</h3>
                <p className="mt-2 text-sm text-slate-600">
                  Enter your name, phone, ZIP code, and water damage issue in under 30 seconds.
                </p>
              </div>
              <div className="rounded-3xl bg-white p-6 text-center shadow-2xs">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-orange-50 text-[#FF6900]">
                  <Send className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-base font-bold text-[#012348]">2. Instant Area Routing</h3>
                <p className="mt-2 text-sm text-slate-600">
                  Your inquiry is routed directly to an active, vetted contractor serving your ZIP code.
                </p>
              </div>
              <div className="rounded-3xl bg-white p-6 text-center shadow-2xs">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                  <UserCheck className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-base font-bold text-[#012348]">3. Direct Specialist Contact</h3>
                <p className="mt-2 text-sm text-slate-600">
                  The local contractor contacts you directly to inspect, extract water, and document your claim.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES GRID */}
        <section id="services" className="mx-auto max-w-6xl px-4 py-14">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full border border-slate-300 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#1F6BCB]">
              Water Removal &amp; Mitigation Services
            </span>
            <h2 className="mt-3 text-2xl font-extrabold text-[#012348] sm:text-3xl">
              {siteConfig.niche.primaryService} in {siteConfig.location.city}, {siteConfig.location.state}
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Explore our specialized water removal, burst pipe cleanup, basement drying, and mold remediation services across Boise and Meridian.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {siteConfig.services.map((service) => (
              <div
                key={service.slug}
                className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-7 shadow-2xs transition hover:border-[#1F6BCB]/40 hover:shadow-md"
              >
                <div>
                  <span className="inline-block rounded-full bg-[#E8F1FD] px-3 py-1 text-xs font-bold text-[#1F6BCB]">
                    {service.urgencyBadge}
                  </span>
                  <h3 className="mt-4 text-xl font-extrabold text-[#012348]">{service.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{service.shortDesc}</p>
                  <ul className="mt-4 space-y-2">
                    {service.checklist.slice(0, 3).map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs text-slate-700">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-slate-100 pt-4">
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-[#1F6BCB] hover:text-[#FF6900]"
                  >
                    View {service.title} Details
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* INTERACTIVE BOISE COST CALCULATOR + TABLE */}
        <section id="cost-table" className="mx-auto max-w-6xl px-4 pb-14 space-y-8">
          <CostCalculator />

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-2xs sm:p-8">
            <h2 className="text-xl font-extrabold text-[#012348] sm:text-2xl">
              Boise Water Damage Repair Cost &amp; Drying Timeline Guide
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Estimated mitigation ranges for Boise, Meridian, and Treasure Valley properties. See our{" "}
              <Link href="/blog/water-damage-restoration-cost-boise-id" className="font-bold text-[#1F6BCB] underline">
                full 2026 Boise Cost Breakdown
              </Link>{" "}
              for insurance deductible details.
            </p>
            <div className="mt-5 overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs sm:text-sm">
                <thead>
                  <tr className="bg-[#012348] text-white">
                    <th className="rounded-tl-xl px-4 py-3 font-bold">Water Category</th>
                    <th className="px-4 py-3 font-bold">Common Boise Causes</th>
                    <th className="px-4 py-3 font-bold">Est. Cost Range</th>
                    <th className="rounded-tr-xl px-4 py-3 font-bold">Drying Time</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {COST_TABLE_ROWS.map((row) => (
                    <tr key={row.category} className="hover:bg-slate-50">
                      <td className="px-4 py-3.5 font-bold text-[#012348]">{row.category}</td>
                      <td className="px-4 py-3.5 text-slate-600">{row.examples}</td>
                      <td className="px-4 py-3.5 font-bold text-emerald-700">{row.range}</td>
                      <td className="px-4 py-3.5 text-slate-700">{row.timeline}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* INSURANCE ADVOCACY STRIP */}
        <section id="insurance" className="border-y border-slate-200 bg-[#E8F1FD]/50 py-14">
          <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-4 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="inline-block rounded-full bg-[#012348] px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#FCB900]">
                Insurance Claim Advocacy
              </span>
              <h2 className="mt-3 text-2xl font-extrabold text-[#012348] sm:text-3xl">
                We Work For You, Not Your Insurance Carrier
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Most sudden pipe bursts, water heater leaks, and storm intrusions are covered by homeowners insurance.{" "}
                <strong>You have the legal right to choose your own independent contractor</strong>—and matched{" "}
                {siteConfig.location.city} specialists provide thermal photos, daily drying logs, and Xactimate estimates directly to your adjuster.
              </p>
              <Link
                href="/#quote-form"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#1F6BCB] px-5 py-2.5 text-xs font-bold uppercase tracking-wide text-white hover:bg-[#1959aa]"
              >
                Check Coverage &amp; Request Inspection
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Direct Documentation Prepared For All Major Carriers
                </div>
                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {INSURANCE_CARRIERS.map((carrier) => (
                    <div
                      key={carrier}
                      className="flex items-center justify-center rounded-xl border border-slate-100 bg-slate-50 px-3 py-3.5 text-center text-xs font-extrabold text-[#012348]"
                    >
                      {carrier}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* LOCAL NEIGHBORHOODS */}
        <section id="areas" className="bg-white py-14">
          <div className="mx-auto max-w-6xl px-4">
            <div className="max-w-2xl">
              <span className="inline-block rounded-full border border-slate-300 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#1F6BCB]">
                Local Coverage
              </span>
              <h2 className="mt-3 text-2xl font-extrabold text-[#012348] sm:text-3xl">
                Serving {siteConfig.location.city}, Meridian &amp; Treasure Valley
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Select your neighborhood or suburb to view local response details, ZIP codes, and area FAQs.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {siteConfig.location.neighborhoods.map((area) => (
                <Link
                  key={area.slug}
                  href={`/water-damage-restoration/${area.slug}/`}
                  className="group rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-[#1F6BCB] hover:shadow-md"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 font-bold text-[#012348] group-hover:text-[#1F6BCB]">
                      <MapPin className="h-4 w-4 text-[#FF6900]" />
                      {area.name}, {siteConfig.location.state}
                    </div>
                    <span className="rounded-full bg-[#E8F1FD] px-2.5 py-0.5 text-xs font-mono font-semibold text-[#1F6BCB]">
                      {area.zipCodes[0]}
                    </span>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-slate-600">
                    {area.localNote}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* FEATURED BOISE GUIDES */}
        <section className="border-t border-slate-200 bg-white py-14">
          <div className="mx-auto max-w-6xl px-4">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="inline-block rounded-full border border-slate-300 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#1F6BCB]">
                  Homeowner Guides
                </span>
                <h2 className="mt-3 text-2xl font-extrabold text-[#012348] sm:text-3xl">
                  Boise Water Damage &amp; Insurance Resources
                </h2>
              </div>
              <Link
                href="/blog"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#1F6BCB] px-4 py-2 text-xs font-bold text-[#1F6BCB] hover:bg-[#1F6BCB] hover:text-white"
              >
                View All {blogPosts.length} Guides
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {blogPosts.slice(0, 3).map((post, idx) => (
                <article
                  key={post.slug}
                  className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition hover:shadow-md"
                >
                  <div>
                    <Link href={`/blog/${post.slug}`} className="block">
                      <BlogCardCover
                        index={idx}
                        category={idx === 0 ? "BOISE COST GUIDE" : idx === 1 ? "INSURANCE CLAIMS" : "MOLD PREVENTION"}
                        highlightTitle={idx === 0 ? "2026 Price Guide" : idx === 1 ? "Claim Protection" : "24–48 Hr Window"}
                        subtitle={post.targetKeyword}
                        checklist={
                          idx === 0
                            ? ["Category 1–3 Rates", "Insurance Deductible", "Xactimate Logs"]
                            : idx === 1
                            ? ["Sudden vs. Gradual", "Photo Evidence", "Choose Your Own Pro"]
                            : ["HEPA Air Scrubbing", "Thermal Moisture Check", "LGR Dehumidifiers"]
                        }
                        badgeText="BOISE LOCAL GUIDE"
                      />
                    </Link>
                    <div className="p-5">
                      <div className="text-[11px] font-extrabold uppercase tracking-wider text-rose-600">
                        {idx === 0 ? "BOISE COST GUIDE" : idx === 1 ? "INSURANCE CLAIMS" : "MOLD PREVENTION"}
                      </div>
                      <h3 className="mt-1.5 text-base font-extrabold text-[#012348] group-hover:text-[#1F6BCB]">
                        <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-slate-600 line-clamp-2">
                        {post.excerpt}
                      </p>
                    </div>
                  </div>
                  <div className="border-t border-slate-100 px-5 py-3">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#1F6BCB] hover:text-[#FF6900]"
                    >
                      Read Guide <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* INTERACTIVE FAQ + E-E-A-T AUTHORITY */}
        <section id="faq" className="bg-slate-50 py-14">
          <div className="mx-auto max-w-4xl px-4 space-y-10">
            <div>
              <div className="text-center">
                <span className="inline-block rounded-full border border-slate-300 bg-white px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#012348]">
                  Need More Information?
                </span>
                <h2 className="mt-3 text-2xl font-extrabold text-[#012348] sm:text-3xl">
                  {siteConfig.location.city} Water Damage Restoration FAQs
                </h2>
              </div>

              <div className="mt-8">
                <FaqAccordion faqs={siteConfig.globalFaqs} />
              </div>
            </div>

            <EeatAuthorityBox />
          </div>
        </section>
      </main>

      {/* MOBILE STICKY QUOTE BAR */}
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white/95 p-3 backdrop-blur md:hidden">
        <Link
          href="/#quote-form"
          className="flex w-full items-center justify-center gap-2 rounded-full bg-[#FF6900] px-5 py-3 text-sm font-bold text-white shadow-sm"
        >
          <span>Request Free Local Inspection</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <SiteFooter />
    </div>
  );
}
