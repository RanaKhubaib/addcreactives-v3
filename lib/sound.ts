"use client";

const SOUND_KEY = "add_creatives_sound_enabled";

let audioCtx: AudioContext | null = null;
let enabled = false;
const listeners = new Set<(val: boolean) => void>();

function ensureInitialized() {
  if (typeof window === "undefined") return;
  try {
    const stored = window.localStorage.getItem(SOUND_KEY);
    enabled = stored === "true";
  } catch {
    enabled = false;
  }
}

if (typeof window !== "undefined") {
  ensureInitialized();
}

export function isSoundEnabled(): boolean {
  return enabled;
}

export function setSoundEnabled(next: boolean): void {
  enabled = next;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(SOUND_KEY, String(next));
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }
  listeners.forEach((cb) => cb(enabled));
  if (next) {
    playSoftTone(520, 0.045, 0.03);
  }
}

export function subscribeSoundState(cb: (val: boolean) => void): () => void {
  listeners.add(cb);
  cb(enabled);
  return () => {
    listeners.delete(cb);
  };
}

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === "suspended") {
    void audioCtx.resume();
  }
  return audioCtx;
}

export function playSoftTone(frequency = 440, duration = 0.035, volume = 0.025): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(frequency, ctx.currentTime);
    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(volume, ctx.currentTime + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration + 0.01);
  } catch {
    // Ignore audio policy failures gracefully
  }
}

export function playSoftClick(): void {
  playSoftTone(380, 0.03, 0.022);
}

export function playSoftHover(): void {
  playSoftTone(540, 0.022, 0.012);
}

export function playSoftSuccess(): void {
  if (!enabled) return;
  playSoftTone(523.25, 0.06, 0.025);
  setTimeout(() => playSoftTone(659.25, 0.08, 0.025), 65);
}
