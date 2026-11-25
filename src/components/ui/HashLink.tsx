"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from "react";

interface HashLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  href: string;
  children: ReactNode;
}

function extractHashTarget(href: string): string | null {
  if (href.startsWith("#") && href.length > 1) {
    return href.slice(1);
  }
  if (href.startsWith("/#") && href.length > 2) {
    return href.slice(2);
  }
  return null;
}

export function HashLink({ href, onClick, children, ...props }: HashLinkProps) {
  const pathname = usePathname();
  const hashId = extractHashTarget(href);

  if (hashId && pathname === "/") {
    const handleAnchorClick = (event: MouseEvent<HTMLAnchorElement>) => {
      event.preventDefault();
      const target = document.getElementById(hashId);
      if (target) {
        const prefersReduced =
          typeof window !== "undefined" &&
          window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        target.scrollIntoView({
          behavior: prefersReduced ? "auto" : "smooth",
          block: "start",
        });
        window.history.replaceState(null, "", `#${hashId}`);
      }
      onClick?.(event);
    };

    return (
      <a href={`#${hashId}`} onClick={handleAnchorClick} {...props}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} onClick={onClick} {...props}>
      {children}
    </Link>
  );
}
