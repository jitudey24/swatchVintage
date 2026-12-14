import { Poppins, Montserrat } from "next/font/google";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-text",
  weight: ["400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
  display: "swap",
});

const montserrat = Montserrat({
  variable: "--font-heading",
  weight: ["400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Used Swatch | Pre-loved Vintage Swatch Watches — SwatchVintage",
  description:
    "Browse pre-loved authentic vintage Swatch watches. Discover your Swatch mood, shop by color and find watches by production year.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={`${poppins.variable} ${montserrat.variable}`}>
      <body className="min-h-full antialiased">{children}</body>
    </html>
  );
}
