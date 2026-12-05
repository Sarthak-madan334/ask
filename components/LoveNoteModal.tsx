"use client";
import { useEffect, useMemo, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { loveNoteText } from "@/data/constants";
import { PixelButton } from "./PixelButton";
export function LoveNoteModal({ name, onContinue }: { name: string; onContinue: () => void }) {
  const fullText = loveNoteText.replace("{myName}", name);
  const pages = useMemo(() => {
    const result: string[] = []; let current = ""; let lines = 0;
    for (const paragraph of fullText.split("\n\n")) {
      const size = paragraph.split("\n").length;
      if (current && lines + 2 + size > 11) { result.push(current); current = paragraph; lines = size; }
      else { current += `${current ? "\n\n" : ""}${paragraph}`; lines += (lines ? 2 : 0) + size; }
    }
    if (current) result.push(current);
    return result;
  }, [fullText]);
  const [page, setPage] = useState(0);
  const text = pages[page] || pages[0]; const last = page === pages.length - 1;
  const reduced = useReducedMotion(); const [count, setCount] = useState(0);
  useEffect(() => {
    setCount(0);
    if (reduced) { setCount(text.length); return; }
    let index = 0; let timer: ReturnType<typeof setTimeout>;
    const type = () => { index++; setCount(current => Math.max(current, index)); if (index < text.length) timer = setTimeout(type, text[index - 1] === "\n" ? 300 : 22); };
    timer = setTimeout(type, 350); return () => clearTimeout(timer);
  }, [text, reduced]);
  return <div className="note-window"><div className="window-bar"><span>♡ &nbsp; love_note.txt</span><span className="note-page-number" aria-label={`Note page ${page + 1} of ${pages.length}`}>{page + 1} / {pages.length}</span></div><div className="note-body"><p className="sr-only" aria-live="polite">{text}</p><p aria-hidden="true" className="note-text">{text.slice(0, count)}<span className={count < text.length ? "type-cursor" : "invisible"}>▌</span></p><div className="note-bottom"><span className="pixel-label">WITH A LITTLE EXTRA LOVE</span>{count < text.length && <button type="button" className="text-button" aria-label="Show this note page immediately" onClick={() => setCount(text.length)}>show this page ↘</button>}</div></div><div className="window-footer note-navigation">{page > 0 && <button type="button" className="text-button" aria-label="Previous note page" onClick={() => setPage(p => p - 1)}>← back</button>}<PixelButton aria-label={last ? "Continue to the flower shop" : "Read the next page of the love note"} onClick={last ? onContinue : () => setPage(p => p + 1)}>{last ? "a little something else →" : "a little more →"}</PixelButton></div></div>;
}
