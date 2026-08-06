import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Engineering0x — AI/ML & Backend Engineering",
    template: "%s · Engineering0x",
  },
  description:
    "Notes from the lab bench: applied AI/ML engineering, backend systems, and the craft of building software that actually ships.",
  metadataBase: new URL("https://nabil0x.github.io/Engineering0x"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-surface-primary text-text-primary`}
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-surface-elevated focus:border focus:border-border-default focus:px-4 focus:py-2 focus:text-text-primary"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
