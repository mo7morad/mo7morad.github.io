"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export type PortfolioVersion = "v1" | "v2" | "v3" | "v4" | "v5";

export interface VersionMetaItem {
  id: PortfolioVersion;
  shortLabel: string;
  mobileLabel: string;
  label: string;
  tagline: string;
  canvasSwatch: string;
  accentSwatch: string;
  shortcut: "1" | "2" | "3" | "4" | "5";
}

export const VERSION_META: VersionMetaItem[] = [
  {
    id: "v1",
    shortLabel: "V1 Warm",
    mobileLabel: "V1",
    label: "Warm Architect",
    tagline: "Paper & forest · Split hero",
    canvasSwatch: "#F7F4EE",
    accentSwatch: "#245B4D",
    shortcut: "1",
  },
  {
    id: "v2",
    shortLabel: "V2 Swiss",
    mobileLabel: "V2",
    label: "Swiss Editorial",
    tagline: "Alabaster & vermilion · Under-hero ribbon",
    canvasSwatch: "#F9F8F5",
    accentSwatch: "#B53D1E",
    shortcut: "2",
  },
  {
    id: "v3",
    shortLabel: "V3 Index",
    mobileLabel: "V3",
    label: "Monograph Index",
    tagline: "Chalk & petrol · Dossier + tabular spec",
    canvasSwatch: "#F4F5F2",
    accentSwatch: "#1A535C",
    shortcut: "3",
  },
  {
    id: "v4",
    shortLabel: "V4 Studio",
    mobileLabel: "V4",
    label: "Architectural Studio",
    tagline: "Ivory & bronze · Spec sheet + flagship grid",
    canvasSwatch: "#FBF9F5",
    accentSwatch: "#8C4A14",
    shortcut: "4",
  },
  {
    id: "v5",
    shortLabel: "V5 Folio",
    mobileLabel: "V5",
    label: "Gallery Folio",
    tagline: "Cotton & plum · Centered serif + sticky spread",
    canvasSwatch: "#FAF9F7",
    accentSwatch: "#6B2D46",
    shortcut: "5",
  },
];

export const VERSION_STORAGE_KEY = "portfolio-preview-version";

export function normalizePortfolioVersion(
  raw: string | null | undefined
): PortfolioVersion | null {
  if (!raw) return null;
  const cleaned = raw.trim().toLowerCase();
  if (cleaned === "v1" || cleaned === "1") return "v1";
  if (cleaned === "v2" || cleaned === "2") return "v2";
  if (cleaned === "v3" || cleaned === "3") return "v3";
  if (cleaned === "v4" || cleaned === "4") return "v4";
  if (cleaned === "v5" || cleaned === "5") return "v5";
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

function getSnapshot(): PortfolioVersion {
  if (typeof document === "undefined") return "v1";
  return (
    normalizePortfolioVersion(document.documentElement.dataset.version) ?? "v1"
  );
}

function getServerSnapshot(): PortfolioVersion {
  return "v1";
}

function applyVersionToEnvironment(next: PortfolioVersion, syncUrl = true) {
  if (typeof document !== "undefined") {
    document.documentElement.dataset.version = next;
  }
  try {
    window.localStorage.setItem(VERSION_STORAGE_KEY, next);
  } catch {
    // Ignore storage failures in restricted browsing contexts.
  }
  if (syncUrl && typeof window !== "undefined") {
    const url = new URL(window.location.href);
    url.searchParams.set("v", next);
    window.history.replaceState(window.history.state, "", url.toString());
  }
  emitChange();
}

interface VersionContextValue {
  version: PortfolioVersion;
  setVersion: (next: PortfolioVersion) => void;
}

const VersionContext = createContext<VersionContextValue>({
  version: "v1",
  setVersion: () => {},
});

export function VersionProvider({ children }: { children: ReactNode }) {
  const version = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const setVersion = useCallback((next: PortfolioVersion) => {
    applyVersionToEnvironment(next, true);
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
        applyVersionToEnvironment("v1", true);
      } else if (event.key === "2") {
        applyVersionToEnvironment("v2", true);
      } else if (event.key === "3") {
        applyVersionToEnvironment("v3", true);
      } else if (event.key === "4") {
        applyVersionToEnvironment("v4", true);
      } else if (event.key === "5") {
        applyVersionToEnvironment("v5", true);
      }
    };

    const onPopState = () => {
      const fromUrl = normalizePortfolioVersion(
        new URLSearchParams(window.location.search).get("v")
      );
      if (fromUrl) {
        applyVersionToEnvironment(fromUrl, false);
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
    <VersionContext.Provider value={{ version, setVersion }}>
      {children}
    </VersionContext.Provider>
  );
}

export function usePortfolioVersion() {
  return useContext(VersionContext);
}
