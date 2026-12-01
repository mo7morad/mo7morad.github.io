"use client";

import { Volume2 } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

const TARGET_VOLUME = 0.28;
const FADE_INTERVAL_MS = 25;

export function AmbientMusic() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeTimerRef = useRef<number | null>(null);
  const mountedRef = useRef(false);
  const attemptIdRef = useRef(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const cancelFade = useCallback(() => {
    if (fadeTimerRef.current !== null) {
      window.clearInterval(fadeTimerRef.current);
      fadeTimerRef.current = null;
    }
  }, []);

  const fadeToVolume = useCallback(
    (toVolume: number, durationMs: number, onComplete?: () => void) => {
      const audio = audioRef.current;
      if (!audio) return;
      cancelFade();

      const fromVolume = audio.volume;
      const startTime = performance.now();

      if (durationMs <= 0) {
        audio.volume = Math.max(0, Math.min(1, toVolume));
        onComplete?.();
        return;
      }

      fadeTimerRef.current = window.setInterval(() => {
        const currentAudio = audioRef.current;
        if (!currentAudio || !mountedRef.current) {
          cancelFade();
          return;
        }
        const elapsed = performance.now() - startTime;
        const progress = Math.min(1, elapsed / durationMs);
        const eased = 1 - (1 - progress) * (1 - progress);
        currentAudio.volume = Math.max(
          0,
          Math.min(1, fromVolume + (toVolume - fromVolume) * eased)
        );

        if (progress >= 1) {
          cancelFade();
          onComplete?.();
        }
      }, FADE_INTERVAL_MS);
    },
    [cancelFade]
  );

  useEffect(() => {
    mountedRef.current = true;
    const audio = audioRef.current;

    const handlePlaying = () => {
      if (mountedRef.current) setIsPlaying(true);
    };
    const handlePauseOrEnded = () => {
      if (!mountedRef.current) return;
      cancelFade();
      setIsPlaying(false);
    };

    if (audio) {
      audio.addEventListener("playing", handlePlaying);
      audio.addEventListener("pause", handlePauseOrEnded);
      audio.addEventListener("ended", handlePauseOrEnded);
    }

    return () => {
      mountedRef.current = false;
      attemptIdRef.current += 1;
      cancelFade();
      if (audio) {
        audio.removeEventListener("playing", handlePlaying);
        audio.removeEventListener("pause", handlePauseOrEnded);
        audio.removeEventListener("ended", handlePauseOrEnded);
        audio.pause();
      }
    };
  }, [cancelFade]);

  const handleToggle = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      const attemptId = ++attemptIdRef.current;
      setIsPlaying(false);
      fadeToVolume(0, 450, () => {
        if (attemptId === attemptIdRef.current) {
          audio.pause();
        }
      });
      return;
    }

    const attemptId = ++attemptIdRef.current;
    cancelFade();
    audio.muted = false;
    audio.volume = 0.01;

    try {
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        await playPromise;
      }
      if (!mountedRef.current || attemptId !== attemptIdRef.current || audio.paused) {
        audio.pause();
        setIsPlaying(false);
        return;
      }
      setIsPlaying(true);
      fadeToVolume(TARGET_VOLUME, 800);
    } catch {
      setIsPlaying(false);
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src="/audio/gymnopedie-no1.mp3"
        loop
        preload="none"
        aria-hidden="true"
      />
      <button
        type="button"
        onClick={() => void handleToggle()}
        aria-pressed={isPlaying}
        aria-label={
          isPlaying
            ? "Pause ambient music: Gymnopédie No. 1"
            : "Play ambient music: Gymnopédie No. 1"
        }
        title={isPlaying ? "Pause · Gymnopédie No. 1" : "Play · Gymnopédie No. 1"}
        className={`relative inline-flex h-10 items-center gap-2 rounded-lg border px-2.5 transition-[transform,background-color,color,border-color] duration-150 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
          isPlaying
            ? "border-accent/30 bg-accentSoft text-inkPrimary"
            : "border-transparent text-inkSecondary hover:bg-elevated hover:text-inkPrimary"
        }`}
      >
        {isPlaying ? (
          <span className="flex h-3.5 items-end gap-[2.5px]" aria-hidden="true">
            <span className="animate-sound-bar-1 h-3 w-[2px] rounded-full bg-accent" />
            <span className="animate-sound-bar-2 h-3.5 w-[2px] rounded-full bg-accent" />
            <span className="animate-sound-bar-3 h-2.5 w-[2px] rounded-full bg-accent" />
          </span>
        ) : (
          <Volume2 className="h-4 w-4 shrink-0" aria-hidden="true" />
        )}
        <span className="hidden text-xs font-medium sm:inline">
          {isPlaying ? "Pause" : "Music"}
        </span>
      </button>
    </>
  );
}
