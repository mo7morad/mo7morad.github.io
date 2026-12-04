"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  useAutoPlayInView,
  VideoOverlayPlayButton,
} from "@/components/work/VideoControls";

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
  controlsPosition = "top-right",
  href,
  linkLabel = "Open Digitale case study",
}: DigitaleStoryVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const { togglePlayback } = useAutoPlayInView(videoRef);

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

  const positionClass =
    controlsPosition === "bottom-right" ? "bottom-3 right-3" : "top-3 right-3";

  const videoElement = (
    <video
      ref={videoRef}
      src="/videos/digitale-stories.mp4"
      poster="/images/digitale/story-scene.webp"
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
        <div className="transition-transform duration-150 ease-out group-hover/card:scale-[1.01]">
          {videoElement}
        </div>
      )}

      <VideoOverlayPlayButton
        isPlaying={isPlaying}
        onToggle={togglePlayback}
        positionClassName={positionClass}
        ariaLabel={
          isPlaying ? "Pause Digitale story preview" : "Play Digitale story preview"
        }
        title={isPlaying ? "Pause preview" : "Play preview"}
      />
    </div>
  );
}
