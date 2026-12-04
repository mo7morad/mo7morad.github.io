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
      : "bg-surface text-inkPrimary border border-borderStrong/80 hover:border-accent hover:text-accent";

  return (
    <div className={`inline-flex flex-wrap items-center gap-2 ${className}`}>
      <span className="sr-only" role="status" aria-live="polite">
        {copied ? `Email ${email} copied to clipboard` : ""}
      </span>
      <a
        href={`mailto:${email}`}
        title={`Email ${email}`}
        className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-[transform,opacity,background-color,border-color,color] duration-150 ease-out active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${baseStyles}`}
      >
        <Mail className="h-4 w-4 shrink-0 opacity-85" aria-hidden="true" />
        <span>{email}</span>
      </a>
      <button
        type="button"
        onClick={handleCopy}
        aria-label={copied ? `Copied ${email}` : `Copy ${email} to clipboard`}
        className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-borderStrong/80 bg-surface px-3.5 text-sm font-medium text-inkPrimary transition-[transform,border-color,color] duration-150 hover:border-accent hover:text-accent active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        {copied ? (
          <>
            <Check className="h-4 w-4 shrink-0 text-statusSuccess" aria-hidden="true" />
            <span>Copied</span>
          </>
        ) : (
          <>
            <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Copy</span>
          </>
        )}
      </button>
    </div>
  );
}
