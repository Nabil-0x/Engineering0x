import { site } from "@/config";
import { SocialLinks } from "./social-links";

/**
 * Footer — wordmark + caret, one-line tagline, nav anchors, socials row, a
 * "source on GitHub" link (dogfooding the repo) and a dynamic-year copyright.
 */
export function Footer() {
  return (
    <footer className="border-t border-border-subtle">
      <div className="mx-auto w-full max-w-6xl px-4 py-16">
        <div className="flex flex-col gap-10 md:flex-row md:justify-between">
          <div className="flex max-w-xs flex-col gap-3">
            <a
              href="#main"
              aria-label="Ann Naser Nabil home"
              className="font-mono text-sm text-text-primary"
            >
              {site.wordmark}
              <span aria-hidden className="text-accent-primary">
                {"\u258D"}
              </span>
            </a>
            <p className="text-sm leading-[1.5] text-text-secondary">
              The open lab notebook of an {site.role}.
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-col gap-3">
            {site.nav.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-mono text-sm text-text-tertiary transition-colors duration-200 hover:text-text-primary"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <nav aria-label="My other sites" className="flex flex-col gap-3">
              <a
                href="https://glyphsmith.dev/"
                rel="me"
                className="font-mono text-sm text-text-tertiary transition-colors duration-200 hover:text-text-primary"
              >
                glyphsmith.dev
              </a>
              <a
                href="https://ann.iam.bd/"
                rel="me"
                className="font-mono text-sm text-text-tertiary transition-colors duration-200 hover:text-text-primary"
              >
                ann.iam.bd
              </a>
              <a
                href="https://nabil.iam.bd/"
                rel="me"
                className="font-mono text-sm text-text-tertiary transition-colors duration-200 hover:text-text-primary"
              >
                nabil.iam.bd
              </a>
              <a
                href="https://nabil.ami.bd/"
                rel="me"
                className="font-mono text-sm text-text-tertiary transition-colors duration-200 hover:text-text-primary"
              >
                nabil.ami.bd
              </a>
              <a
                href="https://ubermensch.is-a.dev/"
                rel="me"
                className="font-mono text-sm text-text-tertiary transition-colors duration-200 hover:text-text-primary"
              >
                ubermensch.is-a.dev
              </a>
              <a
                href="https://ann-naser-nabil.github.io/"
                rel="me"
                className="font-mono text-sm text-text-tertiary transition-colors duration-200 hover:text-text-primary"
              >
                ann-naser-nabil.github.io
              </a>
          </nav>

          <div className="flex flex-col gap-6">
            <SocialLinks />
            <a
              href="https://github.com/Nabil-0x/Engineering0x"
              className="inline-flex w-fit items-center gap-2 font-mono text-sm text-text-tertiary transition-colors duration-200 hover:text-text-primary"
            >
              source on GitHub
              <span aria-hidden>{"\u2192"}</span>
            </a>
          </div>
        </div>

        <p className="mt-12 border-t border-border-subtle pt-6 font-mono text-[11px] uppercase tracking-[0.12em] text-text-tertiary">
          {"\u00A9"} {new Date().getFullYear()} {site.name}
        </p>
      </div>
    </footer>
  );
}
