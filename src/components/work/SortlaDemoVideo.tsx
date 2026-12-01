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

export interface SortlaDemoChapter {
  id: string;
  label: string;
  time: number;
  signal: string;
  headline: string;
  description: string;
}

export const SORTLA_DEMO_CHAPTERS: SortlaDemoChapter[] = [
  {
    id: "organic",
    label: "01 Organic",
    time: 0,
    signal: "Core ML YOLOv8 · Organic Lock",
    headline: "Overhead tracking locks onto organic waste before napkin boundary tension.",
    description:
      "Tracks food waste at 82% to 89% confidence, then captures the exact real-world moment soiled tissue overlap drops confidence into boundary ambiguity.",
  },
  {
    id: "residual",
    label: "02 Residual",
    time: 5.1,
    signal: "Stable Track · 88% to 89%",
    headline: "Steady residual classification across unobstructed hand motion.",
    description:
      "Holds a continuous residual lock (88% to 89%) as the user moves toward the three-bin kiosk without single-frame class flicker.",
  },
  {
    id: "multi-item",
    label: "03 Multi-Item",
    time: 10.1,
    signal: "Concurrent Dual-Class Tracking",
    headline: "Tracks clean cardboard (96%) alongside concurrent residual and recyclable items.",
    description:
      "Transitions from plastic bag detection (80%) and cardboard (96%) into simultaneous multi-object tracking across two active waste classes in one frame.",
  },
  {
    id: "flip-gate",
    label: "04 Flip & Lid Gate",
    time: 16.5,
    signal: "BeliefEngine + AprilTag Gate",
    headline: "AprilTag drawer gating and BeliefEngine resolve a flipping aluminum can.",
    description:
      "Top-left AprilTag fiducial strips gate lid state while the rotated can briefly reads 61% residual before BeliefEngine locks onto 88% to 90% recyclable and logs uncertain frames to PCC.",
  },
];

export interface SortlaDemoVideoHandle {
  togglePlayback: () => void;
  seekTo: (seconds: number) => void;
}

interface SortlaDemoVideoProps {
  className?: string;
  aspectClassName?: string;
  onTimeUpdate?: (seconds: number) => void;
  onPlayingChange?: (playing: boolean) => void;
}

export const SortlaDemoVideo = forwardRef<
  SortlaDemoVideoHandle,
  SortlaDemoVideoProps
>(function SortlaDemoVideo(
  {
    className = "",
    aspectClassName = "aspect-video",
    onTimeUpdate,
    onPlayingChange,
  },
  ref
) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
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
          void video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      seekTo(seconds: number) {
        const video = videoRef.current;
        if (!video) return;
        video.currentTime = seconds;
        void video.play().catch(() => {});
      },
    }),
    []
  );

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handlePlay = () => onPlayingChangeRef.current?.(true);
    const handlePause = () => onPlayingChangeRef.current?.(false);
    const handleTimeUpdate = () =>
      onTimeUpdateRef.current?.(video.currentTime);

    video.addEventListener("play", handlePlay);
    video.addEventListener("pause", handlePause);
    video.addEventListener("timeupdate", handleTimeUpdate);

    return () => {
      video.removeEventListener("play", handlePlay);
      video.removeEventListener("pause", handlePause);
      video.removeEventListener("timeupdate", handleTimeUpdate);
    };
  }, []);

  return (
    <div className={className}>
      <video
        ref={videoRef}
        src="/videos/sortla-demo.mp4"
        poster="/images/sortla/demo-poster.webp"
        muted
        loop
        playsInline
        preload="none"
        aria-label="Sortla overhead kiosk computer vision feed tracking organic, residual, multi-item, and flipping aluminum can detections with AprilTag drawer gating"
        className={`${aspectClassName} block w-full bg-zinc-950 object-cover`}
      >
        <track
          kind="captions"
          srcLang="en"
          label="English descriptions"
          src="/videos/sortla-demo.vtt"
        />
      </video>
    </div>
  );
});

export function SortlaHomeCardVisual() {
  const videoRef = useRef<SortlaDemoVideoHandle | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="rounded-2xl border border-borderSubtle bg-elevatedSoft p-4 sm:p-5">
      <div className="relative overflow-hidden rounded-xl border-2 border-zinc-800 bg-zinc-950 shadow-device dark:border-zinc-700">
        <button
          type="button"
          onClick={() => videoRef.current?.togglePlayback()}
          aria-pressed={isPlaying}
          aria-label={
            isPlaying ? "Pause Sortla CV feed" : "Play Sortla CV feed"
          }
          title={isPlaying ? "Pause CV feed" : "Play CV feed"}
          className="absolute top-3 right-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-zinc-900/80 text-white shadow-sm backdrop-blur-sm transition-[transform,background-color] duration-150 hover:bg-zinc-900 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          {isPlaying ? (
            <Pause className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Play className="h-4 w-4 translate-x-[0.5px]" aria-hidden="true" />
          )}
        </button>

        <Link
          href="/work/sortla/"
          aria-label="Open Sortla (ECOdyssey) case study"
          className="group/visual block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <SortlaDemoVideo
            ref={videoRef}
            onPlayingChange={setIsPlaying}
            className="transition-transform duration-150 ease-out group-hover/visual:scale-[1.01]"
          />
        </Link>

        <div className="flex flex-wrap items-center justify-between gap-2 bg-surface px-3.5 py-2 text-[11px] font-mono text-inkSecondary">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
              Organic
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-amber-400" aria-hidden="true" />
              Recyclable
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-zinc-600 dark:bg-zinc-400" aria-hidden="true" />
              Residual
            </span>
          </div>
          <span className="text-inkMuted">Live Overhead CV</span>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-inkMuted">
        <span>YOLOv8 + Private Cloud Compute</span>
        <span className="tabular-nums">Diagnostic PCC: 6–8s → ~1.3s</span>
      </div>
    </div>
  );
}
