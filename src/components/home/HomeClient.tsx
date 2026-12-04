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
import { VERSION_COPY } from "@/data/versionCopy";

function getHeadingTypography(version: PortfolioVersion, context: "section" | "card" = "section") {
  if (version === "v5") {
    return context === "card"
      ? "font-serif font-normal tracking-[-0.015em] text-[1.95rem] sm:text-[2.2rem]"
      : "font-serif font-normal tracking-[-0.018em] text-3xl sm:text-[2.25rem]";
  }
  if (version === "v1") {
    return context === "card"
      ? "font-serif font-normal tracking-[-0.015em] text-2xl sm:text-[1.85rem]"
      : "font-serif font-normal tracking-[-0.015em] text-2xl sm:text-3xl";
  }
  if (version === "v3") {
    return context === "card"
      ? "font-serif font-medium tracking-[-0.02em] text-2xl sm:text-[1.85rem]"
      : "font-serif font-medium tracking-[-0.022em] text-2xl sm:text-3xl";
  }
  // v2 and v4 geometric sans display
  return context === "card"
    ? "font-serif font-semibold tracking-[-0.022em] text-2xl sm:text-[1.85rem]"
    : "font-serif font-semibold tracking-[-0.025em] text-2xl sm:text-3xl";
}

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
  primaryCtaLabel,
  alignRight = false,
  compactGap = false,
  centered = false,
  singleLineDesktop = false,
}: {
  primaryCtaLabel: string;
  alignRight?: boolean;
  compactGap?: boolean;
  centered?: boolean;
  singleLineDesktop?: boolean;
}) {
  return (
    <div
      className={`flex flex-wrap items-center ${
        singleLineDesktop ? "lg:flex-nowrap" : ""
      } ${compactGap ? "gap-x-3 gap-y-2.5" : "gap-x-4 gap-y-3"} ${
        centered ? "justify-center" : alignRight ? "lg:justify-end" : ""
      }`}
    >
      <HashLink
        href="#work"
        className="group inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-xl bg-inkPrimary px-5 text-sm font-medium text-canvas transition-[transform,opacity] duration-150 ease-out hover:opacity-90 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
      >
        <span>{primaryCtaLabel}</span>
        <ArrowRight
          className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </HashLink>

      <Link
        href="/cv/"
        className="inline-flex min-h-[40px] shrink-0 items-center whitespace-nowrap rounded-md px-1 text-sm font-medium text-inkSecondary transition-colors duration-150 hover:text-inkPrimary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        Web CV
      </Link>
      <a
        href="/MohamedMorad_CV.pdf"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-[40px] shrink-0 items-center gap-1 whitespace-nowrap rounded-md px-1 text-sm font-medium text-inkSecondary transition-colors duration-150 hover:text-inkPrimary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        <span>PDF</span>
        <ArrowUpRight className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
      </a>
      <a
        href={PROFILE.github}
        target="_blank"
        rel="me noopener noreferrer"
        className="inline-flex min-h-[40px] shrink-0 items-center gap-1 whitespace-nowrap rounded-md px-1 text-sm font-medium text-inkSecondary transition-colors duration-150 hover:text-inkPrimary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        <span>GitHub</span>
        <ArrowUpRight className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
      </a>
      <a
        href={PROFILE.linkedin}
        target="_blank"
        rel="me noopener noreferrer"
        className="inline-flex min-h-[40px] shrink-0 items-center gap-1 whitespace-nowrap rounded-md px-1 text-sm font-medium text-inkSecondary transition-colors duration-150 hover:text-inkPrimary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        <span>LinkedIn</span>
        <ArrowUpRight className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
      </a>
    </div>
  );
}

