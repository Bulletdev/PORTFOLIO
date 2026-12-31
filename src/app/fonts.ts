import { Fraunces } from "next/font/google";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";

// Fraunces: serifada editorial (displays/manifesto). Geist: sans (corpo/UI).
// Geist Mono: rotulos/kickers/stats. Inspiracao de tipografia estilo LOOP.
export const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

export const geistSans = GeistSans;
export const geistMono = GeistMono;
