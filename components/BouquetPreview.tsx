import { useId } from "react";
import { flowers, type Bouquet } from "@/data/constants";
import { bouquetPositions } from "@/lib/bouquet";
import { FlowerArt } from "./PixelArt";
export function BouquetPreview({ bouquet, compact = false }: { bouquet: Bouquet; compact?: boolean }) {
  const clip = `bouquet-${useId().replace(/:/g, "")}`;
  const positions = bouquetPositions(bouquet.stems.length, bouquet.style);
  return <div className={`bouquet-preview ${compact ? "bouquet-compact" : ""}`} role="img" aria-label={`Your ${bouquet.style} bouquet with ${bouquet.stems.length} stems`}>
    <div className="bouquet-halo"/>
    <svg className="bouquet-art" viewBox="0 0 260 280" aria-hidden="true" shapeRendering="crispEdges">
      <defs><clipPath id={clip}><path d="M38 3h184v100l-34 136-58 27-58-27-34-136Z"/></clipPath></defs>
      <path d="m42 92 88 33 88-33-28 126-60 42-61-42Z" fill={bouquet.wrap} stroke="#a66882" strokeWidth="2"/>
      <path d="m42 92 88 33-35 83Z" fill="#fff7e4" opacity=".5"/><path d="m218 92-88 33 35 83Z" fill="#fff7e4" opacity=".4"/>
      <g clipPath={`url(#${clip})`}>
        {positions.map((p, i) => <g key={`stem-${i}`}><path d={`M${p.x} ${p.y + 6} Q${p.x} 133 ${p.baseX} 213`} fill="none" stroke="#6c9774" strokeWidth="3"/><path d={`M${(p.x + p.baseX) / 2} 143q${i % 2 ? 14 : -14} -17 ${i % 2 ? 19 : -19} -9q-4 14 ${i % 2 ? -19 : 19} 9`} fill="#83a87e"/></g>)}
        {bouquet.stems.slice(0, 7).map((id, i) => { const p = positions[i]; const flower = flowers.find(f => f.id === id)!; return <g key={`head-${i}`} transform={`translate(${p.x} ${p.y}) rotate(${p.angle})`}><svg x="-20" y="-16" width="40" height="60" viewBox="0 0 64 96"><FlowerArt id={id} color={flower.color} includeStem={false}/></svg></g>; })}
      </g>
      <path d="m70 148 60 47 61-47-19 88-42 25-42-25Z" fill={bouquet.wrap} stroke="#a66882" strokeWidth="2"/>
      <path d="m73 154 57 44 59-44" fill="none" stroke="#fff6eb" strokeWidth="4"/>
      <path d="M90 216h80v12H90z" fill={bouquet.ribbon}/><path d="m127 218-32-19-8 8 9 18h27l-15 21 8 8 18-30 19 30 8-8-16-21h25l9-18-8-8-32 19Z" fill={bouquet.ribbon} stroke="#a66882" strokeWidth="1"/>
      <g fill="#b67d9a"><path d="m27 63 3 7 7 3-7 3-3 7-3-7-7-3 7-3Z"/><path d="m233 98 2 6 6 2-6 2-2 6-2-6-6-2 6-2Z"/></g>
    </svg>
    {!bouquet.stems.length && <span className="empty-bouquet">your flowers go here &hearts;</span>}
  </div>;
}
