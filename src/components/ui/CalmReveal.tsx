"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

interface CalmRevealProps {
  children: ReactNode;
  delayMs?: number;
  className?: string;
}

export function CalmReveal({ children, delayMs = 0, className = "" }: CalmRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  // Default visible=true so SSR HTML and initial crawler DOM never contain opacity-0 blocks.
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const rect = el.getBoundingClientRect();
    // Only stage a subtle reveal for elements strictly below the initial viewport fold.
    if (rect.top <= window.innerHeight * 0.95) {
      return;
    }

    const rafId = window.requestAnimationFrame(() => setVisible(false));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      {
        threshold: 0.02,
        rootMargin: "0px 0px 48px 0px",
      }
    );

    observer.observe(el);
    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={ref}
      style={{
        transitionDuration: "320ms",
        transitionTimingFunction: "cubic-bezier(0.23, 1, 0.32, 1)",
        transitionDelay: `${delayMs}ms`,
      }}
      className={`transition-[transform,opacity] motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
        visible ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
      } ${className}`}
    >
      {children}
    </div>
  );
}
