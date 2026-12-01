import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Compass,
  Github,
  Globe,
  Play,
  RotateCcw,
  Scale,
  Smartphone,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CaseStudyDiagram } from "@/components/diagrams/CaseStudyDiagram";
import { JsonLd } from "@/components/seo/JsonLd";
import { TechBadge } from "@/components/ui/TechBadge";
import { MediaShowcase } from "@/components/work/MediaShowcase";
import {
  CASE_STUDIES,
  getAdjacentCaseStudies,
  getCaseStudy,
} from "@/data/projects";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { buildCaseStudyJsonLd, getCaseStudyOgImage } from "@/lib/structured-data";

export function generateStaticParams() {
  return CASE_STUDIES.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) {
    return { title: "Case Study Not Found" };
  }
  const ogImage = getCaseStudyOgImage(study.slug);
  const canonicalPath = `/work/${study.slug}/`;

  return {
    title: study.seoTitle,
    description: study.seoDescription,
    keywords: [...study.stack, study.title, study.category, SITE_NAME],
    authors: [{ name: SITE_NAME, url: `${SITE_URL}/` }],
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title: `${study.seoTitle} · ${SITE_NAME}`,
      description: study.seoDescription,
      url: canonicalPath,
      type: "article",
      authors: [SITE_NAME],
      tags: study.stack,
      images: [
        {
          url: ogImage,
          alt: study.cardVisual.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${study.seoTitle} · ${SITE_NAME}`,
      description: study.seoDescription,
      images: [ogImage],
    },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudy(slug);

  if (!study) {
    notFound();
  }

  const { prev, next } = getAdjacentCaseStudies(study.slug);

  return (
    <article className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <JsonLd data={buildCaseStudyJsonLd(study)} />
      {/* Trunk Test Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-8">
        <ol className="flex flex-wrap items-center gap-2 text-sm text-inkMuted">
          <li>
            <Link
              href="/"
              className="rounded px-1 py-0.5 transition-colors duration-150 hover:text-inkPrimary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link
              href="/#work"
              className="rounded px-1 py-0.5 transition-colors duration-150 hover:text-inkPrimary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              Work
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="font-medium text-inkPrimary">
            {study.title}
          </li>
        </ol>
      </nav>

      {/* Header */}
      <header className="space-y-6 border-b border-borderSubtle pb-10">
        <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
          <span className="font-semibold tabular-nums text-accent">
            Case Study {study.index}
          </span>
          <span className="text-inkMuted" aria-hidden="true">
            ·
          </span>
          <span className="text-inkSecondary">{study.category}</span>
          <span className="text-inkMuted" aria-hidden="true">
            ·
          </span>
          <span className="tabular-nums text-inkMuted">{study.period}</span>
        </div>

        <div>
          <h1 className="font-serif text-3xl font-normal tracking-[-0.02em] text-inkPrimary [text-wrap:balance] sm:text-5xl">
            {study.title}
          </h1>
          <p className="mt-2 text-lg font-medium text-inkMuted [text-wrap:pretty] sm:text-xl">
            {study.subtitle}
          </p>
        </div>

        <p className="max-w-3xl text-base leading-relaxed text-inkSecondary [text-wrap:pretty] sm:text-lg">
          {study.summary}
        </p>

        {/* Quiet Structured Metadata */}
        <dl className="grid gap-4 border-t border-borderSubtle pt-5 text-sm sm:grid-cols-3">
          <div>
            <dt className="font-mono text-xs uppercase tracking-wider text-inkMuted">Role</dt>
            <dd className="mt-1 font-medium text-inkPrimary">{study.role}</dd>
          </div>
          <div>
            <dt className="font-mono text-xs uppercase tracking-wider text-inkMuted">Team</dt>
            <dd className="mt-1 font-medium text-inkPrimary">{study.team}</dd>
          </div>
          <div>
            <dt className="font-mono text-xs uppercase tracking-wider text-inkMuted">Timeline</dt>
            <dd className="mt-1 font-mono font-medium tabular-nums text-inkPrimary">
              {study.period}
            </dd>
          </div>
        </dl>

        {study.links.length > 0 && (
          <div className="flex flex-wrap items-center gap-3">
            {study.links.map((ext, idx) => (
              <a
                key={ext.href}
                href={ext.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`group inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-4 text-sm font-medium transition-[transform,opacity,background-color,border-color] duration-150 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                  idx === 0
                    ? "bg-inkPrimary text-canvas hover:opacity-90"
                    : "border border-borderSubtle bg-surface text-inkPrimary hover:border-borderStrong hover:bg-elevated"
                }`}
              >
                {ext.kind === "github" && <Github className="h-4 w-4" aria-hidden="true" />}
                {ext.kind === "video" && <Play className="h-4 w-4" aria-hidden="true" />}
                {ext.kind === "site" && <Globe className="h-4 w-4" aria-hidden="true" />}
                {ext.kind === "live" && <Smartphone className="h-4 w-4" aria-hidden="true" />}
                <span>{ext.label}</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        )}

        <div className="flex flex-wrap gap-2 pt-1">
          {study.stack.map((tech) => (
            <TechBadge key={tech} label={tech} size="md" />
          ))}
        </div>
      </header>

      {/* Metrics Strip */}
      <section aria-label="Key metrics" className="my-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {study.metrics.map((metric) => (
          <div key={metric.label} className="surface-card rounded-2xl p-4 sm:p-5">
            <p className="font-mono text-xl font-semibold tabular-nums text-inkPrimary sm:text-2xl">
              {metric.value}
            </p>
            <p className="mt-1 text-xs font-medium text-inkSecondary">{metric.label}</p>
            {metric.note && <p className="mt-1 text-xs text-inkMuted">{metric.note}</p>}
          </div>
        ))}
      </section>

      {/* Product / Evidence Showcase */}
      <section className="my-10">
        <MediaShowcase slug={study.slug} />
      </section>

      {/* Problem & Architecture */}
      <section className="my-12 grid gap-6 md:grid-cols-2">
        <div className="surface-card rounded-2xl p-6">
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            01 · Problem &amp; Constraints
          </p>
          <p className="mt-3 text-sm leading-relaxed text-inkSecondary [text-wrap:pretty] sm:text-base">
            {study.problem}
          </p>
        </div>
        <div className="surface-card rounded-2xl p-6">
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            02 · System Architecture
          </p>
          <p className="mt-3 text-sm leading-relaxed text-inkSecondary [text-wrap:pretty] sm:text-base">
            {study.architectureSummary}
          </p>
        </div>
      </section>

      {/* Interactive SVG Architecture Diagram */}
      <section className="my-12">
        <CaseStudyDiagram slug={study.slug} />
      </section>

      {/* Deep Dives */}
      <section className="my-14 space-y-6">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            Engineering Deep Dives
          </p>
          <h2 className="mt-1 font-serif text-2xl font-normal tracking-[-0.015em] text-inkPrimary [text-wrap:balance]">
            Key decisions &amp; implementation details
          </h2>
        </div>

        <div className="space-y-5">
          {study.deepDives.map((section, idx) => (
            <div key={section.title} className="surface-card rounded-2xl p-6">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 rounded-md bg-accentSoft px-2 py-0.5 font-mono text-xs font-semibold tabular-nums text-accent">
                  0{idx + 1}
                </span>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-inkPrimary [text-wrap:balance]">
                    {section.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-inkSecondary [text-wrap:pretty]">
                    {section.summary}
                  </p>
                  <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-inkSecondary">
                    {section.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                          aria-hidden="true"
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                  {section.codeNote && (
                    <div className="mt-4 rounded-xl border border-borderSubtle bg-elevated px-4 py-3 font-mono text-xs text-inkPrimary">
                      {section.codeNote}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Trade-off, Retrospective & What's Next */}
      <section className="my-12 rounded-2xl border border-borderSubtle bg-elevatedSoft p-6">
        <p className="font-mono text-xs uppercase tracking-widest text-accent">
          Trade-off, Retrospective &amp; What&apos;s Next
        </p>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-borderSubtle bg-surface p-4">
            <p className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-inkMuted">
              <Scale className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              Key Trade-off
            </p>
            <p className="mt-2 text-sm leading-relaxed text-inkSecondary">
              {study.tradeoffAndNext.tradeoff}
            </p>
          </div>
          <div className="rounded-xl border border-borderSubtle bg-surface p-4">
            <p className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-inkMuted">
              <RotateCcw className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              What I&apos;d Do Differently
            </p>
            <p className="mt-2 text-sm leading-relaxed text-inkSecondary">
              {study.tradeoffAndNext.doDifferently}
            </p>
          </div>
          <div className="rounded-xl border border-borderSubtle bg-surface p-4">
            <p className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-inkMuted">
              <Compass className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              What&apos;s Next
            </p>
            <p className="mt-2 text-sm leading-relaxed text-inkSecondary">
              {study.tradeoffAndNext.next}
            </p>
          </div>
        </div>
      </section>

      {/* Adjacent Navigation */}
      <nav
        aria-label="Other case studies"
        className="mt-14 grid gap-4 border-t border-borderSubtle pt-8 sm:grid-cols-2"
      >
        <Link
          href={`/work/${prev.slug}/`}
          className="surface-card surface-card-interactive group flex items-center gap-3 rounded-2xl p-5 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <ArrowLeft
            className="h-4 w-4 shrink-0 text-inkSecondary transition-transform duration-150 group-hover:-translate-x-0.5 group-hover:text-accent"
            aria-hidden="true"
          />
          <div className="min-w-0">
            <p className="font-mono text-xs uppercase tracking-wider text-inkMuted">
              Previous Case Study
            </p>
            <p className="mt-1 truncate text-base font-semibold text-inkPrimary">{prev.title}</p>
          </div>
        </Link>
        <Link
          href={`/work/${next.slug}/`}
          className="surface-card surface-card-interactive group flex items-center justify-between gap-3 rounded-2xl p-5 text-right active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <div className="min-w-0 flex-1">
            <p className="font-mono text-xs uppercase tracking-wider text-inkMuted">
              Next Case Study
            </p>
            <p className="mt-1 truncate text-base font-semibold text-inkPrimary">{next.title}</p>
          </div>
          <ArrowRight
            className="h-4 w-4 shrink-0 text-inkSecondary transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-accent"
            aria-hidden="true"
          />
        </Link>
      </nav>
    </article>
  );
}
