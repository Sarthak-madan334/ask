/** Safe even when the first RAF timestamp precedes the time a fade was scheduled. */
export function interpolateVolume(initial: number, target: number, elapsed: number, duration: number) {
  const from = Number.isFinite(initial) ? Math.max(0, Math.min(1, initial)) : 0;
  const to = Number.isFinite(target) ? Math.max(0, Math.min(1, target)) : 0;
  const progress = Math.max(0, Math.min(1, elapsed / Math.max(1, duration)));
  return Math.max(0, Math.min(1, from + (to - from) * progress));
}
