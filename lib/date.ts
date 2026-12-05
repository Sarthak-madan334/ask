import { calendarSettings } from "@/data/constants";
export function validDateTime(value: unknown): value is string {
  if (typeof value !== "string" || !/^20\d{2}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(value)) return false;
  const parsed = new Date(`${value}:00Z`);
  return !Number.isNaN(parsed.valueOf()) && parsed.toISOString().slice(0, 16) === value;
}
export function todayInDateZone() {
  const match = /^([+-])(\d{2}):(\d{2})$/.exec(calendarSettings.utcOffset);
  const offset = match ? (Number(match[2]) * 60 + Number(match[3])) * (match[1] === "+" ? 1 : -1) : 0;
  return new Date(Date.now() + offset * 60000).toISOString().slice(0, 10);
}
export function dateDetails(value: string) {
  if (!validDateTime(value)) return null;
  const date = new Date(`${value}:00Z`); const start = new Date(`${value}:00${calendarSettings.utcOffset}`);
  if (Number.isNaN(start.valueOf())) return null;
  return {
    label: new Intl.DateTimeFormat("en", { weekday: "short", day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(date),
    time: `${new Intl.DateTimeFormat("en", { hour: "numeric", minute: "2-digit", timeZone: "UTC" }).format(date)} ${calendarSettings.timeZoneLabel}`,
    start: start.toISOString(), end: new Date(start.valueOf() + calendarSettings.durationMinutes * 60000).toISOString(),
  };
}
