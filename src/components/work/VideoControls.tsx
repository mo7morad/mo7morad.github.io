"use client";

import { Pause, Play } from "lucide-react";
import { type RefObject, useCallback, useEffect, useRef } from "react";

/**
 * Automatically plays a muted video when it enters the viewport and pauses it
 * when it leaves, respecting `prefers-reduced-motion` and explicit user pauses.
 */
export function useAutoPlayInView(
  videoRef: RefObject<HTMLVideoElement | null>,
  enabled = true
) {
  const userPausedRef = useRef(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !enabled) return;
    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            if (!userPausedRef.current && video.paused) {
              void video.play().catch(() => {});
            }
          } else if (!video.paused) {
            video.pause();
          }
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, [videoRef, enabled]);

  const togglePlayback = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      userPausedRef.current = false;
      void video.play().catch(() => {});
    } else {
      userPausedRef.current = true;
      video.pause();
    }
  }, [videoRef]);

  const resetUserPaused = useCallback(() => {
    userPausedRef.current = false;
  }, []);

  return { togglePlayback, resetUserPaused };
}

interface VideoOverlayPlayButtonProps {
  isPlaying: boolean;
  onToggle: () => void;
  ariaLabel: string;
  title: string;
  positionClassName?: string;
}

/**
 * Consistent overlay play/pause button anchored in the top-right corner of
 * portfolio video cards.
 */
export function VideoOverlayPlayButton({
  isPlaying,
  onToggle,
  ariaLabel,
  title,
  positionClassName = "top-3 right-3",
}: VideoOverlayPlayButtonProps) {
  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        onToggle();
      }}
      aria-pressed={isPlaying}
      aria-label={ariaLabel}
      title={title}
      className={`absolute ${positionClassName} z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-zinc-900/80 text-white shadow-sm backdrop-blur-sm transition-[transform,background-color] duration-150 hover:bg-zinc-900 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent`}
    >
      {isPlaying ? (
        <Pause className="h-4 w-4" aria-hidden="true" />
      ) : (
        <Play className="h-4 w-4 translate-x-[0.5px]" aria-hidden="true" />
      )}
    </button>
  );
}
