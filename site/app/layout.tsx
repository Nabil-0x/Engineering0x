import type { Metadata } from "next";
import "./globals.css";

/** The engraved Glyphsmith family plate (anvil and terminal prompt, blue temper). */
const OG_IMAGE = "https://nabil.dev.bd/og-plate.png";
const OG_ALT =
  "Ann Naser Nabil, engineering notebook: research code, tools and the work in progress. nabil.dev.bd, Chapter V of the Glyphsmith family.";

export const metadata: Metadata = {
  title: {
    default: "Ann Naser Nabil | Engineering notebook",
    template: "%s · Ann Naser Nabil",
  },
  description:
    "Notes from the lab bench: applied AI/ML engineering, backend systems, and the craft of building software that actually ships.",
  metadataBase: new URL("https://nabil.dev.bd"),
  alternates: {
    canonical: "/",
    types: { "text/plain": [{ url: "/llms.txt", title: "llms.txt" }] },
  },
  openGraph: {
    type: "website",
    url: "https://nabil.dev.bd/",
    siteName: "Ann Naser Nabil",
    title: "Ann Naser Nabil | Engineering notebook",
    description:
      "Notes from the lab bench: applied AI/ML engineering, backend systems, and the craft of building software that actually ships.",
    locale: "en_US",
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: OG_ALT, type: "image/png" }],
  },
  twitter: {
    card: "summary_large_image",
    site: "@ann_naser",
    creator: "@ann_naser",
    images: [{ url: OG_IMAGE, alt: OG_ALT }],
  },
};

/**
 * The shared Person entity (glyphsmith.dev/#person), the same block nabil.ami.bd
 * carries, with only mainEntityOfPage pointing here; sameAs lists every other
 * family site and profile.
 */
const personJsonLd = {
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
    "https://www.wikidata.org/wiki/Q142707473",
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

/** WebSite and ProfilePage for this site, both pointing at the shared Person. */
const SITE_URL = "https://nabil.dev.bd/";
const PERSON = { "@id": "https://glyphsmith.dev/#person" };
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    personJsonLd,
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}#website`,
      url: SITE_URL,
      name: "Ann Naser Nabil | Engineering notebook",
      description:
        "The open lab notebook of Ann Naser Nabil, a researcher and AI systems builder: applied research, systems that stay up, and the craft of shipping software in the open.",
      inLanguage: "en",
      author: PERSON,
      publisher: PERSON,
      isPartOf: {
        "@type": "WebSite",
        "@id": "https://glyphsmith.dev/#website",
        url: "https://glyphsmith.dev/",
        name: "Glyphsmith",
      },
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}#profile`,
      url: SITE_URL,
      name: "Ann Naser Nabil | Engineering notebook",
      inLanguage: "en",
      isPartOf: { "@id": `${SITE_URL}#website` },
      mainEntity: PERSON,
      about: PERSON,
      primaryImageOfPage: { "@type": "ImageObject", url: OG_IMAGE, width: 1200, height: 630 },
    },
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
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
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
