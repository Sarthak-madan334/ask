// REPLACE HER NAME here. A ?to=Name URL parameter overrides this value.
export const herName = "pretty girl";
// REPLACE MY NAME here. A ?from=Name URL parameter overrides this value.
export const myName = "kya farak pdhra hai";
// REPLACE STICKER IMAGE: add your own image to public/stickers and change this path.
// Leave empty to use the original inline SVG bunny illustration.
export const stickerImagePath = "";
// REPLACE CAT STICKERS: the supplied GIFs. Keep .gif to preserve animation.
export const stickerImages = { danceSide: "/stickers/dance-cat.gif", happyDance: "/stickers/happy-dance.gif", yippee: "/stickers/yippee-cat.gif" };
// Animated GIFs shown as additional YAY decorations only.
export const yayDecorationImages = [stickerImages.yippee, stickerImages.danceSide, stickerImages.happyDance];
// REPLACE NO REACTIONS: these two provided photos alternate after each playful NO.
export const noReactionImagePaths = ["/stickers/no-reaction-1.png", "/stickers/no-reaction-2.png"];
// CALENDAR: any day; selected times use this timezone. Edit these settings to personalize.
export const calendarSettings = { utcOffset: "+05:30", timeZoneLabel: "IST", defaultTime: "17:00", durationMinutes: 120 };
// REPLACE DATES: use ISO timestamps WITH an explicit timezone. Labels are shown verbatim.
export const dateOptions = [
  { id: "saturday", label: "Saturday, Dec 12", time: "5:00 PM · golden hour", start: "2026-12-12T17:00:00+05:30", end: "2026-12-12T19:00:00+05:30" },
  { id: "sunday", label: "Sunday, Dec 13", time: "4:00 PM · a slow afternoon", start: "2026-12-13T16:00:00+05:30", end: "2026-12-13T18:00:00+05:30" },
  { id: "friday", label: "Friday, Dec 18", time: "6:30 PM · under the stars", start: "2026-12-18T18:30:00+05:30", end: "2026-12-18T20:30:00+05:30" },
] as const;
// REPLACE ACTIVITIES here. Surprise me is always added to the picker.
export const activityOptions = [
  { id: "coffee", label: "Coffee & a walk", icon: "☕", detail: "a latte, a little wandering" },
  { id: "dinner", label: "Dinner for two", icon: "🍝", detail: "good food, better company" },
  { id: "picnic", label: "A little picnic", icon: "🧺", detail: "a blanket & your favourite snacks" },
  { id: "movie", label: "Movie night", icon: "🎬", detail: "you can steal my popcorn" },
] as const;
export const surpriseActivity = { id: "surprise", label: "Surprise me", icon: "✨", detail: "a little trust, a little magic" };
export const allActivities = [...activityOptions, surpriseActivity];
// REPLACE LOVE NOTE here. {myName} is replaced with the constant or URL name.
export const loveNoteText = `you're really cute, and i mean that in the most serious way.

i've been trying to figure out how to say this properly,
and every version in my head sounded either too dramatic
or too casual. so i decided to just be honest.

i like how easy it feels talking to you.
somehow the conversation never runs out,
and even the random, pointless stuff turns into
the best part of my day.

you make ordinary moments feel special.
a normal day feels brighter when you're in it,
and i catch myself smiling at things
just because they remind me of you.

i also really like the way you laugh,
the way you care about the little things,
and the way you make people around you feel comfortable.
that's rare, and i noticed it.

so i thought instead of asking normally,
i'd do a little extra and make this for you.
(yes, i spent way too long on this. no, i'm not sorry.)

there's no pressure here.
i just wanted you to know that you matter to me,
and that i'd really love to spend more time with you.

now that you're here… let me take you out properly.

xoxo,
Kya hi farak pdhra hai`;
// REPLACE MUSIC: Replace with your own licensed audio file. Copyrighted songs may be flagged if the site is public.
export const musicSrc = "/audio/perfect.mp3";
// Optional: start at the chorus, in seconds. Set to 0 for the beginning.
export const musicStartSeconds = 0;
export const bonusMessage = "okay, you found me. the real plan was always more time with you. ♡";
export const noMessages = ["ohlee reject 😔", "be serious", "try again", "that was rude", "illegal move detected"];
export const flowers = [
  { id: "rose", name: "Roses", color: "#ed547e", price: "pretending not to blush" },
  { id: "tulip", name: "Tulips", color: "#ee94b0", price: "one smile" },
  { id: "daisy", name: "Daisies", color: "#fffaf0", price: "a stolen glance" },
  { id: "breath", name: "Baby’s breath", color: "#fffaf0", price: "one tiny daydream" },
  { id: "sunflower", name: "Sunflowers", color: "#f5c34f", price: "laughing at my worst joke" },
] as const;
export type FlowerId = typeof flowers[number]["id"];
export const wrappingColors = [ { name: "Blush", value: "#f3b9cb" }, { name: "Butter", value: "#f7dfa6" }, { name: "Lilac", value: "#cfc0e3" }, { name: "Sage", value: "#bad0ba" } ];
export const ribbonColors = [ { name: "Cherry", value: "#c83c65" }, { name: "Ivory", value: "#fff5df" }, { name: "Rose", value: "#ed8dab" } ];
export const bouquetStyles = ["round", "cascade", "wild"] as const;
export type BouquetStyle = typeof bouquetStyles[number];
export type Bouquet = { stems: FlowerId[]; wrap: string; ribbon: string; style: BouquetStyle };
export const defaultBouquet: Bouquet = { stems: [], wrap: wrappingColors[0].value, ribbon: ribbonColors[0].value, style: "round" };
export type Step = "ask" | "yay" | "note" | "flowers" | "date" | "ticket";
export type Choices = { bouquet: Bouquet; day: string; activity: string };
export type NotifyPayload = { event: "yes" | "confirmed"; guest: string; host: string; day?: string; activity?: string; bouquet?: Bouquet };
export const STORAGE_KEY = "little-something:v1";
