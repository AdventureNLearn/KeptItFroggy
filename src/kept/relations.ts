import { alignment, blocLabel, opposedBlocs } from "./atlas";
import { ATLAS, BLOCS, OPPOSED_BLOCS, OPPOSED_NOTES } from "./data/atlas";
import type { AtlasDesk, CompareModule, Copy, Locale } from "./types";
import { t } from "./format";

export const MAJOR_BLOCS = [
  "nato",
  "csto",
  "eu",
  "eaeu",
  "g7",
  "brics",
  "sco",
  "fiveeyes",
  "aukus",
  "quad",
  "oecd",
  "g20",
  "asean",
  "au",
  "oas",
  "al",
  "gcc",
  "mercosur",
  "commonwealth",
] as const;

export interface ComparePreset {
  id: string;
  ids: string[];
  modules: CompareModule[];
  blocs?: string[];
  label: Copy;
  dek: Copy;
}

/** Starting ledgers — structural facts, not an enemies list. */
export const COMPARE_PRESETS: ComparePreset[] = [
  {
    id: "americas-streams",
    ids: ["us", "ca", "mx", "br", "ar"],
    modules: ["pipes", "names", "influence", "infrastructure"],
    blocs: ["nato", "oecd", "g20", "g7", "fiveeyes", "oas", "mercosur", "brics"],
    label: { native: "아메리카 공유 흐름", en: "Americas shared streams" },
    dek: {
      native: "미국·캐나다·멕시코·브라질·아르헨티나. 파이프·공유 이름·규제 연결. 같은 접힌 이름은 공생이지 같은 법인이 아닙니다.",
      en: "US, Canada, Mexico, Brazil, Argentina. Pipes, shared names, regulatory ties. A folded stem is co-occurrence, not the same legal entity.",
    },
  },
  {
    id: "five-eyes",
    ids: ["us", "gb", "ca", "au", "nz"],
    modules: ["pipes", "names", "blocs", "structure"],
    blocs: ["fiveeyes", "nato", "aukus", "quad", "oecd", "g7", "commonwealth"],
    label: { native: "파이브 아이즈", en: "Five Eyes" },
    dek: {
      native: "정보 동맹 다섯 책상. 파이프와 공유 이름을 먼저 봅니다.",
      en: "Five intelligence-alliance desks. Pipes and shared names first.",
    },
  },
  {
    id: "g7-eight",
    ids: ["us", "gb", "de", "fr", "it", "ca", "jp", "kr"],
    modules: ["pipes", "names", "blocs", "corpus"],
    blocs: ["g7", "oecd", "nato", "eu", "g20"],
    label: { native: "G7 + 한국", en: "G7 + Korea" },
    dek: {
      native: "여덟 책상. 채점 코퍼스와 파이프 커버리지. 여덟이 상한입니다.",
      en: "Eight desks. Scoring corpus and pipe coverage. Eight is the ceiling.",
    },
  },
  {
    id: "opposed-defense",
    ids: ["us", "pl", "ru", "by"],
    modules: ["structure", "pluralism", "blocs", "alignment"],
    blocs: ["nato", "csto", "eu", "eaeu", "sco", "osce"],
    label: { native: "상호방위 조약", en: "Opposed defence treaties" },
    dek: {
      native: "NATO와 CSTO는 상호방위 조약입니다. 이중 가입은 없습니다. 적 목록이 아닙니다.",
      en: "NATO and CSTO are mutual-defence treaties. No dual membership. Not an enemies list.",
    },
  },
  {
    id: "g7-brics",
    ids: ["us", "jp", "cn", "in"],
    modules: ["structure", "pluralism", "blocs", "alignment", "corpus"],
    blocs: ["g7", "brics", "g20", "oecd", "quad", "sco"],
    label: { native: "G7 · BRICS", en: "G7 · BRICS" },
    dek: {
      native: "두 개의 거버넌스 포럼입니다. 나라는 둘 다에 앉지 않습니다. 경제 클럽이지 군사 동맹이 아닙니다.",
      en: "Two governance forums. No dual seating. Economic clubs, not military alliances.",
    },
  },
  {
    id: "competitive-oneparty",
    ids: ["kr", "de", "cn", "kp"],
    modules: ["structure", "pluralism", "alignment", "corpus"],
    blocs: ["oecd", "g20", "eu", "nato", "brics", "sco"],
    label: { native: "경쟁 선거 · 일당", en: "Competitive · one-party" },
    dek: {
      native: "다원주의 불일치. 한국·독일은 경쟁 선거, 중국·북한은 일당. 채점은 키트가 있는 책상만.",
      en: "Pluralism mismatch. Korea and Germany run competitive elections; China and the DPRK are one-party. Scoring only where a kit is filled.",
    },
  },
  {
    id: "nordic",
    ids: ["se", "no", "dk", "fi"],
    modules: ["structure", "pluralism", "blocs", "alignment"],
    blocs: ["eu", "nato", "nordic", "oecd", "osce"],
    label: { native: "북유럽", en: "Nordic" },
    dek: {
      native: "입헌군주·의회제, 비례대표, 북유럽이사회. 핀란드·스웨덴은 이제 NATO.",
      en: "Constitutional monarchies and parliaments, PR, the Nordic Council. Finland and Sweden now sit in NATO.",
    },
  },
  {
    id: "mercosur",
    ids: ["br", "ar", "uy", "py"],
    modules: ["structure", "pluralism", "blocs", "alignment"],
    blocs: ["mercosur", "oas", "celac", "brics", "g20"],
    label: { native: "메르코수르", en: "Mercosur" },
    dek: {
      native: "남아메리카 관세동맹. 네 책상 모두 대통령제 양원 또는 단원.",
      en: "South American customs union. All four desks are presidential republics.",
    },
  },
  {
    id: "gulf",
    ids: ["sa", "ae", "kw", "qa"],
    modules: ["structure", "pluralism", "blocs", "alignment"],
    blocs: ["gcc", "al", "opec", "oic"],
    label: { native: "걸프 군주국", en: "Gulf monarchies" },
    dek: {
      native: "GCC. 절대·입헌 군주. 선출 입법부가 없거나 자문 의회입니다.",
      en: "GCC. Absolute and constitutional monarchies. Appointed or advisory councils, not competitive chambers.",
    },
  },
  {
    id: "full-kits",
    ids: ["kr", "us", "ca"],
    modules: ["pipes", "names", "influence", "corpus", "issues"],
    blocs: ["oecd", "g20", "nato", "g7", "fiveeyes", "nam"],
    label: { native: "채점 키트 셋", en: "The three full kits" },
    dek: {
      native: "한국·미국·캐나다. 공약 코퍼스가 있는 책상만 채점합니다.",
      en: "Korea, the United States, Canada. Scoring only on desks that carry a pledge corpus.",
    },
  },
];

