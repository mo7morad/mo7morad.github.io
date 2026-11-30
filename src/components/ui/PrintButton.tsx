"use client";

import { Printer } from "lucide-react";

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-borderSubtle bg-surface px-4 text-sm font-medium text-inkPrimary transition-[transform,background-color,border-color] duration-150 hover:border-borderStrong hover:bg-elevated active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
    >
      <Printer className="h-4 w-4 text-inkSecondary" aria-hidden="true" />
      <span>Print View</span>
    </button>
  );
}
