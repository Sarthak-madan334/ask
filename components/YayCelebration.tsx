"use client";
import { useEffect, useState } from "react";
import { bonusMessage } from "@/data/constants";
import { celebrate } from "@/lib/utils";
import { PixelButton } from "./PixelButton";
import { StickerCard } from "./StickerCard";

export function YayCelebration({ onContinue }: { onContinue: () => void }) {
  const [taps, setTaps] = useState(0);
  useEffect(() => {
    // This component mounts AFTER AnimatePresence finishes the ASK exit.
    // A frame delay also cancels the first Strict Mode rehearsal effect.
    let alive = true;
    const frame = requestAnimationFrame(() => { if (alive) void celebrate("yay").catch(() => {}); });
    return () => { alive = false; cancelAnimationFrame(frame); };
  }, []);
  return <><StickerCard happy onTap={() => setTaps(t => t + 1)}/><div className="eyebrow">a very good plot twist</div><h1 className="yay-heading">YAY<span>!</span></h1><p className="yay-subtitle">I’m so glad u said yes.</p><p className="tiny-text inner-thought">(she said yes. act normal.)</p><PixelButton aria-label="Continue to your love note" onClick={onContinue}>PRESS TO CONTINUE &rarr;</PixelButton><p className="bonus-message" aria-live="polite">{taps >= 5 ? bonusMessage : "psst. this sticker knows a secret."}</p></>;
}
