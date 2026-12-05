"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { stickerImagePath } from "@/data/constants";
import { BunnyArt } from "./PixelArt";
// Original framed pixel bunny; optional custom artwork stays editable in constants.
export function StickerCard({ happy = false, sad = false, onTap, imageSrc = stickerImagePath, small = false }: { happy?: boolean; sad?: boolean; onTap?: () => void; imageSrc?: string; small?: boolean }) {
  const [failed, setFailed] = useState(false); const reduced = useReducedMotion();
  useEffect(() => setFailed(false), [imageSrc]);
  const art = <><span className="sticker-corner top-left" aria-hidden="true">&#10022;</span><span className="sticker-corner bottom-right" aria-hidden="true">&#10022;</span>{imageSrc && !failed && !(reduced && imageSrc.endsWith(".gif")) ? <Image unoptimized width={150} height={150} src={imageSrc} alt="A little character sticker for you" onError={() => setFailed(true)} className="sticker-image"/> : <BunnyArt happy={happy} sad={sad}/>}</>;
  return <motion.div className={`sticker-frame ${small ? "sticker-small" : ""}`} animate={reduced ? {} : { rotate: [-2, 1, -2] }} transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}>{onTap ? <button type="button" aria-label="Tap the bunny sticker for a secret" className="sticker-tap" onClick={onTap}>{art}</button> : art}<span className="sticker-caption">{sad ? "a tiny bit dramatic" : happy ? "better together ♡" : "a special delivery"}</span></motion.div>;
}
