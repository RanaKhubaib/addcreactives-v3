"use client";

import { useSyncExternalStore } from "react";
import {
  isSoundEnabled,
  playSoftClick,
  playSoftHover,
  playSoftSuccess,
  setSoundEnabled,
  subscribeSoundState,
} from "@/lib/sound";

export function useSound() {
  const soundOn = useSyncExternalStore(
    subscribeSoundState,
    isSoundEnabled,
    () => false
  );

  return {
    soundOn,
    toggleSound: () => setSoundEnabled(!soundOn),
    playClick: playSoftClick,
    playHover: playSoftHover,
    playSuccess: playSoftSuccess,
  };
}
