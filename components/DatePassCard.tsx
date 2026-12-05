"use client";
import { forwardRef } from "react";
import { allActivities, type Choices } from "@/data/constants";
import { dateDetails } from "@/lib/date";
import { bouquetLabel } from "@/lib/utils";
import { BouquetPreview } from "./BouquetPreview";
import { PixelHeart } from "./PixelArt";
export const DatePassCard = forwardRef<HTMLDivElement, { guest: string; host: string; choices: Choices }>(function DatePassCard({ guest, host, choices }, ref) {
  const date = dateDetails(choices.day); const activity = allActivities.find(a => a.id === choices.activity);
  return <div ref={ref} className="date-pass"><div className="ticket-main"><div className="ticket-top"><span className="pixel-label">THE GOOD COMPANY CLUB</span><PixelHeart/></div><div className="ticket-title">one lovely<br/><span>little date.</span></div><div className="ticket-people"><div><span>GUEST OF HONOUR</span><strong>{guest}</strong></div><span className="ticket-amp">&</span><div><span>YOUR PLUS ONE</span><strong>{host}</strong></div></div><dl className="ticket-details"><div><dt>Date</dt><dd>{date?.label}<small>{date?.time}</small></dd></div><div><dt>Activity</dt><dd>{activity?.label}</dd></div><div><dt>Flowers</dt><dd>{bouquetLabel(choices.bouquet)}</dd></div><div><dt>Status</dt><dd><span className="confirmed-badge">♥ Confirmed</span></dd></div></dl><div className="ticket-foot"><span>ADMIT TWO · MEMORIES UNLIMITED</span><span>NO. 0001</span></div></div><div className="ticket-stub"><span className="pixel-label">DATE PASS</span><BouquetPreview bouquet={choices.bouquet} compact/><span className="ticket-number">#0001</span><svg className="barcode" viewBox="0 0 160 46" aria-hidden="true" shapeRendering="crispEdges"><rect width="160" height="46" fill="#fff9ed"/>{Array.from({ length: 48 }, (_, i) => <rect key={i} x={i * 3 + 8} width={1 + ((guest.charCodeAt(i % guest.length) + i) % 2)} height={32 + i % 3 * 4} fill="#79334e"/>)}</svg><span className="barcode-name">{guest}</span><span className="stub-note">non-transferable.<br/>because it’s you. ♡</span></div></div>;
});
