import type { Metadata, Viewport } from "next";
import { Nunito, Press_Start_2P } from "next/font/google";
import "./globals.css";
import "./fitted.css";
import "./celebration.css";
import "./pixel-sky.css";
import "./flower-polish.css";
import "./readability.css";
import "./date-readability.css";
import "./note-pages.css";
import "./pass-readability.css";
import "./glass-buttons.css";
import "./text-contrast.css";
const pixel = Press_Start_2P({ weight: "400", subsets: ["latin"], variable: "--font-pixel", display: "swap" });
const nunito = Nunito({ subsets: ["latin"], variable: "--font-nunito", display: "swap" });
export const metadata: Metadata = {
  title: "a little something for you 🌷", description: "A tiny invitation, a handful of flowers, and a little extra love.",
  robots: { index: false, follow: false },
  openGraph: { title: "a little something for you 🌷", description: "A special delivery. Open with a smile. ♡", type: "website", images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "A little pink invitation with a pixel heart" }] },
  twitter: { card: "summary_large_image", title: "a little something for you 🌷", images: ["/opengraph-image"] },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#f5d2df" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body className={`${pixel.variable} ${nunito.variable} font-sans`}>{children}</body></html>;
}
