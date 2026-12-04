"use client";

import { Database, Expand, Play, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
  useAutoPlayInView,
  VideoOverlayPlayButton,
} from "@/components/work/VideoControls";

export function DvldLabVisual() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const [mode, setMode] = useState<"demo" | "schema">("demo");
  const [isPlaying, setIsPlaying] = useState(false);
  const [schemaLightboxOpen, setSchemaLightboxOpen] = useState(false);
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

  useEffect(() => {
    if (!schemaLightboxOpen) return;
    const prevActive = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSchemaLightboxOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
      prevActive?.focus?.();
    };
  }, [schemaLightboxOpen]);

  const switchMode = (nextMode: "demo" | "schema") => {
    if (nextMode === "schema" && videoRef.current && !videoRef.current.paused) {
      videoRef.current.pause();
    }
    setMode(nextMode);
  };

  return (
    <>
      <div className="relative mb-5 aspect-[16/10] w-full overflow-hidden rounded-xl border border-borderSubtle bg-[#0D1119]">
        {/* Mode Switcher Overlay */}
        <div
          role="group"
          aria-label="DVLD visual mode"
          className="absolute top-3 left-3 z-10 inline-flex rounded-lg border border-white/15 bg-zinc-950/85 p-0.5 backdrop-blur-sm"
        >
          <button
            type="button"
            onClick={() => switchMode("demo")}
            aria-pressed={mode === "demo"}
            className={`inline-flex min-h-[30px] items-center gap-1 rounded-md px-2.5 font-mono text-[11px] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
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
            className={`inline-flex min-h-[30px] items-center gap-1 rounded-md px-2.5 font-mono text-[11px] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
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

        {/* Normalized SQL Server ER Schema View with Click-to-Zoom */}
        {mode === "schema" && (
          <div className="relative h-full w-full bg-white p-2.5">
            <button
              type="button"
              onClick={() => setSchemaLightboxOpen(true)}
              aria-label="Inspect full-size DVLD SQL Server ER schema"
              className="group/schema block h-full w-full cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <img
                src="/images/dvld/db-schema.webp"
                alt="Normalized SQL Server relational schema diagram for the DVLD licensing system"
                width={2000}
                height={1451}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-contain transition-transform duration-150 group-hover/schema:scale-[1.015]"
              />
              <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg border border-borderStrong/60 bg-surface/95 px-2.5 py-1.5 font-mono text-[11px] font-medium text-inkPrimary shadow-sm backdrop-blur-sm transition-colors duration-150 group-hover/schema:border-accent group-hover/schema:text-accent">
                <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Zoom ER Schema</span>
              </span>
            </button>
          </div>
        )}
      </div>

      {schemaLightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="DVLD SQL Server ER Schema"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setSchemaLightboxOpen(false)}
        >
          <div
            className="animate-modal-in relative max-h-[90vh] max-w-6xl overflow-auto overscroll-contain rounded-2xl bg-surface p-3 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-2 flex items-center justify-between gap-3 px-1">
              <p className="font-mono text-xs text-inkSecondary">
                DVLD · Normalized SQL Server Relational Schema (ER Diagram)
              </p>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setSchemaLightboxOpen(false)}
                aria-label="Close ER Schema preview"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-zinc-900 text-white transition-[transform,background-color] duration-150 hover:bg-zinc-700 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <img
              src="/images/dvld/db-schema.webp"
              alt="Full-size normalized SQL Server relational schema diagram for the DVLD licensing system"
              decoding="async"
              className="h-auto w-full rounded-xl bg-white object-contain"
            />
          </div>
        </div>
      )}
    </>
  );
}
