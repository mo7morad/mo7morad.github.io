"use client";

import {
  ArrowRight,
  ExternalLink,
  Globe,
  Play,
  Smartphone,
  Terminal,
} from "lucide-react";
import Link from "next/link";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { CalmReveal } from "@/components/ui/CalmReveal";
import { PhoneFrame } from "@/components/ui/PhoneFrame";
import { TechBadge } from "@/components/ui/TechBadge";
import { DigitaleStoryVideo } from "@/components/work/DigitaleStoryVideo";
import { DvldLabVisual } from "@/components/work/DvldLabVisual";
import { SortlaHomeCardVisual } from "@/components/work/SortlaDemoVideo";
import { TrippeHomeCardVisual } from "@/components/work/TrippeDemoVideo";
import { PROFILE } from "@/data/profile";
import {
  CASE_STUDIES,
  FOUNDATIONS_ROADMAP,
  LAB_PROJECTS,
  type CaseStudy,
} from "@/data/projects";

function CaseCardVisual({ study }: { study: CaseStudy }) {
  if (study.slug === "trippe") {
    return <TrippeHomeCardVisual interactiveLink={false} />;
  }

  if (study.slug === "digitale") {
    return (
      <div className="flex flex-col justify-between rounded-2xl border border-borderSubtle bg-elevatedSoft p-4">
        <div className="overflow-hidden rounded-2xl border-4 border-zinc-800 bg-sky-50 shadow-device">
          <DigitaleStoryVideo aspectClassName="aspect-[1566/1080]" />
        </div>
        <div className="mt-3 flex items-center justify-between gap-2 font-mono text-xs text-inkMuted">
          <span>iPadOS 27 · Swift 6.4</span>
          <span>Stories + CloudKit</span>
        </div>
      </div>
    );
  }

  if (study.slug === "sortla") {
    return <SortlaHomeCardVisual interactiveLink={false} />;
  }

  return (
    <div className="rounded-2xl border border-borderSubtle bg-elevatedSoft p-4">
      <div className="overflow-hidden rounded-xl border border-borderSubtle bg-surface">
        <img
          src={study.cardVisual.image}
          alt={study.cardVisual.alt}
          loading="lazy"
          decoding="async"
          className="aspect-[4/3] w-full object-cover transition-transform duration-150 ease-out group-hover/card:scale-[1.015]"
        />
      </div>
    </div>
  );
}

