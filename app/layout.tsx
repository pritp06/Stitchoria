import type { Metadata } from "next";
import { Playfair_Display, Poppins, Caveat } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-hand",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Stitchoria | Handmade Crochet Keepsakes",
    template: "%s | Stitchoria"
  },
  description:
    "Premium handmade crochet creations by Stitchoria, crafted with passion, creativity, and exceptional attention to detail.",
  keywords: [
    "Stitchoria",
    "handmade crochet",
    "crochet gifts",
    "custom crochet",
    "artisan crochet",
    "crochet accessories"
  ],
  openGraph: {
    title: "Stitchoria | Handmade Crochet Keepsakes",
    description:
      "Premium handmade crochet brand dedicated to quality craftsmanship, creativity, and custom creations.",
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${poppins.variable} ${caveat.variable}`}>
      <body>{children}</body>
    </html>
  );
}

