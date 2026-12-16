/**
 * Heat of a piece of work, from its status text: the family's shared rule
 * (glyphsmith docs/family-redesign.md §1.3a). One function for every status on
 * the page: the bench log, post status tags and the story map.
 */
export type Heat = "cold" | "heating" | "forged";

const HOT =
  /in (progress|development|revision)|prepar(ing|ation)|draft|prototyp|building|wip|under review|submitted/i;
const COLD = /archiv|retired|deprecated|planning|planned|upcoming|idea/i;

export function heatOf(status: string | undefined | null): Heat {
  const s = status ?? "";
  if (HOT.test(s)) return "heating";
  return COLD.test(s) ? "cold" : "forged";
}

/** Two-letter stamp from a title: "FinFact-BD" -> FF, "RAG Playbook" -> RP. */
export function stamp(title: string): string {
  const words = title
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .split(/[^A-Za-z0-9]+/)
    .filter(Boolean);
  return ((words[0]?.[0] ?? "") + (words[1]?.[0] ?? words[0]?.[1] ?? "")).toUpperCase();
}
