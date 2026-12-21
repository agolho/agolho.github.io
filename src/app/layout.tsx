import type { Metadata } from "next";
import { Outfit, Geist_Mono } from "next/font/google";
import "./globals.css";
import Analytics from "@/components/Analytics";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const description =
  "Yusuf Bektas, game recall and audit developer (Unity / C#) in regulated gaming. Sole owner of game recall and audit across 25+ lab-certified real-money slot titles at Dreidel Interactive, plus the test tooling that gets them through certification.";

export const metadata: Metadata = {
  metadataBase: new URL("https://agolho.github.io"),
  title: "Yusuf Bektas | Game Recall & Audit Developer",
  description,
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Yusuf Bektas",
    title: "Yusuf Bektas | Game Recall & Audit Developer",
    description,
    images: [{ url: "/avatar.png", width: 512, height: 512, alt: "Yusuf Bektas" }],
  },
  twitter: {
    card: "summary",
    title: "Yusuf Bektas | Game Recall & Audit Developer",
    description,
    images: ["/avatar.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${outfit.variable} ${geistMono.variable} antialiased bg-[#07070b] text-slate-100 font-sans`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}
