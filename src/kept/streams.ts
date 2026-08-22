import {
  channelStatusLabel,
  foldEntity,
  moneyChannelsFor,
  moneyMethodsFor,
  namedDonorsOf,
  regulatoryTies,
} from "./influence.ts";
import type { CompareModule, Copy, CountryKit, Locale, MoneyStatus } from "./types.ts";

export const DEFAULT_STREAM_THEMES: CompareModule[] = ["pipes", "names", "influence"];

export type StreamPipe = "contractor" | "grant" | "lobby" | "pac" | "related" | "infra" | "orc";

const PIPE_LABEL: Record<StreamPipe, Copy> = {
  contractor: { native: "계약", en: "contractor" },
  grant: { native: "교부금", en: "grant" },
  lobby: { native: "로비", en: "lobby" },
  pac: { native: "PAC", en: "PAC" },
  related: { native: "수주 다음", en: "after-award" },
  infra: { native: "기반시설", en: "infrastructure" },
  orc: { native: "유통절도", en: "retail-crime" },
};

export function pipeLabel(p: StreamPipe, loc: "native" | "en"): string {
  return loc === "en" ? PIPE_LABEL[p].en : PIPE_LABEL[p].native;
}

const STEM_SKIP = new Set([
  "national",
  "united",
  "american",
  "canadian",
  "federal",
  "international",
  "general",
  "public",
  "systems",
  "services",
  "solutions",
  "technologies",
  "technical",
  "global",
  "holdings",
  "department",
  "ministry",
  "state",
  "county",
  "city",
  "north",
  "south",
  "east",
  "west",
]);

function stemsOf(fold: string): string[] {
  if (!fold) return [];
  const parts = fold.split(" ").filter(Boolean);
  const out = new Set<string>([fold]);
  if (parts.length >= 2) out.add(parts.slice(0, 2).join(" "));
  if (parts.length >= 3) out.add(parts.slice(0, 3).join(" "));
  const first = parts[0];
  if (first && first.length >= 6 && !STEM_SKIP.has(first)) out.add(first);
  return [...out].filter((s) => s.length >= 4);
}

export interface StreamHit {
  desk: string;
  pipe: StreamPipe;
  label: string;
  amount: number;
  exact: string;
}

export interface SharedName {
  key: string;
  desks: string[];
  pipes: StreamPipe[];
  hits: StreamHit[];
  amount: number;
  exact: boolean;
}

function pushHit(acc: StreamHit[], desk: string, pipe: StreamPipe, label: string, amount = 0) {
  const exact = foldEntity(label);
  if (!exact || exact.length < 4) return;
  acc.push({ desk, pipe, label, amount, exact });
}

export function collectDeskHits(kit: CountryKit): StreamHit[] {
  const desk = kit.id;
  const hits: StreamHit[] = [];
  for (const row of kit.awardsRegister?.contractors ?? []) {
    pushHit(hits, desk, "contractor", row.name, row.amount);
  }
  for (const row of kit.awardsRegister?.grants ?? []) {
    pushHit(hits, desk, "grant", row.name, row.amount);
  }
  for (const row of kit.awardsRegister?.infrastructure ?? []) {
    if (row.government) continue;
    pushHit(hits, desk, "infra", row.name, row.amount);
  }
  for (const row of kit.awardsRegister?.retailCrime ?? []) {
    pushHit(hits, desk, "orc", row.name, row.amount);
  }
  for (const row of kit.lobbyingRegister?.clients ?? []) {
    pushHit(hits, desk, "lobby", row.name, row.amount);
  }
  for (const row of kit.relatedRegister?.items ?? []) {
    if (row.lda) pushHit(hits, desk, "related", row.lda.client || row.awardName, row.lda.amount);
    if (row.theme === "retail-lobby" && row.lda) {
      pushHit(hits, desk, "orc", row.lda.client, 0);
    }
  }
  const pacSeen = new Set<string>();
  for (const m of kit.members) {
    if (m.former) continue;
    for (const d of namedDonorsOf(m)) {
      const label = d.connected || d.name;
      const k = foldEntity(label);
      if (!k || pacSeen.has(k)) continue;
      pacSeen.add(k);
      pushHit(hits, desk, "pac", label, d.amount);
    }
  }
  return hits;
}

