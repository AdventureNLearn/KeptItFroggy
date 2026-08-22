export const SITTING_ROSTER_ISOS = [
  "us",
  "ca",
  "kr",
  "mx",
  "ar",
  "br",
  "ng",
  "za",
  "cn",
  "in",
  "il",
  "jp",
  "tw",
  "gb",
  "de",
  "fr",
  "it",
  "es",
  "pl",
  "ua",
  "au",
  "nz",
  "id",
  "ph",
  "tr",
  "eg",
  "ke",
  "gh",
] as const;

/** Desks that carry sitting names only — no invented votes or pledges. */
export const ROSTER_ONLY_ISOS = ["it", "es", "pl", "ua", "nz", "id", "ph", "eg", "ke", "gh"] as const;

export const KR_CANONICAL = "kr";

export function isRosterOnly(id: string): boolean {
  return (ROSTER_ONLY_ISOS as readonly string[]).includes(id);
}

export function isSittingRosterIso(id: string): boolean {
  return (SITTING_ROSTER_ISOS as readonly string[]).includes(id);
}
