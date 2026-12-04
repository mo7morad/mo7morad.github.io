"use client";

import { ArrowUpRight, FileText, Github, Linkedin } from "lucide-react";
import Link from "next/link";
import { usePortfolioVersion } from "@/components/preview/VersionProvider";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { HashLink } from "@/components/ui/HashLink";
import { PROFILE } from "@/data/profile";
import { VERSION_COPY } from "@/data/versionCopy";

export function Footer() {
  const { version } = usePortfolioVersion();
  const copy = VERSION_COPY[version];
  const footerHeadingClass =
    version === "v5"
      ? "font-serif text-3xl font-normal tracking-[-0.018em] sm:text-[2.25rem]"
      : version === "v1" || version === "v3"
        ? "font-serif text-2xl font-normal tracking-[-0.015em] sm:text-3xl"
        : "font-serif text-2xl font-semibold tracking-[-0.025em] sm:text-3xl";

  return (
    <footer className="no-print border-t border-borderSubtle bg-canvas">
      <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="surface-static rounded-2xl p-6 sm:p-10">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="min-w-0 max-w-lg">
              <p className="font-mono text-xs uppercase tracking-widest text-accent">
                {copy.footerEyebrow}
              </p>
              <h2
                className={`mt-2 leading-[1.14] text-inkPrimary [text-wrap:balance] ${footerHeadingClass}`}
              >
                {copy.footerHeading}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-inkSecondary [text-wrap:pretty] sm:text-base">
                {PROFILE.availabilityNote}
              </p>
            </div>

            <div className="flex shrink-0 flex-col items-start gap-3 lg:items-end">
              <CopyEmailButton email={PROFILE.email} />
              <div className="flex flex-wrap items-center gap-2 lg:flex-nowrap lg:justify-end">
                <a
                  href="/MohamedMorad_CV.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-xl border border-borderSubtle bg-elevatedSoft px-3.5 text-sm font-medium text-inkPrimary transition-[transform,background-color,border-color] duration-150 hover:border-borderStrong hover:bg-elevated active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <FileText className="h-4 w-4 text-accent" aria-hidden="true" />
                  Download CV
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="me noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-xl border border-borderSubtle bg-surface px-3.5 text-sm font-medium text-inkSecondary transition-[transform,border-color,color] duration-150 hover:border-borderStrong hover:text-inkPrimary active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  GitHub
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="me noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-xl border border-borderSubtle bg-surface px-3.5 text-sm font-medium text-inkSecondary transition-[transform,border-color,color] duration-150 hover:border-borderStrong hover:text-inkPrimary active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                  LinkedIn
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-borderSubtle pt-6 text-xs text-inkMuted sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Mohamed (Moe) Morad · Bali, Indonesia (UTC+8)</p>
          <div className="flex flex-wrap items-center gap-5">
            <HashLink
              href="/#work"
              className="rounded px-1 py-0.5 transition-colors duration-150 hover:text-inkPrimary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              Case Studies
            </HashLink>
            <HashLink
              href="/#foundations"
              className="rounded px-1 py-0.5 transition-colors duration-150 hover:text-inkPrimary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              Foundations
            </HashLink>
            <HashLink
              href="/#lab"
              className="rounded px-1 py-0.5 transition-colors duration-150 hover:text-inkPrimary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              Engineering Lab
            </HashLink>
            <Link
              href="/about/"
              className="rounded px-1 py-0.5 transition-colors duration-150 hover:text-inkPrimary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              About
            </Link>
            <Link
              href="/cv/"
              className="rounded px-1 py-0.5 transition-colors duration-150 hover:text-inkPrimary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              CV
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
