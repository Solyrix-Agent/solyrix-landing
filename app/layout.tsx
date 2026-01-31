import { Analytics } from "@vercel/analytics/next";
import localFont from "next/font/local";
import "./globals.css";

import { ThemeProvider } from "@/components/theme-provider";


const whitney = localFont({
  src: [
    {
      path: "../public/whitney-2/whitneysemibold.otf",
      weight: "600",
      style: "normal",
    }
  ],
  variable: "--font-whitney",
});

const barbra = localFont({
  src: [
    {
      path: "../public/barbra/barbra.otf",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-barbra",
});


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${whitney.variable} ${barbra.variable} antialiased bg-transparent font-sans`}
      >
        <ThemeProvider>
          {children}
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  );
}