function HeroSection({ version }: { version: PortfolioVersion }) {
  const copy = VERSION_COPY[version];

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
                <p className="font-mono text-xs text-inkMuted">{copy.heroRoleLabel}</p>
              </div>
            </div>

            <p className="inline-flex items-center gap-2 font-mono text-xs text-inkSecondary">
              <span
                className="h-2 w-2 shrink-0 rounded-full bg-emerald-600"
                aria-hidden="true"
              />
              <span>{copy.availabilityLabel}</span>
            </p>
          </div>

          <h1 className="mt-8 max-w-[24ch] font-sans text-[clamp(2.2rem,4.8vw,3.55rem)] font-semibold leading-[1.06] tracking-[-0.035em] text-inkPrimary [text-wrap:balance]">
            <span className="font-editorial font-normal italic text-accent">
              Backend-grounded
            </span>{" "}
            engineer, interning at Apple Developer Academy.
          </h1>

          <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-end">
            <p className="max-w-[52ch] text-[15px] leading-[1.68] text-inkSecondary [text-wrap:pretty] sm:text-base lg:col-span-5">
              {copy.heroSubheadline}
            </p>
            <div className="lg:col-span-7">
              <HeroActions
                primaryCtaLabel={copy.primaryCtaLabel}
                alignRight
                compactGap
                singleLineDesktop
              />
            </div>
          </div>

          {/* Under-Hero Architectural Stack Ribbon */}
          <div
            id="stack"
            aria-label={copy.stackHeading}
            className="mt-10 scroll-mt-24 border-y border-borderSubtle bg-band/65"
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
        <div className="relative mx-auto max-w-5xl px-4 pb-10 pt-8 sm:px-6 sm:pb-12 sm:pt-12 lg:px-8">
          {/* Top hairline dossier strip */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-borderSubtle pb-4 font-mono text-xs text-inkMuted">
            <span className="tracking-wide text-inkSecondary">
              {PROFILE.name.toUpperCase()} · {copy.heroRoleLabel}
            </span>
            <span className="inline-flex items-center gap-2 text-inkSecondary">
              <span
                className="h-2 w-2 shrink-0 rounded-full bg-emerald-600"
                aria-hidden="true"
              />
              <span>{copy.availabilityLabel}</span>
            </span>
          </div>

          <div className="mt-8 flex items-start gap-4 sm:items-center sm:gap-5">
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
            <h1 className="max-w-[22ch] font-serif text-[clamp(2.1rem,4.4vw,3.3rem)] font-normal leading-[1.07] tracking-[-0.025em] text-inkPrimary [text-wrap:balance]">
              {copy.heroHeadline}
            </h1>
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-start">
            <div className="min-w-0 lg:col-span-7">
              <p className="max-w-[56ch] text-[15px] leading-[1.68] text-inkSecondary [text-wrap:pretty] sm:text-base">
                {copy.heroSubheadline}
              </p>
              <div className="mt-6">
                <HeroActions primaryCtaLabel={copy.primaryCtaLabel} />
              </div>
            </div>

            {/* Crisp 2x2 Hairline Proof Ledger */}
            <dl className="grid grid-cols-2 border-l border-t border-borderSubtle bg-surface/75 lg:col-span-5">
              {PROFILE.proofStrip.map((item) => (
                <div
                  key={item.label}
                  className="min-w-0 border-b border-r border-borderSubtle p-3.5 sm:p-4"
                >
                  <dt className="font-mono text-base font-semibold tracking-tight tabular-nums text-inkPrimary sm:text-lg">
                    {item.value}
                  </dt>
                  <dd className="mt-0.5 text-xs font-medium text-inkSecondary">
                    {item.label}
                  </dd>
                  <dd className="mt-0.5 text-[11px] leading-snug text-inkMuted">
                    {item.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Dense Tabular Stack Spec */}
          <div
            id="stack"
            aria-label={copy.stackHeading}
            className="mt-10 scroll-mt-24 cursor-default border-y border-borderSubtle bg-surface/65"
          >
            <div className="flex items-baseline justify-between gap-2 border-b border-borderSubtle px-4 py-2.5 font-mono text-[11px] text-inkMuted">
              <span className="font-semibold uppercase tracking-widest text-accent">
                {copy.stackHeading}
              </span>
              <span>{copy.stackMeta}</span>
            </div>
            <div className="divide-y divide-borderSubtle">
              {PROFILE.coreStack.map((layer) => (
                <div
                  key={layer.id}
                  className="grid gap-2.5 px-4 py-3.5 md:grid-cols-[200px_1fr] md:items-baseline md:gap-6"
                >
                  <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-inkSecondary">
                    <span className="mr-2 text-accent">{layer.code}</span>
                    {layer.category}
                  </h2>
                  <div className="flex flex-wrap gap-x-5 gap-y-2">
                    {layer.items.map((tool) => (
                      <TechBadge key={tool} label={tool} size="sm" variant="spec" />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (version === "v4") {
    return (
      <section className="relative overflow-hidden border-b border-borderSubtle">
        <div
          className="bg-arch-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_80%_72%_at_50%_30%,black_35%,transparent_100%)]"
          aria-hidden="true"
        />
        <div
          className="bg-ambient-wash pointer-events-none absolute inset-0"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-5xl px-4 pb-12 pt-10 sm:px-6 sm:pb-14 sm:pt-14 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full bg-elevated ring-1 ring-borderStrong/70 sm:h-14 sm:w-14">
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
                <p className="font-mono text-xs text-inkMuted">{copy.heroRoleLabel}</p>
              </div>
            </div>

            <div className="inline-flex items-center gap-2 rounded-full border border-borderSubtle bg-surface px-3 py-1 font-mono text-xs text-inkSecondary">
              <span
                className="h-2 w-2 shrink-0 rounded-full bg-emerald-600"
                aria-hidden="true"
              />
              <span>{copy.availabilityLabel}</span>
            </div>
          </div>

          <h1 className="mt-8 max-w-[24ch] font-serif text-[clamp(2.15rem,4.5vw,3.35rem)] font-semibold leading-[1.06] tracking-[-0.035em] text-inkPrimary [text-wrap:balance]">
            {copy.heroHeadline}
          </h1>

          <p className="mt-4 max-w-[60ch] text-[15px] leading-[1.68] text-inkSecondary [text-wrap:pretty] sm:text-base">
            {copy.heroSubheadline}
          </p>

          <div className="mt-7">
            <HeroActions primaryCtaLabel={copy.primaryCtaLabel} />
          </div>

          {/* Unified Light Spec Sheet (Stack + Proof Strip in one architectural frame) */}
          <div
            id="stack"
            aria-label={copy.stackHeading}
            className="mt-10 scroll-mt-24 cursor-default overflow-hidden rounded-2xl border border-borderSubtle bg-surface"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-borderSubtle bg-elevatedSoft/60 px-4 py-2.5 sm:px-5">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-accent">
                {copy.stackHeading}
              </span>
              <span className="font-mono text-[11px] text-inkMuted">
                {copy.stackMeta}
              </span>
            </div>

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

            <dl className="grid grid-cols-2 divide-y divide-borderSubtle border-t border-borderSubtle bg-band/70 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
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

  if (version === "v5") {
    return (
      <section className="relative overflow-hidden border-b border-borderSubtle">
        <div
          className="bg-ambient-wash pointer-events-none absolute inset-0"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-5xl px-4 pb-12 pt-10 sm:px-6 sm:pb-14 sm:pt-14 lg:px-8">
          <div className="flex flex-col items-center text-center">
            <div className="h-14 w-14 overflow-hidden rounded-full bg-elevated ring-1 ring-borderStrong/70">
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

            <p className="mt-3 text-sm font-semibold tracking-tight text-inkPrimary sm:text-base">
              {PROFILE.name}
            </p>
            <p className="mt-0.5 font-mono text-xs text-inkMuted">{copy.heroRoleLabel}</p>
            <p className="mt-1.5 inline-flex items-center gap-1.5 font-mono text-[11px] text-inkSecondary">
              <span
                className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600"
                aria-hidden="true"
              />
              <span>{copy.availabilityLabel}</span>
            </p>

            <h1 className="mx-auto mt-7 max-w-[20ch] font-serif text-[clamp(2.55rem,5.2vw,4.05rem)] font-normal leading-[1.04] tracking-[-0.018em] text-inkPrimary [text-wrap:balance]">
              {copy.heroHeadline}
            </h1>

            <p className="mx-auto mt-5 max-w-[54ch] text-[15px] leading-[1.68] text-inkSecondary [text-wrap:pretty] sm:text-base">
              {copy.heroSubheadline}
            </p>

            <div className="mt-7">
              <HeroActions primaryCtaLabel={copy.primaryCtaLabel} centered />
            </div>
          </div>

          <div
            id="stack"
            aria-label={copy.stackHeading}
            className="mt-12 scroll-mt-24 border-y border-borderSubtle"
          >
            <div className="grid divide-y divide-borderSubtle md:grid-cols-3 md:divide-x md:divide-y-0">
              {PROFILE.coreStack.map((layer) => (
                <div key={layer.id} className="cursor-default px-4 py-4 sm:px-5">
                  <div className="flex items-baseline justify-between gap-2">
                    <h2 className="font-mono text-[11px] font-semibold uppercase tracking-widest text-accent">
                      {layer.category}
                    </h2>
                    <span className="font-mono text-[11px] text-inkMuted">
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
          </div>

          <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 text-center lg:grid-cols-4">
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
                  <span>{copy.heroRoleLabel}</span>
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
                  <span>{copy.availabilityLabel}</span>
                </p>
              </div>
            </div>

            <h1 className="mt-6 font-serif text-[clamp(2.05rem,3.6vw,2.75rem)] font-normal leading-[1.1] tracking-[-0.026em] text-inkPrimary [text-wrap:balance]">
              {copy.heroHeadline}
            </h1>

            <p className="mt-4 max-w-[56ch] text-[15px] leading-[1.65] text-inkSecondary [text-wrap:pretty] sm:text-base">
              {copy.heroSubheadline}
            </p>

            <div className="mt-7">
              <HeroActions primaryCtaLabel={copy.primaryCtaLabel} />
            </div>
          </div>

          <aside
            id="stack"
            aria-label={copy.stackHeading}
            className="surface-recessed scroll-mt-24 rounded-2xl p-5 lg:col-span-5"
          >
            <div className="flex items-baseline justify-between gap-2 border-b border-borderSubtle pb-3">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-accent">
                {copy.stackHeading}
              </p>
              <span className="font-mono text-[11px] text-inkMuted">
                {copy.stackMeta}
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

function CaseCardBody({
  study,
  cardTitleClass,
  ctaHoverClass,
  compact = false,
}: {
  study: CaseStudy;
  cardTitleClass: string;
  ctaHoverClass: string;
  compact?: boolean;
}) {
  return (
    <div className={`min-w-0 ${compact ? "space-y-4" : "space-y-5"}`}>
      <p className="font-mono text-[11px] tabular-nums text-inkMuted">
        {study.index} · {study.category} · {study.period}
      </p>

      <div>
        <h3 className={`leading-[1.14] text-inkPrimary [text-wrap:balance] ${cardTitleClass}`}>
          <Link
            href={`/work/${study.slug}/`}
            className="rounded transition-colors duration-150 group-hover/card:text-accent after:absolute after:inset-0 after:z-10 after:content-[''] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            {study.title}
          </Link>
        </h3>
        <p className="mt-1 text-sm font-medium text-inkSecondary">{study.subtitle}</p>
      </div>

      <p
        className={`text-[15px] leading-[1.65] text-inkSecondary [text-wrap:pretty] ${
          compact ? "" : "max-w-[56ch]"
        }`}
      >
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
            {ext.kind === "github" && <Github className="h-3.5 w-3.5" aria-hidden="true" />}
            {ext.kind === "video" && <Play className="h-3.5 w-3.5" aria-hidden="true" />}
            {ext.kind === "site" && <Globe className="h-3.5 w-3.5" aria-hidden="true" />}
            {ext.kind === "live" && <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />}
            <span>{ext.label}</span>
            <ArrowUpRight className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
          </a>
        ))}
      </div>
    </div>
  );
}

function SelectedWorkSection({ version }: { version: PortfolioVersion }) {
  const copy = VERSION_COPY[version];
  const sectionHeadingClass = getHeadingTypography(version, "section");
  const cardTitleClass = getHeadingTypography(version, "card");

  const ctaHoverClass =
    version === "v1"
      ? "group-hover/card:bg-inkPrimary group-hover/card:text-canvas"
      : "group-hover/card:bg-accent group-hover/card:text-accentInk";

  const leadStudy = CASE_STUDIES[0];
  const secondaryStudies = CASE_STUDIES.slice(1);

  return (
    <section
      id="work"
      className="scroll-mt-20 mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="flex flex-col justify-between gap-4 border-b border-borderSubtle pb-8 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            {copy.workEyebrow}
          </p>
          <h2 className={`mt-2 text-inkPrimary [text-wrap:balance] ${sectionHeadingClass}`}>
            {copy.workHeading}
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-inkSecondary [text-wrap:pretty]">
          {copy.workIntro}
        </p>
      </div>

      {version === "v4" ? (
        <div className="mt-10 space-y-6">
          {/* Flagship Full-Width Lead Card */}
          <CalmReveal delayMs={0}>
            <article className="surface-card surface-card-interactive group/card relative rounded-2xl p-6 sm:rounded-3xl sm:p-8">
              <div className="grid items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <CaseCardBody
                    study={leadStudy}
                    cardTitleClass={cardTitleClass}
                    ctaHoverClass={ctaHoverClass}
                  />
                </div>
                <div className="min-w-0 lg:col-span-5">
                  <CaseCardVisual study={leadStudy} />
                </div>
              </div>
            </article>
          </CalmReveal>

          {/* Two Symmetrical Side-by-Side System Cards */}
          <div className="grid gap-6 lg:grid-cols-2">
            {secondaryStudies.map((study, idx) => (
              <CalmReveal key={study.slug} delayMs={(idx + 1) * 50} className="h-full">
                <article className="surface-card surface-card-interactive group/card relative flex h-full flex-col justify-between gap-6 rounded-2xl p-6 sm:rounded-3xl sm:p-7">
                  <div className="min-w-0">
                    <CaseCardVisual study={study} />
                  </div>
                  <div className="flex-1">
                    <CaseCardBody
                      study={study}
                      cardTitleClass="font-serif font-semibold tracking-[-0.02em] text-xl sm:text-2xl"
                      ctaHoverClass={ctaHoverClass}
                      compact
                    />
                  </div>
                </article>
              </CalmReveal>
            ))}
          </div>
        </div>
      ) : (
        <div className="mt-10 space-y-8">
          {CASE_STUDIES.map((study, idx) => {
            const flipVisualLeft = version === "v3" && idx % 2 === 1;
            const isGallery = version === "v5";
            return (
              <CalmReveal key={study.slug} delayMs={Math.min(idx * 50, 150)}>
                <article
                  className={`surface-card surface-card-interactive group/card relative rounded-2xl sm:rounded-3xl ${
                    isGallery ? "p-7 sm:p-9" : "p-6 sm:p-8"
                  }`}
                >
                  <div className="grid items-center gap-8 lg:grid-cols-12">
                    <div
                      className={
                        isGallery ? "lg:col-span-6" : "lg:col-span-7"
                      }
                    >
                      <CaseCardBody
                        study={study}
                        cardTitleClass={cardTitleClass}
                        ctaHoverClass={ctaHoverClass}
                      />
                    </div>

                    <div
                      className={`min-w-0 ${isGallery ? "lg:col-span-6" : "lg:col-span-5"} ${
                        flipVisualLeft ? "lg:order-first" : ""
                      }`}
                    >
                      <CaseCardVisual study={study} />
                    </div>
                  </div>
                </article>
              </CalmReveal>
            );
          })}
        </div>
      )}
    </section>
  );
}

function DvldCapstoneBox({
  variant = "aside",
}: {
  variant?: "aside" | "horizontal" | "recessed";
}) {
  if (variant === "horizontal" || variant === "recessed") {
    return (
      <div
        className={`mt-8 rounded-2xl p-5 sm:p-6 ${
          variant === "recessed" ? "surface-recessed" : "surface-static"
        }`}
      >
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
    <aside className="surface-static rounded-2xl p-5 lg:col-span-5">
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

function FoundationsCtas({
  primaryLabel,
  roundedClass = "rounded-xl",
}: {
  primaryLabel: string;
  roundedClass?: string;
}) {
  return (
    <div className="flex shrink-0 flex-wrap items-center gap-x-4 gap-y-3">
      <a
        href={FOUNDATIONS_ROADMAP.codingRepoUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`group inline-flex min-h-[44px] items-center gap-2 bg-inkPrimary px-4 text-sm font-medium text-canvas transition-[transform,opacity] duration-150 hover:opacity-90 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-band ${roundedClass}`}
      >
        <Github className="h-4 w-4" aria-hidden="true" />
        <span>{primaryLabel}</span>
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
  );
}

function FoundationsSection({ version }: { version: PortfolioVersion }) {
  const copy = VERSION_COPY[version];
  const headingClass = getHeadingTypography(version, "section");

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
                {copy.foundationsEyebrow} · {FOUNDATIONS_ROADMAP.period}
              </p>
              <h2
                className={`mt-2 leading-[1.15] text-inkPrimary [text-wrap:balance] ${headingClass}`}
              >
                {copy.foundationsHeading}
              </h2>
              <p className="mt-3 text-[15px] leading-[1.65] text-inkSecondary [text-wrap:pretty]">
                {copy.foundationsSummary}
              </p>
            </div>

            <FoundationsCtas
              primaryLabel={copy.foundationsPrimaryCta}
              roundedClass="rounded-lg"
            />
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
                {copy.foundationsEyebrow} · {FOUNDATIONS_ROADMAP.period}
              </p>
              <h2
                className={`mt-2 leading-[1.15] text-inkPrimary [text-wrap:balance] ${headingClass}`}
              >
                {copy.foundationsHeading}
              </h2>
              <p className="mt-3 text-[15px] leading-[1.65] text-inkSecondary [text-wrap:pretty]">
                {copy.foundationsSummary}
              </p>
            </div>

            <FoundationsCtas primaryLabel={copy.foundationsPrimaryCta} />
          </div>

          <dl className="mt-6 grid grid-cols-2 gap-4 pb-6 sm:grid-cols-4">
            {FOUNDATIONS_ROADMAP.stats.map((stat) => (
              <div key={stat.label}>
                <dt className="font-mono text-lg font-semibold tabular-nums text-inkPrimary sm:text-xl">
                  {stat.value}
                </dt>
                <dd className="mt-0.5 text-xs text-inkMuted">{stat.label}</dd>
              </div>
            ))}
          </dl>

          {/* 2-Column Numbered Curriculum Index Rows */}
          <ol className="grid border-t border-borderSubtle bg-surface/75 md:grid-cols-2 md:divide-x md:divide-borderSubtle">
            {FOUNDATIONS_ROADMAP.phases.map((phase) => (
              <li
                key={phase.code}
                className="flex cursor-default items-start gap-4 border-b border-borderSubtle p-5"
              >
                <span className="shrink-0 font-mono text-xs font-semibold tabular-nums text-accent">
                  {phase.code}
                </span>
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold text-inkPrimary">{phase.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-inkSecondary">
                    {phase.focus}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <DvldCapstoneBox variant="recessed" />
        </div>
      </section>
    );
  }

  if (version === "v4") {
    return (
      <section
        id="foundations"
        className="scroll-mt-20 border-y border-borderSubtle bg-band py-16 sm:py-24"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 border-b border-borderSubtle pb-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-widest text-accent">
                {copy.foundationsEyebrow} · {FOUNDATIONS_ROADMAP.period}
              </p>
              <h2
                className={`mt-2 leading-[1.16] text-inkPrimary [text-wrap:balance] ${headingClass}`}
              >
                {copy.foundationsHeading}
              </h2>
              <p className="mt-3 text-[15px] leading-[1.65] text-inkSecondary [text-wrap:pretty]">
                {copy.foundationsSummary}
              </p>
            </div>

            <FoundationsCtas primaryLabel={copy.foundationsPrimaryCta} />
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

            <DvldCapstoneBox variant="aside" />
          </div>
        </div>
      </section>
    );
  }

  if (version === "v5") {
    return (
      <section
        id="foundations"
        className="scroll-mt-20 border-y border-borderSubtle bg-band py-16 sm:py-24"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="min-w-0 lg:sticky lg:top-24 lg:col-span-5 lg:self-start">
              <p className="font-mono text-xs uppercase tracking-widest text-accent">
                {copy.foundationsEyebrow} · {FOUNDATIONS_ROADMAP.period}
              </p>
              <h2
                className={`mt-2 leading-[1.08] text-inkPrimary [text-wrap:balance] ${headingClass}`}
              >
                {copy.foundationsHeading}
              </h2>
              <p className="mt-4 text-[15px] leading-[1.68] text-inkSecondary [text-wrap:pretty]">
                {copy.foundationsSummary}
              </p>

              <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-borderSubtle py-4">
                {FOUNDATIONS_ROADMAP.stats.map((stat) => (
                  <div key={stat.label}>
                    <dt className="font-mono text-base font-semibold tabular-nums text-inkPrimary sm:text-lg">
                      {stat.value}
                    </dt>
                    <dd className="mt-0.5 text-xs text-inkMuted">{stat.label}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-7">
                <FoundationsCtas primaryLabel={copy.foundationsPrimaryCta} />
              </div>
            </div>

            <div className="min-w-0 lg:col-span-7">
              <ol className="divide-y divide-borderSubtle border-y border-borderSubtle">
                {FOUNDATIONS_ROADMAP.phases.map((phase) => (
                  <li
                    key={phase.code}
                    className="grid cursor-default gap-1.5 py-4 sm:grid-cols-[88px_1fr] sm:items-baseline sm:gap-4"
                  >
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-accent">
                      Phase {phase.code}
                    </span>
                    <div>
                      <h3 className="text-sm font-semibold text-inkPrimary">
                        {phase.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-inkSecondary sm:text-[13px]">
                        {phase.focus}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="mt-8">
                <aside className="surface-static rounded-2xl p-5 sm:p-6">
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-accent">
                      {FOUNDATIONS_ROADMAP.capstone.badge}
                    </span>
                    <span className="font-mono text-[11px] text-inkMuted">
                      Final Capstone
                    </span>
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
              </div>
            </div>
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
              {copy.foundationsEyebrow} · {FOUNDATIONS_ROADMAP.period}
            </p>
            <h2
              className={`mt-2 leading-[1.18] text-inkPrimary [text-wrap:balance] ${headingClass}`}
            >
              {copy.foundationsHeading}
            </h2>
            <p className="mt-3.5 max-w-[58ch] text-[15px] leading-[1.65] text-inkSecondary [text-wrap:pretty]">
              {copy.foundationsSummary}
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

            <div className="mt-7">
              <FoundationsCtas primaryLabel={copy.foundationsPrimaryCta} />
            </div>
          </div>

          <DvldCapstoneBox variant="aside" />
        </div>
      </div>
    </section>
  );
}

function LabVisual({ item }: { item: (typeof LAB_PROJECTS)[number] }) {
  if (item.imageAspect === "landscape" && item.image) {
    return (
      <div className="h-44 overflow-hidden rounded-xl border border-borderSubtle bg-elevated">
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
      <div className="flex h-44 items-center justify-center rounded-xl border border-borderSubtle bg-elevatedSoft py-3">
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
    );
  }

  if (item.imageAspect === "terminal") {
    return (
      <div className="flex h-44 flex-col justify-center overflow-x-auto rounded-xl border border-borderSubtle bg-[#0D1119] p-4 font-mono text-xs leading-relaxed text-zinc-300">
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

function LabSection({ version }: { version: PortfolioVersion }) {
  const copy = VERSION_COPY[version];
  const sectionHeadingClass = getHeadingTypography(version, "section");
  const isDivided = version === "v2";

  return (
    <section
      id="lab"
      className="scroll-mt-20 mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="flex flex-col justify-between gap-4 border-b border-borderSubtle pb-8 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            {copy.labEyebrow}
          </p>
          <h2 className={`mt-2 text-inkPrimary [text-wrap:balance] ${sectionHeadingClass}`}>
            {copy.labHeading}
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

      {version === "v3" ? (
        <div className="divide-y divide-borderSubtle border-b border-borderSubtle">
          {LAB_PROJECTS.map((item, idx) => (
            <CalmReveal key={item.id} delayMs={idx * 50}>
              <div className="grid cursor-default gap-6 py-7 md:grid-cols-12 md:items-center">
                <div className="md:col-span-4">
                  <LabVisual item={item} />
                </div>
                <div className="min-w-0 md:col-span-8">
                  <div className="flex items-center justify-between font-mono text-xs text-inkMuted">
                    <span className="text-accent">{item.category}</span>
                    <span className="tabular-nums">{item.period}</span>
                  </div>
                  <h3 className="mt-2 text-lg font-semibold tracking-tight text-inkPrimary [text-wrap:balance]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-inkSecondary [text-wrap:pretty]">
                    {item.summary}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-borderSubtle pt-3">
                    <p className="font-mono text-xs text-inkMuted">
                      {item.stack.join(" · ")}
                    </p>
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
                  </div>
                </div>
              </div>
            </CalmReveal>
          ))}
        </div>
      ) : (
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
                  <div className="mb-4">
                    <LabVisual item={item} />
                  </div>

                  <div
                    className={
                      version === "v4"
                        ? "border-l-2 border-accent/45 pl-3"
                        : ""
                    }
                  >
                    <div className="flex items-center justify-between font-mono text-xs text-inkMuted">
                      <span className="text-accent">{item.category}</span>
                      <span className="tabular-nums">{item.period}</span>
                    </div>

                    <h3 className="mt-1.5 text-base font-semibold tracking-tight text-inkPrimary [text-wrap:balance]">
                      {item.title}
                    </h3>
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-inkSecondary [text-wrap:pretty]">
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
      )}
    </section>
  );
}

export function HomeClient() {
  const { version } = usePortfolioVersion();
  const copy = VERSION_COPY[version];
  const headingClass = getHeadingTypography(version, "section");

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
                <h2 className={`mt-2 text-inkPrimary [text-wrap:balance] ${headingClass}`}>
                  {copy.experienceHeading}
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
                <h2 className={`mt-2 text-inkPrimary [text-wrap:balance] ${headingClass}`}>
                  {copy.recognitionHeading}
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
