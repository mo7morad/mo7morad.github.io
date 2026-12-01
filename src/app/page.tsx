import {
  ArrowRight,
  ArrowUpRight,
  Cpu,
  Github,
  Globe,
  Play,
  Server,
  ShieldCheck,
  Smartphone,
  Terminal,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { CalmReveal } from "@/components/ui/CalmReveal";
import { HashLink } from "@/components/ui/HashLink";
import { PhoneFrame } from "@/components/ui/PhoneFrame";
import { TechBadge } from "@/components/ui/TechBadge";
import { DigitaleStoryVideo } from "@/components/work/DigitaleStoryVideo";
import { DvldLabVisual } from "@/components/work/DvldLabVisual";
import { SortlaHomeCardVisual } from "@/components/work/SortlaDemoVideo";
import { TrippeHomeCardVisual } from "@/components/work/TrippeDemoVideo";
import { PROFILE, type SkillGroup } from "@/data/profile";
import { CASE_STUDIES, LAB_PROJECTS, type CaseStudy } from "@/data/projects";
import { buildHomeJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

function CaseCardVisual({ study }: { study: CaseStudy }) {
  const wrapWithLink = (content: React.ReactNode) => (
    <Link
      href={`/work/${study.slug}/`}
      aria-label={`Open ${study.title} case study`}
      className="group/visual block rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
    >
      {content}
    </Link>
  );

  if (study.slug === "trippe") {
    return <TrippeHomeCardVisual />;
  }

  if (study.cardVisual.aspect === "phone") {
    return wrapWithLink(
      <div className="flex flex-col items-center justify-center rounded-2xl border border-borderSubtle bg-elevatedSoft p-5 sm:p-6">
        <PhoneFrame
          size="sm"
          className="w-full max-w-[184px] transition-transform duration-150 ease-out group-hover/visual:scale-[1.015]"
        >
          <img
            src={study.cardVisual.image}
            alt={study.cardVisual.alt}
            className="aspect-[1320/2868] w-full object-cover"
          />
        </PhoneFrame>
        <div className="mt-3.5 flex w-full items-center justify-between gap-2 font-mono text-xs text-inkMuted">
          <span>iOS 26 · SwiftUI</span>
          <span>Live on App Store</span>
        </div>
      </div>
    );
  }

  if (study.slug === "digitale") {
    return (
      <div className="flex flex-col justify-between rounded-2xl border border-borderSubtle bg-elevatedSoft p-4 sm:p-5">
        <div className="overflow-hidden rounded-2xl border-4 border-zinc-800 bg-sky-50 shadow-device dark:border-zinc-700">
          <DigitaleStoryVideo
            href={`/work/${study.slug}/`}
            linkLabel={`Open ${study.title} case study`}
            aspectClassName="aspect-[1566/1080]"
          />
        </div>
        <div className="mt-3 flex items-center justify-between gap-2 font-mono text-xs text-inkMuted">
          <span>iPadOS 27 · Swift 6.4</span>
          <span>Stories + CloudKit</span>
        </div>
      </div>
    );
  }

  if (study.slug === "sortla") {
    return <SortlaHomeCardVisual />;
  }

  return wrapWithLink(
    <div className="rounded-2xl border border-borderSubtle bg-elevatedSoft p-4 sm:p-5">
      <div className="overflow-hidden rounded-xl border border-borderSubtle bg-surface">
        <img
          src={study.cardVisual.image}
          alt={study.cardVisual.alt}
          className="aspect-[4/3] w-full object-cover transition-transform duration-150 ease-out group-hover/visual:scale-[1.015]"
        />
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-inkMuted">
        <span>YOLOv8 + Private Cloud Compute</span>
        <span className="tabular-nums">Diagnostic PCC: 6–8s → ~1.3s</span>
      </div>
    </div>
  );
}

function StackDomainIcon({ id }: { id: SkillGroup["id"] }) {
  switch (id) {
    case "backend":
      return <Server className="h-4 w-4" aria-hidden="true" />;
    case "apple":
      return <Smartphone className="h-4 w-4" aria-hidden="true" />;
    case "systems":
      return <Cpu className="h-4 w-4" aria-hidden="true" />;
    case "security":
      return <ShieldCheck className="h-4 w-4" aria-hidden="true" />;
  }
}

export default function HomePage() {
  return (
    <div>
      <JsonLd data={buildHomeJsonLd()} />
      {/* Personal Editorial Hero */}
      <section className="relative overflow-hidden border-b border-borderSubtle">
        <div
          className="bg-ambient-wash pointer-events-none absolute inset-0"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-5xl px-4 pb-12 pt-12 sm:px-6 sm:pb-16 sm:pt-16 lg:px-8">
          {/* Focal Point 1: Personal Identity Lockup */}
          <div className="flex items-center gap-4 sm:gap-5">
            <div className="h-16 w-16 shrink-0 overflow-hidden rounded-full bg-elevated ring-1 ring-borderStrong/60 sm:h-[72px] sm:w-[72px]">
              <img
                src="/images/profile-academy.jpg"
                alt="Portrait of Mohamed Morad"
                className="h-full w-full scale-[1.8] object-cover object-[45%_44%]"
              />
            </div>
            <div className="min-w-0">
              <h1 className="font-serif text-3xl font-normal tracking-[-0.025em] text-inkPrimary [text-wrap:balance] sm:text-[2.75rem] sm:leading-[1.08]">
                {PROFILE.name}
              </h1>
              <p className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-inkSecondary">
                <span>{PROFILE.title}</span>
                <span className="text-inkMuted" aria-hidden="true">
                  ·
                </span>
                <span>
                  {PROFILE.location} ({PROFILE.timezone})
                </span>
                <span className="text-inkMuted" aria-hidden="true">
                  ·
                </span>
                <span>Arabic &amp; English</span>
              </p>
              <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-inkMuted sm:text-sm">
                <span
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600 dark:bg-emerald-400"
                  aria-hidden="true"
                />
                <span>
                  Seeking backend &amp; full-product internships or junior roles · Remote or
                  relocation (Dec 2026+)
                </span>
              </p>
            </div>
          </div>

          {/* Focal Point 2: Core Positioning */}
          <p className="mt-7 max-w-[44ch] font-serif text-2xl font-normal leading-[1.32] tracking-[-0.015em] text-inkPrimary [text-wrap:pretty] sm:text-[1.75rem]">
            {PROFILE.headline}
          </p>

          <p className="mt-4 max-w-[58ch] text-[15px] leading-[1.65] text-inkSecondary [text-wrap:pretty] sm:text-base">
            {PROFILE.subheadline}
          </p>

          {/* Single Primary CTA + Quiet Secondary Links */}
          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
            <HashLink
              href="#work"
              className="group inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-inkPrimary px-5 text-sm font-medium text-canvas transition-[transform,opacity] duration-150 ease-out hover:opacity-90 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
            >
              <span>Read Case Studies</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </HashLink>

            <Link
              href="/cv/"
              className="inline-flex min-h-[40px] items-center rounded-md px-1 text-sm font-medium text-inkSecondary transition-colors duration-150 hover:text-inkPrimary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              Web CV
            </Link>
            <a
              href="/MohamedMorad_CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1 rounded-md px-1 text-sm font-medium text-inkSecondary transition-colors duration-150 hover:text-inkPrimary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <span>PDF</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="me noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1 rounded-md px-1 text-sm font-medium text-inkSecondary transition-colors duration-150 hover:text-inkPrimary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="me noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1 rounded-md px-1 text-sm font-medium text-inkSecondary transition-colors duration-150 hover:text-inkPrimary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
            </a>
          </div>

          {/* Quiet Typographic Proof Strip */}
          <dl className="mt-11 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-borderSubtle pt-7 lg:grid-cols-4">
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

      {/* Selected Work */}
      <section id="work" className="scroll-mt-20 mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-borderSubtle pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-accent">
              Selected Work
            </p>
            <h2 className="mt-2 font-serif text-2xl font-normal tracking-[-0.015em] text-inkPrimary [text-wrap:balance] sm:text-3xl">
              Real systems, measured in production
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-inkSecondary [text-wrap:pretty]">
            Three case studies across edge APIs and PostgreSQL provenance, SwiftData/CloudKit
            sync, and edge-AI benchmarking.
          </p>
        </div>

        <div className="mt-10 space-y-8">
          {CASE_STUDIES.map((study, idx) => (
            <CalmReveal key={study.slug} delayMs={Math.min(idx * 50, 150)}>
              <article className="surface-card surface-card-interactive group rounded-2xl p-6 sm:rounded-3xl sm:p-8">
                <div className="grid items-center gap-8 lg:grid-cols-12">
                  <div className="min-w-0 space-y-5 lg:col-span-7">
                    <p className="font-mono text-xs leading-relaxed text-inkMuted">
                      <span className="font-medium tabular-nums text-accent">{study.index}</span>
                      {" · "}
                      <span className="text-inkSecondary">{study.category}</span>
                      {" · "}
                      <span className="tabular-nums">{study.period}</span>
                    </p>

                    <div>
                      <h3 className="font-serif text-2xl font-normal leading-[1.15] tracking-[-0.015em] text-inkPrimary [text-wrap:balance] sm:text-[1.75rem]">
                        <Link
                          href={`/work/${study.slug}/`}
                          className="rounded transition-colors duration-150 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                        >
                          {study.title}
                        </Link>
                      </h3>
                      <p className="mt-1 text-sm text-inkMuted">{study.subtitle}</p>
                    </div>

                    <p className="max-w-[56ch] text-[15px] leading-[1.6] text-inkSecondary [text-wrap:pretty]">
                      {study.tagline}
                    </p>

                    {/* Clean 3-Metric Row */}
                    <dl className="grid grid-cols-3 gap-4 border-t border-borderSubtle pt-4">
                      {study.metrics.slice(0, 3).map((metric) => (
                        <div key={metric.label} className="min-w-0">
                          <dt className="font-mono text-sm font-semibold tabular-nums text-inkPrimary sm:text-base">
                            {metric.value}
                          </dt>
                          <dd className="mt-0.5 text-xs leading-snug text-inkMuted">
                            {metric.label}
                          </dd>
                        </div>
                      ))}
                    </dl>

                    <p className="font-mono text-xs leading-relaxed text-inkMuted">
                      {study.stack.slice(0, 5).join(" · ")}
                    </p>

                    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1">
                      <Link
                        href={`/work/${study.slug}/`}
                        className="group/cta inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-elevated px-3.5 text-sm font-medium text-inkPrimary transition-[transform,background-color,color] duration-150 ease-out hover:bg-inkPrimary hover:text-canvas active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                      >
                        <span>Read case study</span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-150 group-hover/cta:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </Link>

                      {study.links.map((ext) => (
                        <a
                          key={ext.href}
                          href={ext.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md px-1 text-sm font-medium text-inkSecondary transition-colors duration-150 hover:text-inkPrimary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                        >
                          {ext.kind === "github" && (
                            <Github className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                          {ext.kind === "video" && (
                            <Play className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                          {ext.kind === "site" && (
                            <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                          {ext.kind === "live" && (
                            <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                          <span>{ext.label}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
                        </a>
                      ))}
                    </div>
                  </div>

                  <div className="min-w-0 lg:col-span-5">
                    <CaseCardVisual study={study} />
                  </div>
                </div>
              </article>
            </CalmReveal>
          ))}
        </div>
      </section>

      {/* Engineering Lab */}
      <section
        id="lab"
        className="scroll-mt-20 border-y border-borderSubtle bg-band py-16 sm:py-24"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-accent">
                Engineering Lab &amp; Foundations
              </p>
              <h2 className="mt-2 font-serif text-2xl font-normal tracking-[-0.015em] text-inkPrimary [text-wrap:balance] sm:text-3xl">
                Foundations, tools, prototypes, and home server
              </h2>
            </div>
            <a
              href={PROFILE.academyJourneyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md px-1 font-mono text-xs text-inkSecondary transition-colors duration-150 hover:text-inkPrimary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <span>Academy Journey Archive</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {LAB_PROJECTS.map((item, idx) => (
              <CalmReveal key={item.id} delayMs={idx * 60} className="h-full">
                <div className="surface-card surface-card-interactive flex h-full flex-col justify-between rounded-2xl p-5 sm:p-6">
                  <div>
                    {item.id === "dvld-fundamentals" ? (
                      <DvldLabVisual />
                    ) : (
                      item.imageAspect === "diagram" &&
                      item.image && (
                        <div className="mb-5 h-48 overflow-hidden rounded-xl border border-borderSubtle bg-white p-2">
                          <img
                            src={item.image}
                            alt={item.imageAlt ?? item.title}
                            className="h-full w-full object-contain"
                          />
                        </div>
                      )
                    )}

                    {item.imageAspect === "landscape" && item.image && (
                      <div className="mb-5 h-48 overflow-hidden rounded-xl border border-borderSubtle bg-elevated">
                        <img
                          src={item.image}
                          alt={item.imageAlt ?? item.title}
                          className="h-full w-full object-cover"
                        />
                      </div>
                    )}

                    {item.imageAspect === "phone" && item.image && (
                      <div className="mb-5 flex h-48 items-center justify-center rounded-xl border border-borderSubtle bg-elevatedSoft py-3">
                        <PhoneFrame
                          size="xs"
                          className="h-full max-w-[84px]"
                          screenClassName="h-full"
                        >
                          <img
                            src={item.image}
                            alt={item.imageAlt ?? item.title}
                            className="h-full w-full object-cover"
                          />
                        </PhoneFrame>
                      </div>
                    )}

                    {item.imageAspect === "terminal" && (
                      <div className="mb-5 flex h-48 flex-col justify-center overflow-x-auto rounded-xl border border-borderSubtle bg-[#0D1119] p-4 font-mono text-xs leading-relaxed text-zinc-300">
                        <div className="mb-2 flex items-center gap-1.5 text-zinc-400">
                          <Terminal className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                          <span>ssh debian@homelab</span>
                        </div>
                        <p className="text-emerald-400">$ systemctl --type=service --state=active</p>
                        <p className="mt-1 text-zinc-300">nginx.service · reverse-proxy</p>
                        <p className="text-zinc-300">pihole-FTL · dns-sinkhole</p>
                        <p className="text-zinc-300">immich · n8n · active</p>
                      </div>
                    )}

                    <div className="flex items-center justify-between font-mono text-xs text-inkMuted">
                      <span className="text-accent">{item.category}</span>
                      <span className="tabular-nums">{item.period}</span>
                    </div>

                    <h3 className="mt-2 text-base font-semibold tracking-tight text-inkPrimary [text-wrap:balance]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-inkSecondary [text-wrap:pretty]">
                      {item.summary}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-borderSubtle pt-4">
                    <p className="font-mono text-xs leading-relaxed text-inkMuted">
                      {item.stack.join(" · ")}
                    </p>
                    {(item.githubUrl || item.secondaryLink) && (
                      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
                        {item.githubUrl && (
                          <a
                            href={item.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md font-mono text-xs font-medium text-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                          >
                            <Github className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>View Source on GitHub</span>
                            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                          </a>
                        )}
                        {item.secondaryLink && (
                          <a
                            href={item.secondaryLink.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md font-mono text-xs font-medium text-inkSecondary hover:text-inkPrimary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                          >
                            <Play className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{item.secondaryLink.label}</span>
                            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </CalmReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Capabilities */}
      <section
        id="stack"
        className="scroll-mt-20 mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
      >
        <div className="flex flex-col justify-between gap-4 border-b border-borderSubtle pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-accent">
              Technical Stack
            </p>
            <h2 className="mt-2 font-serif text-2xl font-normal tracking-[-0.015em] text-inkPrimary [text-wrap:balance] sm:text-3xl">
              Tools I rely on across the stack
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-inkSecondary [text-wrap:pretty]">
            Four core layers used in production across shipped apps, cloud pipelines, and
            reliability guardrails.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {PROFILE.skillGroups.map((group, idx) => (
            <CalmReveal key={group.id} delayMs={idx * 50} className="h-full">
              <div className="surface-card flex h-full flex-col justify-between rounded-2xl p-6">
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-borderSubtle bg-elevated text-accent">
                        <StackDomainIcon id={group.id} />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-base font-semibold tracking-tight text-inkPrimary">
                          {group.category}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-inkMuted">
                          {group.summary}
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 font-mono text-xs tabular-nums text-inkMuted">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <TechBadge key={item} label={item} size="sm" />
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-borderSubtle pt-4">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-inkMuted">
                    Proven in
                  </span>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    {group.proofLinks.map((proof) => (
                      <HashLink
                        key={proof.href}
                        href={proof.href}
                        className="inline-flex items-center gap-1 rounded px-1 py-0.5 text-xs font-medium text-inkSecondary transition-colors duration-150 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                      >
                        <span>{proof.label}</span>
                        <ArrowRight className="h-3 w-3" aria-hidden="true" />
                      </HashLink>
                    ))}
                  </div>
                </div>
              </div>
            </CalmReveal>
          ))}
        </div>
      </section>

      {/* Experience, Education & Recognition */}
      <section className="border-t border-borderSubtle bg-band py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <CalmReveal>
            <div className="grid gap-12 lg:grid-cols-2">
              {/* Experience & Education */}
              <div className="min-w-0">
                <p className="font-mono text-xs uppercase tracking-widest text-accent">
                  Experience &amp; Education
                </p>
                <h2 className="mt-2 font-serif text-2xl font-normal tracking-[-0.015em] text-inkPrimary [text-wrap:balance]">
                  Where I&apos;ve trained and led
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
                      <p className="mt-2 text-xs font-medium text-accent">{exp.highlight}</p>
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
                      <p className="mt-2 font-mono text-xs font-medium tabular-nums text-accent">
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

              {/* Recognition & Story CTA */}
              <div className="min-w-0">
                <p className="font-mono text-xs uppercase tracking-widest text-accent">
                  Recognition
                </p>
                <h2 className="mt-2 font-serif text-2xl font-normal tracking-[-0.015em] text-inkPrimary [text-wrap:balance]">
                  Scholarships, competitions &amp; study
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
                          className="mt-2 inline-flex items-center gap-1 font-mono text-xs font-medium text-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                        >
                          <span>Verify 25 course certificates on GitHub</span>
                          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  ))}
                </div>

                <div className="surface-card mt-6 flex flex-col justify-between gap-4 rounded-2xl p-5 sm:flex-row sm:items-center">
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
                    className="group inline-flex min-h-[42px] shrink-0 items-center gap-1.5 rounded-xl border border-borderSubtle bg-elevated px-4 text-sm font-medium text-inkPrimary transition-[transform,border-color,background-color] duration-150 hover:border-borderStrong hover:bg-surface active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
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
