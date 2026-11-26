"use client";

import { Volume2, VolumeX } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

const MUTE_STORAGE_KEY = "portfolio-music-muted";
const TARGET_VOLUME = 0.28;
const FADE_INTERVAL_MS = 25;

type MusicStatus = "playing" | "armed" | "muted";

function readStoredMuted(): boolean {
  try {
    return localStorage.getItem(MUTE_STORAGE_KEY) === "true";
  } catch {
    return false;
  }
}

function writeStoredMuted(muted: boolean) {
  try {
    localStorage.setItem(MUTE_STORAGE_KEY, muted ? "true" : "false");
  } catch {
    // Ignore storage access errors
  }
}

export function AmbientMusic() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const fadeTimerRef = useRef<number | null>(null);
  const unlockCleanupRef = useRef<(() => void) | null>(null);
  const mountedRef = useRef(false);
  const attemptIdRef = useRef(0);
  const unlockInFlightRef = useRef(false);
  const statusRef = useRef<MusicStatus>("armed");
  const [status, setStatusState] = useState<MusicStatus>("armed");

  const setStatus = useCallback((next: MusicStatus) => {
    statusRef.current = next;
    setStatusState(next);
  }, []);

  const cancelFade = useCallback(() => {
    if (fadeTimerRef.current !== null) {
      window.clearInterval(fadeTimerRef.current);
      fadeTimerRef.current = null;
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
        // Smooth ease-out quadratic fade curve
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

  const startPlayback = useCallback(
    async (fadeDurationMs: number): Promise<boolean> => {
      const audio = audioRef.current;
      if (!audio || !mountedRef.current) return false;

      const attemptId = ++attemptIdRef.current;
      cancelFade();
      audio.muted = false;
      audio.volume = 0.01;

      try {
        // Call play() synchronously before any await so user-activation tokens remain valid
        const playPromise = audio.play();
        if (playPromise !== undefined) {
          await playPromise;
        }
      } catch {
        return false;
      }

      if (!mountedRef.current || attemptId !== attemptIdRef.current) {
        if (!audio.paused) {
          audio.pause();
        }
        return false;
      }

      if (audio.paused) {
        return false;
      }

      setStatus("playing");
      fadeToVolume(TARGET_VOLUME, fadeDurationMs);
      return true;
    },
    [cancelFade, fadeToVolume, setStatus]
  );

  useEffect(() => {
    mountedRef.current = true;
    const audio = audioRef.current;

    const armGestureUnlock = () => {
      if (unlockCleanupRef.current || readStoredMuted()) return;

      const events: Array<keyof WindowEventMap> = [
        "click",
        "touchend",
        "pointerdown",
        "keydown",
      ];

      const handleGesture = (event: Event) => {
        if (
          buttonRef.current &&
          event.target instanceof Node &&
          buttonRef.current.contains(event.target)
        ) {
          return;
        }
        if (readStoredMuted() || unlockInFlightRef.current) {
          return;
        }

        unlockInFlightRef.current = true;
        void startPlayback(2200).then((started) => {
          unlockInFlightRef.current = false;
          if (started && mountedRef.current) {
            clearUnlockListeners();
          }
        });
      };

      events.forEach((evt) =>
        window.addEventListener(evt, handleGesture, { capture: true, passive: true })
      );

      unlockCleanupRef.current = () => {
        events.forEach((evt) =>
          window.removeEventListener(evt, handleGesture, { capture: true })
        );
      };
    };

    const handlePlaying = () => {
      if (!mountedRef.current || !audio || audio.paused) return;
      clearUnlockListeners();
      setStatus("playing");
    };

    const handlePauseOrEnded = () => {
      if (!mountedRef.current) return;
      cancelFade();
      if (readStoredMuted()) {
        setStatus("muted");
      } else {
        setStatus("armed");
        armGestureUnlock();
      }
    };

    const handleVisibilityChange = () => {
      if (
        document.visibilityState === "visible" &&
        mountedRef.current &&
        statusRef.current === "armed" &&
        !readStoredMuted()
      ) {
        void startPlayback(2200).then((started) => {
          if (started && mountedRef.current) {
            clearUnlockListeners();
          }
        });
      }
    };

    if (audio) {
      audio.addEventListener("playing", handlePlaying);
      audio.addEventListener("pause", handlePauseOrEnded);
      audio.addEventListener("ended", handlePauseOrEnded);
    }
    document.addEventListener("visibilitychange", handleVisibilityChange);

    if (readStoredMuted()) {
      const rafId = window.requestAnimationFrame(() => {
        if (mountedRef.current) setStatus("muted");
      });
      return () => {
        mountedRef.current = false;
        attemptIdRef.current += 1;
        window.cancelAnimationFrame(rafId);
        cancelFade();
        clearUnlockListeners();
        document.removeEventListener("visibilitychange", handleVisibilityChange);
        if (audio) {
          audio.removeEventListener("playing", handlePlaying);
          audio.removeEventListener("pause", handlePauseOrEnded);
          audio.removeEventListener("ended", handlePauseOrEnded);
        }
      };
    }

    void startPlayback(2200).then((started) => {
      if (!mountedRef.current) return;
      if (started) {
        clearUnlockListeners();
      } else {
        setStatus("armed");
        armGestureUnlock();
      }
    });

    return () => {
      mountedRef.current = false;
      attemptIdRef.current += 1;
      cancelFade();
      clearUnlockListeners();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      if (audio) {
        audio.removeEventListener("playing", handlePlaying);
        audio.removeEventListener("pause", handlePauseOrEnded);
        audio.removeEventListener("ended", handlePauseOrEnded);
        audio.pause();
      }
    };
  }, [cancelFade, clearUnlockListeners, setStatus, startPlayback]);

  const handleToggle = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (status === "playing") {
      attemptIdRef.current += 1;
      clearUnlockListeners();
      writeStoredMuted(true);
      setStatus("muted");
      fadeToVolume(0, 600, () => {
        if (statusRef.current === "muted") {
          audio.pause();
        }
      });
      return;
    }

    clearUnlockListeners();
    writeStoredMuted(false);
    void startPlayback(800).then((started) => {
      if (!started && mountedRef.current) {
        setStatus("armed");
      }
    });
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
        onClick={handleToggle}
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
