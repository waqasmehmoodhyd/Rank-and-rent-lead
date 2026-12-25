import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import {
  MapPin,
  CheckCircle2,
  BookOpen,
  ShieldCheck,
  Clock,
  Building2,
} from "lucide-react";
import { locationsData, SERVICE_SLUG } from "@/config/locations-data";
import { siteConfig } from "@/config/site.config";
import { blogPosts } from "@/config/blog.config";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { LeadCaptureForm } from "@/components/LeadCaptureForm";
import { FaqAccordion } from "@/components/FaqAccordion";
import { EeatAuthorityBox } from "@/components/EeatAuthorityBox";

export function generateStaticParams() {
  return locationsData.map((loc) => ({ location: loc.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ location: string }>;
}): Promise<Metadata> {
  const { location } = await params;
  const loc = locationsData.find((l) => l.slug === location);
  if (!loc) return {};

  const canonicalUrl = `https://${siteConfig.brand.domain}/${SERVICE_SLUG}/${loc.slug}/`;

  return {
    title: loc.metaTitle,
    description: loc.metaDescription,
    keywords: [
      loc.focusKeyword,
      `water damage restoration ${loc.city.toLowerCase()}`,
      `water mitigation ${loc.city.toLowerCase()}`,
      ...loc.zipCodes.map((z) => `water damage ${z}`),
    ],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: loc.metaTitle,
      description: loc.metaDescription,
      url: canonicalUrl,
      type: "website",
      images: [
        {
          url: `https://${siteConfig.brand.domain}/images/boise-water-mitigation.svg`,
          width: 800,
          height: 420,
          alt: `4-stage water damage restoration and structural drying process in ${loc.city}, ${loc.state}`,
        },
      ],
    },
  };
}

