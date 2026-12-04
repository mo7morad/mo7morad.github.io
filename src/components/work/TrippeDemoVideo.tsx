"use client";

import Link from "next/link";
import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import { PhoneFrame } from "@/components/ui/PhoneFrame";
import {
  useAutoPlayInView,
  VideoOverlayPlayButton,
} from "@/components/work/VideoControls";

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
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const onTimeUpdateRef = useRef(onTimeUpdate);
  const onPlayingChangeRef = useRef(onPlayingChange);
  const { togglePlayback, resetUserPaused } = useAutoPlayInView(videoRef);

  useEffect(() => {
    onTimeUpdateRef.current = onTimeUpdate;
    onPlayingChangeRef.current = onPlayingChange;
  }, [onTimeUpdate, onPlayingChange]);

  useImperativeHandle(
    ref,
    () => ({
      togglePlayback,
      seekTo(seconds: number) {
        const video = videoRef.current;
        if (!video) return;
        resetUserPaused();
        video.currentTime = seconds;
        void video.play().catch(() => {});
      },
    }),
    [togglePlayback, resetUserPaused]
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
        src="/videos/trippe-demo.mp4"
        poster="/images/trippe/demo-poster.webp"
        muted
        loop
        playsInline
        preload="none"
        aria-label="Trippé 2.0 iOS app walkthrough showing the Rio de Janeiro gateway, clay preference funnel, live Cartagena reveal, and verified Estimated spending ledger"
        className={`${aspectClassName} block w-full bg-[#F6F0E9] object-cover`}
      >
        <track
          kind="captions"
          srcLang="en"
          label="English descriptions"
          src="/videos/trippe-demo.vtt"
        />
      </video>
    </div>
  );
});

export function TrippeHomeCardVisual({
  interactiveLink = true,
}: {
  interactiveLink?: boolean;
}) {
  const videoRef = useRef<TrippeDemoVideoHandle | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const phoneContent = (
    <PhoneFrame
      size="md"
      className="w-full max-w-[252px] transition-transform duration-150 ease-out group-hover/card:scale-[1.015] group-hover/visual:scale-[1.015]"
    >
      <TrippeDemoVideo ref={videoRef} onPlayingChange={setIsPlaying} />
    </PhoneFrame>
  );

  return (
    <div className="relative flex flex-col items-center justify-center rounded-2xl border border-borderSubtle bg-elevatedSoft p-6 sm:p-7">
      <VideoOverlayPlayButton
        isPlaying={isPlaying}
        onToggle={() => videoRef.current?.togglePlayback()}
        ariaLabel={
          isPlaying ? "Pause Trippé app walkthrough" : "Play Trippé app walkthrough"
        }
        title={isPlaying ? "Pause walkthrough" : "Play walkthrough"}
      />

      {interactiveLink ? (
        <Link
          href="/work/trippe/"
          aria-label="Open Trippé case study"
          className="group/visual block rounded-[2.1rem] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          {phoneContent}
        </Link>
      ) : (
        <div className="rounded-[2.1rem]">{phoneContent}</div>
      )}

      <div className="mt-3.5 flex w-full items-center justify-between gap-2 font-mono text-xs text-inkMuted">
        <span>iOS 26 · SwiftUI</span>
        <span>Live on App Store</span>
      </div>
    </div>
  );
}
