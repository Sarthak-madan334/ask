"use client";
import { useEffect, useState } from "react";
export function SparkleLayer() {
  const [count, setCount] = useState(8);
  useEffect(() => { setCount(window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : navigator.hardwareConcurrency <= 4 ? 5 : 15); }, []);
  return <div className="sparkle-layer" aria-hidden="true">{Array.from({ length: count }, (_, i) => <span key={i} className={i % 3 === 0 ? "floating-heart" : "floating-sparkle"} style={{ left: `${(i * 37 + 7) % 97}%`, top: `${(i * 23 + 13) % 86}%`, animationDelay: `${-(i % 6)}s`, animationDuration: `${6 + i % 5}s` }}>{i % 3 === 0 ? "♥" : "✦"}</span>)}</div>;
}
