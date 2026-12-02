"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";

export function RouteTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prevPathRef = useRef<string | null>(null);

  useEffect(() => {
    if (prevPathRef.current === null) {
      prevPathRef.current = pathname;
      return;
    }
    if (prevPathRef.current === pathname) return;
    prevPathRef.current = pathname;

    const el = containerRef.current;
    if (!el || typeof el.animate !== "function") return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const animation = el.animate(
      prefersReduced
        ? [{ opacity: 0 }, { opacity: 1 }]
        : [
            { opacity: 0, transform: "translateY(6px)" },
            { opacity: 1, transform: "translateY(0)" },
          ],
      {
        duration: prefersReduced ? 120 : 220,
        easing: "cubic-bezier(0.23, 1, 0.32, 1)",
      }
    );

    return () => animation.cancel();
  }, [pathname]);

  return (
    <div ref={containerRef} className="min-w-0">
      {children}
    </div>
  );
}
