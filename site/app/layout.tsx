import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Ann Naser Nabil | Researcher and AI systems builder · Engineering notebook",
    template: "%s · Ann Naser Nabil",
  },
  description:
    "Notes from the lab bench: applied AI/ML engineering, backend systems, and the craft of building software that actually ships.",
  metadataBase: new URL("https://nabil.dev.bd"),
  openGraph: {
    type: "website",
    url: "https://nabil.dev.bd/",
    siteName: "Ann Naser Nabil",
    title: "Ann Naser Nabil | Researcher and AI systems builder · Engineering notebook",
    description:
      "Notes from the lab bench: applied AI/ML engineering, backend systems, and the craft of building software that actually ships.",
  },
  twitter: {
    card: "summary",
    site: "@ann_naser",
    creator: "@ann_naser",
  },
};

/**
 * The shared Person entity (glyphsmith.dev/#person), the same block nabil.ami.bd
 * carries, with only mainEntityOfPage pointing here; sameAs lists every other
 * family site and profile.
 */
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": "https://glyphsmith.dev/#person",
  name: "Ann Naser Nabil",
  url: "https://glyphsmith.dev/",
  jobTitle: "Researcher and AI systems builder",
  mainEntityOfPage: "https://nabil.dev.bd/",
  worksFor: [
    {
      "@type": "Organization",
      "@id": "https://glyphsmith.dev/#org",
      name: "Glyphsmith",
      url: "https://glyphsmith.dev/",
      sameAs: ["https://www.linkedin.com/company/glyphsmith"],
    },
    { "@type": "Organization", name: "Doshomik IELTS", url: "https://doshomikielts.com" },
  ],
  sameAs: [
    "https://glyphsmith.dev/",
    "https://github.com/nabil0x",
    "https://www.linkedin.com/in/ann-naser-nabil",
    "https://scholar.google.com/citations?user=QtwobpUAAAAJ",
    "https://orcid.org/0009-0006-3561-045X",
    "https://x.com/ann_naser",
    "https://github.com/ann-naser-nabil",
    "https://huggingface.co/AnnNaserNabil",
    "https://www.kaggle.com/annnasernabil",
    "https://ann-naser.medium.com/",
    "https://ann.iam.bd/",
    "https://nabil.iam.bd/",
    "https://nabil.ami.bd/",
    "https://ubermensch.is-a.dev/",
    "https://ann-naser-nabil.github.io/",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-gs-site="dev">
      <head>
        {/* Glyphsmith family kit (vendored in public/glyphsmith): tokens, fonts, shared components */}
        <link
          rel="preload"
          href="/glyphsmith/fonts/chakra-petch-600.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/glyphsmith/fonts/inter-400.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        {/* eslint-disable-next-line @next/next/no-css-tags */}
        <link rel="stylesheet" href="/glyphsmith/glyphsmith-family.css" />
        <link rel="me" href="https://glyphsmith.dev/" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="antialiased bg-surface-primary text-text-primary">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-surface-elevated focus:border focus:border-border-default focus:px-4 focus:py-2 focus:text-text-primary"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
