import type { Metadata } from "next";
import { Sora, Press_Start_2P, Russo_One } from "next/font/google";
import "./globals.css";

// Body text.
const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  display: "swap",
  preload: true,
});

// Arcade HUD labels (eyebrows, chips, buttons).
const pixel = Press_Start_2P({
  variable: "--font-pixel",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  preload: false,
});

// Fighting-game style titles.
const display = Russo_One({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  title: "Axel Palacios Fullstack Engineer",
  description: "Axel Palacios - Fullstack Developer, Lead Frontend Engineer, Backend Developer, and Technical Lead."
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${sora.variable} ${pixel.variable} ${display.variable} dark`}
    >
      <body className="bg-obsidian-base text-on-background font-body-md min-h-screen relative overflow-x-hidden antialiased">
        {children}
      </body>
    </html>
  );
}
