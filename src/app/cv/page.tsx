import { Download, ExternalLink, Mail } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { PrintButton } from "@/components/ui/PrintButton";
import { PROFILE } from "@/data/profile";
import { CASE_STUDIES, FOUNDATIONS_ROADMAP, LAB_PROJECTS } from "@/data/projects";
import { OG_IMAGE_PATH } from "@/lib/site";
import { buildCvJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Curriculum Vitae",
  description:
    "Curriculum Vitae for Mohamed (Moe) Morad: backend and iOS software engineer (Cloudflare Workers, PostgreSQL, Swift 6, C#/.NET).",
  alternates: {
    canonical: "/cv/",
  },
  openGraph: {
    title: "Curriculum Vitae · Mohamed (Moe) Morad",
    description:
      "Structured CV and downloadable PDF for Mohamed (Moe) Morad, covering backend architecture, native Apple platforms, applied AI, and C#/.NET.",
    url: "/cv/",
    type: "profile",
    images: [
      {
        url: OG_IMAGE_PATH,
        width: 1200,
        height: 630,
        alt: "Mohamed (Moe) Morad · Curriculum Vitae",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Curriculum Vitae · Mohamed (Moe) Morad",
    description:
      "Backend, systems, Apple platforms, and applied AI engineering CV for Mohamed (Moe) Morad.",
    images: [OG_IMAGE_PATH],
  },
};

export default function CvPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <JsonLd data={buildCvJsonLd()} />
      {/* Action Bar */}
      <div className="no-print mb-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-borderSubtle bg-surface p-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-inkMuted">
            Curriculum Vitae
          </p>
          <p className="mt-0.5 text-sm text-inkSecondary">
            View structured resume below or download the standalone PDF.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <PrintButton />
          <a
            href="/MohamedMorad_CV.pdf"
            download="MohamedMorad_CV.pdf"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-inkPrimary px-4 text-sm font-medium text-canvas transition-[transform,opacity] duration-150 hover:opacity-90 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Download PDF</span>
          </a>
        </div>
      </div>

      {/* Resume Sheet */}
      <div className="surface-static rounded-3xl p-6 sm:p-10">
        {/* Top Header */}
        <header className="border-b border-borderSubtle pb-6">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-baseline">
            <h1 className="font-serif text-3xl font-semibold tracking-[-0.025em] text-inkPrimary [text-wrap:balance]">
              {PROFILE.name}
            </h1>
            <p className="font-mono text-xs uppercase tracking-wider text-inkMuted">
              {PROFILE.location} ({PROFILE.timezone}) · {PROFILE.languages}
            </p>
          </div>
          <p className="mt-1 text-base font-medium text-inkSecondary">
            {PROFILE.title} · {PROFILE.availability}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-inkSecondary">
            <a
              href={`mailto:${PROFILE.email}`}
              className="link-interactive inline-flex items-center gap-1.5 rounded px-0.5 font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{PROFILE.email}</span>
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="me noopener noreferrer"
              className="link-interactive inline-flex items-center gap-1.5 rounded px-0.5 font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <GitHubIcon className="h-3.5 w-3.5 shrink-0" />
              <span>github.com/{PROFILE.githubHandle}</span>
              <ExternalLink className="no-print h-3 w-3 shrink-0" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="me noopener noreferrer"
              className="link-interactive inline-flex items-center gap-1.5 rounded px-0.5 font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <LinkedInIcon className="h-3.5 w-3.5 shrink-0" />
              <span>linkedin.com/{PROFILE.linkedinHandle}</span>
              <ExternalLink className="no-print h-3 w-3 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </header>

        {/* Summary */}
        <section className="mt-7 space-y-2">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-inkMuted">
            Professional Summary
          </h2>
          <p className="text-sm leading-relaxed text-inkSecondary sm:text-base">
            Mohamed (Moe) Morad is a backend-focused software engineer and Apple Developer Academy
            @ BINUS Bali learner (Cohort 2026) with hands-on experience building edge services,
            relational data pipelines, C#/.NET systems, and C++ foundations. Sole builder of Trippé
            (live App Store travel platform backed by Cloudflare Workers and PostgreSQL), owner of
            Sortla&apos;s decision engine and PCC benchmarks, architect of Digitale&apos;s AGENTS.md
            agentic workflow and CloudKit persistence layer, and author of a 3-tier C#/.NET + SQL
            Server licensing system.
          </p>
        </section>

        {/* Skills */}
        <section className="mt-8 space-y-3">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-inkMuted">
            Technical Skills
          </h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {PROFILE.skillGroups.map((group) => (
              <div
                key={group.category}
                className="rounded-xl border border-borderSubtle bg-elevatedSoft p-3.5"
              >
                <p className="text-xs font-semibold text-inkPrimary">{group.category}</p>
                <p className="mt-1 font-mono text-xs leading-relaxed text-inkSecondary">
                  {group.items.join(" · ")}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Selected Projects */}
        <section className="mt-8 space-y-5">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-inkMuted">
            Selected Engineering Work
          </h2>
          <div className="space-y-5">
            {CASE_STUDIES.map((study) => (
              <div
                key={study.slug}
                className="border-b border-borderSubtle pb-5 last:border-b-0 last:pb-0"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <Link
                      href={`/work/${study.slug}/`}
                      className="link-interactive inline-flex items-center gap-1.5 text-base font-semibold"
                    >
                      <span>{study.title}</span>
                      <span className="font-normal text-inkSecondary">· {study.subtitle}</span>
                    </Link>
                  </div>
                  <span className="font-mono text-xs text-inkMuted">{study.period}</span>
                </div>
                <p className="mt-0.5 text-xs text-inkMuted">
                  {study.role} · {study.stack.slice(0, 6).join(", ")}
                </p>
                <ul className="mt-2.5 space-y-1.5 text-sm text-inkSecondary">
                  {study.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Backend Fundamentals */}
        <section className="mt-8 space-y-2.5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-inkMuted">
              Backend Fundamentals · {FOUNDATIONS_ROADMAP.period}
            </h2>
            <a
              href={FOUNDATIONS_ROADMAP.codingRepoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="link-interactive inline-flex items-center gap-1 font-mono text-xs font-medium"
            >
              <span>See Foundations Work (README)</span>
              <ExternalLink className="no-print h-3 w-3 shrink-0" aria-hidden="true" />
            </a>
          </div>
          <p className="text-sm leading-relaxed text-inkSecondary">
            {FOUNDATIONS_ROADMAP.summary} Highlights include custom C++ data structures, 1,329
            solved algorithmic problems, SQL Server schema design, and the{" "}
            <strong className="text-inkPrimary">{FOUNDATIONS_ROADMAP.capstone.title}</strong>.
          </p>
        </section>

        {/* Additional Applied Work */}
        <section className="mt-8 space-y-3">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-inkMuted">
            Additional Applied Work
          </h2>
          <div className="grid gap-3 sm:grid-cols-3">
            {LAB_PROJECTS.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-borderSubtle bg-elevatedSoft p-3.5"
              >
                <p className="text-sm font-semibold text-inkPrimary">{item.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-inkSecondary">{item.summary}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section className="mt-8 space-y-4">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-inkMuted">
            Experience &amp; Leadership
          </h2>
          {PROFILE.experience.map((exp) => (
            <div key={exp.organization} className="space-y-1.5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="text-sm font-semibold text-inkPrimary">
                  {exp.organization} ·{" "}
                  <span className="font-normal text-inkSecondary">{exp.role}</span>
                </p>
                <span className="font-mono text-xs text-inkMuted">{exp.period}</span>
              </div>
              <p className="text-xs font-semibold text-inkPrimary">{exp.highlight}</p>
              <ul className="space-y-1 text-sm text-inkSecondary">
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
        </section>

        {/* Education & Honors */}
        <section className="mt-8 space-y-3 border-t border-borderSubtle pt-6">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-inkMuted">
            Education &amp; Recognition
          </h2>
          {PROFILE.education.map((edu) => (
            <div key={edu.institution} className="space-y-1">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="text-sm font-semibold text-inkPrimary">
                  {edu.institution} · {edu.degree}
                </p>
                <span className="font-mono text-xs text-inkMuted">{edu.period}</span>
              </div>
              <p className="text-sm text-inkSecondary">
                GPA: <strong className="text-inkPrimary">{edu.gpa}</strong> ·{" "}
                {edu.details[0]}
              </p>
            </div>
          ))}
          <p className="pt-1 text-sm text-inkSecondary">
            <strong className="text-inkPrimary">Recognition:</strong> UII Informatics Expo 2025:
            2nd Place, Web Development (2024 Finalist) · Gold Prize, Passage to ASEAN (2025) ·
            McKinsey Forward Program (2026) ·{" "}
            <a
              href={PROFILE.certificatesUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="link-interactive inline-flex items-center gap-1 font-medium"
            >
              <span>25 course certificates</span>
              <ExternalLink className="no-print h-3 w-3 shrink-0" aria-hidden="true" />
            </a>{" "}
            &amp; 1,329 algorithmic problems solved.
          </p>
        </section>
      </div>
    </div>
  );
}
