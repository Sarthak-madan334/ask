"use client";
// Historical requested component name. This is a headless audio provider: NO controls are rendered.
import { createContext, useCallback, useContext, useEffect, useRef, type ReactNode } from "react";
import { musicSrc, musicStartSeconds, type Step } from "@/data/constants";
import { interpolateVolume } from "@/lib/audio";
const MusicContext = createContext<() => void>(() => {});
export const useStartMusic = () => useContext(MusicContext);
export function MusicToggle({ children, step }: { children: ReactNode; step: Step }) {
  const audio = useRef<HTMLAudioElement>(null); const frame = useRef(0); const started = useRef(false);
  const currentStep = useRef(step);
  currentStep.current = step;
  const fade = useCallback((target: number, duration = 1400) => {
    cancelAnimationFrame(frame.current); const element = audio.current; if (!element) return;
    const initial = element.volume;
    const safeTarget = Math.max(0, Math.min(1, Number.isFinite(target) ? target : 0));
    let start: number | undefined;
    const tick = (now: number) => {
      // RAF timestamps can precede performance.now() sampled while scheduling.
      // Start from the first frame and clamp BOTH progress and the final volume.
      start ??= now;
      const progress = Math.max(0, Math.min(1, (now - start) / Math.max(1, duration)));
      element.volume = interpolateVolume(initial, safeTarget, now - start, duration);
      if (progress < 1) frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
  }, []);
  const startMusic = useCallback(() => {
    const element = audio.current; if (!element || started.current) return;
    started.current = true; element.volume = 0;
    try { if (musicStartSeconds > 0) element.currentTime = musicStartSeconds; void element.play().then(() => fade(currentStep.current === "note" ? 0.2 : 0.35, 2000)).catch(() => { started.current = false; }); } catch { started.current = false; }
  }, [fade]);
  useEffect(() => { if (started.current) fade(step === "note" ? 0.2 : 0.35); }, [step, fade]);
  useEffect(() => () => cancelAnimationFrame(frame.current), []);
  return <MusicContext.Provider value={startMusic}>{children}<audio ref={audio} src={musicSrc} preload="metadata" loop aria-hidden="true" onLoadedMetadata={() => { if (audio.current && musicStartSeconds > 0 && musicStartSeconds < audio.current.duration) audio.current.currentTime = musicStartSeconds; }}/></MusicContext.Provider>;
}
