"use client";
import { useEffect, useRef } from "react";
import { mountPixelSky } from "@/lib/pixel-sky";
export function FloatingBackground() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => canvas.current ? mountPixelSky(canvas.current) : undefined, []);
  return <div className="pixel-sky-background" aria-hidden="true"><canvas ref={canvas} className="pixel-sky-canvas"/></div>;
}
