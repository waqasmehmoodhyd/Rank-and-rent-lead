import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { CheckCircle2, ArrowLeft, ShieldCheck, MapPin, BookOpen } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { blogPosts } from "@/config/blog.config";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { LeadCaptureForm } from "@/components/LeadCaptureForm";
import { FaqAccordion } from "@/components/FaqAccordion";
import { EeatAuthorityBox } from "@/components/EeatAuthorityBox";

export function generateStaticParams() {
  return siteConfig.services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = siteConfig.services.find((s) => s.slug === slug);
  if (!service) return {};
  return {
    title: `${service.title} in ${siteConfig.location.city}, ${siteConfig.location.state} | ${siteConfig.brand.name}`,
    description: `${service.shortDesc} Vetted local specialists serving ${siteConfig.location.city} and the Treasure Valley with free inspections and insurance documentation.`,
    alternates: {
      canonical: `https://${siteConfig.brand.domain}/services/${service.slug}/`,
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = siteConfig.services.find((s) => s.slug === slug);
  if (!service) notFound();

  const defaultServiceFaqs = [
    {
      q: `How much does ${service.title.toLowerCase()} cost in ${siteConfig.location.city}, ${siteConfig.location.state}?`,
      a: `Costs depend on affected square footage, water category, and drying duration. Minor residential losses typically range from $1,200 to $2,800, while larger multi-room events range from $3,500 to $9,500+. Most sudden losses are covered by homeowners insurance minus your deductible.`,
    },
    {
      q: `Can I handle ${service.title.toLowerCase()} myself without professional equipment?`,
      a: `Household fans and shop vacs cannot extract moisture trapped behind drywall, under hardwood, or inside subflooring. Professional thermal meters and LGR dehumidifiers prevent secondary structural damage and mold growth.`,
    },
    {
      q: `Do matched ${siteConfig.location.city} specialists bill homeowners insurance directly?`,
      a: `Yes. Vetted Treasure Valley contractors prepare moisture logs, thermal imaging photos, and Xactimate estimates directly for your insurance adjuster.`,
    },
    {
      q: `How do I get matched with a local ${service.title.toLowerCase()} specialist?`,
      a: `Simply enter your name, phone, and ${siteConfig.location.city} ZIP code in the form on this page. A vetted contractor serving your neighborhood will contact you directly.`,
    },
  ];

  const mergedFaqs = [...service.faq, ...defaultServiceFaqs].slice(0, 6);

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${service.title} in ${siteConfig.location.city}, ${siteConfig.location.state}`,
    description: service.longDesc,
    provider: {
      "@type": "LocalBusiness",
      name: siteConfig.brand.name,
    },
    areaServed: `${siteConfig.location.city}, ${siteConfig.location.state}`,
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: mergedFaqs.map((f) => ({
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <SiteHeader />

      <main className="flex-1 py-10">
        <div className="mx-auto max-w-6xl px-4">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1F6BCB] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to {siteConfig.location.city} {siteConfig.niche.primaryService}
          </Link>

          <div className="mt-6 grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-8">
              <div>
                <span className="inline-block rounded-full bg-[#E8F1FD] px-3 py-1 text-xs font-bold text-[#1F6BCB]">
                  {service.urgencyBadge} • Local Specialist Matching
                </span>
                <h1 className="mt-3 text-3xl font-extrabold text-[#012348] sm:text-4xl">
                  {service.title} in {siteConfig.location.city}, {siteConfig.location.state}
                </h1>
                <p className="mt-4 text-base leading-relaxed text-slate-700">
                  {service.longDesc}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  Whether you are dealing with an urgent leak in downtown {siteConfig.location.city}, a burst winter pipe in Meridian, or crawlspace dampness in Eagle or Nampa, {siteConfig.brand.name} connects you directly with a vetted specialist equipped for rapid, insurance-compliant mitigation.
                </p>
              </div>

              <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-2xs">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700">
                  <ShieldCheck className="h-4 w-4" />
                  IICRC-Aligned Scope of Work
                </div>
                <h2 className="mt-1.5 text-lg font-bold text-[#012348]">
                  What Matched {siteConfig.location.city} Specialists Cover
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {service.checklist.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-3xl border border-amber-200 bg-amber-50/40 p-6">
                <h2 className="text-lg font-extrabold text-[#012348]">
                  Homeowner Protection: No Unnecessary Tear-Out
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  In Treasure Valley communities—where April–October canal groundwater, sprinkler blowout cracks, and winter freeze bursts are common—matched specialists take non-invasive thermal moisture readings and clear photo documentation before removing any drywall or flooring, protecting both your home and your Idaho insurance claim.
                </p>
              </div>

              <div>
                <h2 className="mb-3 text-xl font-extrabold text-[#012348]">
                  {service.title} FAQs ({siteConfig.location.city}, {siteConfig.location.state})
                </h2>
                <FaqAccordion faqs={mergedFaqs} />
              </div>

              <EeatAuthorityBox />

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                  <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1F6BCB]">
                    <MapPin className="h-4 w-4" />
                    Service Areas Covered
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {siteConfig.location.neighborhoods.slice(0, 8).map((area) => (
                      <Link
                        key={area.slug}
                        href={`/areas/${area.slug}`}
                        className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-[#012348] hover:border-[#1F6BCB] hover:text-[#1F6BCB]"
                      >
                        {area.name}
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                  <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1F6BCB]">
                    <BookOpen className="h-4 w-4" />
                    Related {siteConfig.location.city} Guides
                  </div>
                  <ul className="mt-3 space-y-2 text-xs">
                    {blogPosts.map((p) => (
                      <li key={p.slug}>
                        <Link
                          href={`/blog/${p.slug}`}
                          className="font-semibold text-[#012348] hover:text-[#FF6900] hover:underline"
                        >
                          {p.title} →
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 lg:sticky lg:top-24">
              <LeadCaptureForm defaultService={service.title} />
            </div>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
