"use client";
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
export function ScreenWrapper({ children, className = "" }: { children: ReactNode; className?: string }) {
  const reduced = useReducedMotion(); const viewport = useRef<HTMLElement>(null); const content = useRef<HTMLDivElement>(null); const [fitBox, setFitBox] = useState({ scale: 1, top: 12, left: 0 });
  useEffect(() => { viewport.current?.focus({ preventScroll: true }); window.scrollTo(0, 0); }, []);
  useLayoutEffect(() => {
    const outer = viewport.current; const inner = content.current; if (!outer || !inner) return;
    let disposed = false;
    const fit = () => {
      if (disposed) return;
      const availableHeight = outer.clientHeight - 24;
      const availableWidth = outer.clientWidth - 12;
      const naturalHeight = Math.max(inner.scrollHeight, inner.offsetHeight);
      const naturalWidth = Math.max(inner.scrollWidth, inner.offsetWidth);
      if (availableHeight > 0 && naturalHeight > 0 && availableWidth > 0 && naturalWidth > 0) {
        const next = Math.min(1, availableHeight / naturalHeight, availableWidth / naturalWidth);
        const top = Math.max(12, (outer.clientHeight - naturalHeight * next) / 2);
        const left = (outer.clientWidth - inner.offsetWidth) / 2;
        setFitBox(current => Math.abs(current.scale - next) > .0005 || Math.abs(current.top - top) > .5 || Math.abs(current.left - left) > .5 ? { scale: next, top, left } : current);
      }
    };
    const observer = new ResizeObserver(fit); observer.observe(outer); observer.observe(inner); fit();
    void document.fonts.ready.then(fit); window.visualViewport?.addEventListener("resize", fit);
    return () => { disposed = true; observer.disconnect(); window.visualViewport?.removeEventListener("resize", fit); };
  }, []);
  return <motion.section ref={viewport} tabIndex={-1} className="screen-viewport" initial={{ opacity: 0, y: reduced ? 0 : 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: reduced ? 0 : -8 }} transition={{ duration: reduced ? 0.08 : 0.25 }}><div ref={content} className={`screen ${className}`} style={{ top: fitBox.top, left: fitBox.left, transformOrigin: "top center", transform: `scale(${fitBox.scale})` }}>{children}</div></motion.section>;
}
