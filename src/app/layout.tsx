import type { Metadata } from "next";
import localFont from "next/font/local";
import { SpeedInsights } from "@vercel/speed-insights/next";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/Geist-Variable.ttf",
  variable: "--font-geist-sans",
  weight: "100 900",
});

const geistMono = localFont({
  src: "./fonts/GeistMono-Variable.ttf",
  variable: "--font-geist-mono",
  weight: "100 900",
});

const chakraPetch = localFont({
  src: "./fonts/ChakraPetch-Bold.ttf",
  variable: "--font-chakra-petch",
  weight: "700",
});

export const metadata: Metadata = {
  title: "Peter Cao - Software Engineer",
  description:
    "Peter Cao is a software engineer focused on scalable software, thoughtful user experiences, and practical products.",
  icons: { icon: "/assets/logo/logo.png" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="max-w-screen bg-[var(--background)]"
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('portfolio-theme')||(matchMedia('(prefers-color-scheme: light)').matches?'light':'dark');document.documentElement.dataset.theme=t;document.documentElement.style.colorScheme=t}catch(e){}})()`,
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${chakraPetch.variable} antialiased`}
      >
        <SmoothScroll />
        {children}
        <SpeedInsights />
      </body>
    </html>
  );
}