export function parseIdList(raw: string | undefined): string[] {
  if (!raw) return [];
  const seen = new Set<string>();
  const out: string[] = [];
  for (const part of raw.split(",")) {
    const id = part.trim().toLowerCase();
    if (!id || seen.has(id)) continue;
    const desk = ATLAS.find((d) => d.id === id || d.aliases.includes(id));
    if (!desk) continue;
    seen.add(desk.id);
    out.push(desk.id);
    if (out.length >= 8) break;
  }
  return out;
}

export function parseModuleList(raw: string | undefined): CompareModule[] {
  const allowed: CompareModule[] = [
    "pipes",
    "names",
    "influence",
    "infrastructure",
    "retail",
    "oversight",
    "structure",
    "pluralism",
    "blocs",
    "alignment",
    "corpus",
    "issues",
  ];
  const fallback: CompareModule[] = ["pipes", "names", "influence"];
  if (!raw) return fallback;
  const set = new Set(raw.split(",").map((s) => s.trim()));
  const picked = allowed.filter((m) => set.has(m));
  return picked.length ? picked : fallback;
}

export function parseBlocList(raw: string | undefined, desks: AtlasDesk[]): string[] {
  if (raw && raw.trim()) {
    return raw
      .split(",")
      .map((s) => s.trim())
      .filter((id) => id in BLOCS);
  }
  const union = new Set<string>();
  for (const d of desks) for (const b of d.blocs) union.add(b);
  const ranked = MAJOR_BLOCS.filter((b) => union.has(b));
  const rest = [...union].filter((b) => !MAJOR_BLOCS.includes(b as (typeof MAJOR_BLOCS)[number]));
  return [...ranked, ...rest];
}

export function pairKey(a: string, b: string): string {
  return `${a}×${b}`;
}

export function opposedNote(key: string, loc: Locale): string {
  const n = OPPOSED_NOTES[key];
  return n ? t(n, loc) : blocLabel(key, loc);
}

export function governanceCard(a: AtlasDesk, b: AtlasDesk) {
  const cell = alignment(a, b);
  const matches = [cell.systemMatch, cell.pluralismMatch, cell.electoralMatch].filter(Boolean).length;
  return {
    ...cell,
    matches,
    of: 3,
    opposed: opposedBlocs(a.blocs, b.blocs),
  };
}

export function sharedAcross(desks: AtlasDesk[]): string[] {
  if (desks.length < 2) return desks[0]?.blocs ?? [];
  return desks[0]!.blocs.filter((b) => desks.every((d) => d.blocs.includes(b)));
}

export function allOpposedPairs(desks: AtlasDesk[]): { a: AtlasDesk; b: AtlasDesk; pairs: string[] }[] {
  const out: { a: AtlasDesk; b: AtlasDesk; pairs: string[] }[] = [];
  for (let i = 0; i < desks.length; i++) {
    for (let j = i + 1; j < desks.length; j++) {
      const pairs = opposedBlocs(desks[i]!.blocs, desks[j]!.blocs);
      if (pairs.length) out.push({ a: desks[i]!, b: desks[j]!, pairs });
    }
  }
  return out;
}

export { OPPOSED_BLOCS };