function CaseCardBody({ study }: { study: CaseStudy }) {
  return (
    <div className="min-w-0 space-y-5">
      <p className="font-mono text-[11px] tabular-nums text-inkMuted">
        {study.index} · {study.category} · {study.period}
      </p>

      <div>
        <h3 className="font-serif text-2xl font-semibold leading-[1.14] tracking-[-0.022em] text-inkPrimary [text-wrap:balance] sm:text-[1.85rem]">
          <Link
            href={`/work/${study.slug}/`}
            className="rounded transition-colors duration-150 group-hover/card:text-accent after:absolute after:inset-0 after:z-10 after:content-[''] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            {study.title}
          </Link>
        </h3>
        <p className="mt-1 text-sm font-medium text-inkSecondary">{study.subtitle}</p>
      </div>

      <p className="max-w-[54ch] text-[15px] leading-[1.65] text-inkSecondary [text-wrap:pretty]">
        {study.tagline}
      </p>

      <dl className="grid grid-cols-3 gap-4 border-t border-borderSubtle/70 pt-4">
        {study.metrics.slice(0, 3).map((metric) => (
          <div key={metric.label} className="min-w-0">
            <dt className="font-mono text-sm font-semibold tabular-nums text-inkPrimary sm:text-base">
              {metric.value}
            </dt>
            <dd className="mt-0.5 text-xs leading-snug text-inkMuted">{metric.label}</dd>
          </div>
        ))}
      </dl>

      <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5 pt-1">
        <span className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-borderStrong/80 bg-elevatedSoft px-4 text-sm font-semibold text-inkPrimary transition-colors duration-150 group-hover/card:border-inkPrimary group-hover/card:bg-inkPrimary group-hover/card:text-canvas">
          <span>Read case study</span>
          <ArrowRight
            className="h-4 w-4 transition-transform duration-150 group-hover/card:translate-x-0.5"
            aria-hidden="true"
          />
        </span>

        {study.links.map((ext) => (
          <a
            key={ext.href}
            href={ext.href}
            target="_blank"
            rel="noopener noreferrer"
            className="link-interactive relative z-20 inline-flex min-h-[40px] items-center gap-1.5 rounded-md px-1 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            {ext.kind === "github" && <GitHubIcon className="h-3.5 w-3.5 shrink-0" />}
            {ext.kind === "video" && <Play className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
            {ext.kind === "site" && <Globe className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
            {ext.kind === "live" && (
              <Smartphone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            )}
            <span>{ext.label}</span>
            <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-85" aria-hidden="true" />
          </a>
        ))}
      </div>
    </div>
  );
}

function LabVisual({ item }: { item: (typeof LAB_PROJECTS)[number] }) {
  if (item.imageAspect === "landscape" && item.image) {
    return (
      <div className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-borderSubtle bg-elevated">
        <img
          src={item.image}
          alt={item.imageAlt ?? item.title}
          width={1200}
          height={675}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  if (item.imageAspect === "phone" && item.image) {
    return (
      <div className="flex aspect-[16/10] w-full items-center justify-center rounded-xl border border-borderSubtle bg-elevatedSoft py-3">
        <PhoneFrame
          size="xs"
          className="h-full max-w-[96px]"
          screenClassName="h-full"
        >
          <img
            src={item.image}
            alt={item.imageAlt ?? item.title}
            width={360}
            height={783}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        </PhoneFrame>
      </div>
    );
  }

  if (item.imageAspect === "terminal") {
    return (
      <div className="flex aspect-[16/10] w-full flex-col justify-center overflow-x-auto rounded-xl border border-borderSubtle bg-[#0D1119] p-4 font-mono text-xs leading-relaxed text-zinc-300">
        <div className="mb-2 flex items-center gap-1.5 text-zinc-400">
          <Terminal className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
          <span>ssh debian@homelab</span>
        </div>
        <p className="text-emerald-400">$ systemctl --type=service --state=active</p>
        <p className="mt-1 text-zinc-300">nginx.service · reverse-proxy</p>
        <p className="text-zinc-300">pihole-FTL · dns-sinkhole</p>
        <p className="text-zinc-300">immich · n8n · active</p>
      </div>
    );
  }

  return null;
}

const LAB_NON_REPO_NOTE: Record<string, string> = {
  "pcc-tester": "Internal Academy diagnostic tool",
  "linux-homelab": "Private self-hosted server",
};

export function HomeClient() {
  return (
    <div>
      {/* Hero Section (V2 Architectural Base · Decluttered) */}
      <section className="relative overflow-hidden border-b border-borderSubtle">
        <div
          className="bg-ambient-wash pointer-events-none absolute inset-0"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-6xl px-4 pb-12 pt-10 sm:px-6 sm:pb-14 sm:pt-14 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-borderSubtle pb-5">
            <div className="flex items-center gap-3.5">
              <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full bg-elevated ring-1 ring-borderStrong/60">
                <img
                  src="/images/profile-academy.webp"
                  alt="Portrait of Mohamed Morad at Apple Developer Academy"
                  width={48}
                  height={48}
                  fetchPriority="high"
                  decoding="async"
                  className="h-full w-full scale-[1.8] object-cover object-[45%_44%]"
                />
              </div>
              <div>
                <p className="text-sm font-semibold tracking-tight text-inkPrimary sm:text-base">
                  {PROFILE.name}
                </p>
                <p className="font-mono text-xs text-inkMuted">
                  Software Engineer Intern · Bali, Indonesia (UTC+8)
                </p>
              </div>
            </div>

            <p className="inline-flex items-center gap-2 font-mono text-xs text-inkSecondary">
              <span
                className="h-2 w-2 shrink-0 rounded-full bg-emerald-600"
                aria-hidden="true"
              />
              <span>Available for Backend &amp; SWE roles · Remote or relocation</span>
            </p>
          </div>

          <h1 className="mt-8 max-w-[24ch] font-sans text-[clamp(2.25rem,4.7vw,3.65rem)] font-semibold leading-[1.06] tracking-[-0.035em] text-inkPrimary [text-wrap:balance]">
            <span className="font-editorial font-normal italic">Backend-grounded</span>{" "}
            software engineer intern at Apple Developer Academy.
          </h1>

          <p className="mt-5 max-w-[62ch] text-[15px] leading-[1.68] text-inkSecondary [text-wrap:pretty] sm:text-[17px]">
            Selected 1 of 220 from 5,000+ applicants in Bali after 21 months of C++, SQL,
            and C#/.NET. I ship cloud edge APIs, native Apple apps, and applied AI built to
            stay predictable in production.
          </p>

          {/* Under-Hero Architectural Stack Ribbon */}
          <div
            id="stack"
            aria-label="Core Stack"
            className="mt-10 scroll-mt-24 border-y border-borderSubtle bg-band/70"
          >
            <div className="grid divide-y divide-borderSubtle md:grid-cols-3 md:divide-x md:divide-y-0">
              {PROFILE.coreStack.map((layer) => (
                <div key={layer.id} className="cursor-default px-4 py-4 sm:px-5">
                  <h2 className="font-mono text-[11px] font-semibold uppercase tracking-widest text-inkMuted">
                    {layer.code} · {layer.category}
                  </h2>
                  <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
                    {layer.items.map((tool) => (
                      <TechBadge key={tool} label={tool} size="sm" variant="spec" />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 lg:grid-cols-4">
            {PROFILE.proofStrip.map((item) => (
              <div key={item.label} className="min-w-0">
                <dt className="font-mono text-lg font-semibold tracking-tight tabular-nums text-inkPrimary sm:text-xl">
                  {item.value}
                </dt>
                <dd className="mt-1 text-[13px] font-medium text-inkSecondary">
                  {item.label}
                </dd>
                <dd className="mt-0.5 text-xs text-inkMuted">{item.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Selected Work Section */}
      <section
        id="work"
        className="scroll-mt-20 mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
      >
        <div className="flex flex-col justify-between gap-4 border-b border-borderSubtle pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-inkMuted">
              Selected Work
            </p>
            <h2 className="mt-2 font-serif text-2xl font-semibold tracking-[-0.025em] text-inkPrimary [text-wrap:balance] sm:text-[2rem]">
              Systems shipped and verified in production
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-inkSecondary [text-wrap:pretty]">
            Three end-to-end builds spanning Cloudflare Workers and PostgreSQL provenance,
            SwiftData/CloudKit sync, and edge-AI latency engineering.
          </p>
        </div>

        <div className="mt-10 space-y-8">
          {CASE_STUDIES.map((study, idx) => (
            <CalmReveal key={study.slug} delayMs={Math.min(idx * 50, 150)}>
              <article className="surface-card surface-card-interactive group/card relative rounded-2xl p-6 sm:rounded-3xl sm:p-8">
                <div className="grid items-center gap-8 lg:grid-cols-[1fr_1.15fr] lg:gap-10">
                  <div>
                    <CaseCardBody study={study} />
                  </div>
                  <div className="min-w-0">
                    <CaseCardVisual study={study} />
                  </div>
                </div>
              </article>
            </CalmReveal>
          ))}
        </div>
      </section>

      {/* Backend & Systems Foundations (V4 Timeline + Enlarged DVLD Showcase) */}
      <section
        id="foundations"
        className="scroll-mt-20 border-y border-borderSubtle bg-band py-16 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 border-b border-borderSubtle pb-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-widest text-inkMuted">
                Systems Foundation Log · {FOUNDATIONS_ROADMAP.period}
              </p>
              <h2 className="mt-2 font-serif text-2xl font-semibold leading-[1.16] tracking-[-0.025em] text-inkPrimary [text-wrap:balance] sm:text-3xl">
                21 months of backend engineering, documented commit by commit
              </h2>
              <p className="mt-3 text-[15px] leading-[1.65] text-inkSecondary [text-wrap:pretty]">
                Six sequential stages from C++ memory and data structures to T-SQL, async
                ADO.NET, and ASP.NET Core APIs. No skipped fundamentals.
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-x-5 gap-y-3">
              <a
                href={FOUNDATIONS_ROADMAP.codingRepoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-inkPrimary px-5 text-sm font-medium text-canvas transition-[transform,opacity] duration-150 hover:opacity-90 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-band"
              >
                <GitHubIcon className="h-4 w-4 shrink-0" />
                <span>See My Foundations Work</span>
                <ExternalLink
                  className="h-3.5 w-3.5 shrink-0 opacity-80 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
              <a
                href={FOUNDATIONS_ROADMAP.certificatesUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-interactive inline-flex min-h-[40px] items-center gap-1.5 rounded-md px-1 font-mono text-xs font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <span>Verify 25 Certificates</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          <dl className="mt-6 grid grid-cols-2 gap-4 border-b border-borderSubtle pb-6 sm:grid-cols-4">
            {FOUNDATIONS_ROADMAP.stats.map((stat) => (
              <div key={stat.label}>
                <dt className="font-mono text-lg font-semibold tabular-nums text-inkPrimary sm:text-xl">
                  {stat.value}
                </dt>
                <dd className="mt-0.5 text-xs text-inkMuted">{stat.label}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-start">
            <ol className="relative ml-2 space-y-6 border-l border-borderStrong pl-6 lg:col-span-6">
              {FOUNDATIONS_ROADMAP.phases.map((phase) => (
                <li key={phase.code} className="relative cursor-default">
                  <span
                    className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-borderStrong bg-band"
                    aria-hidden="true"
                  />
                  <div className="flex flex-wrap items-baseline gap-2">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-inkMuted">
                      Phase {phase.code}
                    </span>
                    <h3 className="text-sm font-semibold text-inkPrimary">{phase.title}</h3>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-inkSecondary sm:text-[13px]">
                    {phase.focus}
                  </p>
                </li>
              ))}
            </ol>

            <aside className="surface-static rounded-2xl p-6 lg:col-span-6">
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-inkMuted">
                  {FOUNDATIONS_ROADMAP.capstone.badge}
                </span>
                <span className="font-mono text-[11px] text-inkMuted">Final Capstone</span>
              </div>

              <DvldLabVisual />

              <h3 className="text-base font-semibold tracking-tight text-inkPrimary [text-wrap:balance] sm:text-lg">
                {FOUNDATIONS_ROADMAP.capstone.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-inkSecondary [text-wrap:pretty]">
                {FOUNDATIONS_ROADMAP.capstone.summary}
              </p>

              <div className="mt-4 flex flex-wrap gap-x-3.5 gap-y-1.5 border-t border-borderSubtle pt-3.5">
                {FOUNDATIONS_ROADMAP.capstone.stack.map((tech) => (
                  <TechBadge key={tech} label={tech} size="sm" variant="spec" />
                ))}
              </div>

              <div className="mt-4 border-t border-borderSubtle pt-3">
                <a
                  href={FOUNDATIONS_ROADMAP.capstone.walkthroughUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-interactive inline-flex min-h-[38px] items-center gap-1.5 rounded-md font-mono text-xs font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <Play className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>10-Min System Walkthrough</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Engineering Lab (Symmetrical 3-Column Alignment) */}
      <section
        id="lab"
        className="scroll-mt-20 mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
      >
        <div className="flex flex-col justify-between gap-4 border-b border-borderSubtle pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-inkMuted">
              Engineering Lab
            </p>
            <h2 className="mt-2 font-serif text-2xl font-semibold tracking-[-0.025em] text-inkPrimary [text-wrap:balance] sm:text-3xl">
              Probes, prototypes &amp; self-hosted Linux
            </h2>
          </div>
          <a
            href={PROFILE.academyJourneyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="link-interactive inline-flex min-h-[40px] items-center gap-1.5 rounded-md px-1 font-mono text-xs font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <span>Academy Journey Archive</span>
            <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {LAB_PROJECTS.map((item, idx) => (
            <CalmReveal key={item.id} delayMs={idx * 60} className="h-full">
              <div className="flex h-full cursor-default flex-col border-t border-borderSubtle pt-5">
                <div className="mb-4">
                  <LabVisual item={item} />
                </div>

                <div className="flex items-center justify-between gap-2 font-mono text-xs text-inkMuted">
                  <span className="truncate">{item.category}</span>
                  <span className="shrink-0 whitespace-nowrap tabular-nums">
                    {item.period}
                  </span>
                </div>

                <h3 className="mt-2 text-base font-semibold leading-snug tracking-tight text-inkPrimary [text-wrap:balance] md:min-h-[2.75rem]">
                  {item.title}
                </h3>

                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-inkSecondary [text-wrap:pretty]">
                  {item.summary}
                </p>

                <div className="mt-5 border-t border-borderSubtle pt-4">
                  <p className="font-mono text-xs leading-relaxed text-inkMuted md:min-h-[2.5rem]">
                    {item.stack.join(" · ")}
                  </p>
                  <div className="mt-3 flex min-h-[28px] items-center">
                    {item.githubUrl ? (
                      <a
                        href={item.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-interactive inline-flex items-center gap-1.5 rounded-md font-mono text-xs font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                      >
                        <GitHubIcon className="h-3.5 w-3.5 shrink-0" />
                        <span>View Source on GitHub</span>
                        <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="font-mono text-xs text-inkMuted">
                        {LAB_NON_REPO_NOTE[item.id] ?? "Private internal build"}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </CalmReveal>
          ))}
        </div>
      </section>

      {/* Experience & Education + Recognition */}
      <section className="border-t border-borderSubtle bg-band py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <CalmReveal>
            <div className="grid gap-12 lg:grid-cols-2">
              <div className="min-w-0">
                <p className="font-mono text-xs uppercase tracking-widest text-inkMuted">
                  Experience &amp; Education
                </p>
                <h2 className="mt-2 font-serif text-2xl font-semibold tracking-[-0.025em] text-inkPrimary [text-wrap:balance] sm:text-3xl">
                  Background &amp; credentials
                </h2>

                <div className="mt-6 divide-y divide-borderSubtle border-t border-borderSubtle">
                  {PROFILE.experience.map((exp) => (
                    <div key={exp.organization} className="py-5 first:pt-5">
                      <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline sm:gap-3">
                        <h3 className="text-base font-semibold text-inkPrimary">{exp.role}</h3>
                        <span className="shrink-0 font-mono text-xs tabular-nums text-inkMuted">
                          {exp.period}
                        </span>
                      </div>
                      <p className="mt-0.5 text-sm text-inkSecondary">{exp.organization}</p>
                      <p className="mt-2 text-xs font-semibold text-inkPrimary">
                        {exp.highlight}
                      </p>
                      <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-inkSecondary">
                        {exp.bullets.map((b) => (
                          <li key={b} className="flex items-start gap-2.5">
                            <span
                              className="mt-2 h-1 w-1 shrink-0 rounded-full bg-inkMuted"
                              aria-hidden="true"
                            />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}

                  {PROFILE.education.map((edu) => (
                    <div key={edu.institution} className="py-5">
                      <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline sm:gap-3">
                        <h3 className="text-base font-semibold text-inkPrimary">
                          {edu.institution}
                        </h3>
                        <span className="shrink-0 font-mono text-xs tabular-nums text-inkMuted">
                          {edu.period}
                        </span>
                      </div>
                      <p className="mt-0.5 text-sm text-inkSecondary">{edu.degree}</p>
                      <p className="mt-2 font-mono text-xs font-semibold tabular-nums text-inkPrimary">
                        GPA {edu.gpa}
                      </p>
                      <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-inkSecondary">
                        {edu.details.map((d) => (
                          <li key={d} className="flex items-start gap-2.5">
                            <span
                              className="mt-2 h-1 w-1 shrink-0 rounded-full bg-inkMuted"
                              aria-hidden="true"
                            />
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div className="min-w-0">
                <p className="font-mono text-xs uppercase tracking-widest text-inkMuted">
                  Recognition
                </p>
                <h2 className="mt-2 font-serif text-2xl font-semibold tracking-[-0.025em] text-inkPrimary [text-wrap:balance] sm:text-3xl">
                  Selected honors
                </h2>

                <div className="mt-6 divide-y divide-borderSubtle border-t border-borderSubtle">
                  {PROFILE.honors.map((honor) => (
                    <div key={honor.title} className="py-4">
                      <div className="flex items-baseline justify-between gap-3">
                        <h3 className="text-sm font-semibold text-inkPrimary">{honor.title}</h3>
                        <span className="shrink-0 font-mono text-xs tabular-nums text-inkMuted">
                          {honor.year}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-inkMuted">{honor.issuer}</p>
                      <p className="mt-1.5 text-sm leading-relaxed text-inkSecondary">
                        {honor.detail}
                      </p>
                      {honor.href && (
                        <a
                          href={honor.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="link-interactive mt-2 inline-flex items-center gap-1.5 rounded-md font-mono text-xs font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                        >
                          <span>Verify 25 course certificates on GitHub</span>
                          <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  ))}
                </div>

                <div className="surface-static mt-6 flex flex-col justify-between gap-4 rounded-2xl p-5 sm:flex-row sm:items-center">
                  <div>
                    <p className="text-sm font-semibold text-inkPrimary">
                      From Cairo to Yogyakarta and Bali
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-inkSecondary">
                      Read the story behind my 21-month fundamentals detour and engineering
                      principles.
                    </p>
                  </div>
                  <Link
                    href="/about/"
                    className="group inline-flex min-h-[42px] shrink-0 items-center gap-1.5 rounded-xl border border-borderStrong/80 bg-elevatedSoft px-4 text-sm font-medium text-inkPrimary transition-[transform,border-color,background-color,color] duration-150 hover:border-accent hover:bg-surface hover:text-accent active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <span>About Me</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </div>
          </CalmReveal>
        </div>
      </section>
    </div>
  );
}
