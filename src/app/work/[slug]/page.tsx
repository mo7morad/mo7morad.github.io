import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Github,
  Globe,
  Play,
  Smartphone,
  Users,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CaseStudyDiagram } from "@/components/diagrams/CaseStudyDiagram";
import { TechBadge } from "@/components/ui/TechBadge";
import { MediaShowcase } from "@/components/work/MediaShowcase";
import {
  CASE_STUDIES,
  getAdjacentCaseStudies,
  getCaseStudy,
} from "@/data/projects";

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
  return {
    title: `${study.title} · ${study.subtitle}`,
    description: study.tagline,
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
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-8">
        <Link
          href="/#work"
          className="inline-flex min-h-[40px] items-center gap-2 rounded-lg text-sm font-medium text-inkSecondary transition-colors hover:text-inkPrimary"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Case Studies</span>
        </Link>
      </nav>

      {/* Header */}
      <header className="space-y-6 border-b border-borderSubtle pb-10">
        <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
          <span className="rounded-md bg-accentSoft px-2.5 py-1 font-semibold text-accent">
            Case Study {study.index}
          </span>
          <span className="text-inkSecondary">{study.category}</span>
          <span className="text-inkMuted">·</span>
          <span className="text-inkMuted">{study.period}</span>
        </div>

        <div>
          <h1 className="font-serif text-3xl font-normal tracking-[-0.02em] text-inkPrimary sm:text-5xl">
            {study.title}
          </h1>
          <p className="mt-2 text-lg font-medium text-inkMuted sm:text-xl">
            {study.subtitle}
          </p>
        </div>

        <p className="max-w-3xl text-base leading-relaxed text-inkSecondary sm:text-lg">
          {study.summary}
        </p>

        <div className="flex flex-wrap items-center gap-4 text-sm text-inkSecondary">
          <span className="inline-flex items-center gap-2 rounded-xl border border-borderSubtle bg-surface px-3.5 py-2">
            <Users className="h-4 w-4 text-accent" aria-hidden="true" />
            <span>
              <strong className="text-inkPrimary">Role:</strong> {study.role} ({study.team})
            </span>
          </span>
          {study.links.map((ext) => (
            <a
              key={ext.href}
              href={ext.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-inkPrimary px-4 text-sm font-medium text-canvas transition-opacity hover:opacity-90"
            >
              {ext.kind === "github" && <Github className="h-4 w-4" aria-hidden="true" />}
              {ext.kind === "video" && <Play className="h-4 w-4" aria-hidden="true" />}
              {ext.kind === "site" && <Globe className="h-4 w-4" aria-hidden="true" />}
              {ext.kind === "live" && <Smartphone className="h-4 w-4" aria-hidden="true" />}
              <span>{ext.label}</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
          ))}
        </div>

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
            <p className="font-mono text-xl font-semibold text-inkPrimary sm:text-2xl">
              {metric.value}
            </p>
            <p className="mt-1 text-xs font-medium text-inkSecondary">{metric.label}</p>
            {metric.note && <p className="mt-1 text-[11px] text-inkMuted">{metric.note}</p>}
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
            01 · Problem & Constraints
          </p>
          <p className="mt-3 text-sm leading-relaxed text-inkSecondary sm:text-base">
            {study.problem}
          </p>
        </div>
        <div className="surface-card rounded-2xl p-6">
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            02 · System Architecture
          </p>
          <p className="mt-3 text-sm leading-relaxed text-inkSecondary sm:text-base">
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
          <h2 className="mt-1 font-serif text-2xl font-normal tracking-[-0.015em] text-inkPrimary">
            Key decisions & implementation details
          </h2>
        </div>

        <div className="space-y-5">
          {study.deepDives.map((section, idx) => (
            <div key={section.title} className="surface-card rounded-2xl p-6">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 rounded-md bg-accentSoft px-2 py-0.5 font-mono text-xs font-semibold text-accent">
                  0{idx + 1}
                </span>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-inkPrimary">{section.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-inkSecondary">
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

      {/* Takeaways */}
      <section className="my-12 rounded-2xl border border-borderSubtle bg-elevatedSoft p-6">
        <p className="font-mono text-xs uppercase tracking-widest text-accent">
          Engineering Takeaways
        </p>
        <ul className="mt-4 space-y-2.5">
          {study.takeaways.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-sm text-inkPrimary">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Adjacent Navigation */}
      <nav
        aria-label="Other case studies"
        className="mt-14 grid gap-4 border-t border-borderSubtle pt-8 sm:grid-cols-2"
      >
        <Link
          href={`/work/${prev.slug}/`}
          className="surface-card surface-card-interactive flex items-center justify-between rounded-2xl p-5"
        >
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-inkMuted">
              Previous Case Study
            </p>
            <p className="mt-1 text-base font-semibold text-inkPrimary">{prev.title}</p>
          </div>
          <ArrowLeft className="h-4 w-4 text-inkSecondary" aria-hidden="true" />
        </Link>
        <Link
          href={`/work/${next.slug}/`}
          className="surface-card surface-card-interactive flex items-center justify-between rounded-2xl p-5 text-right"
        >
          <ArrowRight className="h-4 w-4 text-inkSecondary" aria-hidden="true" />
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-inkMuted">
              Next Case Study
            </p>
            <p className="mt-1 text-base font-semibold text-inkPrimary">{next.title}</p>
          </div>
        </Link>
      </nav>
    </article>
  );
}
