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
  title: {
    default: "Solyrix",
    template: "%s | Solyrix",
  },
  description: "Solyrix — AI-Powered SaaS solutions for modern businesses. Improve workflows with AI-driven automation, omnichannel communications, and analytics.",
  keywords: ["AI", "SaaS", "automation", "omnichannel", "analytics", "fintech", "solyrix"],
  authors: [{ name: "Solyrix", url: "https://solyrix.in" }],
  creator: "Solyrix",
  openGraph: {
    title: "Solyrix — AI-Powered SaaS Solutions",
    description: "AI-driven automation and omnichannel platform for modern businesses.",
    url: "https://solyrix.in",
    siteName: "Solyrix",
    images: [
      {
        url: "https://solyrix.in/logo.png",
        width: 1200,
        height: 630,
        alt: "Solyrix logo",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Solyrix — AI-Powered SaaS Solutions",
    description: "AI-driven automation and omnichannel platform for modern businesses.",
    images: ["https://solyrix.in/logo.png"],
  },
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "white" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
  icons: {
    icon: "/favicon.ico",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
  manifest: "/manifest.json",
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

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "Solyrix",
              "url": "https://solyrix.in",
              "logo": "https://solyrix.in/logo.png",
              "contactPoint": [
                {
                  "@type": "ContactPoint",
                  "email": "info@solyrix.in",
                  "contactType": "customer service"
                }
              ]
            }),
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
