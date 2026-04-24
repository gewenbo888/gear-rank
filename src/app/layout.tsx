import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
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
  metadataBase: new URL("https://gear.psyverse.fun"),
  title: "Gear · Ranked by Value | 数码产品性价比排行榜",
  description:
    "iPhone, Samsung Galaxy, Pixel, Xiaomi, MacBook, ThinkPad, ASUS ROG, iPad, AirPods, Sony, Garmin — 50+ smartphones, laptops, tablets, audio gear and wearables scored on 7 weighted criteria with Price weighted highest (22%).",
  keywords: ["best phone 2026", "best laptop 2026", "value for money", "iPhone 17", "Galaxy S26", "Pixel 10", "MacBook Pro M4", "ThinkPad", "AirPods Pro", "性价比手机", "性价比笔记本", "数码产品对比"],
  authors: [{ name: "Gewenbo", url: "https://psyverse.fun" }],
  alternates: {
    canonical: "/",
    languages: { en: "/", "zh-CN": "/", "x-default": "/" },
  },
  openGraph: {
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "Gear · Ranked by Value" }],
    title: "Gear · Ranked by Value",
    description: "50+ phones, laptops, tablets, audio, wearables scored — Price weighted highest. 中英双语。",
    url: "https://gear.psyverse.fun/",
    siteName: "Psyverse",
    type: "website",
    locale: "en_US",
    alternateLocale: ["zh_CN"],
  },
  twitter: {
    images: ["/twitter-image.png"],
    card: "summary_large_image",
    title: "Gear · Ranked by Value",
    description: "50+ products scored — Price weighted highest for true value-for-money ranking.",
  },
  robots: { index: true, follow: true },
  other: { "theme-color": "#0a0908" },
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
      <body className="min-h-full flex flex-col">
        <Script src="https://analytics-dashboard-two-blue.vercel.app/tracker.js" strategy="afterInteractive" />
        {children}
      </body>
    </html>
  );
}
