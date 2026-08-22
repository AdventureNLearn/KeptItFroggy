/** Kept scoring kernel. Personal pledge only. Party ticket never scores.
 * Port of packages/kernel/score.mjs from AdventureNLearn/kept. Do not fork a second rate. */

export const THRESHOLDS = { us: 6, ca: 5, kr: 5, default: 5 } as const;

export const VOTE_ORIGINS = ["clerk", "hansard", "nec", "reconstructed"] as const;

export type KernelMark = "kept" | "broke" | "missed" | "unscored";

export type KernelPledge = {
  sentence?: string;
  sourceUrl?: string;
};

export function thresholdFor(iso2: string | null | undefined): number {
  if (!iso2) return THRESHOLDS.default;
  const key = String(iso2).toLowerCase();
  if (key === "us") return THRESHOLDS.us;
  if (key === "ca") return THRESHOLDS.ca;
  if (key === "kr") return THRESHOLDS.kr;
  return THRESHOLDS.default;
}

export function isSourcedPledge(pledge: KernelPledge | null | undefined): boolean {
  if (!pledge || typeof pledge !== "object") return false;
  const sentence = String(pledge.sentence || "").trim();
  const sourceUrl = String(pledge.sourceUrl || "").trim();
  return sentence.length > 0 && /^https?:\/\//i.test(sourceUrl);
}

export function classifyVote({
  pledge,
  missed = false,
  alignedWithPledge = null,
}: {
  pledge?: KernelPledge | null;
  missed?: boolean;
  alignedWithPledge?: boolean | null;
} = {}): KernelMark {
  if (!isSourcedPledge(pledge)) return "unscored";
  if (missed) return "missed";
  if (alignedWithPledge === true) return "kept";
  if (alignedWithPledge === false) return "broke";
  return "unscored";
}

export function tally(classifications: Iterable<string> = []) {
  const out = { kept: 0, broke: 0, missed: 0, unscored: 0 };
  for (const c of classifications) {
    if (c in out) out[c as keyof typeof out] += 1;
  }
  return out;
}

/** kept / (kept + broke). Missed and unscored do not move the rate. */
export function keptRate(t: { kept?: number; broke?: number }): number | null {
  const denom = (t.kept || 0) + (t.broke || 0);
  if (denom === 0) return null;
  return (t.kept || 0) / denom;
}

export function mayShowRate(t: { kept?: number; broke?: number }, threshold: number): boolean {
  const pledgedKey = (t.kept || 0) + (t.broke || 0);
  return pledgedKey >= threshold;
}

export function scoreKernelMember({
  iso2,
  votes = [],
  threshold,
}: {
  iso2?: string | null;
  votes?: { pledge?: KernelPledge | null; missed?: boolean; alignedWithPledge?: boolean | null }[];
  threshold?: number;
} = {}) {
  const th = threshold ?? thresholdFor(iso2);
  const classifications = votes.map((v) => classifyVote(v));
  const counts = tally(classifications);
  const rate = keptRate(counts);
  const show = mayShowRate(counts, th);
  return {
    iso2: iso2 || null,
    threshold: th,
    counts,
    rate,
    displayRate: show && rate != null ? rate : null,
    incomplete: counts.kept + counts.broke < th,
    basis: "personal-pledge-only" as const,
  };
}

const URL_RE = /https?:\/\/[^\s)]+/i;

export function extractSourceUrl(value: string | undefined): string {
  if (!value) return "";
  const trimmed = value.trim();
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  const hit = trimmed.match(URL_RE);
  return hit ? hit[0] : "";
}
