"use client";

import { Volume2, VolumeX } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

const MUTE_STORAGE_KEY = "portfolio-music-muted";
const TARGET_VOLUME = 0.28;

type MusicStatus = "playing" | "armed" | "muted";

export function AmbientMusic() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const fadeRafRef = useRef<number | null>(null);
  const unlockCleanupRef = useRef<(() => void) | null>(null);
  const [status, setStatus] = useState<MusicStatus>("armed");

  const cancelFade = useCallback(() => {
    if (fadeRafRef.current !== null) {
      window.cancelAnimationFrame(fadeRafRef.current);
      fadeRafRef.current = null;
    }
  }, []);

  const clearUnlockListeners = useCallback(() => {
    if (unlockCleanupRef.current) {
      unlockCleanupRef.current();
      unlockCleanupRef.current = null;
    }
  }, []);

  const fadeToVolume = useCallback(
    (toVolume: number, durationMs: number, onComplete?: () => void) => {
      const audio = audioRef.current;
      if (!audio) return;
      cancelFade();

      const fromVolume = audio.volume;
      const startTime = performance.now();

      const step = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / durationMs);
        // Smooth ease-out quadratic fade curve
        const eased = 1 - (1 - progress) * (1 - progress);
        audio.volume = Math.max(0, Math.min(1, fromVolume + (toVolume - fromVolume) * eased));

        if (progress < 1) {
          fadeRafRef.current = window.requestAnimationFrame(step);
        } else {
          fadeRafRef.current = null;
          onComplete?.();
        }
      };

      fadeRafRef.current = window.requestAnimationFrame(step);
    },
    [cancelFade]
  );

  const startPlayback = useCallback(
    async (fadeDurationMs: number): Promise<boolean> => {
      const audio = audioRef.current;
      if (!audio) return false;
      cancelFade();
      audio.volume = 0;
      try {
        await audio.play();
        setStatus("playing");
        fadeToVolume(TARGET_VOLUME, fadeDurationMs);
        return true;
      } catch {
        return false;
      }
    },
    [cancelFade, fadeToVolume]
  );

  useEffect(() => {
    let cancelled = false;
    const audio = audioRef.current;

    const armGestureUnlock = () => {
      clearUnlockListeners();
      const handleGesture = (event: Event) => {
        if (
          buttonRef.current &&
          event.target instanceof Node &&
          buttonRef.current.contains(event.target)
        ) {
          return;
        }
        clearUnlockListeners();
        void startPlayback(2200);
      };

      const events: Array<keyof WindowEventMap> = ["pointerdown", "keydown", "touchstart"];
      events.forEach((evt) =>
        window.addEventListener(evt, handleGesture, { capture: true, passive: true })
      );

      unlockCleanupRef.current = () => {
        events.forEach((evt) =>
          window.removeEventListener(evt, handleGesture, { capture: true })
        );
      };
    };

    let storedMuted = false;
    try {
      storedMuted = localStorage.getItem(MUTE_STORAGE_KEY) === "true";
    } catch {
      // Ignore storage access errors
    }

    if (storedMuted) {
      const rafId = window.requestAnimationFrame(() => {
        if (!cancelled) setStatus("muted");
      });
      return () => {
        cancelled = true;
        window.cancelAnimationFrame(rafId);
        cancelFade();
        clearUnlockListeners();
      };
    }

    void (async () => {
      const started = await startPlayback(2200);
      if (!cancelled && !started) {
        setStatus("armed");
        armGestureUnlock();
      }
    })();

    return () => {
      cancelled = true;
      cancelFade();
      clearUnlockListeners();
      if (audio) {
        audio.pause();
      }
    };
  }, [cancelFade, clearUnlockListeners, startPlayback]);

  const handleToggle = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (status === "playing") {
      clearUnlockListeners();
      try {
        localStorage.setItem(MUTE_STORAGE_KEY, "true");
      } catch {
        // Ignore storage access errors
      }
      setStatus("muted");
      fadeToVolume(0, 600, () => {
        audio.pause();
      });
      return;
    }

    clearUnlockListeners();
    try {
      localStorage.setItem(MUTE_STORAGE_KEY, "false");
    } catch {
      // Ignore storage access errors
    }
    await startPlayback(800);
  };

  const isPlaying = status === "playing";

  return (
    <>
      <audio
        ref={audioRef}
        src="/audio/gymnopedie-no1.mp3"
        loop
        preload="auto"
        aria-hidden="true"
      />
      <button
        ref={buttonRef}
        type="button"
        onClick={() => void handleToggle()}
        aria-pressed={isPlaying}
        aria-label={isPlaying ? "Mute background music" : "Play background music"}
        title={isPlaying ? "Mute · Gymnopédie No. 1" : "Play · Gymnopédie No. 1"}
        className={`relative inline-flex h-11 w-11 items-center justify-center rounded-xl border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
          isPlaying
            ? "border-accent bg-accentSoft text-inkPrimary"
            : status === "armed"
            ? "border-borderSubtle bg-surface text-inkSecondary hover:border-borderStrong hover:text-inkPrimary"
            : "border-borderSubtle bg-surface text-inkMuted hover:border-borderStrong hover:text-inkPrimary"
        }`}
      >
        {isPlaying ? (
          <span className="flex h-3.5 items-end gap-[2.5px]" aria-hidden="true">
            <span className="animate-sound-bar-1 h-3 w-[2px] rounded-full bg-accent" />
            <span className="animate-sound-bar-2 h-3.5 w-[2px] rounded-full bg-accent" />
            <span className="animate-sound-bar-3 h-2.5 w-[2px] rounded-full bg-accent" />
          </span>
        ) : status === "armed" ? (
          <>
            <Volume2 className="h-4 w-4" aria-hidden="true" />
            <span
              className="animate-calm-pulse absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-accent"
              aria-hidden="true"
            />
          </>
        ) : (
          <VolumeX className="h-4 w-4" aria-hidden="true" />
        )}
      </button>
    </>
  );
}
