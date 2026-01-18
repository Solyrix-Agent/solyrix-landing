import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next"

import DotGrid from "@/components/ui/DotGrid/DotGrid";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Solyrix",
  description: "Solyrix - AI-Powered SaaS Solutions for Modern Businesses",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${nunito.className} antialiased bg-transparent`}
      >
        <div className="bg-background text-foreground" style={{ position: "fixed", top: 0, left: 0, width: "100%", height: "100%", zIndex: -1 }}>
          <DotGrid
            baseColor="#d4d4d8"
            activeColor="#5271FF"
            dotSize={4}
            gap={24}
            shockRadius={100}
          />
        </div>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
