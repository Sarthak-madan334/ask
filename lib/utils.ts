import { allActivities, bouquetStyles, dateOptions, defaultBouquet, flowers, ribbonColors, wrappingColors, type Bouquet, type Choices, type NotifyPayload } from "@/data/constants";
import { dateDetails, validDateTime } from "@/lib/date";

export function cleanName(value: string | null, fallback: string) {
  return value?.replace(/[\u0000-\u001f\u007f]/g, "").trim().slice(0, 40) || fallback;
}
export function bouquetLabel(bouquet: Bouquet) {
  return `custom bouquet 💐 (${bouquet.stems.length} ${bouquet.stems.length === 1 ? "stem" : "stems"})`;
}
export function bouquetReading(bouquet: Bouquet) {
  if (bouquet.stems.includes("sunflower")) return "you're sunshine in human form, a little trouble, and impossible not to smile around 😌";
  if (bouquet.stems.includes("rose")) return "you're a romantic, a little trouble, and you like being chased a bit 😌";
  return "you're warm, a little trouble, and you make the ordinary feel like magic 😌";
}
export function restoreChoices(value: unknown): Choices {
  const input = value && typeof value === "object" ? value as Record<string, unknown> : {};
  const b = input.bouquet && typeof input.bouquet === "object" ? input.bouquet as Record<string, unknown> : {};
  return {
    day: validDateTime(input.day) ? input.day : dateOptions.find(d => d.id === input.day)?.start.slice(0, 16) || "",
    activity: allActivities.some(a => a.id === input.activity) ? String(input.activity) : "",
    bouquet: {
      stems: Array.isArray(b.stems) ? b.stems.filter((s): s is Bouquet["stems"][number] => flowers.some(f => f.id === s)).slice(0, 7) : [],
      wrap: wrappingColors.some(c => c.value === b.wrap) ? String(b.wrap) : defaultBouquet.wrap,
      ribbon: ribbonColors.some(c => c.value === b.ribbon) ? String(b.ribbon) : defaultBouquet.ribbon,
      style: bouquetStyles.includes(b.style as Bouquet["style"]) ? b.style as Bouquet["style"] : "round",
    },
  };
}
export async function celebrate(kind: "burst" | "yay" = "burst") {
  // A lightweight CSS burst is immediate and also works if the canvas chunk cannot load.
  window.dispatchEvent(new Event("little-date:confetti"));
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const lowPower = navigator.hardwareConcurrency <= 4;
  const confetti = (await import("canvas-confetti")).default;
  const common = { colors: ["#e55886", "#fff5dc", "#f1adbf", "#e6c16e"], disableForReducedMotion: true, zIndex: 70 };
  if (kind === "yay") {
    // Two celebratory side cannons, timed to the visible YAY screen.
    void confetti({ ...common, particleCount: lowPower ? 24 : 65, angle: 60, spread: 65, startVelocity: lowPower ? 28 : 40, origin: { x: 0.08, y: 0.64 }, ticks: 200 });
    void confetti({ ...common, particleCount: lowPower ? 24 : 65, angle: 120, spread: 65, startVelocity: lowPower ? 28 : 40, origin: { x: 0.92, y: 0.64 }, ticks: 200 });
  } else void confetti({ ...common, particleCount: lowPower ? 35 : 90, spread: 75, origin: { y: 0.65 } });
}
export async function notify(payload: NotifyPayload) {
  try { await fetch("/api/notify", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload), keepalive: true }); } catch { /* A private notification must never block the date flow. */ }
}
export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url; anchor.download = filename; document.body.appendChild(anchor); anchor.click(); anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 10000);
}
function escapeICS(value: string) { return value.replace(/\\/g, "\\\\").replace(/\r?\n/g, "\\n").replace(/,/g, "\\,").replace(/;/g, "\\;"); }
function icsDate(value: string) { return new Date(value).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, ""); }
// RFC 5545 lines fold at 75 UTF-8 octets (including the continuation space).
function foldICS(line: string) {
  const encoder = new TextEncoder(); let result = ""; let width = 0;
  for (const char of line) { const size = encoder.encode(char).length; if (width + size > 75) { result += "\r\n "; width = 1; } result += char; width += size; }
  return result;
}
export function calendarFile(guest: string, host: string, choices: Choices) {
  const day = dateDetails(choices.day);
  const activity = allActivities.find(a => a.id === choices.activity);
  if (!day || !activity) throw new Error("Choose a day and activity first.");
  const description = `A date for ${guest} & ${host}. Flowers: ${bouquetLabel(choices.bouquet)}. Plan: ${activity.label}.`;
  return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//A Little Something//Date Pass//EN", "CALSCALE:GREGORIAN", "METHOD:PUBLISH", "BEGIN:VEVENT", `UID:${crypto.randomUUID()}@a-little-something`, `DTSTAMP:${icsDate(new Date().toISOString())}`, `DTSTART:${icsDate(day.start)}`, `DTEND:${icsDate(day.end)}`, `SUMMARY:${escapeICS(`It's a date! ${guest} & ${host}`)}`, `DESCRIPTION:${escapeICS(description)}`, "STATUS:CONFIRMED", "END:VEVENT", "END:VCALENDAR"].map(foldICS).join("\r\n") + "\r\n";
}
export async function sharePass(text: string) {
  const url = new URL(window.location.href);
  // The shared invitation keeps personalized names. Session choices remain private to this tab.
  if (navigator.share) {
    try { await navigator.share({ title: "It's a date! ♡", text, url: url.toString() }); return; }
    catch (error) { if (error instanceof Error && error.name === "AbortError") return; }
  }
  window.location.assign(`https://wa.me/?text=${encodeURIComponent(`${text}\n${url.toString()}`)}`);
}
