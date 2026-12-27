import type { Metadata } from "next";
import { EB_Garamond } from "next/font/google";
import "./globals.css";
import Analytics from "@/components/Analytics";
import { EmblemDefs } from "@/components/site/notation";

const garamond = EB_Garamond({
  variable: "--font-garamond",
  subsets: ["latin", "latin-ext"],
  style: ["normal", "italic"],
});

const description =
  "Yusuf Bektas, senior Unity / C# developer. I build deterministic, testable game systems. Sole owner of game recall and audit across 25+ lab-certified real-money slot titles at Dreidel Interactive, plus the test tooling that gets them through certification.";

export const metadata: Metadata = {
  metadataBase: new URL("https://agolho.github.io"),
  title: "Yusuf Bektas | Senior Unity / C# Developer",
  description,
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Yusuf Bektas",
    title: "Yusuf Bektas | Senior Unity / C# Developer",
    description,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Yusuf Bektas, senior Unity / C# developer" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Yusuf Bektas | Senior Unity / C# Developer",
    description,
    images: ["/og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={garamond.variable}>
      <body
        className="antialiased bg-vellum text-ink font-sans"
      >
        <EmblemDefs />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
