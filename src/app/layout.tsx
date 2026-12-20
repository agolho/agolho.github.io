import type { Metadata } from "next";
import { Outfit, Geist_Mono } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const description =
  "Yusuf Bektas, senior Unity / C# developer. I build deterministic, testable game systems: sole owner of game recall and audit across 25+ regulated titles at Dreidel, and 100+ mobile prototypes with 13 store launches before that.";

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
    images: [{ url: "/avatar.png", width: 512, height: 512, alt: "Yusuf Bektas" }],
  },
  twitter: {
    card: "summary",
    title: "Yusuf Bektas | Senior Unity / C# Developer",
    description,
    images: ["/avatar.png"],
  },
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' rx='22' fill='%2307070b'/><text x='50' y='66' font-family='Arial,sans-serif' font-weight='900' font-size='46' text-anchor='middle' fill='white'>YB</text></svg>",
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
      </body>
    </html>
  );
}
