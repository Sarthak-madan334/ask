import type { FlowerId } from "@/data/constants";

export function PixelHeart({ className = "" }: { className?: string }) {
  return <svg className={className} width="24" height="22" viewBox="0 0 12 11" fill="currentColor" aria-hidden="true" shapeRendering="crispEdges"><path d="M2 0h3v1h2V0h3v1h1v1h1v4h-1v1h-1v1H9v1H8v1H7v1H5v-1H4V9H3V8H2V7H1V6H0V2h1V1h1Z"/><path d="M2 2h2v1H2z" fill="#fff" opacity=".55"/></svg>;
}
export function BunnyArt({ happy = false, sad = false }: { happy?: boolean; sad?: boolean }) {
  return <svg viewBox="0 0 180 170" role="img" aria-label={sad ? "A shy bunny holding a heart" : happy ? "Two happy bunnies with hearts" : "A shy bunny with a love letter"} className="bunny-art" shapeRendering="crispEdges">
    <path d="M27 135h126v8H27zM40 143h101v6H40z" fill="#ebc3ca"/>
    <g stroke="#865066" strokeWidth="3" strokeLinejoin="round">
      <path d="M58 66V27h7V16h13v9h5v38M98 62V23h7V12h12v12h4v47" fill="#fff8ed"/>
      <path d="M65 56V28h8v28m33-2V26h8v28" stroke="#efb4c6" strokeWidth="6"/>
      <path d="M60 110h62v24h-8v7H65v-7h-8v-17Z" fill="#fff8ed"/>
      <path d="M49 72h9V61h18v-5h33v6h16v10h9v34h-8v11h-20v5H77v-5H58v-10h-9Z" fill="#fff8ed"/>
    </g>
    {happy ? <path d="m71 88 5-4 5 4m24 0 5-4 5 4" fill="none" stroke="#75445a" strokeWidth="3"/> : <path d="M73 84h5v8h-5zm32 0h5v8h-5z" fill="#75445a"/>}
    <path d="M64 96h14v6H64zm43 0h14v6h-14z" fill="#f4a9bc"/>
    <path d={sad ? "m87 103 5-3 5 3" : "m87 98 5 5 5-5"} fill="none" stroke="#865066" strokeWidth="2"/>
    <path d="M73 116h37v23H73z" fill="#efb4c6" stroke="#ac5b79" strokeWidth="2"/><path d="m74 117 18 12 17-12" fill="none" stroke="#ac5b79" strokeWidth="2"/>
    <path d="M86 122h4v2h4v-2h4v6h-3v3h-6v-3h-3Z" fill="#d04470"/>
    <path d="M48 116h10v8H48zm75 0h10v8h-10z" fill="#fff8ed" stroke="#865066" strokeWidth="2"/>
    <g fill="#d95581"><path d="M25 47h5v3h5v-3h5v9h-4v4h-7v-4h-4Z"/><path d="M140 28h4v3h4v-3h4v7h-3v4h-6v-4h-3Z"/></g>
    <path d="M144 88v14m-7-7h14M34 85v8m-4-4h8" stroke="#c99b51" strokeWidth="3"/>
    {happy && <g transform="translate(111 100) scale(.44)"><path d="M0 16V0h14v16h25V0h14v23h8v40H0Z" fill="#ddb092" stroke="#865066" strokeWidth="5"/><path d="M11 35h6v7h-6zm25 0h6v7h-6z" fill="#75445a"/><path d="m23 47 5 5 5-5" fill="none" stroke="#865066" strokeWidth="3"/></g>}
  </svg>;
}
export function FlowerArt({ id, color, includeStem = true, ...props }: { id: FlowerId; color: string; includeStem?: boolean; className?: string }) {
  return <svg viewBox="0 0 64 96" aria-hidden="true" shapeRendering="crispEdges" {...props}>
    {includeStem && <path d="M30 36h4v60h-4zM16 58h10v6h5v9h-5v-6H16zm18-12h5v-5h12v6h-8v6h-9z" fill="#6c9774"/>}
    {id === "tulip" ? <><path d="M15 12h8V5l9 8 9-8v7h8v22h-6v8H22v-8h-7Z" fill={color}/><path d="M29 17h5v23h-5z" fill="#cf6a8b"/></> : id === "rose" ? <><path d="M19 5h25v7h9v23h-9v8H19v-8h-9V12h9Z" fill={color}/><path d="M23 12h18v6H23v12h14v-7h7v13H18V18h5Z" fill="#c53662"/></> : id === "breath" ? <><path d="M31 40 14 17m18 16L48 13m-16 9V5" stroke="#6c9774" strokeWidth="3"/><g fill="#fffaf0" stroke="#c4a9ad" strokeWidth="1"><path d="M7 9h14v13H7zm20-9h12v12H27zm16 7h13v13H43zM15 28h12v12H15zm27 1h12v12H42z"/></g></> : <><path d="M25 0h14v13h13v13h11v13H49v13H35V41H22v11H9V38H0V24h12V11h13Z" fill={color}/><path d="M22 19h20v20H22z" fill={id === "sunflower" ? "#986141" : "#ebbc51"}/><path d="M25 22h6v6h-6z" fill="#f6dd89"/></>}
  </svg>;
}
