"use client";

import { Database, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
  useAutoPlayInView,
  VideoOverlayPlayButton,
} from "@/components/work/VideoControls";

export function DvldLabVisual() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [mode, setMode] = useState<"demo" | "schema">("demo");
  const [isPlaying, setIsPlaying] = useState(false);
  const { togglePlayback } = useAutoPlayInView(videoRef, mode === "demo");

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

  const switchMode = (nextMode: "demo" | "schema") => {
    if (nextMode === "schema" && videoRef.current && !videoRef.current.paused) {
      videoRef.current.pause();
    }
    setMode(nextMode);
  };

  return (
    <div className="relative mb-5 h-48 overflow-hidden rounded-xl border border-borderSubtle bg-[#0D1119]">
      {/* Mode Switcher Overlay */}
      <div
        role="group"
        aria-label="DVLD visual mode"
        className="absolute top-3 left-3 z-10 inline-flex rounded-lg border border-white/15 bg-zinc-950/80 p-0.5 backdrop-blur-sm"
      >
        <button
          type="button"
          onClick={() => switchMode("demo")}
          aria-pressed={mode === "demo"}
          className={`inline-flex min-h-[30px] items-center gap-1 rounded-md px-2 font-mono text-[11px] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
            mode === "demo"
              ? "bg-accent text-accentInk"
              : "text-zinc-300 hover:text-white"
          }`}
        >
          <Play className="h-3 w-3" aria-hidden="true" />
          <span>Live Demo</span>
        </button>
        <button
          type="button"
          onClick={() => switchMode("schema")}
          aria-pressed={mode === "schema"}
          className={`inline-flex min-h-[30px] items-center gap-1 rounded-md px-2 font-mono text-[11px] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
            mode === "schema"
              ? "bg-accent text-accentInk"
              : "text-zinc-300 hover:text-white"
          }`}
        >
          <Database className="h-3 w-3" aria-hidden="true" />
          <span>ER Schema</span>
        </button>
      </div>

      {/* Video Layer (kept mounted for instant toggle without reload) */}
      <div className={mode === "demo" ? "h-full w-full" : "hidden"}>
        <video
          ref={videoRef}
          src="/videos/dvld-demo.mp4"
          poster="/images/dvld/demo-poster.webp"
          muted
          loop
          playsInline
          preload="none"
          aria-label="DVLD C# .NET and SQL Server speed-run showing login, people CRUD, license application, test scheduling, license issuance, detainment, and 3-tier Visual Studio architecture"
          className="h-full w-full object-cover"
        >
          <track
            kind="captions"
            srcLang="en"
            label="English descriptions"
            src="/videos/dvld-demo.vtt"
          />
        </video>

        <VideoOverlayPlayButton
          isPlaying={isPlaying}
          onToggle={togglePlayback}
          ariaLabel={isPlaying ? "Pause DVLD workflow preview" : "Play DVLD workflow preview"}
          title={isPlaying ? "Pause preview" : "Play preview"}
        />
      </div>

      {/* Normalized SQL Server ER Schema View */}
      {mode === "schema" && (
        <div className="h-full w-full bg-white p-2">
          <img
            src="/images/dvld/db-schema.webp"
            alt="Normalized SQL Server relational schema diagram for the DVLD licensing system"
            width={2000}
            height={1451}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-contain"
          />
        </div>
      )}
    </div>
  );
}
