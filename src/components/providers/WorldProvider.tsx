"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

export type WorldTheme = "night" | "sunset";
export type SfxKind = "hover" | "click" | "toggle" | "coin" | "warp";

interface WorldContextValue {
  theme: WorldTheme;
  toggleTheme: () => void;
  muted: boolean;
  toggleMute: () => void;
  playSfx: (kind: SfxKind) => void;
}

const WorldContext = createContext<WorldContextValue | null>(null);

function playTone(
  ctx: AudioContext,
  freqStart: number,
  freqEnd: number,
  duration: number,
  type: OscillatorType,
  gainPeak: number,
  delay = 0
) {
  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freqStart, now);
  if (freqEnd !== freqStart) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), now + duration);
  }
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(gainPeak, now + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

const THEME_KEY = "world-theme";
const themeListeners = new Set<() => void>();

function subscribeTheme(listener: () => void) {
  themeListeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    themeListeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

function getThemeSnapshot(): WorldTheme {
  const saved = window.localStorage.getItem(THEME_KEY);
  return saved === "sunset" ? "sunset" : "night";
}

function getServerThemeSnapshot(): WorldTheme {
  return "night";
}

export function WorldProvider({ children }: { children: React.ReactNode }) {
  const theme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerThemeSnapshot
  );
  // Sound effects ALWAYS default to muted on initial load
  const [muted, setMuted] = useState(true);
  const audioRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const ensureAudio = useCallback(() => {
    if (typeof window === "undefined") return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    if (!audioRef.current) {
      audioRef.current = new AudioCtx();
    }
    if (audioRef.current.state === "suspended") {
      void audioRef.current.resume();
    }
    return audioRef.current;
  }, []);

  const triggerSfx = useCallback(
    (kind: SfxKind, force = false) => {
      if (muted && !force) return;
      const ctx = ensureAudio();
      if (!ctx) return;

      switch (kind) {
        case "hover":
          playTone(ctx, 520, 620, 0.045, "square", 0.022);
          break;
        case "click":
          playTone(ctx, 660, 420, 0.06, "square", 0.04);
          break;
        case "toggle":
          playTone(ctx, 440, 660, 0.07, "square", 0.04);
          playTone(ctx, 660, 880, 0.09, "square", 0.035, 0.06);
          break;
        case "coin":
          playTone(ctx, 987.77, 987.77, 0.07, "square", 0.04);
          playTone(ctx, 1318.51, 1318.51, 0.16, "square", 0.04, 0.07);
          break;
        case "warp":
          playTone(ctx, 300, 900, 0.12, "triangle", 0.05);
          break;
      }
    },
    [ensureAudio, muted]
  );

  const toggleTheme = useCallback(() => {
    const next: WorldTheme = theme === "night" ? "sunset" : "night";
    window.localStorage.setItem(THEME_KEY, next);
    document.documentElement.dataset.theme = next;
    themeListeners.forEach((l) => l());
    triggerSfx("toggle");
  }, [theme, triggerSfx]);

  const toggleMute = useCallback(() => {
    setMuted((prev) => {
      const next = !prev;
      if (!next) {
        // Play a crisp chime immediately when user unmutes
        triggerSfx("coin", true);
      }
      return next;
    });
  }, [triggerSfx]);

  const playSfx = useCallback(
    (kind: SfxKind) => {
      triggerSfx(kind);
    },
    [triggerSfx]
  );

  return (
    <WorldContext.Provider value={{ theme, toggleTheme, muted, toggleMute, playSfx }}>
      {children}
    </WorldContext.Provider>
  );
}

export function useWorld() {
  const ctx = useContext(WorldContext);
  if (!ctx) throw new Error("useWorld must be used inside WorldProvider");
  return ctx;
}
