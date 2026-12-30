import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { blogPosts } from "@/config/blog.config";
import { siteConfig } from "@/config/site.config";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { LeadCaptureForm } from "@/components/LeadCaptureForm";
import { EeatAuthorityBox } from "@/components/EeatAuthorityBox";
import { FaqAccordion } from "@/components/FaqAccordion";

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: `${post.title} | ${siteConfig.brand.name}`,
    description: post.excerpt,
    alternates: {
      canonical: `https://${siteConfig.brand.domain}/blog/${post.slug}/`,
    },
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  const relatedService = siteConfig.services.find(
    (s) => s.slug === post.relatedServiceSlug
  );

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    author: {
      "@type": "Organization",
      name: siteConfig.brand.name,
    },
  };

  const faqSchema =
    post.faqs && post.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: post.faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: {
              "@type": "Answer",
              text: f.a,
            },
          })),
        }
      : null;

  return (
    <div className="flex min-h-screen flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      <SiteHeader />

      <main className="flex-1 bg-slate-50 py-10">
        <div className="mx-auto max-w-6xl px-4">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All {siteConfig.location.city} Guides
          </Link>

          <div className="mt-6 grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <article className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-7 shadow-xs">
              <div className="text-xs font-semibold text-slate-400">
                {post.publishedAt} • {post.readTime}
              </div>
              <h1 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                {post.title}
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {post.excerpt}
              </p>

              <div className="mt-6 space-y-6 border-t border-slate-100 pt-6">
                {post.faqs && post.faqs.length > 0 && (
                  <div className="rounded-2xl border border-amber-200 bg-amber-50/40 p-5">
                    <div className="mb-3 text-xs font-extrabold uppercase tracking-wider text-[#012348]">
                      Quick Answers (FAQ)
                    </div>
                    <FaqAccordion faqs={post.faqs} />
                  </div>
                )}

                <div className="rounded-2xl bg-slate-50 p-4">
                  <div className="text-xs font-extrabold uppercase tracking-wider text-[#012348]">
                    Table of Contents
                  </div>
                  <ul className="mt-2 space-y-1 text-xs">
                    {post.sections.map((sec, idx) => (
                      <li key={sec.heading}>
                        <a href={`#sec-${idx}`} className="font-semibold text-[#1F6BCB] hover:underline">
                          {idx + 1}. {sec.heading}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                {post.sections.map((sec, idx) => (
                  <section id={`sec-${idx}`} key={sec.heading}>
                    <h2 className="text-lg font-bold text-[#012348]">{sec.heading}</h2>
                    <p className="mt-2 text-sm leading-relaxed text-slate-700">{sec.body}</p>
                  </section>
                ))}
              </div>

              <div className="mt-8">
                <EeatAuthorityBox />
              </div>

              {relatedService && (
                <div className="mt-8 rounded-xl border border-blue-100 bg-blue-50 p-5">
                  <div className="text-xs font-bold uppercase text-blue-800">
                    Related Local Service
                  </div>
                  <div className="mt-1 text-base font-bold text-slate-900">
                    {relatedService.title} in {siteConfig.location.city}
                  </div>
                  <Link
                    href={`/services/${relatedService.slug}`}
                    className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 hover:underline"
                  >
                    View Service Protocol
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              )}
            </article>

            <div className="lg:col-span-5">
              <LeadCaptureForm defaultService={relatedService?.title} />
            </div>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
