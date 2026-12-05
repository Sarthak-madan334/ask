"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig } from "framer-motion";
import { allActivities, defaultBouquet, herName, myName, STORAGE_KEY, type Choices, type Step } from "@/data/constants";
import { bouquetLabel, calendarFile, celebrate, cleanName, downloadBlob, notify, restoreChoices, sharePass } from "@/lib/utils";
import { dateDetails, validDateTime } from "@/lib/date";
import { FloatingBackground } from "@/components/FloatingBackground";
import { ScreenWrapper } from "@/components/ScreenWrapper";
import { StickerCard } from "@/components/StickerCard";
import { PixelButton } from "@/components/PixelButton";
import { PixelHeart } from "@/components/PixelArt";
import { MusicToggle, useStartMusic } from "@/components/MusicToggle";
import { AskScreen } from "@/components/AskScreen";
import { LoveNoteModal } from "@/components/LoveNoteModal";
import { FlowerSelector } from "@/components/FlowerSelector";
import { DatePickerStep } from "@/components/DatePickerStep";
import { ConfettiLayer } from "@/components/ConfettiLayer";
import { YayDecorations } from "@/components/YayDecorations";
import { YayCelebration } from "@/components/YayCelebration";
import { DatePassCard } from "@/components/DatePassCard";

