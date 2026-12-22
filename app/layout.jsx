import { EB_Garamond, Pinyon_Script, Noto_Serif_Devanagari, Italiana, Great_Vibes, Cinzel } from "next/font/google";
import "./globals.css";
import { site } from "../site.config";

const body = EB_Garamond({ subsets: ["latin"], variable: "--f-body" });
const script = Pinyon_Script({ subsets: ["latin"], weight: "400", variable: "--f-script" });
const deva = Noto_Serif_Devanagari({ subsets: ["devanagari"], variable: "--f-deva" });
const display = Italiana({ subsets: ["latin"], weight: "400", variable: "--f-display" });
const vibes = Great_Vibes({ subsets: ["latin"], weight: "400", variable: "--f-vibes" });
const cinzel = Cinzel({ subsets: ["latin"], variable: "--f-cinzel" });

export const metadata = {
  title: `${site.groom} weds ${site.bride} — Wedding Invitation`,
  description: `You are invited to the wedding of ${site.groom} & ${site.bride}, ${site.dateLabel}.`,
};
export const viewport = { width: "device-width", initialScale: 1, themeColor: "#fdeee0" };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${body.variable} ${script.variable} ${deva.variable} ${display.variable} ${vibes.variable} ${cinzel.variable}`}>{children}</body>
    </html>
  );
}