export default async function LocationServicePage({
  params,
}: {
  params: Promise<{ location: string }>;
}) {
  const { location } = await params;
  const loc = locationsData.find((l) => l.slug === location);
  if (!loc) notFound();

  const siblingCities = locationsData.filter(
    (l) => l.region === loc.region && l.slug !== loc.slug
  );
  const canonicalUrl = `https://${siteConfig.brand.domain}/${SERVICE_SLUG}/${loc.slug}/`;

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
      {
        "@type": "ListItem",
        position: 3,
        name: `${loc.city}, ${loc.state}`,
        item: canonicalUrl,
      },
    ],
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Water Damage Restoration in ${loc.city}, ${loc.state}`,
    description: loc.metaDescription,
    url: canonicalUrl,
    provider: {
      "@type": "LocalBusiness",
      name: siteConfig.brand.name,
      url: `https://${siteConfig.brand.domain}/`,
    },
    areaServed: {
      "@type": "City",
      name: `${loc.city}, ${loc.state}`,
      containedInPlace: {
        "@type": "AdministrativeArea",
        name: `${loc.region}, ${siteConfig.location.stateFull}`,
      },
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: loc.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50/50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <SiteHeader />

      <main className="flex-1 py-10">
        <div className="mx-auto max-w-6xl px-4">
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <Link href="/" className="font-semibold text-[#1F6BCB] hover:underline">
              Home
            </Link>
            <span>/</span>
            <Link href="/locations/" className="font-semibold text-[#1F6BCB] hover:underline">
              Locations
            </Link>
            <span>/</span>
            <span className="font-bold text-[#012348]">
              {loc.city}, {loc.state} ({loc.region})
            </span>
          </nav>

          <div className="mt-6 grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-8">
              {/* Strictly ONE H1 */}
              <div>
                <div className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F1FD] px-3 py-1 text-xs font-bold text-[#1F6BCB]">
                  <MapPin className="h-3.5 w-3.5 text-[#FF6900]" />
                  {loc.region} • ZIPs: {loc.zipCodes.join(", ")}
                </div>

                <h1 className="mt-3 text-3xl font-extrabold text-[#012348] sm:text-4xl">
                  Water Damage Restoration in {loc.city}, {loc.state}
                </h1>

                <p className="mt-4 text-base leading-relaxed text-slate-700">
                  {loc.uniqueRiskSummary} Through <strong>{siteConfig.brand.name}</strong>, homeowners and property managers in{" "}
                  <strong>{loc.city}</strong> ({loc.zipCodes.join(", ")}) are matched directly with vetted local specialists for{" "}
                  <strong>{loc.focusKeyword}</strong>, structural drying, and direct insurance claim documentation.
                </p>
              </div>

              {/* Location-specific Image + Alt */}
              <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-3 shadow-2xs">
                <img
                  src="/images/boise-water-mitigation.svg"
                  alt={`4-stage water damage restoration and water mitigation workflow in ${loc.city}, ${loc.state} (${loc.region})`}
                  width={800}
                  height={420}
                  className="h-auto w-full rounded-2xl object-cover"
                />
              </div>

              {/* Clean HTML Table: Local Coverage, Schedule, Pricing & Regulations */}
              <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-2xs">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1F6BCB]">
                  <Clock className="h-4 w-4 text-[#FF6900]" />
                  Local Service Specifications
                </div>
                <h2 className="mt-1.5 text-xl font-extrabold text-[#012348]">
                  {loc.city}, {loc.state} Coverage, Pricing &amp; Licensing Table
                </h2>

                <div className="mt-4 overflow-x-auto">
                  <table className="w-full border-collapse text-left text-xs sm:text-sm">
                    <thead>
                      <tr className="bg-[#012348] text-white">
                        <th className="rounded-tl-xl px-4 py-2.5 font-bold">Parameter</th>
                        <th className="rounded-tr-xl px-4 py-2.5 font-bold">{loc.city} Details</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      <tr>
                        <td className="px-4 py-3 font-bold text-[#012348]">Region &amp; ZIP Codes</td>
                        <td className="px-4 py-3 text-slate-700">{loc.region} — {loc.zipCodes.join(", ")}</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-bold text-[#012348]">Local Timezone &amp; Hours</td>
                        <td className="px-4 py-3 text-slate-700">{loc.timezone} • {loc.workingHours}</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-bold text-[#012348]">Neighborhoods Served</td>
                        <td className="px-4 py-3 text-slate-700">{loc.nearbyNeighborhoods.join(", ")}</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-bold text-[#012348]">Local Cost Range</td>
                        <td className="px-4 py-3 text-emerald-700 font-semibold">{loc.localPricingNote}</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-bold text-[#012348]">Standards &amp; Regulations</td>
                        <td className="px-4 py-3 text-slate-700">{loc.localRegulationNote}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </section>

              {/* Core Services Internal Links */}
              <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-2xs">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700">
                  <ShieldCheck className="h-4 w-4" />
                  Specialized Mitigation
                </div>
                <h2 className="mt-1.5 text-xl font-extrabold text-[#012348]">
                  Services Available in {loc.city}, {loc.state}
                </h2>
                <ul className="mt-4 space-y-3">
                  {siteConfig.services.map((s) => (
                    <li key={s.slug} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                      <div>
                        <h3 className="text-sm font-bold text-[#012348]">
                          <Link href={`/services/${s.slug}/`} className="text-[#1F6BCB] hover:underline">
                            {s.title} in {loc.city}
                          </Link>
                        </h3>
                        <p className="text-xs text-slate-600">{s.shortDesc}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Hyper-Local Treasure Valley Homeowner Solutions (Reddit / Forum Insights) */}
              <section className="rounded-3xl border border-amber-200 bg-amber-50/40 p-6">
                <h2 className="text-xl font-extrabold text-[#012348]">
                  Common {loc.city} Water &amp; Moisture Challenges (Local Homeowner Guide)
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  Generic national checklists miss how Treasure Valley infrastructure and climate affect {loc.city} homes. Matched local specialists address these specific {loc.region} issues:
                </p>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-amber-100 bg-white p-4">
                    <h3 className="text-xs font-extrabold text-[#012348]">
                      April–October Canal &amp; Irrigation Water Table
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      When Treasure Valley canals (Ridenbaugh, New York Canal &amp; laterals) run spring through fall, groundwater rises and pushes water on top of standard 6-mil crawlspace plastic—requiring proper sump drainage and LGR drying.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-amber-100 bg-white p-4">
                    <h3 className="text-xs font-extrabold text-[#012348]">
                      Sprinkler Blowout &amp; Hard-Water Valve Issues
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      Missed October/November sprinkler blowouts crack backflow manifolds near foundations, and Idaho&apos;s hard water can seize main shutoff valves during winter freeze bursts.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-amber-100 bg-white p-4 sm:col-span-2">
                    <h3 className="text-xs font-extrabold text-[#012348]">
                      Non-Invasive Thermal Proof Before Any Drywall Tear-Out
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      Homeowners worry about aggressive tear-outs or adjusters denying &ldquo;slow leak&rdquo; claims. Vetted {loc.city} specialists document exact thermal moisture readings and photos upfront before recommending demolition.
                    </p>
                  </div>
                </div>
              </section>

              {/* Location-Specific FAQs */}
              <section>
                <h2 className="mb-3 text-xl font-extrabold text-[#012348]">
                  {loc.city}, {loc.state} Water Damage FAQs
                </h2>
                <FaqAccordion faqs={loc.faqs} />
              </section>

              {/* Sibling Cities in Same County + Blog + Pricing Link */}
              <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                  <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1F6BCB]">
                    <Building2 className="h-4 w-4" />
                    Other {loc.region} Cities
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {siblingCities.map((sib) => (
                      <Link
                        key={sib.slug}
                        href={`/${SERVICE_SLUG}/${sib.slug}/`}
                        className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-[#012348] hover:border-[#1F6BCB] hover:text-[#1F6BCB]"
                      >
                        {sib.city}, {sib.state}
                      </Link>
                    ))}
                    <Link
                      href="/locations/"
                      className="rounded-full bg-[#E8F1FD] px-3 py-1 text-xs font-bold text-[#1F6BCB] hover:underline"
                    >
                      All Locations →
                    </Link>
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                  <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1F6BCB]">
                    <BookOpen className="h-4 w-4" />
                    Pricing &amp; Insurance Guides
                  </div>
                  <ul className="mt-3 space-y-2 text-xs">
                    <li>
                      <Link href="/#cost-table" className="font-bold text-[#FF6900] hover:underline">
                        View Full Boise Cost &amp; Timeline Table →
                      </Link>
                    </li>
                    {blogPosts.slice(0, 3).map((p) => (
                      <li key={p.slug}>
                        <Link
                          href={`/blog/${p.slug}/`}
                          className="font-semibold text-[#012348] hover:text-[#1F6BCB] hover:underline"
                        >
                          {p.title} →
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>

              {/* E-E-A-T + Outbound Authority Links */}
              <EeatAuthorityBox />
            </div>

            <div className="lg:col-span-5 lg:sticky lg:top-24">
              <LeadCaptureForm />
            </div>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
