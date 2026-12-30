import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { THEME_KEY } from "@/lib/theme";

const cmuBright = localFont({
  src: [
    { path: "./fonts/cmu-bright-regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/cmu-bright-oblique.woff2", weight: "400", style: "italic" },
    { path: "./fonts/cmu-bright-semibold.woff2", weight: "600", style: "normal" },
    { path: "./fonts/cmu-bright-bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-cmu-bright",
  adjustFontFallback: false,
});

const cmbrightComplement = localFont({
  src: [
    { path: "./fonts/cmbright-complement-regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/cmbright-complement-bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-cmbright-complement",
  adjustFontFallback: false,
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ℓouis tomczyk — Photonics Engineer, PhD",
  description:
    "Photonics engineer and PhD (Télécom Paris): fibre lasers, optical communications, research ethics, and directing AI coding agents.",
};

/**
 * Dark by default; a visitor who chose light (ThemeSwitch, key below) gets it
 * before the first paint: the script runs while <head> is parsed (Next guide
 * "Preventing flash before hydration", section Themes).
 */
const applyStoredTheme = `(function(){try{var t=localStorage.getItem("${THEME_KEY}");if(t==="light"||t==="dark")document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // lang is set client-side to the visitor's language (LanguageContext).
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${cmuBright.variable} ${cmbrightComplement.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: applyStoredTheme }} />
      </head>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
