"use client";

import {
  ArrowRight,
  ArrowUpRight,
  Github,
  Globe,
  Play,
  Smartphone,
  Terminal,
} from "lucide-react";
import Link from "next/link";
import {
  usePortfolioVersion,
  type PortfolioVersion,
} from "@/components/preview/VersionProvider";
import { CalmReveal } from "@/components/ui/CalmReveal";
import { HashLink } from "@/components/ui/HashLink";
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
      <div className="flex flex-col justify-between rounded-2xl border border-borderSubtle bg-elevatedSoft p-4 sm:p-5">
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
    <div className="rounded-2xl border border-borderSubtle bg-elevatedSoft p-4 sm:p-5">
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

function HeroActions({
  alignRight = false,
  compactGap = false,
}: {
  alignRight?: boolean;
  compactGap?: boolean;
}) {
  return (
    <div
      className={`flex flex-wrap items-center ${
        compactGap ? "gap-x-3.5 gap-y-2.5" : "gap-x-4 gap-y-3"
      } ${alignRight ? "lg:justify-end" : ""}`}
    >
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
  );
}

function HeroSection({ version }: { version: PortfolioVersion }) {
  if (version === "v2") {
    return (
      <section className="relative overflow-hidden border-b border-borderSubtle">
        <div
          className="bg-ambient-wash pointer-events-none absolute inset-0"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-5xl px-4 pb-10 pt-10 sm:px-6 sm:pb-12 sm:pt-14 lg:px-8">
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
                  {PROFILE.title} · {PROFILE.location} ({PROFILE.timezone})
                </p>
              </div>
            </div>

            <p className="inline-flex items-center gap-2 font-mono text-xs text-inkSecondary">
              <span
                className="h-2 w-2 shrink-0 rounded-full bg-emerald-600"
                aria-hidden="true"
              />
              <span>Open to Backend &amp; SWE roles · Remote or relocation</span>
            </p>
          </div>

          <h1 className="mt-8 max-w-[20ch] font-sans text-[clamp(2.25rem,5vw,3.75rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-inkPrimary [text-wrap:balance]">
            Software engineered from{" "}
            <span className="font-editorial font-normal italic text-accent">
              SQL
            </span>{" "}
            to native apps.
          </h1>

          <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-end">
            <p className="max-w-[54ch] text-[15px] leading-[1.68] text-inkSecondary [text-wrap:pretty] sm:text-base lg:col-span-6">
              {PROFILE.subheadline}
            </p>
            <div className="lg:col-span-6">
              <HeroActions alignRight compactGap />
            </div>
          </div>

          {/* Under-Hero Architectural Stack Ribbon */}
          <div
            id="stack"
            aria-label="Core technical stack"
            className="mt-10 scroll-mt-24 border-y border-borderSubtle bg-band/55"
          >
            <div className="grid divide-y divide-borderSubtle md:grid-cols-3 md:divide-x md:divide-y-0">
              {PROFILE.coreStack.map((layer) => (
                <div key={layer.id} className="cursor-default px-4 py-4 sm:px-5">
                  <h2 className="font-mono text-[11px] font-semibold uppercase tracking-widest text-accent">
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
    );
  }

  if (version === "v3") {
    return (
      <section className="relative overflow-hidden border-b border-borderSubtle">
        <div
          className="bg-ambient-wash pointer-events-none absolute inset-0"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-5xl px-4 pb-12 pt-10 sm:px-6 sm:pb-14 sm:pt-14 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full bg-elevated ring-1 ring-borderStrong sm:h-14 sm:w-14">
                <img
                  src="/images/profile-academy.webp"
                  alt="Portrait of Mohamed Morad at Apple Developer Academy"
                  width={56}
                  height={56}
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
                  {PROFILE.title} · {PROFILE.location} ({PROFILE.timezone})
                </p>
              </div>
            </div>

            <div className="inline-flex items-center gap-2 rounded-full border border-borderSubtle bg-band px-3 py-1 font-mono text-xs text-inkSecondary">
              <span
                className="h-2 w-2 shrink-0 rounded-full bg-accent"
                aria-hidden="true"
              />
              <span>Available · Remote or relocation</span>
            </div>
          </div>

          <h1 className="mt-8 max-w-[22ch] font-serif text-[clamp(2.2rem,4.8vw,3.5rem)] font-semibold leading-[1.06] tracking-[-0.035em] text-inkPrimary [text-wrap:balance]">
            End-to-end systems that hold in production.
          </h1>

          <p className="mt-4 max-w-[60ch] text-[15px] leading-[1.68] text-inkSecondary [text-wrap:pretty] sm:text-base">
            {PROFILE.subheadline}
          </p>

          <div className="mt-7">
            <HeroActions />
          </div>

          {/* Anchored Stack & Telemetry Spec Dock */}
          <div
            id="stack"
            aria-label="Core technical stack and verified metrics"
            className="mt-10 scroll-mt-24 cursor-default overflow-hidden rounded-2xl border border-borderSubtle bg-band"
          >
            <div className="grid divide-y divide-borderSubtle md:grid-cols-3 md:divide-x md:divide-y-0">
              {PROFILE.coreStack.map((layer) => (
                <div key={layer.id} className="p-4 sm:p-5">
                  <div className="flex items-baseline justify-between gap-2">
                    <h2 className="font-mono text-[11px] font-semibold uppercase tracking-widest text-accent">
                      {layer.category}
                    </h2>
                    <span className="font-mono text-[11px] tabular-nums text-inkMuted">
                      {layer.code}
                    </span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
                    {layer.items.map((tool) => (
                      <TechBadge key={tool} label={tool} size="sm" variant="spec" />
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <dl className="grid grid-cols-2 divide-y divide-borderSubtle border-t border-borderSubtle bg-canvas/60 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
              {PROFILE.proofStrip.map((item) => (
                <div key={item.label} className="min-w-0 p-4 sm:px-5 sm:py-3.5">
                  <dt className="font-mono text-base font-semibold tracking-tight tabular-nums text-inkPrimary sm:text-lg">
                    {item.value}
                  </dt>
                  <dd className="mt-0.5 text-xs font-medium text-inkSecondary">
                    {item.label}
                  </dd>
                  <dd className="mt-0.5 text-[11px] text-inkMuted">{item.detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    );
  }

  // V1: Warm Architect Split Hero (7/5)
  return (
    <section className="relative overflow-hidden border-b border-borderSubtle">
      <div
        className="bg-ambient-wash pointer-events-none absolute inset-0"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-5xl px-4 pb-12 pt-10 sm:px-6 sm:pb-14 sm:pt-14 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="min-w-0 lg:col-span-7">
            <div className="flex items-center gap-3.5">
              <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full bg-elevated ring-1 ring-borderStrong/60 sm:h-16 sm:w-16">
                <img
                  src="/images/profile-academy.webp"
                  alt="Portrait of Mohamed Morad at Apple Developer Academy"
                  width={64}
                  height={64}
                  fetchPriority="high"
                  decoding="async"
                  className="h-full w-full scale-[1.8] object-cover object-[45%_44%]"
                />
              </div>
              <div className="min-w-0">
                <p className="text-base font-semibold tracking-tight text-inkPrimary sm:text-lg">
                  {PROFILE.name}
                </p>
                <p className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-inkSecondary sm:text-sm">
                  <span>{PROFILE.title}</span>
                  <span className="text-inkMuted" aria-hidden="true">
                    ·
                  </span>
                  <span>{PROFILE.location}</span>
                </p>
                <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-inkMuted">
                  <span
                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600"
                    aria-hidden="true"
                  />
                  <span>Open to Backend &amp; SWE roles · Remote or relocation</span>
                </p>
              </div>
            </div>

            <h1 className="mt-6 font-serif text-[clamp(2.15rem,4vw,3rem)] font-normal leading-[1.08] tracking-[-0.028em] text-inkPrimary [text-wrap:balance]">
              Backend depth, shipped to the App Store.
            </h1>

            <p className="mt-4 max-w-[56ch] text-[15px] leading-[1.65] text-inkSecondary [text-wrap:pretty] sm:text-base">
              {PROFILE.subheadline}
            </p>

            <div className="mt-7">
              <HeroActions />
            </div>
          </div>

          <aside
            id="stack"
            aria-label="Core technical stack"
            className="surface-recessed scroll-mt-24 rounded-2xl p-5 lg:col-span-5"
          >
            <div className="flex items-baseline justify-between gap-2 border-b border-borderSubtle pb-3">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-accent">
                Core Stack
              </p>
              <span className="font-mono text-[11px] text-inkMuted">
                3 layers · 15 tools
              </span>
            </div>

            <div className="divide-y divide-borderSubtle">
              {PROFILE.coreStack.map((layer) => (
                <div key={layer.id} className="py-3.5 last:pb-0.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <h2 className="text-xs font-semibold uppercase tracking-wider text-inkSecondary">
                      {layer.category}
                    </h2>
                    <span className="font-mono text-[11px] tabular-nums text-inkMuted">
                      {layer.code}
                    </span>
                  </div>
                  <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-2">
                    {layer.items.map((tool) => (
                      <TechBadge key={tool} label={tool} size="sm" variant="spec" />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </aside>
        </div>

        <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-borderSubtle pt-7 lg:grid-cols-4">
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
  );
}

function SelectedWorkSection({ version }: { version: PortfolioVersion }) {
  const sectionHeadingClass =
    version === "v1"
      ? "font-serif font-normal tracking-[-0.015em]"
      : "font-serif font-semibold tracking-[-0.025em]";

  const cardTitleClass =
    version === "v1"
      ? "font-serif font-normal tracking-[-0.015em]"
      : "font-serif font-semibold tracking-[-0.02em]";

  const ctaHoverClass =
    version === "v1"
      ? "group-hover/card:bg-inkPrimary group-hover/card:text-canvas"
      : "group-hover/card:bg-accent group-hover/card:text-accentInk";

  return (
    <section
      id="work"
      className="scroll-mt-20 mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="flex flex-col justify-between gap-4 border-b border-borderSubtle pb-8 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            Selected Work
          </p>
          <h2
            className={`mt-2 text-2xl text-inkPrimary [text-wrap:balance] sm:text-3xl ${sectionHeadingClass}`}
          >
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
            <article className="surface-card surface-card-interactive group/card relative rounded-2xl p-6 sm:rounded-3xl sm:p-8">
              <div className="grid items-center gap-8 lg:grid-cols-12">
                <div className="min-w-0 space-y-5 lg:col-span-7">
                  <p className="font-mono text-[11px] tabular-nums text-inkMuted">
                    {study.index} · {study.category} · {study.period}
                  </p>

                  <div>
                    <h3
                      className={`text-2xl leading-[1.15] text-inkPrimary [text-wrap:balance] sm:text-[1.85rem] ${cardTitleClass}`}
                    >
                      <Link
                        href={`/work/${study.slug}/`}
                        className="rounded transition-colors duration-150 group-hover/card:text-accent after:absolute after:inset-0 after:z-10 after:content-[''] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                      >
                        {study.title}
                      </Link>
                    </h3>
                    <p className="mt-1 text-sm font-medium text-inkSecondary">{study.subtitle}</p>
                  </div>

                  <p className="max-w-[56ch] text-[15px] leading-[1.65] text-inkSecondary [text-wrap:pretty]">
                    {study.tagline}
                  </p>

                  <dl className="grid grid-cols-3 gap-4 border-t border-borderSubtle/70 pt-4">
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

                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1">
                    <span
                      className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-elevated px-3.5 text-sm font-medium text-inkPrimary transition-colors duration-150 ${ctaHoverClass}`}
                    >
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
                        className="relative z-20 inline-flex min-h-[40px] items-center gap-1.5 rounded-md px-1 text-sm font-medium text-inkSecondary transition-colors duration-150 hover:text-inkPrimary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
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
  );
}

function DvldCapstoneBox({
  variant = "aside",
}: {
  variant?: "aside" | "horizontal" | "dark";
}) {
  if (variant === "horizontal") {
    return (
      <div className="surface-static mt-8 rounded-2xl p-5 sm:p-6">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6 [&>div]:mb-0">
            <DvldLabVisual />
          </div>
          <div className="min-w-0 lg:col-span-6">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-accent">
              {FOUNDATIONS_ROADMAP.capstone.badge}
            </span>
            <h3 className="mt-1.5 text-lg font-semibold tracking-tight text-inkPrimary [text-wrap:balance]">
              {FOUNDATIONS_ROADMAP.capstone.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-inkSecondary [text-wrap:pretty]">
              {FOUNDATIONS_ROADMAP.capstone.summary}
            </p>
            <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 border-t border-borderSubtle pt-3.5">
              {FOUNDATIONS_ROADMAP.capstone.stack.map((tech) => (
                <TechBadge key={tech} label={tech} size="sm" variant="spec" />
              ))}
            </div>
            <div className="mt-4">
              <a
                href={FOUNDATIONS_ROADMAP.capstone.walkthroughUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md font-mono text-xs font-medium text-inkSecondary transition-colors duration-150 hover:text-inkPrimary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <Play className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                <span>10-Min System Walkthrough</span>
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <aside
      className={`rounded-2xl p-5 lg:col-span-5 ${
        variant === "dark"
          ? "cursor-default border border-borderSubtle bg-canvas"
          : "surface-static"
      }`}
    >
      <div className="mb-3 flex items-center justify-between gap-2">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-accent">
          {FOUNDATIONS_ROADMAP.capstone.badge}
        </span>
        <span className="font-mono text-[11px] text-inkMuted">Final Capstone</span>
      </div>

      <DvldLabVisual />

      <h3 className="text-base font-semibold tracking-tight text-inkPrimary [text-wrap:balance]">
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
          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md font-mono text-xs font-medium text-inkSecondary transition-colors duration-150 hover:text-inkPrimary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <Play className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
          <span>10-Min System Walkthrough</span>
          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
        </a>
      </div>
    </aside>
  );
}

function FoundationsSection({ version }: { version: PortfolioVersion }) {
  if (version === "v2") {
    return (
      <section
        id="foundations"
        className="scroll-mt-20 border-y border-borderSubtle bg-band/70 py-16 sm:py-24"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-widest text-accent">
                {FOUNDATIONS_ROADMAP.eyebrow} · {FOUNDATIONS_ROADMAP.period}
              </p>
              <h2 className="mt-2 font-serif text-2xl font-semibold leading-[1.15] tracking-[-0.025em] text-inkPrimary [text-wrap:balance] sm:text-3xl">
                {FOUNDATIONS_ROADMAP.title}
              </h2>
              <p className="mt-3 text-[15px] leading-[1.65] text-inkSecondary [text-wrap:pretty]">
                {FOUNDATIONS_ROADMAP.summary}
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-3">
              <a
                href={FOUNDATIONS_ROADMAP.codingRepoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-inkPrimary px-4 text-sm font-medium text-canvas transition-[transform,opacity] duration-150 hover:opacity-90 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-band"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>Explore Full Coding Roadmap</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 opacity-80 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
              <a
                href={FOUNDATIONS_ROADMAP.certificatesUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1 rounded-md px-1 font-mono text-xs font-medium text-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <span>Verify 25 Certificates</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-borderSubtle pt-6 sm:grid-cols-4">
            {FOUNDATIONS_ROADMAP.stats.map((stat) => (
              <div key={stat.label}>
                <dt className="font-mono text-lg font-semibold tabular-nums text-inkPrimary sm:text-xl">
                  {stat.value}
                </dt>
                <dd className="mt-0.5 text-xs text-inkMuted">{stat.label}</dd>
              </div>
            ))}
          </dl>

          <ol className="mt-8 grid border-l border-t border-borderSubtle bg-surface/65 md:grid-cols-3">
            {FOUNDATIONS_ROADMAP.phases.map((phase) => (
              <li
                key={phase.code}
                className="cursor-default border-b border-r border-borderSubtle p-5"
              >
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-accent">
                  Phase {phase.code}
                </p>
                <h3 className="mt-1.5 text-sm font-semibold text-inkPrimary">
                  {phase.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-inkSecondary">
                  {phase.focus}
                </p>
              </li>
            ))}
          </ol>

          <DvldCapstoneBox variant="horizontal" />
        </div>
      </section>
    );
  }

  if (version === "v3") {
    return (
      <section
        id="foundations"
        className="scroll-mt-20 border-y border-borderSubtle bg-band py-16 sm:py-24"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 border-b border-borderSubtle pb-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-widest text-accent">
                {FOUNDATIONS_ROADMAP.eyebrow} · {FOUNDATIONS_ROADMAP.period}
              </p>
              <h2 className="mt-2 font-serif text-2xl font-semibold leading-[1.16] tracking-[-0.025em] text-inkPrimary [text-wrap:balance] sm:text-3xl">
                {FOUNDATIONS_ROADMAP.title}
              </h2>
              <p className="mt-3 text-[15px] leading-[1.65] text-inkSecondary [text-wrap:pretty]">
                {FOUNDATIONS_ROADMAP.summary}
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-3">
              <a
                href={FOUNDATIONS_ROADMAP.codingRepoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-inkPrimary px-4 text-sm font-medium text-canvas transition-[transform,opacity] duration-150 hover:opacity-90 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-band"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>Explore Full Coding Roadmap</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 opacity-80 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
              <a
                href={FOUNDATIONS_ROADMAP.certificatesUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1 rounded-md px-1 font-mono text-xs font-medium text-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <span>Verify 25 Certificates</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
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
            <ol className="relative ml-2 space-y-5 border-l border-borderStrong pl-6 lg:col-span-7">
              {FOUNDATIONS_ROADMAP.phases.map((phase) => (
                <li key={phase.code} className="relative cursor-default">
                  <span
                    className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border border-accent bg-band"
                    aria-hidden="true"
                  />
                  <div className="flex flex-wrap items-baseline gap-2">
                    <span className="font-mono text-[11px] font-semibold text-accent">
                      Phase {phase.code}
                    </span>
                    <h3 className="text-sm font-semibold text-inkPrimary">
                      {phase.title}
                    </h3>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-inkSecondary sm:text-[13px]">
                    {phase.focus}
                  </p>
                </li>
              ))}
            </ol>

            <DvldCapstoneBox variant="dark" />
          </div>
        </div>
      </section>
    );
  }

  // V1 Foundations
  return (
    <section
      id="foundations"
      className="scroll-mt-20 border-y border-borderSubtle bg-band py-16 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="min-w-0 lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-widest text-accent">
              {FOUNDATIONS_ROADMAP.eyebrow} · {FOUNDATIONS_ROADMAP.period}
            </p>
            <h2 className="mt-2 font-serif text-2xl font-normal leading-[1.18] tracking-[-0.015em] text-inkPrimary [text-wrap:balance] sm:text-3xl">
              {FOUNDATIONS_ROADMAP.title}
            </h2>
            <p className="mt-3.5 max-w-[58ch] text-[15px] leading-[1.65] text-inkSecondary [text-wrap:pretty]">
              {FOUNDATIONS_ROADMAP.summary}
            </p>

            <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-borderSubtle py-4 sm:grid-cols-4">
              {FOUNDATIONS_ROADMAP.stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="font-mono text-base font-semibold tabular-nums text-inkPrimary sm:text-lg">
                    {stat.value}
                  </dt>
                  <dd className="mt-0.5 text-xs text-inkMuted">{stat.label}</dd>
                </div>
              ))}
            </dl>

            <ol className="mt-6 grid gap-x-6 gap-y-4 sm:grid-cols-2">
              {FOUNDATIONS_ROADMAP.phases.map((phase) => (
                <li key={phase.code} className="border-l border-borderStrong/70 pl-3.5">
                  <p className="font-mono text-[11px] font-semibold text-accent">
                    Phase {phase.code}
                  </p>
                  <h3 className="mt-0.5 text-sm font-semibold text-inkPrimary">
                    {phase.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-inkSecondary">
                    {phase.focus}
                  </p>
                </li>
              ))}
            </ol>

            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
              <a
                href={FOUNDATIONS_ROADMAP.codingRepoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-inkPrimary px-4 text-sm font-medium text-canvas transition-[transform,opacity] duration-150 hover:opacity-90 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-band"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>Explore Full Coding Roadmap</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 opacity-80 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
              <a
                href={FOUNDATIONS_ROADMAP.certificatesUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1 rounded-md px-1 font-mono text-xs font-medium text-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <span>Verify 25 Certificates</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <DvldCapstoneBox variant="aside" />
        </div>
      </div>
    </section>
  );
}

function LabSection({ version }: { version: PortfolioVersion }) {
  const sectionHeadingClass =
    version === "v1"
      ? "font-serif font-normal tracking-[-0.015em]"
      : "font-serif font-semibold tracking-[-0.025em]";

  const isDivided = version === "v2";

  return (
    <section
      id="lab"
      className="scroll-mt-20 mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="flex flex-col justify-between gap-4 border-b border-borderSubtle pb-8 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            Engineering Lab
          </p>
          <h2
            className={`mt-2 text-2xl text-inkPrimary [text-wrap:balance] sm:text-3xl ${sectionHeadingClass}`}
          >
            Tools, prototypes, and home server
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

      <div
        className={
          isDivided
            ? "mt-10 grid divide-y divide-borderSubtle border-b border-borderSubtle md:grid-cols-3 md:divide-x md:divide-y-0"
            : "mt-10 grid gap-8 md:grid-cols-3"
        }
      >
        {LAB_PROJECTS.map((item, idx) => (
          <CalmReveal key={item.id} delayMs={idx * 60} className="h-full">
            <div
              className={`flex h-full cursor-default flex-col justify-between ${
                isDivided
                  ? "py-6 md:px-6 md:py-2 md:first:pl-0 md:last:pr-0"
                  : "border-t border-borderSubtle pt-5"
              }`}
            >
              <div>
                {item.imageAspect === "landscape" && item.image && (
                  <div className="mb-4 h-44 overflow-hidden rounded-xl border border-borderSubtle bg-elevated">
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
                )}

                {item.imageAspect === "phone" && item.image && (
                  <div
                    className={`mb-4 flex h-44 items-center justify-center rounded-xl border border-borderSubtle py-3 ${
                      version === "v3" ? "bg-band" : "bg-elevatedSoft"
                    }`}
                  >
                    <PhoneFrame
                      size="xs"
                      className="h-full max-w-[78px]"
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
                )}

                {item.imageAspect === "terminal" && (
                  <div
                    className={`mb-4 flex h-44 flex-col justify-center overflow-x-auto rounded-xl border border-borderSubtle p-4 font-mono text-xs leading-relaxed text-zinc-300 ${
                      version === "v3" ? "bg-[#090A0D]" : "bg-[#0D1119]"
                    }`}
                  >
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

              <div className="mt-5 border-t border-borderSubtle pt-3.5">
                <p className="font-mono text-xs leading-relaxed text-inkMuted">
                  {item.stack.join(" · ")}
                </p>
                {item.githubUrl && (
                  <div className="mt-2.5">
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
                  </div>
                )}
              </div>
            </div>
          </CalmReveal>
        ))}
      </div>
    </section>
  );
}

export function HomeClient() {
  const { version } = usePortfolioVersion();

  const headingWeightClass =
    version === "v1"
      ? "font-serif font-normal tracking-[-0.015em]"
      : "font-serif font-semibold tracking-[-0.02em]";

  return (
    <div>
      <HeroSection version={version} />
      <SelectedWorkSection version={version} />
      <FoundationsSection version={version} />
      <LabSection version={version} />

      {/* Experience, Education & Recognition */}
      <section
        className={`border-t border-borderSubtle py-16 sm:py-24 ${
          version === "v2" ? "bg-band/70" : "bg-band"
        }`}
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <CalmReveal>
            <div className="grid gap-12 lg:grid-cols-2">
              <div className="min-w-0">
                <p className="font-mono text-xs uppercase tracking-widest text-accent">
                  Experience &amp; Education
                </p>
                <h2
                  className={`mt-2 text-2xl text-inkPrimary [text-wrap:balance] ${headingWeightClass}`}
                >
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

              <div className="min-w-0">
                <p className="font-mono text-xs uppercase tracking-widest text-accent">
                  Recognition
                </p>
                <h2
                  className={`mt-2 text-2xl text-inkPrimary [text-wrap:balance] ${headingWeightClass}`}
                >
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

                <div
                  className={`mt-6 flex flex-col justify-between gap-4 rounded-2xl p-5 sm:flex-row sm:items-center ${
                    version === "v3"
                      ? "cursor-default border border-borderSubtle bg-canvas"
                      : "surface-static"
                  }`}
                >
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
