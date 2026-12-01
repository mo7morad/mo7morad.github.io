"use client";

import { Pause, Play } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

interface DigitaleStoryVideoProps {
  className?: string;
  aspectClassName?: string;
  controlsPosition?: "bottom-right" | "top-right";
  href?: string;
  linkLabel?: string;
}

export function DigitaleStoryVideo({
  className = "",
  aspectClassName = "aspect-[1566/1080]",
  controlsPosition = "bottom-right",
  href,
  linkLabel = "Open Digitale case study",
}: DigitaleStoryVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);

    video.addEventListener("play", onPlay);
    video.addEventListener("pause", onPause);

    return () => {
      video.removeEventListener("play", onPlay);
      video.removeEventListener("pause", onPause);
    };
  }, []);

  const handleTogglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      void video.play().catch(() => {});
    } else {
      video.pause();
    }
  };

  const positionClass =
    controlsPosition === "top-right" ? "top-3 right-3" : "bottom-3 right-3";

  const videoElement = (
    <video
      ref={videoRef}
      src="/videos/digitale-stories.mp4"
      poster="/images/digitale/story-scene.png"
      muted
      loop
      playsInline
      preload="none"
      aria-label="Digitale iPad app demo showing illustrated stories for Having Fewer Apps and Mindful Sharing"
      className={`${aspectClassName} block w-full bg-[#F6F9FC] object-cover`}
    >
      <track
        kind="captions"
        srcLang="en"
        label="English descriptions"
        src="/videos/digitale-stories.vtt"
      />
    </video>
  );

  return (
    <div className={`relative ${className}`}>
      {href ? (
        <Link
          href={href}
          aria-label={linkLabel}
          className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          {videoElement}
        </Link>
      ) : (
        videoElement
      )}

      <button
        type="button"
        onClick={handleTogglePlayback}
        aria-pressed={isPlaying}
        aria-label={
          isPlaying ? "Pause Digitale story preview" : "Play Digitale story preview"
        }
        title={isPlaying ? "Pause preview" : "Play preview"}
        className={`absolute ${positionClass} z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-zinc-900/80 text-white shadow-sm backdrop-blur-sm transition-[transform,background-color] duration-150 hover:bg-zinc-900 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent`}
      >
        {isPlaying ? (
          <Pause className="h-4 w-4" aria-hidden="true" />
        ) : (
          <Play className="h-4 w-4 translate-x-[0.5px]" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
