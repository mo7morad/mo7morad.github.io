"use client";

import { Pause, Play } from "lucide-react";
import Link from "next/link";
import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";

export interface TrippeDemoChapter {
  id: string;
  label: string;
  time: number;
  headline: string;
  description: string;
}

export const TRIPPE_DEMO_CHAPTERS: TrippeDemoChapter[] = [
  {
    id: "gateway",
    label: "01 Gateway",
    time: 0,
    headline: "Warm cream gateway centered on a single destination window.",
    description:
      "Opens on Rio de Janeiro with zero competing overlays: just the unscrimmed PlaceWindow photograph, flying plane wordmark, and one 'Inspire me' action.",
  },
  {
    id: "funnel",
    label: "02 Clay Funnel",
    time: 1.65,
    headline: "Five tactile steps paired with bespoke 3D clay signifiers.",
    description:
      "Companion mode, month window, Beach + Culture vibe pairing, and the live 'Within reach' budget slider filter real destinations without bending unit prices.",
  },
  {
    id: "reveal",
    label: "03 Reveal",
    time: 8.59,
    headline: "Natural-language trip sentence, SSE flight, and BlurHash bloom.",
    description:
      "Sliding the airplane puck streams live Cloudflare Worker milestones across the route arc before blooming open on Cartagena's PlaceWindow hero.",
  },
  {
    id: "ledger",
    label: "04 Cost Ledger",
    time: 14.78,
    headline: "Sensory rationale cards and source-grounded Estimated spending.",
    description:
      "Scrolls into 'Why it's yours' and the verified spending ledger, showing benchmark $189 fares, total range ($1,690 to $2,441), and headroom under the $3,000 budget.",
  },
];

export interface TrippeDemoVideoHandle {
  togglePlayback: () => void;
  seekTo: (seconds: number) => void;
}

interface TrippeDemoVideoProps {
  className?: string;
  aspectClassName?: string;
  onTimeUpdate?: (seconds: number) => void;
  onPlayingChange?: (playing: boolean) => void;
}

export const TrippeDemoVideo = forwardRef<
  TrippeDemoVideoHandle,
  TrippeDemoVideoProps
>(function TrippeDemoVideo(
  {
    className = "",
    aspectClassName = "aspect-[640/1392]",
    onTimeUpdate,
    onPlayingChange,
  },
  ref
) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const userPausedRef = useRef(false);
  const onTimeUpdateRef = useRef(onTimeUpdate);
  const onPlayingChangeRef = useRef(onPlayingChange);

  useEffect(() => {
    onTimeUpdateRef.current = onTimeUpdate;
    onPlayingChangeRef.current = onPlayingChange;
  }, [onTimeUpdate, onPlayingChange]);

  useImperativeHandle(
    ref,
    () => ({
      togglePlayback() {
        const video = videoRef.current;
        if (!video) return;
        if (video.paused) {
          userPausedRef.current = false;
          void video.play().catch(() => {});
        } else {
          userPausedRef.current = true;
          video.pause();
        }
      },
      seekTo(seconds: number) {
        const video = videoRef.current;
        if (!video) return;
        userPausedRef.current = false;
        video.currentTime = seconds;
        void video.play().catch(() => {});
      },
    }),
    []
  );

  useEffect(() => {
    const video = videoRef.current;
    const container = containerRef.current;
    if (!video || !container) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const handlePlay = () => onPlayingChangeRef.current?.(true);
    const handlePause = () => onPlayingChangeRef.current?.(false);
    const handleTimeUpdate = () =>
      onTimeUpdateRef.current?.(video.currentTime);

    video.addEventListener("play", handlePlay);
    video.addEventListener("pause", handlePause);
    video.addEventListener("timeupdate", handleTimeUpdate);

    if (prefersReducedMotion || typeof IntersectionObserver === "undefined") {
      return () => {
        video.removeEventListener("play", handlePlay);
        video.removeEventListener("pause", handlePause);
        video.removeEventListener("timeupdate", handleTimeUpdate);
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !userPausedRef.current) {
            void video.play().catch(() => {});
          } else if (!entry.isIntersecting && !video.paused) {
            video.pause();
          }
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(container);

    return () => {
      observer.disconnect();
      video.removeEventListener("play", handlePlay);
      video.removeEventListener("pause", handlePause);
      video.removeEventListener("timeupdate", handleTimeUpdate);
    };
  }, []);

  return (
    <div ref={containerRef} className={className}>
      <video
        ref={videoRef}
        src="/videos/trippe-demo.mp4"
        poster="/images/trippe/demo-poster.webp"
        muted
        loop
        playsInline
        preload="metadata"
        aria-label="Trippé 2.0 iOS app walkthrough showing the Rio de Janeiro gateway, clay preference funnel, live Cartagena reveal, and verified Estimated spending ledger"
        className={`${aspectClassName} block w-full bg-[#F6F0E9] object-cover`}
      />
    </div>
  );
});

export function TrippeHomeCardVisual() {
  const videoRef = useRef<TrippeDemoVideoHandle | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="relative flex flex-col items-center justify-center rounded-2xl border border-borderSubtle bg-elevatedSoft p-5 sm:p-6">
      <button
        type="button"
        onClick={() => videoRef.current?.togglePlayback()}
        aria-pressed={isPlaying}
        aria-label={
          isPlaying ? "Pause Trippé app walkthrough" : "Play Trippé app walkthrough"
        }
        title={isPlaying ? "Pause walkthrough" : "Play walkthrough"}
        className="absolute top-3.5 right-3.5 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-borderSubtle bg-surface/90 text-inkPrimary shadow-sm backdrop-blur-sm transition-[transform,background-color,border-color] duration-150 hover:border-borderStrong hover:bg-surface active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        {isPlaying ? (
          <Pause className="h-3.5 w-3.5" aria-hidden="true" />
        ) : (
          <Play className="h-3.5 w-3.5 translate-x-[0.5px]" aria-hidden="true" />
        )}
      </button>

      <Link
        href="/work/trippe/"
        aria-label="Open Trippé case study"
        className="group/visual block rounded-[2.2rem] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        <div className="w-full max-w-[196px] rounded-[2.1rem] border-[5px] border-zinc-800 bg-black p-1.5 shadow-device transition-transform duration-150 ease-out group-hover/visual:scale-[1.015] dark:border-zinc-700">
          <TrippeDemoVideo
            ref={videoRef}
            onPlayingChange={setIsPlaying}
            className="overflow-hidden rounded-[1.55rem]"
          />
        </div>
      </Link>

      <div className="mt-3.5 flex w-full items-center justify-between gap-2 font-mono text-xs text-inkMuted">
        <span>iOS 26 · SwiftUI</span>
        <span>Live on App Store</span>
      </div>
    </div>
  );
}
