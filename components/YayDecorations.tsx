"use client";
import { useEffect, useState, type CSSProperties } from "react";
import Image from "next/image";
import { yayDecorationImages } from "@/data/constants";
export function YayDecorations() {
  const [reduced, setReduced] = useState(false);
  const [positions, setPositions] = useState(yayDecorationImages.map((_, i) => ({ top: [16, 24, 62][i] ?? 20, inset: 5, turn: i % 2 ? 9 : -9 })));
  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    setPositions(yayDecorationImages.map((_, i) => ({ top: ([14, 22, 60][i] ?? 20) + Math.random() * 7, inset: 3 + Math.random() * 5, turn: (i % 2 ? 1 : -1) * (5 + Math.random() * 8) })));
  }, []);
  if (reduced) return null;
  return <div className="yay-gif-scatter" aria-hidden="true">{yayDecorationImages.map((src, i) => <Image key={src} unoptimized src={src} alt="" width={120} height={140} className="yay-loose-gif" style={{ top: `${positions[i].top}%`, [i % 2 ? "right" : "left"]: `${positions[i].inset}%`, "--sticker-rotation": `${positions[i].turn}deg` } as CSSProperties} />)}</div>;
}
