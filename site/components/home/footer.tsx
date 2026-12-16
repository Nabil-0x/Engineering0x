import type { CSSProperties } from "react";

import { Glyph } from "@/components/primitives/glyph";
import { site } from "@/config";
import { chapters, chapterWord, current, next, onNight, prev, type Chapter } from "@/lib/family";
import { SocialLinks } from "./social-links";

const accent = (c: Chapter) => ({ "--gs-c": onNight(c) }) as CSSProperties;

/**
 * Chapter handoff (family N.3.3): the plates to Chapter IV and Chapter VI,
 * directly above the footer. Neighbours and lines come from family.json.
 */
export function Chapters() {
  return (
    <nav className="gs-chapters" aria-label="Chapters of the story">
      {prev ? (
        <a className="gs-plate gs-chapters__prev" href={prev.url} rel="me" style={accent(prev)}>
          <span className="gs-chapters__mark">
            <span className="gs-chapters__arrow" aria-hidden="true">
              {"←"}
            </span>{" "}
            <span className="gs-vh">Previous: </span>
            <b>Chapter {prev.numeral}</b> · {prev.chapterTitle}
          </span>
          <span className="gs-chapters__domain">{prev.domain}</span>
          <span className="gs-chapters__line">{prev.openingFirst}</span>
        </a>
      ) : null}
      <a className="gs-plate gs-chapters__next" href={next.url} rel="me" style={accent(next)}>
        <span className="gs-chapters__mark">
          <span className="gs-vh">Next: </span>
          <b>Chapter {next.numeral}</b> · {next.chapterTitle}{" "}
          <span className="gs-chapters__arrow" aria-hidden="true">
            {"→"}
          </span>
        </span>
        <span className="gs-chapters__domain">{next.domain}</span>
        <span className="gs-chapters__line">{next.openingFirst}</span>
      </a>
    </nav>
  );
}

function Station({ c }: { c: Chapter }) {
  const here = c.chapter === current.chapter;
  const heat = here ? "is-heating" : c.chapter < current.chapter ? "is-forged" : "is-cold";
  const spoken = `Chapter ${chapterWord(c)}, ${c.chapterTitle.toLowerCase()}, ${c.domain}`;
  const inner = (
    <>
      {c.hub ? (
        <Glyph className="gs-map__s" />
      ) : (
        <span className={`gs-heat ${heat}`} aria-hidden="true" />
      )}
      <span className="gs-map__n" aria-hidden="true">
        Ch. {c.numeral}
      </span>
      <span className="gs-map__d" aria-hidden="true">
        {c.domain}
      </span>
      {here ? (
        <span className="gs-map__here" aria-hidden="true">
          you are here
        </span>
      ) : (
        <span className="gs-map__t" aria-hidden="true">
          {c.chapterTitle}
        </span>
      )}
      <span className="gs-vh">{here ? `${spoken}, you are here` : spoken}</span>
    </>
  );
  return (
    <li className={`gs-map__st ${heat}`} style={accent(c)}>
      {here ? (
        <span aria-current="page">{inner}</span>
      ) : (
        <a href={c.url} rel="me">
          {inner}
        </a>
      )}
    </li>
  );
}

/**
 * Footer — the family hallmark footer (.gs-foot): the hub row to
 * glyphsmith.dev, then this site's own block (wordmark + tagline, the footer
 * nav anchors, socials, "source on GitHub"), the story map (every other site,
 * rel="me", in story order, Chapter V marked "you are here"), and the heat
 * legend with the dynamic-year copyright.
 */
export function Footer() {
  return (
    <footer className="gs-foot">
      <div className="gs-foot__in">
        <a className="gs-foot__hub" href="https://glyphsmith.dev/" rel="me">
          <Glyph />
          <span>
            <span className="gs-foot__kicker">Part of the Glyphsmith family</span>
            <span className="gs-foot__hubline">
              glyphsmith.dev — the research and engineering practice{" "}
              <span className="gs-foot__arrow" aria-hidden="true">
                {"→"}
              </span>
            </span>
          </span>
        </a>

        <div className="flex flex-col gap-8 md:flex-row md:justify-between">
          <div className="flex max-w-xs flex-col gap-3">
            <a
              href="#main"
              aria-label="Ann Naser Nabil home"
              className="font-mono text-sm text-text-primary"
            >
              {site.wordmark}
              <span aria-hidden className="text-accent-primary">
                {"▍"}
              </span>
            </a>
            <p className="text-sm leading-[1.55] text-text-secondary">
              The open lab notebook of an {site.role}.
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-1 md:flex-col md:gap-0">
            {site.nav.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="inline-flex min-h-[36px] items-center font-mono text-sm text-text-tertiary transition-colors duration-200 hover:text-text-primary"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-col gap-4">
            <SocialLinks className="-ml-3" />
            <a
              href="https://github.com/Nabil-0x/Engineering0x"
              className="inline-flex min-h-[44px] w-fit items-center gap-2 font-mono text-sm text-text-tertiary transition-colors duration-200 hover:text-text-primary"
            >
              source on GitHub
              <span aria-hidden>{"→"}</span>
            </a>
          </div>
        </div>

        <nav className="gs-map" aria-label="My other sites">
          <h2 className="gs-map__h">The story so far</h2>
          <ol className="gs-map__list" aria-label="The story so far">
            {chapters.map((c) => (
              <Station key={c.chapter} c={c} />
            ))}
          </ol>
        </nav>

        <div className="gs-foot__base">
          <ul className="gs-legend" aria-label="Heat legend">
            <li>
              <span className="gs-heat is-cold" aria-hidden="true" />
              cold
            </li>
            <li>
              <span className="gs-heat is-heating" aria-hidden="true" />
              heating
            </li>
            <li>
              <span className="gs-heat is-forged" aria-hidden="true" />
              forged
            </li>
          </ul>
          <p className="gs-foot__legal font-mono text-[0.68rem] uppercase tracking-[0.12em]">
            {"©"} {new Date().getFullYear()} {site.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
