"use client";
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { createPortal } from "react-dom";
import { noMessages, noReactionImagePaths } from "@/data/constants";
import { PixelButton } from "./PixelButton";
import { StickerCard } from "./StickerCard";
import { PixelHeart } from "./PixelArt";
export function AskScreen({ guest, onYes }: { guest: string; onYes: () => void }) {
  const [count, setCount] = useState(0); const [popup, setPopup] = useState(false); const [position, setPosition] = useState<{ left: number; top: number } | null>(null);
  const noRef = useRef<HTMLButtonElement>(null); const yesRef = useRef<HTMLButtonElement>(null); const lastPointer = useRef(0); const reduced = useReducedMotion();
  useEffect(() => { if (!popup) return; const timer = setTimeout(() => setPopup(false), 1600); return () => clearTimeout(timer); }, [popup, count]);
  useEffect(() => { const reset = () => setPosition(null); window.addEventListener("resize", reset); window.addEventListener("scroll", reset, { passive: true }); return () => { window.removeEventListener("resize", reset); window.removeEventListener("scroll", reset); }; }, []);
  function reject() {
    const next = count + 1; setCount(next); setPopup(true);
    if (reduced) { setPosition(null); return; }
    const box = noRef.current?.getBoundingClientRect(); const yes = yesRef.current?.getBoundingClientRect();
    const width = box?.width ?? 80; const height = box?.height ?? 48;
    const maxX = Math.max(16, window.innerWidth - width - 16); const maxY = Math.max(16, window.innerHeight - height - 20);
    let left = 16; let top = 16;
    for (let attempt = 0; attempt < 20; attempt++) { left = 16 + Math.random() * Math.max(0, maxX - 16); top = Math.min(maxY, Math.max(90, (box?.top ?? window.innerHeight / 2) - 100 + Math.random() * 200)); if (!yes || left + width < yes.left - 16 || left > yes.right + 16 || top + height < yes.top - 16 || top > yes.bottom + 16) break; }
    setPosition({ left: Math.min(maxX, left), top: Math.min(maxY, top) });
  }
  function pointerReject(event: PointerEvent<HTMLButtonElement>) { if (event.button !== 0) return; event.preventDefault(); lastPointer.current = performance.now(); reject(); }
  const noButton = <PixelButton ref={noRef} variant="secondary" className={`no-button ${position ? "no-dodging" : ""}`} style={{ ...(position ? { position: "fixed", left: position.left, top: position.top, zIndex: 40 } : {}), fontSize: `${Math.max(10, 13 - count)}px` }} onPointerDown={pointerReject} onClick={() => { if (performance.now() - lastPointer.current > 600) reject(); }} aria-label="No">No</PixelButton>;
  return <><StickerCard/><div className="eyebrow"><span/> hey {guest}, i have a question <span/></div><h1 className="ask-heading">Will you go<br/>out with me<span className="question-mark">?</span></h1><p className="screen-subtitle">Just you, me, and a little main character energy.</p><div className="ask-actions"><motion.div className="yes-home" animate={reduced ? {} : { y: [0, -4, 0] }} transition={{ duration: 2.5, repeat: Infinity }}><PixelButton ref={yesRef} className="yes-button" style={{ "--yes-growth": Math.min(count, 5) } as CSSProperties} aria-label="Yes, I would love to go on a date" onClick={onYes}>YES <PixelHeart/></PixelButton></motion.div><div className="no-home">{position ? createPortal(noButton, document.body) : noButton}</div></div><div className="no-status" role="status" aria-live="polite"><span>{count ? noMessages[(count - 1) % noMessages.length] : "a tiny question. a very hopeful heart."}</span><small>Heart broken: {count} &lt;/3</small></div>{typeof document !== "undefined" && createPortal(<AnimatePresence>{popup && <motion.div className="reaction-popup" role="status" initial={{ opacity: 0, y: 15, rotate: -8 }} animate={{ opacity: 1, y: 0, rotate: -4 }} exit={{ opacity: 0, scale: 0.8 }}><Image unoptimized width={132} height={132} key={count} src={noReactionImagePaths[(count - 1) % noReactionImagePaths.length]} alt="A playful photo reaction to your answer" className="reaction-photo"/><span>{noMessages[(count - 1) % noMessages.length]}</span></motion.div>}</AnimatePresence>, document.body)}</>;
}
