import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import { Nunito, Merriweather } from "next/font/google";
import "./globals.css";

import { ThemeProvider } from "@/components/theme-provider";
import DotGrid from "@/components/ui/DotGrid/DotGrid";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
});

const merriweather = Merriweather({
  weight: ["300", "400", "700", "900"],
  variable: "--font-merriweather",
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
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Prevent flash of wrong theme */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('theme');
                  if (theme === 'dark' || (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                    document.documentElement.classList.add('dark');
                  } else {
                    document.documentElement.classList.add('light');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body
        className={`${merriweather.className} ${nunito.variable} antialiased bg-transparent`}
      >
        <ThemeProvider>
          <div className="bg-background text-foreground transition-colors duration-300" style={{ position: "fixed", top: 0, left: 0, width: "100%", height: "100%", zIndex: -1 }}>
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
        </ThemeProvider>
      </body>
    </html>
  );
}
