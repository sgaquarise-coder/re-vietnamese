import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rể — Speak Vietnamese with the family you're marrying into",
  description: "Five-minute, voice-first Vietnamese practice for future sons-in-law.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

