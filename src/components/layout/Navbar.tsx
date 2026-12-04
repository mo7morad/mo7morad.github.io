"use client";

import { ArrowUpRight, FileText, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { usePortfolioVersion } from "@/components/preview/VersionProvider";
import { AmbientMusic } from "@/components/ui/AmbientMusic";
import { BrandMark } from "@/components/ui/BrandMark";
import { HashLink } from "@/components/ui/HashLink";
import { ReadingProgress } from "@/components/ui/ReadingProgress";

const NAV_LINKS = [
  { label: "Work", href: "/#work", sectionId: "work" },
  { label: "Foundations", href: "/#foundations", sectionId: "foundations" },
  { label: "Lab", href: "/#lab", sectionId: "lab" },
  { label: "About", href: "/about/" },
  { label: "CV", href: "/cv/" },
];

export function Navbar() {
  const pathname = usePathname();
  const { version } = usePortfolioVersion();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (pathname !== "/") {
      const rafId = window.requestAnimationFrame(() => setActiveSection(null));
      return () => window.cancelAnimationFrame(rafId);
    }

    const sectionIds = ["work", "foundations", "lab"];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const visibleMap = new Map<string, boolean>();

    const updateFromScroll = () => {
      if (window.scrollY < 260) {
        setActiveSection(null);
        return;
      }
      for (const id of [...sectionIds].reverse()) {
        if (visibleMap.get(id)) {
          setActiveSection(id);
          return;
        }
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visibleMap.set(entry.target.id, entry.isIntersecting);
        }
        updateFromScroll();
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: 0,
      }
    );

    elements.forEach((el) => observer.observe(el));
    window.addEventListener("scroll", updateFromScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateFromScroll);
    };
  }, [pathname, version]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const getActiveState = (item: (typeof NAV_LINKS)[number]): "page" | "location" | undefined => {
    if (item.sectionId) {
      if (item.sectionId === "work" && pathname.startsWith("/work")) {
        return "page";
      }
      if (pathname === "/" && activeSection === item.sectionId) {
        return "location";
      }
      return undefined;
    }
    const normalizedPath = pathname.endsWith("/") ? pathname : `${pathname}/`;
    return normalizedPath === item.href ? "page" : undefined;
  };

  const handleBrandClick = () => {
    setMobileOpen(false);
    if (pathname === "/") {
      const prefersReduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({
        top: 0,
        behavior: prefersReduced ? "auto" : "smooth",
      });
    }
  };

  return (
    <header className="no-print site-header sticky top-0 z-50 border-b border-borderSubtle bg-nav backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          onClick={handleBrandClick}
          aria-label="Mohamed Morad, go to homepage"
          className="group inline-flex items-center gap-2.5 rounded-lg py-1 pr-1.5 text-[15px] font-semibold tracking-[-0.015em] text-inkPrimary transition-colors duration-150 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <BrandMark className="h-7 w-7 shrink-0 transition-transform duration-150 ease-out group-hover:scale-[1.04] group-active:scale-[0.96]" />
          <span>Mohamed Morad</span>
        </Link>

        <div className="flex items-center gap-1 sm:gap-2">
          <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((item) => {
              const ariaCurrent = getActiveState(item);
              const isActive = Boolean(ariaCurrent);
              return (
                <HashLink
                  key={item.href}
                  href={item.href}
                  aria-current={ariaCurrent}
                  className={`inline-flex min-h-[38px] items-center rounded-lg px-3 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                    isActive
                      ? "bg-elevated text-inkPrimary"
                      : "text-inkSecondary hover:bg-elevatedSoft hover:text-inkPrimary"
                  }`}
                >
                  {item.label}
                </HashLink>
              );
            })}
          </nav>

          <div className="hidden h-4 w-px bg-borderSubtle md:mx-1 md:block" aria-hidden="true" />

          <div className="flex items-center gap-1">
            <AmbientMusic />
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-inkSecondary transition-[transform,background-color,color] duration-150 hover:bg-elevated hover:text-inkPrimary active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent md:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div className="absolute inset-x-0 top-full z-40 border-b border-borderSubtle bg-surface px-4 py-4 shadow-lg md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => {
              const ariaCurrent = getActiveState(item);
              const isActive = Boolean(ariaCurrent);
              return (
                <HashLink
                  key={item.href}
                  href={item.href}
                  aria-current={ariaCurrent}
                  onClick={() => setMobileOpen(false)}
                  className={`flex min-h-[44px] items-center rounded-xl px-3 text-base font-medium transition-colors duration-150 ${
                    isActive
                      ? "bg-elevated text-inkPrimary"
                      : "text-inkSecondary hover:bg-elevatedSoft hover:text-inkPrimary"
                  }`}
                >
                  {item.label}
                </HashLink>
              );
            })}
            <a
              href="/MohamedMorad_CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-2 flex min-h-[44px] items-center justify-between rounded-xl border border-borderSubtle bg-elevatedSoft px-3 text-sm font-medium text-inkPrimary transition-colors duration-150 hover:border-borderStrong"
            >
              <span className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-accent" aria-hidden="true" />
                Download CV (PDF)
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
