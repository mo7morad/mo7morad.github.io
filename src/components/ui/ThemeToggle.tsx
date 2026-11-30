"use client";

import { Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";

function subscribeToTheme(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => observer.disconnect();
}

function getThemeSnapshot(): "dark" | "light" {
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

function getServerSnapshot(): "unmounted" {
  return "unmounted";
}

export function ThemeToggle() {
  const theme = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getServerSnapshot
  );

  const isDark = theme === "dark";

  const toggleTheme = () => {
    const nextDark = !isDark;
    document.documentElement.classList.toggle("dark", nextDark);
    try {
      localStorage.setItem("portfolio-theme", nextDark ? "dark" : "light");
    } catch {
      // Ignore storage failures in restricted contexts
    }
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      title={
        theme === "unmounted"
          ? "Toggle color theme"
          : isDark
          ? "Switch to Morning Linen"
          : "Switch to Midnight"
      }
      aria-label={
        theme === "unmounted"
          ? "Toggle color theme"
          : isDark
          ? "Switch to light mode"
          : "Switch to dark mode"
      }
      className="group inline-flex h-10 w-10 items-center justify-center rounded-lg text-inkSecondary transition-[transform,background-color,color] duration-150 hover:bg-elevated hover:text-inkPrimary active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
    >
      {theme === "unmounted" ? (
        <span className="h-4 w-4" aria-hidden="true" />
      ) : isDark ? (
        <Sun
          className="h-4 w-4 transition-transform duration-150 group-hover:rotate-12"
          aria-hidden="true"
        />
      ) : (
        <Moon
          className="h-4 w-4 transition-transform duration-150 group-hover:rotate-12"
          aria-hidden="true"
        />
      )}
    </button>
  );
}
