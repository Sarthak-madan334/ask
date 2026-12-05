import { NextRequest, NextResponse } from "next/server";
import { allActivities, bouquetStyles, flowers, ribbonColors, wrappingColors, type Bouquet } from "@/data/constants";
import { dateDetails } from "@/lib/date";
import { bouquetLabel } from "@/lib/utils";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const buckets = new Map<string, { count: number; expires: number }>();
// Best-effort per-instance limits. Use Vercel Firewall / a shared store for distributed limits.
function limited(key: string, max: number) {
  const now = Date.now();
  if (buckets.size > 1000) for (const [id, value] of buckets) if (value.expires < now) buckets.delete(id);
  if (!buckets.has(key) && buckets.size >= 1100) return true;
  const bucket = buckets.get(key);
  if (!bucket || bucket.expires < now) { buckets.set(key, { count: 1, expires: now + 3600000 }); return false; }
  if (bucket.count >= max) return true;
  bucket.count++; return false;
}
function validName(value: unknown): value is string { return typeof value === "string" && value.trim().length > 0 && value.length <= 40 && !/[\u0000-\u001f\u007f]/.test(value); }
function validBouquet(value: unknown): value is Bouquet {
  if (!value || typeof value !== "object") return false;
  const b = value as Record<string, unknown>;
  return Array.isArray(b.stems) && b.stems.length > 0 && b.stems.length <= 7 && b.stems.every(s => flowers.some(f => f.id === s)) && wrappingColors.some(c => c.value === b.wrap) && ribbonColors.some(c => c.value === b.ribbon) && bouquetStyles.includes(b.style as Bouquet["style"]);
}
export async function POST(request: NextRequest) {
  const response = (status = 200) => NextResponse.json({ ok: status === 200 }, { status, headers: { "Cache-Control": "no-store" } });
  const origin = request.headers.get("origin"); const host = request.headers.get("host");
  try { if (!origin || new URL(origin).host !== host || request.headers.get("sec-fetch-site") === "cross-site") return response(403); } catch { return response(403); }
  if (!request.headers.get("content-type")?.startsWith("application/json")) return response(415);
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim().slice(0, 80) || "unknown";
  if (limited(`ip:${ip}`, 12) || limited("global", 60)) return response(429);
  // Check actual streamed bytes, rather than trusting a caller's Content-Length header.
  const reader = request.body?.getReader(); if (!reader) return response(400);
  let bytes = 0; const chunks: Uint8Array[] = [];
  try {
    while (true) { const { done, value } = await reader.read(); if (done) break; bytes += value.byteLength; if (bytes > 4096) { await reader.cancel(); return response(413); } chunks.push(value); }
    const body = new Uint8Array(bytes); let offset = 0; for (const chunk of chunks) { body.set(chunk, offset); offset += chunk.byteLength; }
    const payload: unknown = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(body));
    if (!payload || typeof payload !== "object") return response(400);
    const data = payload as Record<string, unknown>;
    if ((data.event !== "yes" && data.event !== "confirmed") || !validName(data.guest) || !validName(data.host)) return response(400);
    const day = typeof data.day === "string" ? dateDetails(data.day) : null; const activity = allActivities.find(a => a.id === data.activity);
    if (data.event === "confirmed" && (!day || !activity || !validBouquet(data.bouquet))) return response(400);
    const cleanEnv = (v?: string) => v?.trim().replace(/^["']|["']$/g, "");
    const token = cleanEnv(process.env.TELEGRAM_BOT_TOKEN)?.replace(/^bot(?=\d+:)/i, "");
    const chat = cleanEnv(process.env.TELEGRAM_CHAT_ID);
    if (!token || !chat) return response(); // Runs fully without Telegram configuration.
    const timestamp = new Date().toISOString();
    const lines = [data.event === "yes" ? "💗 She said YES!" : "🎟 Date confirmed!", `Guest: ${data.guest}`, `Host: ${data.host}`];
    if (data.event === "confirmed" && day && activity && validBouquet(data.bouquet)) {
      const b = data.bouquet;
      lines.push(`Day: ${day.label} · ${day.time}`, `Starts: ${day.start}`, `Activity: ${activity.label}`, `Flowers: ${bouquetLabel(b)}`, `Stems: ${b.stems.map(id => flowers.find(f => f.id === id)?.name).join(", ")}`, `Wrap: ${wrappingColors.find(c => c.value === b.wrap)?.name}`, `Ribbon: ${ribbonColors.find(c => c.value === b.ribbon)?.name}`, `Style: ${b.style}`);
    }
    lines.push(`Timestamp (UTC): ${timestamp}`);
    // No parse_mode: personalized names are treated as plain text, never Telegram HTML.
    const result = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ chat_id: chat, text: lines.join("\n") }), signal: AbortSignal.timeout(7000), cache: "no-store" });
    if (!result.ok) { console.error("Telegram notify failed:", result.status, `tokenLen=${token.length}`, await result.text().catch(() => "")); return response(502); }
    const receipt = await result.json() as { ok?: boolean }; return response(receipt.ok ? 200 : 502);
  } catch { return response(400); } finally { reader.releaseLock(); }
}
