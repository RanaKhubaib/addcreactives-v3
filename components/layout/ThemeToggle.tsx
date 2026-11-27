"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

/**
 * Icon-only light/dark toggle. No mounted-state guard: both icons render and
 * CSS picks the visible one from the `.dark` class on <html> (which
 * next-themes sets before first paint), so server and client HTML never
 * mismatch. The click handler reads the live class, so it is always correct
 * even before the theme hook hydrates.
 */
export function ThemeToggle() {
  const { setTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={() =>
        setTheme(
          document.documentElement.classList.contains("dark") ? "light" : "dark"
        )
      }
      aria-label="Toggle dark and light theme"
      title="Toggle dark and light theme"
      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:border-[#0B4DA2]/50 hover:text-[#0B4DA2] dark:hover:text-[#85A3D6] transition-colors cursor-pointer"
    >
      <Sun className="h-4 w-4 dark:hidden" aria-hidden="true" />
      <Moon className="hidden h-4 w-4 dark:block" aria-hidden="true" />
    </button>
  );
}
