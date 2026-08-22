import type { Copy, CountryKit, Locale, RosterMember, VoteChoice, ScoreMark } from "./types";

export function t(copy: Copy | undefined, loc: Locale): string {
  if (!copy) return "—";
  return loc === "en" ? copy.en : copy.native;
}

export function memberName(m: RosterMember, loc: Locale): string {
  return loc === "en" ? m.nameEn : m.nameNative;
}

export function memberOtherName(m: RosterMember, loc: Locale): string {
  return loc === "en" ? m.nameNative : m.nameEn;
}

export function termCountFromLabel(label: string): number {
  const map: Record<string, number> = {
    초선: 1,
    freshman: 1,
    "1선": 1,
    "2선": 2,
    "3선": 3,
    "4선": 4,
    "5선": 5,
    "6선": 6,
    "7선": 7,
    "8선": 8,
    "9선": 9,
  };
  if (map[label]) return map[label];
  const n = parseInt(label, 10);
  return Number.isFinite(n) ? n : 1;
}

export function won(n: number, loc: Locale): string {
  const eok = n / 100_000_000;
  if (eok >= 1) {
    const v = eok >= 10 ? eok.toFixed(0) : eok.toFixed(1);
    return loc === "en" ? `${v}bn won` : `${v}억 원`;
  }
  const man = n / 10_000;
  if (man >= 1) {
    return loc === "en"
      ? `${Math.round(man).toLocaleString()}0k won`
      : `${Math.round(man).toLocaleString()}만 원`;
  }
  return loc === "en" ? `${n.toLocaleString()} won` : `${n.toLocaleString()}원`;
}

export function moneyUnit(kit: CountryKit, n: number, loc: Locale): string {
  if (kit.id === "kr") return won(n, loc);
  const scaled = n / kit.currency.scale;
  if (scaled >= 1) {
    const v = scaled >= 10 ? scaled.toFixed(1) : scaled.toFixed(2);
    return loc === "en"
      ? `${kit.currency.en}${v}m`
      : `${v}${t(kit.currency.scaleLabel, loc)}`;
  }
  return loc === "en"
    ? `${kit.currency.en}${n.toLocaleString()}`
    : `${n.toLocaleString()}${kit.currency.native}`;
}

export function choiceLabel(c: VoteChoice, loc: Locale): string {
  const map: Record<VoteChoice, Copy> = {
    yes: { native: "찬성", en: "Aye" },
    no: { native: "반대", en: "No" },
    abstain: { native: "기권", en: "Abstain" },
    absent: { native: "불참", en: "Absent" },
    unscored: { native: "미채점", en: "Unscored" },
  };
  return t(map[c], loc);
}

export function markLabel(m: ScoreMark, loc: Locale): string {
  const map: Record<ScoreMark, Copy> = {
    kept: { native: "지킴", en: "Kept" },
    broken: { native: "깨뜨림", en: "Broke" },
    yes: { native: "찬성", en: "Aye" },
    no: { native: "반대", en: "No" },
    absent: { native: "불참", en: "Absent" },
    secret: { native: "비밀투표", en: "Secret ballot" },
  };
  return t(map[m], loc);
}

export function resultLabel(
  result: "passed" | "failed" | "no-quorum",
  loc: Locale,
): string {
  if (result === "passed") return loc === "en" ? "Passed" : "가결";
  if (result === "failed") return loc === "en" ? "Failed" : "부결";
  return loc === "en" ? "No quorum" : "정족수 미달";
}

export function sittingLabel(former: boolean, loc: Locale): string {
  return former
    ? loc === "en"
      ? "Former"
      : "전직"
    : loc === "en"
      ? "Sitting"
      : "재임";
}

export function hashSlug(slug: string): number {
  let h = 0;
  for (let i = 0; i < slug.length; i++) h = (h * 31 + slug.charCodeAt(i)) | 0;
  return Math.abs(h);
}