export function sharedNames(kits: CountryKit[]): SharedName[] {
  if (kits.length < 2) return [];
  const byStem = new Map<string, StreamHit[]>();
  for (const kit of kits) {
    for (const hit of collectDeskHits(kit)) {
      for (const stem of stemsOf(hit.exact)) {
        const arr = byStem.get(stem) ?? [];
        arr.push(hit);
        byStem.set(stem, arr);
      }
    }
  }
  const out: SharedName[] = [];
  const seen = new Set<string>();
  for (const [key, hits] of byStem) {
    const desks = [...new Set(hits.map((h) => h.desk))];
    if (desks.length < 2) continue;
    const exact = hits.some((h) => h.exact === key);
    const identity = `${key}:${desks.slice().sort().join(",")}`;
    if (seen.has(identity)) continue;
    seen.add(identity);
    const pipes = [...new Set(hits.map((h) => h.pipe))];
    const amount = hits.reduce((s, h) => s + h.amount, 0);
    out.push({ key, desks, pipes, hits, amount, exact });
  }
  return out.sort((a, b) => b.desks.length - a.desks.length || b.amount - a.amount).slice(0, 40);
}

export function namesOnPipe(names: SharedName[], pipe: StreamPipe): SharedName[] {
  return names.filter((n) => n.pipes.includes(pipe));
}

export interface PipeCell {
  id: string;
  status: MoneyStatus | "empty";
  count: number;
}

export interface DeskPipeRow {
  id: string;
  sitting: number;
  cells: PipeCell[];
}

const PIPE_IDS = ["financial", "lobbying", "public", "contractors", "related", "assets"] as const;

export function pipeMatrix(kits: CountryKit[]): DeskPipeRow[] {
  return kits.map((kit) => {
    const ch = moneyChannelsFor(kit);
    const cells: PipeCell[] = PIPE_IDS.map((id) => {
      const found = ch.find((c) => c.id === id);
      let count = 0;
      if (id === "financial") count = kit.members.filter((m) => !m.former && m.money).length;
      if (id === "lobbying") count = kit.lobbyingRegister?.clients.length ?? 0;
      if (id === "public") count = kit.awardsRegister?.grants.length ?? 0;
      if (id === "contractors") count = kit.awardsRegister?.contractors.length ?? 0;
      if (id === "related") count = kit.relatedRegister?.items.filter((it) => it.lda).length ?? 0;
      return { id, status: found?.status ?? "empty", count };
    });
    return {
      id: kit.id,
      sitting: kit.members.filter((m) => !m.former).length,
      cells,
    };
  });
}

export function methodCoverage(kit: CountryKit): { sourced: number; total: number } {
  const methods = moneyMethodsFor(kit);
  return { sourced: methods.filter((m) => m.status === "sourced").length, total: methods.length };
}

export interface TieShare {
  key: string;
  entity: string;
  desks: string[];
  awardAmount: number;
  ldaAmount: number;
  theme?: string;
}

export function sharedTies(kits: CountryKit[]): TieShare[] {
  const byKey = new Map<string, TieShare>();
  for (const kit of kits) {
    for (const tie of regulatoryTies(kit)) {
      const cur = byKey.get(tie.key);
      if (!cur) {
        byKey.set(tie.key, {
          key: tie.key,
          entity: tie.entity,
          desks: [kit.id],
          awardAmount: tie.awardAmount,
          ldaAmount: tie.ldaAmount,
          theme: tie.theme,
        });
      } else if (!cur.desks.includes(kit.id)) {
        cur.desks.push(kit.id);
        cur.awardAmount += tie.awardAmount;
        cur.ldaAmount += tie.ldaAmount;
      }
    }
  }
  return [...byKey.values()]
    .filter((t) => t.desks.length >= 2)
    .sort((a, b) => b.desks.length - a.desks.length || b.awardAmount - a.awardAmount)
    .slice(0, 24);
}

export const PIPE_COLUMNS: { id: (typeof PIPE_IDS)[number]; label: Copy }[] = [
  { id: "financial", label: { native: "후원", en: "Financial" } },
  { id: "lobbying", label: { native: "로비", en: "Lobbying" } },
  { id: "public", label: { native: "교부금", en: "Awards" } },
  { id: "contractors", label: { native: "계약", en: "Contractors" } },
  { id: "related", label: { native: "990", en: "Related" } },
  { id: "assets", label: { native: "재산", en: "Assets" } },
];

