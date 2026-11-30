"use client";

import { Check, Copy, Mail } from "lucide-react";
import { useState } from "react";

interface CopyEmailButtonProps {
  email: string;
  variant?: "primary" | "subtle";
  className?: string;
}

export function CopyEmailButton({
  email,
  variant = "primary",
  className = "",
}: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  const baseStyles =
    variant === "primary"
      ? "bg-inkPrimary text-canvas hover:opacity-90 border border-transparent"
      : "bg-surface text-inkPrimary border border-borderSubtle hover:border-borderStrong";

  return (
    <div className={`inline-flex flex-wrap items-center gap-2 ${className}`}>
      <span className="sr-only" role="status" aria-live="polite">
        {copied ? `Email ${email} copied to clipboard` : ""}
      </span>
      <button
        type="button"
        onClick={handleCopy}
        className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-[transform,opacity,background-color,border-color,color] duration-150 ease-out active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${baseStyles}`}
      >
        {copied ? (
          <>
            <Check className="h-4 w-4 text-emerald-500" aria-hidden="true" />
            <span>Copied {email}</span>
          </>
        ) : (
          <>
            <Copy className="h-4 w-4 opacity-80" aria-hidden="true" />
            <span>{email}</span>
          </>
        )}
      </button>
      <a
        href={`mailto:${email}`}
        aria-label={`Open email client for ${email}`}
        className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-borderSubtle bg-surface text-inkSecondary transition-[transform,border-color,color] duration-150 hover:border-borderStrong hover:text-inkPrimary active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        <Mail className="h-4 w-4" aria-hidden="true" />
      </a>
    </div>
  );
}
