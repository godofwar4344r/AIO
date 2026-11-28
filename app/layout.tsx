import type { Metadata, Viewport } from "next";
import { Playfair_Display, Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-aio-serif",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-aio-sans",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-aio-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AIO — AI Integration & Operations | High-Converting Websites, AI Agents & Workflows",
  description:
    "AI Integration & Operations (AIO) builds high-converting websites, 24/7 AI agents, and automated operational workflows for hospitals, hotels, real estate developers, and educational institutions.",
  icons: {
    icon: [
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#0A0A0A",
  width: "device-width",
  initialScale: 1,
};

const introScript = `(function(){try{
var reduced=false;try{reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){}
var force=false;try{force=new URLSearchParams(location.search).get('loader')==='1'}catch(e){}
var played=false;try{played=sessionStorage.getItem('aio-v1:loader-played')==='1'}catch(e){}
var show=force||(!reduced&&!played);
if(show)document.documentElement.setAttribute('data-hx-loader','');
document.documentElement.setAttribute('data-hx-hero-intro','');
document.documentElement.classList.add('hx-js');
}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`antialiased ${playfair.variable} ${inter.variable} ${plexMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="stylesheet" href="/css/vault-production.css" />
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body className="min-h-svh text-foreground">{children}</body>
    </html>
  );
}
