/**
 * The Glyphsmith family, read from the vendored kit (public/glyphsmith/family.json).
 * Chapter, neighbours and the opening line all come from that one file, so a
 * copy change there is a one-line change here.
 */
import family from "@/public/glyphsmith/family.json";

export type Chapter = {
  chapter: number;
  numeral: string;
  chapterTitle: string;
  domain: string;
  url: string;
  site: string;
  role: string;
  accent: string;
  accentOnNight?: string;
  opening: string;
  openingFirst: string;
  hub?: boolean;
};

const WORDS = ["", "one", "two", "three", "four", "five", "six", "seven"];

export const chapters: Chapter[] = (family as Chapter[])
  .slice()
  .sort((a, b) => a.chapter - b.chapter);

export const SITE = "dev";
const index = chapters.findIndex((c) => c.site === SITE);
export const current = chapters[index];
export const prev: Chapter | null = index > 0 ? chapters[index - 1] : null;
export const next: Chapter = chapters[(index + 1) % chapters.length];

/** Accent that reads on night (academic oxide is for paper only). */
export const onNight = (c: Chapter) => c.accentOnNight ?? c.accent;
export const chapterWord = (c: Chapter) => WORDS[c.chapter] ?? String(c.chapter);
