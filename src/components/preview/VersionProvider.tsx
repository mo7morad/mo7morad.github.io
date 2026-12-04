"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export type PortfolioPalette = "p1" | "p2" | "p3";
export type PortfolioVersion = PortfolioPalette;

export interface PaletteMetaItem {
  id: PortfolioPalette;
  shortLabel: string;
  mobileLabel: string;
  label: string;
  tagline: string;
  canvasSwatch: string;
  accentSwatch: string;
  shortcut: "1" | "2" | "3";
}

export const PALETTE_META: PaletteMetaItem[] = [
  {
    id: "p1",
    shortLabel: "1 · Ink Blue",
    mobileLabel: "Ink Blue",
    label: "Paper & Ink Blue",
    tagline: "Warm cotton paper + classic editorial blue links",
    canvasSwatch: "#F7F5F0",
    accentSwatch: "#1A4F8B",
    shortcut: "1",
  },
  {
    id: "p2",
    shortLabel: "2 · Deep Pine",
    mobileLabel: "Pine",
    label: "Linen & Deep Pine",
    tagline: "Warm archival linen + deep architectural pine",
    canvasSwatch: "#F6F3EC",
    accentSwatch: "#1B5E4B",
    shortcut: "2",
  },
  {
    id: "p3",
    shortLabel: "3 · Ocean Slate",
    mobileLabel: "Ocean",
    label: "Ivory & Ocean Slate",
    tagline: "Airy daylight ivory + mineral ocean slate",
    canvasSwatch: "#FAF9F6",
    accentSwatch: "#0E5A75",
    shortcut: "3",
  },
];

export const VERSION_META = PALETTE_META;

export const PALETTE_STORAGE_KEY = "portfolio-preview-palette";

export function normalizePortfolioPalette(
  raw: string | null | undefined
): PortfolioPalette | null {
  if (!raw) return null;
  const cleaned = raw.trim().toLowerCase();
  if (cleaned === "p1" || cleaned === "1" || cleaned === "v1") return "p1";
  if (cleaned === "p2" || cleaned === "2" || cleaned === "v2") return "p2";
  if (cleaned === "p3" || cleaned === "3" || cleaned === "v3") return "p3";
  return null;
}

const listeners = new Set<() => void>();

function emitChange() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot(): PortfolioPalette {
  if (typeof document === "undefined") return "p1";
  return (
    normalizePortfolioPalette(document.documentElement.dataset.palette) ?? "p1"
  );
}

function getServerSnapshot(): PortfolioPalette {
  return "p1";
}

function applyPaletteToEnvironment(next: PortfolioPalette, syncUrl = true) {
  if (typeof document !== "undefined") {
    document.documentElement.dataset.palette = next;
  }
  try {
    window.localStorage.setItem(PALETTE_STORAGE_KEY, next);
  } catch {
    // Ignore storage failures in restricted browsing contexts.
  }
  if (syncUrl && typeof window !== "undefined") {
    const url = new URL(window.location.href);
    url.searchParams.delete("v");
    url.searchParams.set("p", next);
    window.history.replaceState(window.history.state, "", url.toString());
  }
  emitChange();
}

interface PaletteContextValue {
  palette: PortfolioPalette;
  version: PortfolioPalette;
  setPalette: (next: PortfolioPalette) => void;
  setVersion: (next: PortfolioPalette) => void;
}

const VersionContext = createContext<PaletteContextValue>({
  palette: "p1",
  version: "p1",
  setPalette: () => {},
  setVersion: () => {},
});

export function VersionProvider({ children }: { children: ReactNode }) {
  const palette = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  const setPalette = useCallback((next: PortfolioPalette) => {
    applyPaletteToEnvironment(next, true);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }

      if (event.key === "1") {
        applyPaletteToEnvironment("p1", true);
      } else if (event.key === "2") {
        applyPaletteToEnvironment("p2", true);
      } else if (event.key === "3") {
        applyPaletteToEnvironment("p3", true);
      }
    };

    const onPopState = () => {
      const sp = new URLSearchParams(window.location.search);
      const fromUrl = normalizePortfolioPalette(sp.get("p") ?? sp.get("v"));
      if (fromUrl) {
        applyPaletteToEnvironment(fromUrl, false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("popstate", onPopState);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("popstate", onPopState);
    };
  }, []);

  return (
    <VersionContext.Provider
      value={{
        palette,
        version: palette,
        setPalette,
        setVersion: setPalette,
      }}
    >
      {children}
    </VersionContext.Provider>
  );
}

export function usePortfolioVersion() {
  return useContext(VersionContext);
}
