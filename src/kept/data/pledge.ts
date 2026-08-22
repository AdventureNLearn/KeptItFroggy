import type { Pledge, VoteChoice } from "@/kept/types";

/** Sourced personal pledge. Native falls back to English when omitted. */
export function P(
  issueId: string,
  year: number,
  session: string,
  en: string,
  source: string,
  stance: Pledge["stance"],
  native?: string,
  sourceNative?: string,
  sourceUrl?: string,
): Pledge {
  return {
    issueId,
    year,
    session,
    kind: "personal",
    scoring: true,
    stance,
    text: { native: native ?? en, en },
    source: { native: sourceNative ?? source, en: source },
    ...(sourceUrl ? { sourceUrl } : {}),
  };
}

export function whip(
  yes: string[],
  no: string[] = [],
  absent: string[] = [],
): Record<string, VoteChoice | null> {
  const out: Record<string, VoteChoice | null> = {};
  for (const t of yes) out[t] = "yes";
  for (const t of no) out[t] = "no";
  for (const t of absent) out[t] = "absent";
  return out;
}
