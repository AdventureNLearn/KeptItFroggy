import { ATLAS, BLOCS, OPPOSED_BLOCS, OPPOSED_NOTES } from "./data/atlas";
import type { AlignmentCell, AtlasDesk, CompareModule, Region } from "./types";

const byId = new Map<string, AtlasDesk>();
for (const d of ATLAS) {
  byId.set(d.id, d);
  for (const a of d.aliases) byId.set(a, d);
}

export function getDesk(id: string): AtlasDesk | undefined {
  return byId.get(id.toLowerCase());
}

export function requireDesk(id: string): AtlasDesk {
  const d = getDesk(id);
  if (!d) throw new Error(`Unknown desk: ${id}`);
  return d;
}

export function desksInRegion(region: Region): AtlasDesk[] {
  return ATLAS.filter((d) => d.region === region);
}

export const REGIONS: { id: Region; native: string; en: string }[] = [
  { id: "africa", native: "아프리카", en: "Africa" },
  { id: "americas", native: "아메리카", en: "Americas" },
  { id: "asia", native: "아시아", en: "Asia" },
  { id: "europe", native: "유럽", en: "Europe" },
  { id: "oceania", native: "오세아니아", en: "Oceania" },
];

export function searchDesks(q: string): AtlasDesk[] {
  const s = q.trim().toLowerCase();
  if (!s) return ATLAS;
  return ATLAS.filter((d) => {
    const hay = [
      d.id,
      d.iso3,
      d.name.en,
      d.name.native,
      d.legislature.en,
      d.legislature.native,
      ...d.aliases,
      ...d.blocs,
    ]
      .join(" ")
      .toLowerCase();
    return hay.includes(s);
  });
}

export function blocLabel(id: string, loc: "native" | "en"): string {
  const b = BLOCS[id];
  if (!b) return id.toUpperCase();
  return loc === "en" ? b.en : b.native;
}

export function opposedBlocs(a: string[], b: string[]): string[] {
  const out: string[] = [];
  for (const [x, y] of OPPOSED_BLOCS) {
    if ((a.includes(x) && b.includes(y)) || (a.includes(y) && b.includes(x))) {
      out.push(`${x}×${y}`);
    }
  }
  return out;
}

export function alignment(a: AtlasDesk, b: AtlasDesk): AlignmentCell {
  const shared = a.blocs.filter((x) => b.blocs.includes(x));
  return {
    a: a.id,
    b: b.id,
    shared,
    opposed: opposedBlocs(a.blocs, b.blocs),
    systemMatch: a.system === b.system,
    pluralismMatch: a.pluralism === b.pluralism,
    electoralMatch: a.electoral === b.electoral,
  };
}

export function alignmentMatrix(ids: string[]): AlignmentCell[] {
  const desks = ids.map(requireDesk);
  const cells: AlignmentCell[] = [];
  for (let i = 0; i < desks.length; i++) {
    for (let j = i + 1; j < desks.length; j++) {
      cells.push(alignment(desks[i]!, desks[j]!));
    }
  }
  return cells;
}

export const DEFAULT_COMPARE_MODULES: CompareModule[] = ["pipes", "names", "influence"];

export { ATLAS, BLOCS, OPPOSED_BLOCS, OPPOSED_NOTES };
