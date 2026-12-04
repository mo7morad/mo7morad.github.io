import { Download, ExternalLink } from "lucide-react";
import Link from "next/link";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { HashLink } from "@/components/ui/HashLink";
import { PROFILE } from "@/data/profile";

export function Footer() {
  return (
    <footer className="no-print border-t border-borderSubtle bg-canvas">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="surface-static rounded-2xl p-6 sm:p-10">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="min-w-0 max-w-xl">
              <p className="font-mono text-xs uppercase tracking-widest text-inkMuted">
                Get in touch
              </p>
              <h2 className="mt-2 font-serif text-2xl font-semibold leading-[1.14] tracking-[-0.025em] text-inkPrimary [text-wrap:balance] sm:text-3xl">
                Looking for a backend-grounded engineer who ships end to end?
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
                  className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-xl border border-borderStrong/80 bg-elevatedSoft px-3.5 text-sm font-medium text-inkPrimary transition-[transform,background-color,border-color,color] duration-150 hover:border-accent hover:bg-surface hover:text-accent active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Download CV (PDF)</span>
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="me noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-xl border border-borderSubtle bg-surface px-3.5 text-sm font-medium text-inkPrimary transition-[transform,border-color,color] duration-150 hover:border-accent hover:text-accent active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <GitHubIcon className="h-4 w-4 shrink-0" />
                  <span>GitHub</span>
                  <ExternalLink className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="me noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-xl border border-borderSubtle bg-surface px-3.5 text-sm font-medium text-inkPrimary transition-[transform,border-color,color] duration-150 hover:border-accent hover:text-accent active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <LinkedInIcon className="h-4 w-4 shrink-0" />
                  <span>LinkedIn</span>
                  <ExternalLink className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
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
              className="rounded px-1 py-0.5 text-inkSecondary transition-colors duration-150 hover:text-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              Case Studies
            </HashLink>
            <HashLink
              href="/#foundations"
              className="rounded px-1 py-0.5 text-inkSecondary transition-colors duration-150 hover:text-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              Foundations
            </HashLink>
            <HashLink
              href="/#lab"
              className="rounded px-1 py-0.5 text-inkSecondary transition-colors duration-150 hover:text-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              Engineering Lab
            </HashLink>
            <Link
              href="/about/"
              className="rounded px-1 py-0.5 text-inkSecondary transition-colors duration-150 hover:text-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              About
            </Link>
            <Link
              href="/cv/"
              className="rounded px-1 py-0.5 text-inkSecondary transition-colors duration-150 hover:text-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              CV
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
