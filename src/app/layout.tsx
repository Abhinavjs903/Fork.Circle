import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { siteConfig } from "@/config/site";
import CustomCursor from "@/components/shared/CustomCursor";
import CrtSignalRoom from "@/components/shared/CrtSignalRoom";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.name} — ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.meta.description,
  keywords: [
    "technology community",
    "hackathons",
    "hackathon sponsorship",
    "developer ecosystem",
    "student builders",
    "startups",
    "college tech societies",
    "developer relations",
    "FLUXON",
  ],
  authors: [{ name: "FLUXON Community" }],
  creator: "FLUXON",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.meta.url,
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.meta.description,
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.meta.description,
    creator: "@fluxon_tech",
  },
  metadataBase: new URL("https://fluxon.community"),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen bg-canvas text-offwhite-100 flex flex-col font-sans selection:bg-cyan-electric selection:text-canvas">
        <CrtSignalRoom />
        <CustomCursor />
        {/* Top ambient warm/minimal cyan line */}
        <div className="fixed top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-amber-500/30 to-transparent z-50 pointer-events-none" />

        <Header />
        
        <main className="flex-1 w-full relative z-10">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}
