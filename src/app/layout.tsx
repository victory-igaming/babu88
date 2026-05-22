import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Babu88 – Sports Betting and Online Casino Website in Bangladesh",

  description:
    "Start playing on Babu88 official site in Bangladesh. Bets on cricket and other sports, online casino, slots, and live dealer games. Sign up and get up to 12,000 BDT welcome bonus.",

  keywords: [
    "babu88",
    "babu88 bangladesh",
    "babu88 casino",
    "babu88 betting",
    "sports betting bangladesh",
    "online casino bangladesh",
    "live casino",
    "cricket betting",
    "slots games",
    "live dealer games",
    "casino games",
    "online betting",
    "teen patti",
    "sportsbook",
    "aviator game",
    "mobile betting app",
    "bangladesh betting site",
    "casino bonus",
    "12,000 BDT bonus",
    "real cash games",
  ],  
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
