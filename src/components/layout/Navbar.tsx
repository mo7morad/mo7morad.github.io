"use client";

import { ArrowUpRight, FileText, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { AmbientMusic } from "@/components/ui/AmbientMusic";
import { HashLink } from "@/components/ui/HashLink";
import { ReadingProgress } from "@/components/ui/ReadingProgress";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

const NAV_LINKS = [
  { label: "Work", href: "/#work" },
  { label: "Lab", href: "/#lab" },
  { label: "About", href: "/about/" },
  { label: "CV", href: "/cv/" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => {
    if (href.startsWith("/#")) return pathname === "/";
    return pathname === href || pathname === href.slice(0, -1);
  };

  return (
    <header className="no-print sticky top-0 z-50 border-b border-borderSubtle bg-nav backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="group flex items-center gap-2.5 rounded-lg py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-borderStrong bg-surface font-mono text-xs font-semibold tracking-tight text-inkPrimary transition-colors group-hover:border-accent">
              MM
            </span>
            <span className="text-sm font-semibold tracking-tight text-inkPrimary">
              Mohamed Morad
            </span>
          </Link>
          <span className="hidden items-center gap-1.5 rounded-full border border-borderSubtle bg-surface px-2.5 py-1 font-mono text-[11px] text-inkMuted xl:inline-flex">
            <span
              className="animate-calm-pulse h-1.5 w-1.5 rounded-full bg-emerald-500"
              aria-hidden="true"
            />
            Bali · Relocation & Remote
          </span>
        </div>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((item) => {
            const active = isActive(item.href) && !item.href.startsWith("/#");
            return (
              <HashLink
                key={item.href}
                href={item.href}
                className={`inline-flex min-h-[40px] items-center rounded-lg px-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                  active
                    ? "bg-elevated text-inkPrimary"
                    : "text-inkSecondary hover:bg-elevatedSoft hover:text-inkPrimary"
                }`}
              >
                {item.label}
              </HashLink>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="/MohamedMorad_CV.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-h-[44px] items-center gap-1.5 rounded-xl border border-borderSubtle bg-surface px-3.5 text-sm font-medium text-inkPrimary transition-colors hover:border-borderStrong hover:bg-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:inline-flex"
          >
            <FileText className="h-4 w-4 text-accent" aria-hidden="true" />
            <span>Resume PDF</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-inkMuted" aria-hidden="true" />
          </a>
          <AmbientMusic />
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-borderSubtle bg-surface text-inkSecondary transition-colors hover:border-borderStrong hover:text-inkPrimary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-borderSubtle bg-surface px-4 py-4 md:hidden">
          <div className="mb-3 flex items-center gap-2 rounded-lg border border-borderSubtle bg-elevatedSoft px-3 py-2 font-mono text-xs text-inkSecondary">
            <span
              className="animate-calm-pulse h-2 w-2 rounded-full bg-emerald-500"
              aria-hidden="true"
            />
            Bali, Indonesia · Open to Relocation & Remote
          </div>
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <HashLink
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-xl px-3 text-base font-medium text-inkPrimary hover:bg-elevated"
              >
                {item.label}
              </HashLink>
            ))}
            <a
              href="/MohamedMorad_CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-2 flex min-h-[44px] items-center justify-between rounded-xl border border-borderSubtle bg-elevated px-3 text-sm font-medium text-inkPrimary"
            >
              <span className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-accent" aria-hidden="true" />
                Download Resume PDF
              </span>
              <ArrowUpRight className="h-4 w-4 text-inkMuted" aria-hidden="true" />
            </a>
          </nav>
        </div>
      )}
      <ReadingProgress />
    </header>
  );
}
