"use client";

import { useCallback, useSyncExternalStore } from "react";

export function useMediaQuery(queryString: string): boolean {
  const subscribe = useCallback(
    (callback: () => void) => {
      const mql = window.matchMedia(queryString);
      mql.addEventListener("change", callback);
      return () => mql.removeEventListener("change", callback);
    },
    [queryString]
  );

  const getSnapshot = useCallback(() => {
    return window.matchMedia(queryString).matches;
  }, [queryString]);

  return useSyncExternalStore(subscribe, getSnapshot, () => false);
}