const initialChoices: Choices = { bouquet: defaultBouquet, day: "", activity: "" };
const flow: Step[] = ["ask", "yay", "note", "flowers", "date", "ticket"];
const stepLabels = ["a question", "a happy yes", "a little note", "some flowers", "a date", "your pass"];
export default function Home() {
  const [step, setStep] = useState<Step>("ask"); const [choices, setChoices] = useState<Choices>(initialChoices);
  const [names, setNames] = useState({ guest: herName, host: myName }); const [ready, setReady] = useState(false);
  useEffect(() => {
    const params = new URLSearchParams(window.location.search); const guest = cleanName(params.get("to"), herName); const host = cleanName(params.get("from"), myName);
    setNames({ guest, host });
    try { const saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY) || "null"); if (saved && saved.guest === guest && saved.host === host) { const restored = restoreChoices(saved.choices); setChoices(restored); if (flow.includes(saved.step)) setStep(saved.step === "ticket" && (!restored.day || !restored.activity || !restored.bouquet.stems.length) ? "date" : saved.step); } } catch { /* Private browsing and malformed storage are safe to ignore. */ }
    setReady(true);
  }, []);
  useEffect(() => { if (!ready) return; try { sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ ...names, choices, step })); } catch { /* Session persistence is best effort. */ } }, [names, choices, step, ready]);
  const restart = useCallback(() => { setChoices({ ...initialChoices, bouquet: { ...defaultBouquet, stems: [] } }); setStep("ask"); try { sessionStorage.removeItem(STORAGE_KEY); } catch {} }, []);
  return <MotionConfig reducedMotion="user"><MusicToggle step={step}><Experience step={step} setStep={setStep} choices={choices} setChoices={setChoices} names={names} ready={ready} restart={restart}/></MusicToggle></MotionConfig>;
}
function Experience({ step, setStep, choices, setChoices, names, ready, restart }: { step: Step; setStep: (s: Step) => void; choices: Choices; setChoices: (c: Choices) => void; names: { guest: string; host: string }; ready: boolean; restart: () => void }) {
  const startMusic = useStartMusic(); const [busy, setBusy] = useState(false); const [feedback, setFeedback] = useState(""); const ticketRef = useRef<HTMLDivElement>(null); const accepted = useRef(false); const confirmed = useRef(false);
  const current = flow.indexOf(step);
  function yes() { if (accepted.current) return; accepted.current = true; startMusic(); void celebrate().catch(() => {}); void notify({ event: "yes", guest: names.guest, host: names.host }); setStep("yay"); }
  function confirm() { if (confirmed.current || !validDateTime(choices.day) || !choices.activity || !choices.bouquet.stems.length) return; confirmed.current = true; void notify({ event: "confirmed", guest: names.guest, host: names.host, bouquet: choices.bouquet, day: choices.day, activity: choices.activity }); void celebrate(); setStep("ticket"); }
  async function download() {
    if (!ticketRef.current || busy) return; setBusy(true); setFeedback("");
    try {
      await document.fonts.ready;
      const { toPng } = await import("html-to-image");
      const data = await toPng(ticketRef.current, { pixelRatio: 2, cacheBust: true, backgroundColor: "#fff9ed" });
      const link = document.createElement("a"); link.download = "our-little-date-pass.png"; link.href = data; document.body.appendChild(link); link.click(); link.remove(); setFeedback("Your little keepsake is ready ♡");
    } catch { setFeedback("The pass couldn’t be saved this time. Try again, or take a screenshot ♡"); } finally { setBusy(false); }
  }
  const share = async () => {
    const day = dateDetails(choices.day); const activity = allActivities.find(a => a.id === choices.activity);
    try { await sharePass(`It’s a date, ${names.guest} & ${names.host}! ♡\n${day?.label}, ${day?.time}\n${activity?.label}\nFlowers: ${bouquetLabel(choices.bouquet)}`); } catch { setFeedback("Couldn’t open sharing. You can copy this page’s link instead."); }
  };
  return <div className={`experience experience--fitted experience--${step}`}><a href="#main" className="skip-link">Skip to the invitation</a><FloatingBackground/><ConfettiLayer/>{step === "yay" && <YayDecorations/>}{step === "ask" && <header className="site-header"><a className="wordmark" href="/" aria-label="A little something home"><PixelHeart/><span>little things<br/><strong>big feelings.</strong></span></a><span className="header-note">a special delivery, just for you <span aria-hidden="true">↗</span></span><span className="header-stamp">SEALED WITH A ♡</span></header>}<main id="main" className={`main-content ${step === "flowers" || step === "date" || step === "ticket" ? "main-wide" : ""}`}><AnimatePresence mode="wait">{!ready ? <ScreenWrapper key="loading"><div className="loading-heart" aria-label="Opening your invitation"><PixelHeart/></div></ScreenWrapper> : step === "ask" ? <ScreenWrapper key="ask" className="ask-screen"><AskScreen guest={names.guest} onYes={yes}/></ScreenWrapper> : step === "yay" ? <ScreenWrapper key="yay" className="yay-screen"><YayCelebration onContinue={() => setStep("note")}/></ScreenWrapper> : step === "note" ? <ScreenWrapper key="note" className="note-screen"><StickerCard small/><div className="eyebrow">a few things i wanted to say</div><h1 className="sr-only">A little love note for you</h1><LoveNoteModal name={names.host} onContinue={() => setStep("flowers")}/></ScreenWrapper> : step === "flowers" ? <ScreenWrapper key="flowers" className="flowers-screen"><div className="eyebrow">the little flower shop</div><h1 className="section-heading">a bouquet for<br/>my pretty girl<span>✿</span></h1><p className="screen-subtitle">Pick your favourites. The only currency here is affection.</p><FlowerSelector bouquet={choices.bouquet} onChange={bouquet => setChoices({ ...choices, bouquet })} onDone={() => setStep("date")}/></ScreenWrapper> : step === "date" ? <ScreenWrapper key="date"><StickerCard happy small/><div className="eyebrow">one last little detail</div><h1 className="section-heading">you pick the plan.<br/>i’ll bring the butterflies.</h1><p className="screen-subtitle">When can I steal a little of your time?</p><DatePickerStep choices={choices} onChange={setChoices} onConfirm={confirm}/><button className="text-button back-link" type="button" aria-label="Back to edit your bouquet" onClick={() => setStep("flowers")}>← back to the flowers</button></ScreenWrapper> : step === "ticket" ? <ScreenWrapper key="ticket" className="ticket-screen"><StickerCard happy small/><div className="eyebrow">from a little question to…</div><h1 className="section-heading ticket-heading">IT’S A DATE!</h1><p className="screen-subtitle">Keep this. I have a feeling it’s the start of something lovely.</p><DatePassCard ref={ticketRef} guest={names.guest} host={names.host} choices={choices}/><div className="ticket-actions"><PixelButton disabled={busy} onClick={() => void download()} aria-label="Download your date pass as a PNG">{busy ? "saving a little magic…" : "↓ Download pass"}</PixelButton><PixelButton variant="secondary" onClick={() => void share()} aria-label="Share your date pass">↗ Share</PixelButton><PixelButton variant="secondary" onClick={() => { try { downloadBlob(new Blob([calendarFile(names.guest, names.host, choices)], { type: "text/calendar;charset=utf-8" }), "our-little-date.ics"); setFeedback("Open the calendar file to add our date ♡"); } catch { setFeedback("Please choose a date and activity first."); } }} aria-label="Add our date to your calendar">▦ Add to calendar</PixelButton></div><p className="download-feedback" role="status">{feedback || "one ticket. two people. endless possibilities."}</p><button type="button" className="text-button" aria-label="Restart the invitation and clear your choices" onClick={() => { accepted.current = false; confirmed.current = false; setFeedback(""); restart(); }}>↺ do the butterflies all over again</button></ScreenWrapper> : null}</AnimatePresence></main><footer className="site-footer">{<ol className="journey" aria-label="Invitation progress">{stepLabels.map((label, i) => <li key={label} aria-current={i === current ? "step" : undefined}><span className={i <= current ? "journey-dot complete" : "journey-dot"}/><span className="sr-only">{label}</span></li>)}</ol>}<p>made with a hopeful heart <span>♡</span> & a little courage</p><span className="footer-edition">A ONE-OF-A-KIND INVITATION · NO. 001</span></footer></div>;
}
