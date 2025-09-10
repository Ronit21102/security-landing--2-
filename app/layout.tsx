import type React from "react";
import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Analytics } from "@vercel/analytics/next";
import { FloatingContact } from "@/components/floating-contact";
import { ThemeProvider } from "@/components/theme-provider";
import CustomCursor from "@/components/custom-cursor";
import { Suspense } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "BHOOMI pvt ltd",
  description: "Created By Ronit Roushan",
  generator: "ronit roushan",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <CustomCursor />
          <Suspense fallback={null}>
            {children}
            <FloatingContact />
            <Analytics />
          </Suspense>
        </ThemeProvider>
      </body>
    </html>
  );
}
