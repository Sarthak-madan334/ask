"use client";
import { useRef, useState, type KeyboardEvent } from "react";
import { allActivities, calendarSettings, type Choices } from "@/data/constants";
import { dateDetails, todayInDateZone, validDateTime } from "@/lib/date";
import { PixelButton } from "./PixelButton";
const week = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const dateKey = (date: Date) => `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, "0")}-${String(date.getUTCDate()).padStart(2, "0")}`;
export function DatePickerStep({ choices, onChange, onConfirm }: { choices: Choices; onChange: (choices: Choices) => void; onConfirm: () => void }) {
  const today = todayInDateZone();
  const [panel, setPanel] = useState<"calendar" | "activity">("calendar");
  const [month, setMonth] = useState(() => new Date(`${choices.day.slice(0, 10) || today}T00:00:00Z`));
  const [focusedDay, setFocusedDay] = useState(choices.day.slice(0, 10) || today);
  const grid = useRef<HTMLDivElement>(null);
  const selected = choices.day.slice(0, 10); const time = choices.day.slice(11, 16) || calendarSettings.defaultTime;
  const first = new Date(Date.UTC(month.getUTCFullYear(), month.getUTCMonth(), 1));
  const count = new Date(Date.UTC(month.getUTCFullYear(), month.getUTCMonth() + 1, 0)).getUTCDate();
  const cells = Math.ceil((first.getUTCDay() + count) / 7) * 7;
  const choose = (day: string) => { setFocusedDay(day); onChange({ ...choices, day: `${day}T${time}` }); };
  function moveMonth(delta: number) { setMonth(new Date(Date.UTC(month.getUTCFullYear(), month.getUTCMonth() + delta, 1))); }
  function navigate(event: KeyboardEvent<HTMLButtonElement>, key: string) {
    const date = new Date(`${key}T00:00:00Z`); let next: Date;
    if (event.key === "ArrowLeft") next = new Date(date.valueOf() - 86400000);
    else if (event.key === "ArrowRight") next = new Date(date.valueOf() + 86400000);
    else if (event.key === "ArrowUp") next = new Date(date.valueOf() - 7 * 86400000);
    else if (event.key === "ArrowDown") next = new Date(date.valueOf() + 7 * 86400000);
    else if (event.key === "PageUp" || event.key === "PageDown") next = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + (event.key === "PageUp" ? -1 : 1), 1));
    else if (event.key === "Home") next = new Date(date.valueOf() - date.getUTCDay() * 86400000);
    else if (event.key === "End") next = new Date(date.valueOf() + (6 - date.getUTCDay()) * 86400000);
    else return;
    event.preventDefault(); const nextKey = dateKey(next); if (nextKey < today) return;
    setFocusedDay(nextKey); setMonth(next);
    requestAnimationFrame(() => grid.current?.querySelector<HTMLButtonElement>(`[data-day="${nextKey}"]`)?.focus());
  }
  const details = dateDetails(choices.day);
  return <div className={`date-picker glass-picker ${panel === "activity" ? "activity-panel" : ""}`}>
    <div className="picker-tabs" aria-label="Date planning steps"><button type="button" aria-pressed={panel === "calendar"} onClick={() => setPanel("calendar")}>01 / when</button><span aria-hidden="true">&rarr;</span><button type="button" disabled={!validDateTime(choices.day)} aria-pressed={panel === "activity"} onClick={() => setPanel("activity")}>02 / what</button></div>
    {panel === "calendar" ? <>
      <div className="calendar-header"><button type="button" aria-label="Previous month" disabled={dateKey(month).slice(0,7) <= today.slice(0,7)} onClick={() => moveMonth(-1)}>&lsaquo;</button><h2 aria-live="polite">{new Intl.DateTimeFormat("en", { month: "long", year: "numeric", timeZone: "UTC" }).format(month)}</h2><button type="button" aria-label="Next month" onClick={() => moveMonth(1)}>&rsaquo;</button></div>
      <div ref={grid} className="calendar-grid" role="group" aria-label="Choose a date. Use arrow keys to move between days.">{week.map(d => <span key={d} className="calendar-weekday" aria-hidden="true">{d}</span>)}{Array.from({ length: cells }, (_, i) => {
        const day = i - first.getUTCDay() + 1;
        if (day < 1 || day > count) return <span key={i} aria-hidden="true"/>;
        const date = new Date(Date.UTC(month.getUTCFullYear(), month.getUTCMonth(), day)); const key = dateKey(date);
        const disabled = key < today; const focusKey = focusedDay.slice(0,7) === dateKey(month).slice(0,7) ? focusedDay : (dateKey(month).slice(0,7) === today.slice(0,7) ? today : dateKey(first));
        return <button key={i} type="button" data-day={key} disabled={disabled} tabIndex={key === focusKey ? 0 : -1} aria-label={new Intl.DateTimeFormat("en", { dateStyle: "full", timeZone: "UTC" }).format(date)} aria-pressed={selected === key} aria-current={key === today ? "date" : undefined} className={selected === key ? "selected" : ""} onClick={() => choose(key)} onKeyDown={event => navigate(event, key)}>{day}</button>;
      })}</div>
      <div className="calendar-time"><label htmlFor="date-time">A little time for us <small>{calendarSettings.timeZoneLabel}</small></label><input id="date-time" aria-label="Choose the time for our date" type="time" value={time} onChange={event => { if (event.target.value) onChange({ ...choices, day: `${selected || today}T${event.target.value}` }); }}/></div>
      <p className="calendar-selection" role="status">{details ? `${details.label} · ${details.time}` : "pick a day. i’ll clear my calendar."}</p>
      <PixelButton disabled={!validDateTime(choices.day)} aria-label="Continue to choose our activity" onClick={() => setPanel("activity")}>now, the fun part &rarr;</PixelButton>
    </> : <>
      <p className="calendar-summary">{details?.label}<span>{details?.time}</span></p>
      <fieldset><legend className="section-label">WHAT’S OUR LITTLE ADVENTURE?</legend><div className="activity-options">{allActivities.map(activity => <button type="button" key={activity.id} className={`activity-option ${choices.activity === activity.id ? "selected" : ""} ${activity.id === "surprise" ? "surprise-option" : ""}`} aria-label={activity.label} aria-pressed={choices.activity === activity.id} onClick={() => onChange({ ...choices, activity: activity.id })}><span className="activity-icon" aria-hidden="true">{activity.icon}</span><strong>{activity.label}</strong><small>{activity.detail}</small></button>)}</div></fieldset>
      <PixelButton disabled={!validDateTime(choices.day) || !choices.activity} onClick={onConfirm} aria-label="Confirm the date and create your pass">lock it in &hearts;</PixelButton>
    </>}
  </div>;
}
