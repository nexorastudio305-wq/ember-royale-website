import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ember Royale — The Art of Play",
  description: "A free-to-play social casino experience. Play for fun with virtual credits only.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}