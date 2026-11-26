import { ArrowUpRight, FileText, Github, Linkedin } from "lucide-react";
import Link from "next/link";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { HashLink } from "@/components/ui/HashLink";
import { PROFILE } from "@/data/profile";

export function Footer() {
  return (
    <footer className="no-print border-t border-borderSubtle bg-canvas">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="surface-card rounded-2xl p-6 sm:p-10">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="min-w-0 max-w-lg">
              <p className="font-mono text-xs uppercase tracking-widest text-accent">
                Get in touch
              </p>
              <h2 className="mt-2 font-serif text-2xl font-normal tracking-[-0.015em] text-inkPrimary sm:text-3xl">
                Need an engineer who can take a system from database to shipped app?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-inkSecondary sm:text-base">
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
                  className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-xl border border-borderSubtle bg-elevatedSoft px-3.5 text-sm font-medium text-inkPrimary transition-colors hover:border-borderStrong hover:bg-elevated"
                >
                  <FileText className="h-4 w-4 text-accent" aria-hidden="true" />
                  Download CV
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-xl border border-borderSubtle bg-surface px-3.5 text-sm font-medium text-inkSecondary transition-colors hover:border-borderStrong hover:text-inkPrimary"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  GitHub
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-xl border border-borderSubtle bg-surface px-3.5 text-sm font-medium text-inkSecondary transition-colors hover:border-borderStrong hover:text-inkPrimary"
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
          <p>© {new Date().getFullYear()} Mohamed Morad · Bali, Indonesia · Take your time</p>
          <div className="flex flex-wrap items-center gap-5">
            <HashLink href="/#work" className="hover:text-inkPrimary">
              Case Studies
            </HashLink>
            <HashLink href="/#lab" className="hover:text-inkPrimary">
              Engineering Lab
            </HashLink>
            <Link href="/about/" className="hover:text-inkPrimary">
              About
            </Link>
            <Link href="/cv/" className="hover:text-inkPrimary">
              CV
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
