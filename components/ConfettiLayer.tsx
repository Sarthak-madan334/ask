"use client";
import { useEffect, useState, type CSSProperties } from "react";
const colors = ["#e65885", "#f2bf50", "#fff9eb", "#96cbb2", "#c8a0d9"];
export function ConfettiLayer() {
  const [burst, setBurst] = useState(0); const [count, setCount] = useState(40); const [still, setStill] = useState(false); const [active, setActive] = useState(false);
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setStill(reduced); setCount(reduced ? 12 : navigator.hardwareConcurrency <= 4 ? 24 : 48);
    let timer: ReturnType<typeof setTimeout>;
    const launch = () => { clearTimeout(timer); setBurst(b => b + 1); setActive(true); timer = setTimeout(() => setActive(false), 3400); };
    window.addEventListener("little-date:confetti", launch);
    return () => { window.removeEventListener("little-date:confetti", launch); clearTimeout(timer); };
  }, []);
  if (!active) return null;
  return <div key={burst} className={`confetti-layer ${still ? "confetti-layer--still" : ""}`} aria-hidden="true">{Array.from({ length: count }, (_, i) => <span key={i} className={`confetti-piece ${i % 4 === 0 ? "confetti-heart" : ""}`} style={{ left: `${(i * 37 + 5) % 100}%`, background: colors[i % colors.length], "--drift": `${(i % 2 ? 1 : -1) * (25 + i % 6 * 17)}px`, "--turn": `${i % 2 ? 540 : -540}deg`, "--delay": `${(i % 8) * .045}s`, "--duration": `${2.1 + (i % 5) * .15}s`, ...(still ? { top: `${8 + (i * 17) % 76}%` } : {}) } as CSSProperties}/>)}</div>;
}
