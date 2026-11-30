import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Briefcase,
  Cpu,
  FileText,
  Github,
  Globe,
  GraduationCap,
  Layers,
  Linkedin,
  Play,
  ShieldCheck,
  Smartphone,
  Terminal,
} from "lucide-react";
import Link from "next/link";
import { CalmReveal } from "@/components/ui/CalmReveal";
import { HashLink } from "@/components/ui/HashLink";
import { TechBadge } from "@/components/ui/TechBadge";
import { SecurityAuditVisual } from "@/components/work/MediaShowcase";
import { PROFILE } from "@/data/profile";
import { CASE_STUDIES, LAB_PROJECTS, type CaseStudy } from "@/data/projects";

function CaseCardVisual({ study }: { study: CaseStudy }) {
  if (study.cardVisual.aspect === "phone") {
    return (
      <div className="relative flex items-center justify-center rounded-2xl border border-borderSubtle bg-elevatedSoft p-6">
        <div className="w-full max-w-[200px] rounded-[2rem] border-[5px] border-zinc-800 bg-black p-1.5 shadow-device dark:border-zinc-700">
          <img
            src={study.cardVisual.image}
            alt={study.cardVisual.alt}
            className="aspect-[1320/2868] w-full rounded-[1.5rem] object-cover"
          />
        </div>
        <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-xl border border-borderSubtle bg-surface px-3 py-2 shadow-sm backdrop-blur">
          <img
            src="/images/trippe/icon.png"
            alt="Trippé icon"
            className="h-6 w-6 rounded-md object-cover"
          />
          <span className="font-mono text-[11px] font-medium text-inkPrimary">
            v2.0 Live · App Store
          </span>
        </div>
      </div>
    );
  }

  if (study.cardVisual.aspect === "ledger") {
    return <SecurityAuditVisual compact />;
  }

  if (study.cardVisual.aspect === "diagram") {
    return (
      <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-borderSubtle bg-elevatedSoft p-4">
        <div className="overflow-hidden rounded-xl border border-borderSubtle bg-white p-2">
          <img
            src={study.cardVisual.image}
            alt={study.cardVisual.alt}
            className="aspect-[16/11] w-full object-contain"
          />
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-inkMuted">
          <span>3-Tier Isolation: PL · BLL · DAL</span>
          <span className="text-emerald-700 dark:text-emerald-400">92 sites · 222 bound params</span>
        </div>
      </div>
    );
  }

  if (study.slug === "digitale") {
    return (
      <div className="flex flex-col justify-between overflow-hidden rounded-2xl border border-borderSubtle bg-elevatedSoft p-4">
        <div className="overflow-hidden rounded-2xl border-4 border-zinc-800 bg-sky-50 shadow-device dark:border-zinc-700">
          <img
            src={study.cardVisual.image}
            alt={study.cardVisual.alt}
            className="aspect-[16/9] w-full object-cover"
          />
        </div>
        <div className="mt-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <img
              src="/images/digitale/icon.png"
              alt="Digitale app icon"
              className="h-7 w-7 rounded-lg border border-borderSubtle object-cover"
            />
            <span className="font-mono text-xs text-inkSecondary">
              iPadOS 27 · Swift 6.4
            </span>
          </div>
          <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-700 dark:text-emerald-400">
            CloudKit + v1 Store
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-2xl border border-borderSubtle bg-elevatedSoft p-4">
      <div className="overflow-hidden rounded-xl border border-borderSubtle bg-surface">
        <img
          src={study.cardVisual.image}
          alt={study.cardVisual.alt}
          className="aspect-square max-h-[340px] w-full object-cover"
        />
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
        <span className="text-inkMuted">YOLOv8 + Private Cloud Compute</span>
        <span className="text-emerald-700 dark:text-emerald-400">6–8s → ~1.3s (-81%)</span>
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-borderSubtle">
        <div
          className="bg-ambient-wash pointer-events-none absolute inset-0"
          aria-hidden="true"
        />
        <div
          className="bg-arch-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_35%,transparent_80%)]"
          aria-hidden="true"
        />
        <div className="paper-grain absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-16 sm:px-6 sm:pb-28 sm:pt-24 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-[1.25fr_0.95fr]">
            <div className="min-w-0">
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-borderSubtle bg-surface px-3.5 py-1.5 font-mono text-xs text-inkSecondary shadow-sm">
                <span
                  className="animate-calm-pulse h-2 w-2 rounded-full bg-emerald-500"
                  aria-hidden="true"
                />
                <span>{PROFILE.title}</span>
                <span className="text-inkMuted">·</span>
                <span className="text-inkMuted">
                  {PROFILE.location} ({PROFILE.availability})
                </span>
              </div>

              <h1 className="mt-6 font-serif text-4xl font-normal tracking-[-0.02em] text-inkPrimary sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
                {PROFILE.headline}
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-inkSecondary sm:text-lg">
                {PROFILE.subheadline}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <HashLink
                  href="#work"
                  className="group inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-inkPrimary px-5 text-sm font-medium text-canvas transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <span>Explore Case Studies</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </HashLink>
                <Link
                  href="/cv/"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-borderSubtle bg-surface px-4 text-sm font-medium text-inkPrimary transition-colors hover:border-borderStrong hover:bg-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <FileText className="h-4 w-4 text-accent" aria-hidden="true" />
                  <span>Web CV</span>
                </Link>
                <a
                  href="/MohamedMorad_CV.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-1.5 rounded-xl border border-borderSubtle bg-surface px-4 text-sm font-medium text-inkSecondary transition-colors hover:border-borderStrong hover:text-inkPrimary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <span>PDF</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
                </a>
                <div className="flex items-center gap-2 pl-1">
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub profile"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-borderSubtle bg-surface text-inkSecondary transition-colors hover:border-borderStrong hover:text-inkPrimary"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn profile"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-borderSubtle bg-surface text-inkSecondary transition-colors hover:border-borderStrong hover:text-inkPrimary"
                  >
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            {/* Hero Flagship Card */}
            <div className="surface-card surface-card-featured min-w-0 rounded-3xl p-5 sm:p-6">
              <div className="flex items-center justify-between border-b border-borderSubtle pb-4">
                <div className="flex items-center gap-3">
                  <img
                    src="/images/trippe/icon.png"
                    alt="Trippé App Icon"
                    className="h-10 w-10 rounded-xl border border-borderSubtle object-cover"
                  />
                  <div>
                    <p className="text-sm font-semibold text-inkPrimary">
                      Trippé 2.0 · Solo Shipped Product
                    </p>
                    <p className="font-mono text-[11px] text-inkMuted">
                      Workers · PostgreSQL · SwiftUI · PCC
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
                  v2.0 Live
                </span>
              </div>

              <div className="mt-5 grid grid-cols-[130px_1fr] items-center gap-5 sm:grid-cols-[148px_1fr]">
                <Link
                  href="/work/trippe/"
                  aria-label="Read Trippé 2.0 case study"
                  className="block rounded-[1.6rem] border-4 border-zinc-800 bg-black p-1 shadow-device transition-transform duration-300 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:border-zinc-700"
                >
                  <img
                    src="/images/trippe/result-hero-v2.webp"
                    alt="Trippé 2.0 iOS destination screenshot for Puerto Plata"
                    className="aspect-[1320/2868] w-full rounded-[1.2rem] object-cover"
                  />
                </Link>
                <div className="space-y-3">
                  <p className="text-xs font-medium uppercase tracking-wider text-accent">
                    Core Invariant
                  </p>
                  <p className="text-sm leading-relaxed text-inkSecondary">
                    A travel app whose backend refuses to make up prices. Every estimate traces
                    back to real collected data, lifting verified coverage from{" "}
                    <strong className="text-inkPrimary">9.3%</strong> to{" "}
                    <strong className="text-inkPrimary">92.5%</strong> across 2,539 rows.
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    <Link
                      href="/work/trippe/"
                      className="group inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-accentSoft px-3 font-mono text-xs font-medium text-accent transition-colors hover:bg-accent hover:text-accentInk"
                    >
                      Read Case Study
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Proof Strip */}
          <div className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
            {PROFILE.proofStrip.map((item) => (
              <div
                key={item.label}
                className={`surface-card relative overflow-hidden rounded-2xl px-4 py-4 sm:px-5 ${
                  item.highlight ? "proof-card-highlight" : ""
                }`}
              >
                {item.highlight && (
                  <span
                    className="proof-card-highlight-bar absolute inset-x-0 top-0 h-[2.5px]"
                    aria-hidden="true"
                  />
                )}
                <div className="flex items-center justify-between gap-2">
                  <p
                    className={`font-mono text-xl font-semibold tracking-tight sm:text-2xl ${
                      item.highlight ? "text-accent" : "text-inkPrimary"
                    }`}
                  >
                    {item.value}
                  </p>
                  {item.highlight && (
                    <span
                      className="animate-calm-pulse h-2 w-2 shrink-0 rounded-full bg-accent"
                      aria-hidden="true"
                    />
                  )}
                </div>
                <p className="mt-1.5 text-sm font-medium text-inkPrimary">{item.label}</p>
                <p className="mt-0.5 font-mono text-[11px] text-inkMuted">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Case Studies */}
      <section id="work" className="scroll-mt-20 mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-borderSubtle pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-accent">
              Selected Case Studies
            </p>
            <h2 className="mt-2 font-serif text-2xl font-normal tracking-[-0.015em] text-inkPrimary sm:text-3xl">
              Real systems, measured in production
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-inkSecondary">
            Five case studies across edge APIs, private iCloud sync, applied AI benchmarks,
            security audits, and 3-tier .NET architecture.
          </p>
        </div>

        <div className="mt-12 space-y-10">
          {CASE_STUDIES.map((study, idx) => (
            <CalmReveal key={study.slug} delayMs={Math.min(idx * 60, 180)}>
              <article className="surface-card surface-card-interactive rounded-3xl p-6 sm:p-8">
              <div className="grid items-center gap-8 lg:grid-cols-12">
                <div
                  className={`min-w-0 space-y-5 lg:col-span-7 ${
                    idx % 2 === 1 ? "lg:order-2" : ""
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                    <span className="rounded-md bg-accentSoft px-2 py-0.5 font-semibold text-accent">
                      {study.index}
                    </span>
                    <span className="text-inkSecondary">{study.category}</span>
                    <span className="text-inkMuted">·</span>
                    <span className="text-inkMuted">{study.period}</span>
                  </div>

                  <div>
                    <h3 className="font-serif text-2xl font-normal tracking-[-0.015em] text-inkPrimary sm:text-3xl">
                      <Link
                        href={`/work/${study.slug}/`}
                        className="transition-colors hover:text-accent"
                      >
                        {study.title}
                      </Link>
                    </h3>
                    <p className="mt-1 text-sm font-medium text-inkMuted">{study.subtitle}</p>
                  </div>

                  <p className="text-sm leading-relaxed text-inkSecondary sm:text-base">
                    {study.tagline}
                  </p>

                  {/* Metrics */}
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {study.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="rounded-xl border border-borderSubtle bg-elevatedSoft px-3 py-2.5"
                      >
                        <p className="font-mono text-sm font-semibold text-inkPrimary sm:text-base">
                          {metric.value}
                        </p>
                        <p className="mt-0.5 text-[11px] leading-tight text-inkMuted">
                          {metric.label}
                        </p>
                      </div>
                    ))}
                  </div>

                  <ul className="space-y-2 text-sm text-inkSecondary">
                    {study.highlights.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5">
                    {study.stack.slice(0, 6).map((tech) => (
                      <TechBadge key={tech} label={tech} />
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <Link
                      href={`/work/${study.slug}/`}
                      className="group inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-inkPrimary px-4 text-sm font-medium text-canvas transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      <span>Read Case Study</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>

                    {study.links.map((ext) => (
                      <a
                        key={ext.href}
                        href={ext.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-borderSubtle bg-surface px-3.5 text-sm font-medium text-inkSecondary transition-colors hover:border-borderStrong hover:text-inkPrimary"
                      >
                        {ext.kind === "github" && (
                          <Github className="h-4 w-4" aria-hidden="true" />
                        )}
                        {ext.kind === "video" && (
                          <Play className="h-4 w-4" aria-hidden="true" />
                        )}
                        {ext.kind === "site" && (
                          <Globe className="h-4 w-4" aria-hidden="true" />
                        )}
                        {ext.kind === "live" && (
                          <Smartphone className="h-4 w-4" aria-hidden="true" />
                        )}
                        <span>{ext.label}</span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 opacity-70 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </a>
                    ))}
                  </div>
                </div>

                <div className={`min-w-0 lg:col-span-5 ${idx % 2 === 1 ? "lg:order-1" : ""}`}>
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
        className="scroll-mt-20 border-y border-borderSubtle bg-band py-20 sm:py-28"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-accent">
                Engineering Lab & Infrastructure
              </p>
              <h2 className="mt-2 font-serif text-2xl font-normal tracking-[-0.015em] text-inkPrimary sm:text-3xl">
                Side tools, prototypes, and my home server
              </h2>
            </div>
            <a
              href={PROFILE.academyJourneyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1.5 font-mono text-xs text-inkSecondary hover:text-inkPrimary"
            >
              <span>Academy Journey Archive</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {LAB_PROJECTS.map((item, idx) => (
              <CalmReveal key={item.id} delayMs={idx * 70}>
                <div className="surface-card surface-card-interactive flex h-full flex-col justify-between rounded-2xl p-5 sm:p-6">
                <div>
                  {item.imageAspect === "landscape" && item.image && (
                    <div className="mb-5 overflow-hidden rounded-xl border border-borderSubtle bg-elevated">
                      <img
                        src={item.image}
                        alt={item.imageAlt ?? item.title}
                        className="aspect-[16/9] w-full object-cover"
                      />
                    </div>
                  )}

                  {item.imageAspect === "phone" && item.image && (
                    <div className="mb-5 flex items-center justify-center rounded-xl border border-borderSubtle bg-elevatedSoft py-4">
                      <div className="w-[104px] rounded-[1.3rem] border-[3px] border-zinc-800 bg-black p-1 shadow-md dark:border-zinc-700">
                        <img
                          src={item.image}
                          alt={item.imageAlt ?? item.title}
                          className="aspect-[1206/2622] w-full rounded-[1rem] object-cover"
                        />
                      </div>
                    </div>
                  )}

                  {item.imageAspect === "terminal" && (
                    <div className="mb-5 overflow-x-auto rounded-xl border border-borderSubtle bg-[#0D1119] p-4 font-mono text-[11px] leading-relaxed text-zinc-300">
                      <div className="mb-2 flex items-center gap-1.5 text-zinc-500">
                        <Terminal className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                        <span>ssh debian@homelab</span>
                      </div>
                      <p className="text-emerald-400">$ systemctl --type=service --state=active</p>
                      <p className="mt-1 text-zinc-300">nginx.service     active  reverse-proxy</p>
                      <p className="text-zinc-300">pihole-FTL        active  dns-sinkhole</p>
                      <p className="text-zinc-300">immich-server     active  media-backup</p>
                      <p className="text-zinc-300">n8n.service       active  workflows</p>
                    </div>
                  )}

                  <div className="flex items-center justify-between font-mono text-[11px] text-inkMuted">
                    <span className="text-accent">{item.category}</span>
                    <span>{item.period}</span>
                  </div>

                  <h3 className="mt-2 text-lg font-semibold tracking-tight text-inkPrimary">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-inkSecondary">
                    {item.summary}
                  </p>

                  <ul className="mt-4 space-y-1.5 text-xs leading-relaxed text-inkSecondary">
                    {item.details.map((d) => (
                      <li key={d} className="flex items-start gap-2">
                        <span
                          className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent"
                          aria-hidden="true"
                        />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-borderSubtle pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {item.stack.map((tech) => (
                      <TechBadge key={tech} label={tech} />
                    ))}
                  </div>
                  {item.githubUrl && (
                    <a
                      href={item.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex min-h-[38px] items-center gap-1.5 font-mono text-xs font-medium text-accent hover:underline"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      View Source on GitHub
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}
                </div>
                </div>
              </CalmReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Capabilities */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            Technical Stack
          </p>
          <h2 className="mt-2 font-serif text-2xl font-normal tracking-[-0.015em] text-inkPrimary sm:text-3xl">
            Tools I rely on across the stack
          </h2>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PROFILE.skillGroups.map((group, idx) => {
            const Icon = [Layers, Cpu, Terminal, ShieldCheck][idx % 4];
            return (
              <div key={group.category} className="surface-card rounded-2xl p-5">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-accentSoft text-accent">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h3 className="text-sm font-semibold text-inkPrimary">{group.category}</h3>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-inkMuted">{group.summary}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {group.items.map((skill) => (
                    <TechBadge key={skill} label={skill} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Experience, Education & Recognition */}
      <section className="border-t border-borderSubtle bg-band py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <CalmReveal>
            <div className="grid gap-10 lg:grid-cols-2">
              {/* Experience & Education */}
              <div className="min-w-0 space-y-6">
                <div>
                  <p className="font-mono text-xs uppercase tracking-widest text-accent">
                    Experience & Education
                  </p>
                  <h2 className="mt-2 font-serif text-2xl font-normal tracking-[-0.015em] text-inkPrimary">
                    Where I&apos;ve trained and led
                  </h2>
                </div>

              <div className="space-y-4">
                {PROFILE.experience.map((exp) => (
                  <div key={exp.organization} className="surface-card rounded-2xl p-5">
                    <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start sm:gap-3">
                      <div className="flex min-w-0 items-start gap-3">
                        <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accentSoft text-accent">
                          <Briefcase className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <h3 className="text-base font-semibold text-inkPrimary">
                            {exp.role}
                          </h3>
                          <p className="text-sm text-inkSecondary">{exp.organization}</p>
                        </div>
                      </div>
                      <span className="pl-11 font-mono text-xs text-inkMuted sm:shrink-0 sm:pl-0">
                        {exp.period}
                      </span>
                    </div>
                    <p className="mt-3 rounded-lg border border-borderSubtle bg-elevatedSoft px-3 py-1.5 font-mono text-[11px] text-accent">
                      {exp.highlight}
                    </p>
                    <ul className="mt-3 space-y-1.5 text-sm text-inkSecondary">
                      {exp.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2">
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
                  <div key={edu.institution} className="surface-card rounded-2xl p-5">
                    <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start sm:gap-3">
                      <div className="flex min-w-0 items-start gap-3">
                        <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accentSoft text-accent">
                          <GraduationCap className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <h3 className="text-base font-semibold text-inkPrimary">
                            {edu.institution}
                          </h3>
                          <p className="text-sm text-inkSecondary">{edu.degree}</p>
                        </div>
                      </div>
                      <span className="pl-11 font-mono text-xs text-inkMuted sm:shrink-0 sm:pl-0">
                        {edu.period}
                      </span>
                    </div>
                    <p className="mt-3 inline-block rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-medium text-emerald-700 dark:text-emerald-400">
                      GPA {edu.gpa}
                    </p>
                    <ul className="mt-3 space-y-1.5 text-sm text-inkSecondary">
                      {edu.details.map((d) => (
                        <li key={d} className="flex items-start gap-2">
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

            {/* Honors & About CTA */}
            <div className="min-w-0 space-y-6">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-accent">
                  Recognition
                </p>
                <h2 className="mt-2 font-serif text-2xl font-normal tracking-[-0.015em] text-inkPrimary">
                  Scholarships, competitions & study
                </h2>
              </div>

              <div className="space-y-3">
                {PROFILE.honors.map((honor) => (
                  <div key={honor.title} className="surface-card rounded-2xl p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-elevated text-accent">
                          <Award className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div>
                          <h3 className="text-sm font-semibold text-inkPrimary">
                            {honor.title}
                          </h3>
                          <p className="text-xs text-inkMuted">{honor.issuer}</p>
                        </div>
                      </div>
                      <span className="shrink-0 font-mono text-xs text-inkMuted">{honor.year}</span>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-inkSecondary">
                      {honor.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="surface-card flex flex-col justify-between gap-4 rounded-2xl p-5 sm:flex-row sm:items-center">
                <div>
                  <p className="text-sm font-semibold text-inkPrimary">
                    From Cairo to Yogyakarta and Bali
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-inkSecondary">
                    Read the story behind my 21-month fundamentals detour and engineering principles.
                  </p>
                </div>
                <Link
                  href="/about/"
                  className="inline-flex min-h-[42px] shrink-0 items-center gap-1.5 rounded-xl border border-borderSubtle bg-elevated px-4 text-sm font-medium text-inkPrimary transition-colors hover:border-borderStrong"
                >
                  <span>About Me</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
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