export function pipeStatusLabel(status: MoneyStatus | "empty", loc: Locale): string {
  if (status === "empty") return loc === "en" ? "empty" : "없음";
  return channelStatusLabel(status, loc);
}

export interface DeskCoverage {
  id: string;
  hits: number;
  amount: number;
  exactKeys: number;
  sourcedPipes: number;
  holePipes: number;
  pipes: Partial<Record<StreamPipe, number>>;
}

export interface AssocPair {
  a: string;
  b: string;
  shared: number;
  exactShared: number;
  amount: number;
  jaccard: number;
  pipes: StreamPipe[];
}

export interface AssociationIndex {
  shared: number;
  exactShared: number;
  maxSpread: number;
  ties: number;
  coverage: DeskCoverage[];
  pairs: AssocPair[];
}

function exactKeysOf(kit: CountryKit): Set<string> {
  return new Set(collectDeskHits(kit).map((h) => h.exact));
}

export function deskCoverage(kits: CountryKit[]): DeskCoverage[] {
  return kits.map((kit) => {
    const hits = collectDeskHits(kit);
    const ch = moneyChannelsFor(kit);
    const pipes: Partial<Record<StreamPipe, number>> = {};
    for (const h of hits) pipes[h.pipe] = (pipes[h.pipe] ?? 0) + 1;
    return {
      id: kit.id,
      hits: hits.length,
      amount: hits.reduce((s, h) => s + h.amount, 0),
      exactKeys: exactKeysOf(kit).size,
      sourcedPipes: ch.filter((c) => c.status === "sourced").length,
      holePipes: ch.filter((c) => c.status === "hole" || c.status === "banned").length,
      pipes,
    };
  });
}

export function associationPairs(kits: CountryKit[]): AssocPair[] {
  const out: AssocPair[] = [];
  for (let i = 0; i < kits.length; i++) {
    for (let j = i + 1; j < kits.length; j++) {
      const a = kits[i]!;
      const b = kits[j]!;
      const names = sharedNames([a, b]);
      const aKeys = exactKeysOf(a);
      const bKeys = exactKeysOf(b);
      let exactShared = 0;
      for (const k of aKeys) if (bKeys.has(k)) exactShared += 1;
      const union = aKeys.size + bKeys.size - exactShared;
      const pipes = [...new Set(names.flatMap((n) => n.pipes))];
      out.push({
        a: a.id,
        b: b.id,
        shared: names.length,
        exactShared,
        amount: names.reduce((s, n) => s + n.amount, 0),
        jaccard: union ? exactShared / union : 0,
        pipes,
      });
    }
  }
  return out.sort((x, y) => y.shared - x.shared || y.jaccard - x.jaccard);
}

export function associationIndex(kits: CountryKit[]): AssociationIndex {
  const names = sharedNames(kits);
  const coverage = deskCoverage(kits);
  const pairs = associationPairs(kits);
  let exactShared = 0;
  if (kits.length >= 2) {
    const sets = kits.map(exactKeysOf);
    const first = sets[0]!;
    for (const key of first) {
      if (sets.every((s) => s.has(key))) exactShared += 1;
    }
  }
  return {
    shared: names.length,
    exactShared,
    maxSpread: names.reduce((m, n) => Math.max(m, n.desks.length), 0),
    ties: sharedTies(kits).length,
    coverage,
    pairs,
  };
}

export function themeRows(kit: CountryKit, theme: "infrastructure" | "retail") {
  if (theme === "infrastructure") {
    return (kit.awardsRegister?.infrastructure ?? []).filter((r) => !r.government);
  }
  const awards = kit.awardsRegister?.retailCrime ?? [];
  const lobby = (kit.relatedRegister?.items ?? []).filter((it) => it.theme === "retail-lobby" && it.lda);
  return [
    ...awards,
    ...lobby.map((it) => ({
      name: it.lda!.client,
      amount: it.lda!.amount,
      agency: it.agency,
      theme: it.theme,
      description: it.description,
    })),
  ];
}
