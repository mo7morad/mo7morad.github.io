import {
  ArrowLeft,
  ArrowRight,
  Compass,
  ExternalLink,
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
import { GitHubIcon } from "@/components/ui/BrandIcons";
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
    <article className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <JsonLd data={buildCaseStudyJsonLd(study)} />
      {/* Trunk Test Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-8">
        <ol className="flex flex-wrap items-center gap-2 text-sm text-inkMuted">
          <li>
            <Link
              href="/"
              className="link-interactive rounded px-1 py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link
              href="/#work"
              className="link-interactive rounded px-1 py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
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
        <p className="font-mono text-xs tabular-nums text-inkMuted">
          <span className="font-semibold text-inkPrimary">Case Study {study.index}</span>
          {" · "}
          <span>{study.category}</span>
          {" · "}
          <span>{study.period}</span>
        </p>

        <div>
          <h1 className="font-serif text-3xl font-semibold tracking-[-0.025em] text-inkPrimary [text-wrap:balance] sm:text-5xl">
            {study.title}
          </h1>
          <p className="mt-2 text-lg font-medium text-inkSecondary [text-wrap:pretty] sm:text-xl">
            {study.subtitle}
          </p>
        </div>

        <p className="max-w-[64ch] text-base leading-[1.68] text-inkSecondary [text-wrap:pretty] sm:text-lg">
          {study.summary}
        </p>

        {/* Quiet Structured Metadata */}
        <dl className="grid gap-4 border-t border-borderSubtle/70 pt-5 text-sm sm:grid-cols-3">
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
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5 pt-1">
            {study.links.map((ext, idx) => (
              <a
                key={ext.href}
                href={ext.href}
                target="_blank"
                rel="noopener noreferrer"
                className={
                  idx === 0
                    ? "group inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-inkPrimary px-5 text-sm font-medium text-canvas transition-[transform,opacity] duration-150 hover:opacity-90 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    : "link-interactive group inline-flex min-h-[40px] items-center gap-1.5 rounded-md px-1 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                }
              >
                {ext.kind === "github" && <GitHubIcon className="h-4 w-4 shrink-0" />}
                {ext.kind === "video" && <Play className="h-4 w-4 shrink-0" aria-hidden="true" />}
                {ext.kind === "site" && <Globe className="h-4 w-4 shrink-0" aria-hidden="true" />}
                {ext.kind === "live" && (
                  <Smartphone className="h-4 w-4 shrink-0" aria-hidden="true" />
                )}
                <span>{ext.label}</span>
                <ExternalLink
                  className="h-3.5 w-3.5 shrink-0 opacity-80 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        )}
      </header>

      {/* Section 1: Story-First Asymmetric Hierarchy (Problem Emphasized, Architecture De-emphasized) */}
      <section aria-labelledby="story-heading" className="my-10 grid gap-8 sm:my-12 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-7">
          <p className="font-mono text-xs uppercase tracking-widest text-inkMuted">
            01 · The Problem &amp; Why I Built It
          </p>
          <h2
            id="story-heading"
            className="mt-2 font-serif text-2xl font-semibold leading-[1.25] tracking-[-0.025em] text-inkPrimary [text-wrap:balance] sm:text-[1.8rem]"
          >
            {study.problemHeadline}
          </h2>
          <p className="mt-4 max-w-[58ch] text-[15px] leading-[1.72] text-inkSecondary [text-wrap:pretty] sm:text-base">
            {study.problem}
          </p>
        </div>

        <aside className="rounded-2xl border border-borderSubtle bg-elevatedSoft p-5 sm:p-6 lg:col-span-5">
          <p className="font-mono text-xs uppercase tracking-widest text-inkMuted">
            02 · Solution &amp; Architecture
          </p>
          <p className="mt-2.5 text-sm leading-relaxed text-inkSecondary [text-wrap:pretty]">
            {study.architectureSummary}
          </p>
          <div className="mt-4 border-t border-borderSubtle pt-4">
            <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-inkMuted">
              Built with
            </p>
            <div className="flex flex-wrap gap-1.5">
              {study.stack.map((tech) => (
                <TechBadge key={tech} label={tech} size="sm" variant="pill" />
              ))}
            </div>
          </div>
        </aside>
      </section>

      {/* Section 2: Product / Evidence Showcase */}
      <section className="my-10">
        <MediaShowcase slug={study.slug} />
      </section>

      {/* Section 3: Measured Outcomes (Quiet Typographic Strip) */}
      <section aria-label="Measured outcomes" className="my-12 border-y border-borderSubtle py-7">
        <dl className="grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4">
          {study.metrics.map((metric) => (
            <div key={metric.label} className="min-w-0">
              <dt className="font-mono text-lg font-semibold tabular-nums text-inkPrimary sm:text-xl">
                {metric.value}
              </dt>
              <dd className="mt-1 text-xs font-medium text-inkSecondary">{metric.label}</dd>
              {metric.note && <dd className="mt-0.5 text-xs text-inkMuted">{metric.note}</dd>}
            </div>
          ))}
        </dl>
      </section>

      {/* Section 4: Interactive SVG Architecture Diagram */}
      <section className="my-12">
        <CaseStudyDiagram slug={study.slug} />
      </section>

      {/* Section 5: Deep Dives (Editorial Hairline Rhythm) */}
      <section className="my-14">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-inkMuted">
            Engineering Deep Dives
          </p>
          <h2 className="mt-1 font-serif text-2xl font-semibold tracking-[-0.025em] text-inkPrimary [text-wrap:balance]">
            Key decisions &amp; implementation details
          </h2>
        </div>

        <div className="mt-6 divide-y divide-borderSubtle border-t border-borderSubtle">
          {study.deepDives.map((section, idx) => (
            <div key={section.title} className="grid gap-3 py-7 md:grid-cols-[56px_1fr] md:gap-6">
              <span className="h-fit w-fit rounded-md bg-elevated px-2 py-0.5 font-mono text-xs font-semibold tabular-nums text-inkSecondary">
                0{idx + 1}
              </span>
              <div className="min-w-0">
                <h3 className="text-lg font-semibold text-inkPrimary [text-wrap:balance]">
                  {section.title}
                </h3>
                <p className="mt-1.5 max-w-[64ch] text-sm leading-relaxed text-inkSecondary [text-wrap:pretty]">
                  {section.summary}
                </p>
                <ul className="mt-4 max-w-[64ch] space-y-2.5 text-sm leading-relaxed text-inkSecondary">
                  {section.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-inkMuted"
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
          ))}
        </div>
      </section>

      {/* Section 6: Trade-off, Retrospective & What's Next (Single Recessed Band) */}
      <section className="my-12 rounded-2xl border border-borderSubtle bg-elevatedSoft p-6 sm:p-7">
        <p className="font-mono text-xs uppercase tracking-widest text-inkMuted">
          Trade-off, Retrospective &amp; What&apos;s Next
        </p>
        <div className="mt-5 grid gap-6 md:grid-cols-3 md:divide-x md:divide-borderSubtle">
          <div className="min-w-0 md:pr-6">
            <p className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-inkMuted">
              <Scale className="h-3.5 w-3.5 text-inkSecondary" aria-hidden="true" />
              Key Trade-off
            </p>
            <p className="mt-2 text-sm leading-relaxed text-inkSecondary [text-wrap:pretty]">
              {study.tradeoffAndNext.tradeoff}
            </p>
          </div>
          <div className="min-w-0 md:px-6">
            <p className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-inkMuted">
              <RotateCcw className="h-3.5 w-3.5 text-inkSecondary" aria-hidden="true" />
              What I&apos;d Do Differently
            </p>
            <p className="mt-2 text-sm leading-relaxed text-inkSecondary [text-wrap:pretty]">
              {study.tradeoffAndNext.doDifferently}
            </p>
          </div>
          <div className="min-w-0 md:pl-6">
            <p className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-inkMuted">
              <Compass className="h-3.5 w-3.5 text-inkSecondary" aria-hidden="true" />
              What&apos;s Next
            </p>
            <p className="mt-2 text-sm leading-relaxed text-inkSecondary [text-wrap:pretty]">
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
