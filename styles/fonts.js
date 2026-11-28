import { Inter_Tight, JetBrains_Mono } from "next/font/google";

// Шрифты объявлены один раз и подключаются в обоих root layout (/ и /en).
const sans = Inter_Tight({
  variable: "--font-sans",
  subsets: ["latin", "cyrillic"],
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin", "cyrillic"],
});

export const fontVariables = `${sans.variable} ${mono.variable}`;
