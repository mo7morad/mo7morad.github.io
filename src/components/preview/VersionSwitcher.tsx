"use client";

import { ChevronDown, Layers } from "lucide-react";
import { useState } from "react";
import {
  usePortfolioVersion,
  VERSION_META,
} from "@/components/preview/VersionProvider";

export function VersionSwitcher() {
  const { version, setVersion } = usePortfolioVersion();
  const [collapsed, setCollapsed] = useState(false);

  const activeMeta =
    VERSION_META.find((item) => item.id === version) ?? VERSION_META[0];

  if (collapsed) {
    return (
      <div className="no-print fixed bottom-4 right-4 z-[60]">
        <button
          type="button"
          onClick={() => setCollapsed(false)}
          aria-label="Expand portfolio version switcher"
          className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-borderStrong bg-surface/95 px-3.5 py-2 font-mono text-xs font-medium text-inkPrimary shadow-xl backdrop-blur-xl transition-[transform,border-color] duration-150 hover:border-accent active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <Layers className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
          <span>{activeMeta.shortLabel}</span>
        </button>
      </div>
    );
  }

  return (
    <aside
      aria-label="Portfolio design version switcher"
      className="no-print fixed bottom-4 left-1/2 z-[60] max-w-[calc(100vw-0.75rem)] -translate-x-1/2"
    >
      <div className="flex items-center gap-0.5 rounded-full border border-borderStrong bg-surface/95 p-1 shadow-xl backdrop-blur-xl sm:gap-1 sm:p-1.5">
        <span className="hidden items-center gap-1.5 pl-2.5 pr-1 font-mono text-[11px] text-inkMuted md:inline-flex">
          <Layers className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
          <span>Design</span>
        </span>

        <div
          role="group"
          aria-label="Choose design version"
          className="flex items-center gap-0.5 sm:gap-1"
        >
          {VERSION_META.map((item) => {
            const isActive = item.id === version;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setVersion(item.id)}
                aria-pressed={isActive}
                title={`${item.label} (${item.tagline}) · Shortcut ${item.shortcut}`}
                className={`inline-flex min-h-[34px] items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 font-mono text-[11px] font-medium transition-[transform,background-color,color] duration-150 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:min-h-[36px] sm:px-3 sm:text-xs ${
                  isActive
                    ? "bg-inkPrimary text-canvas"
                    : "text-inkSecondary hover:bg-elevated hover:text-inkPrimary"
                }`}
              >
                <span
                  className="relative flex h-3 w-3 shrink-0 overflow-hidden rounded-full border border-borderStrong/80"
                  aria-hidden="true"
                >
                  <span
                    className="h-full w-1/2"
                    style={{ backgroundColor: item.canvasSwatch }}
                  />
                  <span
                    className="h-full w-1/2"
                    style={{ backgroundColor: item.accentSwatch }}
                  />
                </span>
                <span className="sm:hidden">{item.mobileLabel}</span>
                <span className="hidden sm:inline">{item.shortLabel}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setCollapsed(true)}
          aria-label="Collapse version switcher"
          title="Minimize switcher"
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-inkMuted transition-colors duration-150 hover:bg-elevated hover:text-inkPrimary active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <ChevronDown className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </aside>
  );
}
