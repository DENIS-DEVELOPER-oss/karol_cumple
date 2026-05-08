import type { Metadata } from "next";
import { Playfair_Display, Dancing_Script, Great_Vibes } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  style: ["italic", "normal"],
});

const dancing = Dancing_Script({
  subsets: ["latin"],
  variable: "--font-script",
  weight: ["500", "700"],
});

const vibes = Great_Vibes({
  subsets: ["latin"],
  variable: "--font-vibes",
  weight: "400",
});

export const metadata: Metadata = {
  title: "Feliz Cumpleaños, Karol",
  description: "Una sorpresa hecha con amor.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${playfair.variable} ${dancing.variable} ${vibes.variable}`}>
      <body>{children}</body>
    </html>
  );
}
