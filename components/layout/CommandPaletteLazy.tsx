"use client";

import { useCallback, useEffect, useRef, useState, type ComponentType } from "react";

type PaletteProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

/**
 * Command palette (cmdk) loads only on first use — never in first-load JS.
 * Owns the Cmd/Ctrl+K listener and the `ac:open-command-palette` event until
 * the real palette is loaded; after that the real palette's own key handler
 * takes over toggling, so there is exactly one listener at a time.
 */
export function CommandPaletteLazy() {
  const [Palette, setPalette] = useState<ComponentType<PaletteProps> | null>(null);
  const [open, setOpen] = useState(false);
  const loadedRef = useRef(false);

  const load = useCallback(async () => {
    if (loadedRef.current) return;
    loadedRef.current = true;
    const mod = await import("./CommandPalette");
    setPalette(() => mod.CommandPalette);
  }, []);

  const openPalette = useCallback(() => {
    void load().then(() => setOpen(true));
  }, [load]);

  useEffect(() => {
    const onOpenEvent = () => openPalette();
    window.addEventListener("ac:open-command-palette", onOpenEvent);
    return () => window.removeEventListener("ac:open-command-palette", onOpenEvent);
  }, [openPalette]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      // Once loaded, the real palette handles Cmd/Ctrl+K itself.
      if (loadedRef.current) return;
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openPalette();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [openPalette]);

  if (!Palette) return null;
  return <Palette open={open} onOpenChange={setOpen} />;
}
