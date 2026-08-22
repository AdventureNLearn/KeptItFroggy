import type { AwardsRegister, Committee, Copy, CountryKit, LobbyingRegister, Money, MoneyMethod, Party, Pledge, RelatedRegister, RosterMember, VoteDef } from "@/kept/types";
import { moneyChannelsFor, moneyMethodsFor } from "@/kept/influence";
import { KR_CANONICAL, ROSTER_ONLY_ISOS, SITTING_ROSTER_ISOS } from "@/kept/roster-ids";

export { KR_CANONICAL, ROSTER_ONLY_ISOS, SITTING_ROSTER_ISOS };
type HarvestItem = {
  id: string;
  name: string;
  sitting: boolean;
  party_id: string;
  caucus: string;
  constituency_label: string;
  term: string;
};

type HarvestMembers = {
  iso2: string;
  source_url: string;
  retrieved: string;
  incomplete: boolean;
  claimed_seats: number | null;
  note: string;
  items: HarvestItem[];
};

type HarvestParties = {
  iso2: string;
  source_url: string;
  incomplete: boolean;
  items: { id: string; name: string; seats: number | null }[];
};

type HarvestMeta = {
  iso2: string;
  name: string;
  chamber: string;
  session: string;
  seats: number | null;
  counts: { members: number; sitting: number };
  roster_source: string;
  incomplete: boolean;
  note: string;
};

type HarvestVotes = {
  iso2: string;
  source_url: string;
  retrieved: string;
  incomplete: boolean;
  note: string;
  items: {
    id: string;
    date: string;
    title: string;
    instrument: string;
    yea: number;
    nay: number;
    not_voting: number;
    result: "passed" | "failed" | "no-quorum";
    issue_id: string;
    source_url: string;
    reconstructed: boolean;
  }[];
};

type HarvestRelated = {
  iso2: string;
  source_url: string;
  retrieved: string;
  year: number;
  incomplete: boolean;
  note: string;
  items: {
    award_name: string;
    award_amount: number;
    uei?: string | null;
    agency?: string;
    kind?: string;
    award_url?: string;
    lda?: {
      client: string;
      amount: number;
      filings: number;
      registrants: { name: string; amount: number; filings?: number }[];
      issues: string[];
      source_url?: string;
    } | null;
    form990?: { ein: string; name: string; ntee?: string; source_url?: string } | null;
    affiliated?: string[];
    theme?: string;
    description?: string;
  }[];
};

type HarvestAssignments = {
  iso2: string;
  source_url: string;
  retrieved: string;
  incomplete: boolean;
  note: string;
  items: {
    member_name: string;
    last?: string;
    first?: string;
    bioguide?: string;
    district?: string;
    committees: { id: string; role: "chair" | "member"; comcode?: string }[];
  }[];
};

type HarvestAwards = {
  iso2: string;
  source_url: string;
  retrieved: string;
  fy: string;
  incomplete: boolean;
  note: string;
  contractors: {
    name: string;
    amount: number;
    uei?: string | null;
    recipient_id?: string | null;
    agency?: string;
    filings?: number;
    kind?: string;
    source_url?: string;
  }[];
  grants?: {
    name: string;
    amount: number;
    uei?: string | null;
    recipient_id?: string | null;
    agency?: string;
    source_url?: string;
  }[];
  infrastructure?: {
    name: string;
    amount: number;
    uei?: string | null;
    agency?: string;
    kind?: string;
    theme?: string;
    government?: boolean;
    description?: string;
    source_url?: string;
  }[];
  retail_crime?: {
    name: string;
    amount: number;
    agency?: string;
    kind?: string;
    theme?: string;
    government?: boolean;
    description?: string;
    award_id?: string;
    source_url?: string;
  }[];
};

type HarvestLobbying = {
  iso2: string;
  source_url: string;
  retrieved: string;
  year: number;
  incomplete: boolean;
  note: string;
  filings_ld2?: number;
  filings_ld203?: number;
  unique_clients?: number;
  items: {
    name: string;
    amount: number;
    filings: number;
    house?: boolean;
    issues?: string[];
    source_url?: string;
  }[];
  issues?: { code: string; name: string; filings: number }[];
  members?: {
    member_name: string;
    member_id?: string;
    amount: number;
    filings: number;
    registrants: { name: string; amount: number }[];
    source_url?: string;
  }[];
};

type HarvestFinance = {
  iso2: string;
  source_url: string;
  retrieved: string;
  incomplete: boolean;
  note: string;
  items: {
    member_name: string;
    member_id?: string;
    candidate_id?: string;
    cycle: number;
    coverage_end_date?: string;
    intake: number;
    spend: number;
    cash?: number | null;
    categories: { id: string; label: string; amount: number }[];
    donors?: {
      name: string;
      amount: number;
      committee_id?: string;
      kind?: string;
      org?: string | null;
      connected?: string | null;
    }[];
    source_url: string;
  }[];
};

type HarvestPledges = {
  iso2: string;
  source_url: string;
  retrieved: string;
  incomplete: boolean;
  note: string;
  items: {
    member_name: string;
    member_id?: string;
    issue_id: string;
    year: number;
    session: string;
    sentence: string;
    source_url: string;
    stance: "for" | "against" | "mixed";
    source_label: string;
  }[];
};

type HarvestCommittees = {
  iso2: string;
  source_url: string;
  retrieved: string;
  incomplete: boolean;
  note: string;
  items: {
    id: string;
    kind: "standing" | "special";
    name_en: string;
    name_native: string;
    seats: number | null;
    regulatory?: boolean;
  }[];
};

const memberFiles = import.meta.glob<HarvestMembers>("./harvest/*/members.json", {
  eager: true,
  import: "default",
});
const partyFiles = import.meta.glob<HarvestParties>("./harvest/*/parties.json", {
  eager: true,
  import: "default",
});
const metaFiles = import.meta.glob<HarvestMeta>("./harvest/*/meta.json", {
  eager: true,
  import: "default",
});
const committeeFiles = import.meta.glob<HarvestCommittees>("./harvest/*/committees.json", {
  eager: true,
  import: "default",
});
const voteFiles = import.meta.glob<HarvestVotes>("./harvest/*/votes.json", {
  eager: true,
  import: "default",
});
const pledgeFiles = import.meta.glob<HarvestPledges>("./harvest/*/pledges.json", {
  eager: true,
  import: "default",
});
const financeFiles = import.meta.glob<HarvestFinance>("./harvest/*/finance.json", {
  eager: true,
  import: "default",
});
const lobbyingFiles = import.meta.glob<HarvestLobbying>("./harvest/*/lobbying.json", {
  eager: true,
  import: "default",
});
const awardFiles = import.meta.glob<HarvestAwards>("./harvest/*/awards.json", {
  eager: true,
  import: "default",
});
const assignmentFiles = import.meta.glob<HarvestAssignments>("./harvest/*/assignments.json", {
  eager: true,
  import: "default",
});
const relatedFiles = import.meta.glob<HarvestRelated>("./harvest/*/related.json", {
  eager: true,
  import: "default",
});

function isoFromPath(path: string): string {
  const m = path.match(/harvest\/([a-z]{2})\//);
  return m?.[1] ?? "";
}

const MEMBERS = new Map<string, HarvestMembers>();
const PARTIES = new Map<string, HarvestParties>();
const META = new Map<string, HarvestMeta>();
const COMMITTEES = new Map<string, HarvestCommittees>();
const VOTES = new Map<string, HarvestVotes>();
const PLEDGES = new Map<string, HarvestPledges>();
const FINANCE = new Map<string, HarvestFinance>();
const LOBBYING = new Map<string, HarvestLobbying>();
const AWARDS = new Map<string, HarvestAwards>();
const ASSIGNMENTS = new Map<string, HarvestAssignments>();
const RELATED = new Map<string, HarvestRelated>();
for (const [path, body] of Object.entries(memberFiles)) MEMBERS.set(isoFromPath(path) || body.iso2, body);
for (const [path, body] of Object.entries(partyFiles)) PARTIES.set(isoFromPath(path) || body.iso2, body);
for (const [path, body] of Object.entries(metaFiles)) META.set(isoFromPath(path) || body.iso2, body);
for (const [path, body] of Object.entries(committeeFiles)) COMMITTEES.set(isoFromPath(path) || body.iso2, body);
for (const [path, body] of Object.entries(voteFiles)) VOTES.set(isoFromPath(path) || body.iso2, body);
for (const [path, body] of Object.entries(pledgeFiles)) PLEDGES.set(isoFromPath(path) || body.iso2, body);
for (const [path, body] of Object.entries(financeFiles)) FINANCE.set(isoFromPath(path) || body.iso2, body);
for (const [path, body] of Object.entries(lobbyingFiles)) LOBBYING.set(isoFromPath(path) || body.iso2, body);
for (const [path, body] of Object.entries(awardFiles)) AWARDS.set(isoFromPath(path) || body.iso2, body);
for (const [path, body] of Object.entries(assignmentFiles)) ASSIGNMENTS.set(isoFromPath(path) || body.iso2, body);
for (const [path, body] of Object.entries(relatedFiles)) RELATED.set(isoFromPath(path) || body.iso2, body);

/** Whip-critical aliases from harvest party_id → existing kit token. Unlisted ids stay as harvested. */
const PARTY_ALIASES: Record<string, Record<string, string>> = {
  us: { republican: "r", democrat: "d", independent: "ind" },
  ca: {
    liberal: "lib",
    conservative: "cpc",
    "bloc-qu-b-cois": "bq",
    ndp: "ndp",
    "green-party": "grn",
    independent: "ind",
  },
  gb: {
    labour: "lab",
    "labour-co-op": "lab",
    conservative: "con",
    "liberal-democrat": "ld",
    "reform-uk": "ref",
    "scottish-national-party": "snp",
  },
  mx: { independiente: "ind" },
  ar: {
    "la-libertad-avanza": "lla",
    "union-por-la-patria": "uxp",
    "ucr-union-civica-radical": "ucr",
  },
  ng: {
    "all-progressives-congress": "apc",
    "peoples-democratic-party": "pdp",
    "labour-party": "lp",
  },
  za: {
    "african-national-congress": "anc",
    "democratic-alliance": "da",
    "umkhonto-wesizwe": "mk",
    "economic-freedom-fighters": "eff",
  },
  cn: { "chinese-communist-party": "ccp", 中共: "ccp" },
  in: { aitc: "tmc" },
  il: { "yesh-atid": "yesh", "national-unity-party": "nu" },
  jp: { jip: "ishin" },
  au: { labor: "alp", greens: "grn" },
  tr: { "ak-parti": "akp", "dem-parti": "dem", "i-yi-parti": "iyi", "ba-imsiz": "ind" },
  de: {
    "cdu-csu-bundestag-fraction": "union",
    "spd-bundestag-fraction": "spd",
    "afd-bundestag-fraction": "afd",
    "bundestag-faction-die-linke": "linke",
  },
  fr: {
    "national-rally-group-national-assembly": "rn",
    "renaissance-group": "ens",
    "la-france-insoumise-group": "lfi",
    "the-republicans-group": "lr",
    "socialist-radical-citizen-and-miscellaneous-left": "ps",
  },
};

export function harvestMembers(iso: string): HarvestMembers | undefined {
  return MEMBERS.get(iso);
}

export function harvestParties(iso: string): HarvestParties | undefined {
  return PARTIES.get(iso);
}

export function harvestMeta(iso: string): HarvestMeta | undefined {
  return META.get(iso);
}

export function harvestCommittees(iso: string): HarvestCommittees | undefined {
  return COMMITTEES.get(iso);
}

export function harvestVotes(iso: string): HarvestVotes | undefined {
  return VOTES.get(iso);
}

export function harvestPledges(iso: string): HarvestPledges | undefined {
  return PLEDGES.get(iso);
}

export function harvestFinance(iso: string): HarvestFinance | undefined {
  return FINANCE.get(iso);
}

export function harvestLobbying(iso: string): HarvestLobbying | undefined {
  return LOBBYING.get(iso);
}

export function harvestAwards(iso: string): HarvestAwards | undefined {
  return AWARDS.get(iso);
}

export function harvestAssignments(iso: string): HarvestAssignments | undefined {
  return ASSIGNMENTS.get(iso);
}

export function harvestRelated(iso: string): HarvestRelated | undefined {
  return RELATED.get(iso);
}

export function harvestCensus() {
  return SITTING_ROSTER_ISOS.map((iso) => {
    const meta = META.get(iso);
    const committees = COMMITTEES.get(iso);
    const votes = VOTES.get(iso);
    const pledges = PLEDGES.get(iso);
    const finance = FINANCE.get(iso);
    const lobbying = LOBBYING.get(iso);
    const awards = AWARDS.get(iso);
    const assignments = ASSIGNMENTS.get(iso);
    const related = RELATED.get(iso);
    return {
      iso,
      sitting: meta?.counts.sitting ?? 0,
      members: meta?.counts.members ?? 0,
      seats: meta?.seats ?? null,
      incomplete: Boolean(meta?.incomplete),
      source: meta?.roster_source ?? "",
      chamber: meta?.chamber ?? "",
      committees: committees?.items.length ?? 0,
      committeesIncomplete: Boolean(committees?.incomplete),
      committeesSource: committees?.source_url ?? "",
      votes: votes?.items.length ?? 0,
      votesSource: votes?.source_url ?? "",
      pledges: pledges?.items.length ?? 0,
      pledgesIncomplete: Boolean(pledges?.incomplete),
      pledgesSource: pledges?.source_url ?? "",
      finance: finance?.items.length ?? 0,
      financeIncomplete: Boolean(finance?.incomplete),
      financeSource: finance?.source_url ?? "",
      lobbying: lobbying?.items.length ?? 0,
      lobbyingMembers: lobbying?.members?.length ?? 0,
      lobbyingIncomplete: Boolean(lobbying?.incomplete),
      lobbyingSource: lobbying?.source_url ?? "",
      contractors: awards?.contractors.length ?? 0,
      grants: awards?.grants?.length ?? 0,
      awardsIncomplete: Boolean(awards?.incomplete),
      awardsSource: awards?.source_url ?? "",
      assignments: assignments?.items.length ?? 0,
      assignmentsIncomplete: Boolean(assignments?.incomplete),
      assignmentsSource: assignments?.source_url ?? "",
      related: related?.items.filter((it) => it.lda).length ?? 0,
      relatedIncomplete: Boolean(related?.incomplete),
      relatedSource: related?.source_url ?? "",
    };
  });
}

export function harvestSittingCount(iso: string): number {
  return META.get(iso)?.counts.sitting ?? 0;
}

export function isRosterOnly(id: string): boolean {
  return (ROSTER_ONLY_ISOS as readonly string[]).includes(id);
}

export function hasSittingRoster(id: string): boolean {
  return (SITTING_ROSTER_ISOS as readonly string[]).includes(id);
}

function asciiSlug(s: string): string {
  return s
    .normalize("NFKD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

function shortHash(s: string): string {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(36);
}

function makeSlug(id: string, name: string, used: Set<string>): string {
  const fromId = asciiSlug(id);
  const fromName = asciiSlug(name);
  let base = fromId.length >= 2 ? fromId : fromName.length >= 2 ? fromName : `m-${shortHash(`${id}:${name}`)}`;
  let slug = base;
  let n = 2;
  while (used.has(slug)) slug = `${base}-${n++}`;
  used.add(slug);
  return slug;
}

function normName(s: string): string {
  return s
    .normalize("NFKD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .replace(/['’`]/g, "")
    .replace(/[,.]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function nameKeys(s: string): string[] {
  const n = normName(s);
  if (!n) return [];
  const keys = new Set<string>([n]);
  const comma = n.split(",");
  if (comma.length === 2) {
    keys.add(`${comma[1]!.trim()} ${comma[0]!.trim()}`);
    keys.add(`${comma[0]!.trim()} ${comma[1]!.trim()}`);
  }
  const parts = n.replace(/,/g, " ").split(" ").filter(Boolean);
  if (parts.length >= 2) {
    keys.add(`${parts[parts.length - 1]} ${parts.slice(0, -1).join(" ")}`);
    keys.add(`${parts[0]} ${parts[parts.length - 1]}`);
  }
  return [...keys];
}

function prettyAbbr(id: string, name: string): string {
  if (id === "unknown" || !id) return "—";
  const compact = id.replace(/-/g, " ").trim();
  if (compact.length <= 6) return compact.toUpperCase();
  const initials = compact
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
  if (initials.length >= 2 && initials.length <= 5) return initials;
  return (name || compact).slice(0, 8);
}

function guessFamily(id: string, name: string): Party["family"] {
  const s = `${id} ${name}`.toLowerCase();
  if (/(labour|labor|democrat|social|left|green|progressive|communist|worker)/.test(s)) return "left";
  if (/(conservative|republican|national|right|liberal-democrat is not)/.test(s)) return "right";
  if (/(liberal|centre|center|moderate)/.test(s)) return "center";
  if (/(republican|conservative|nationalist|likud|ldp|akp|afd|reform)/.test(s)) return "right";
  return "other";
}

function resolveParty(
  iso: string,
  partyId: string,
  caucus: string,
  kitParties: Party[],
): { token: string; abbr: string; party?: Party } {
  const alias = PARTY_ALIASES[iso]?.[partyId];
  const want = alias || partyId;
  const nWant = normName(want);
  const nCaucus = normName(caucus);
  const nId = normName(partyId);
  for (const p of kitParties) {
    if (p.token === want || p.id === want || p.token === partyId || p.id === partyId) {
      return { token: p.token, abbr: p.abbr.en || p.abbr.native, party: p };
    }
    const names = [p.name.en, p.name.native, p.abbr.en, p.abbr.native, ...p.aliases].map(normName);
    if (names.includes(nWant) || names.includes(nId) || (nCaucus && names.includes(nCaucus))) {
      return { token: p.token, abbr: p.abbr.en || p.abbr.native, party: p };
    }
  }
  const abbr = prettyAbbr(partyId, caucus);
  return { token: want || "unknown", abbr };
}

function termCountFromLabel(term: string): { label: string; count: number } {
  const t = (term || "").trim() || "sitting";
  const m = t.match(/(\d+)\s*(st|nd|rd|th)?\s*term/i);
  if (m) return { label: t, count: Number(m[1]) };
  return { label: t, count: 1 };
}

function harvestToMembers(iso: string, kitParties: Party[], used: Set<string>): RosterMember[] {
  const file = MEMBERS.get(iso);
  if (!file) return [];
  const defaultDistrict = iso === "il" ? "Nationwide" : "";
  return file.items.map((it) => {
    const party = resolveParty(iso, it.party_id, it.caucus, kitParties);
    const term = termCountFromLabel(it.term);
    const district = it.constituency_label || defaultDistrict || "—";
    return {
      slug: makeSlug(it.id, it.name, used),
      nameNative: it.name,
      nameEn: it.name,
      partyToken: party.token,
      partyAbbr: party.abbr,
      districtNative: district,
      districtEn: district,
      termLabel: term.label,
      termCount: term.count,
      former: !it.sitting,
    };
  });
}

function partiesFromHarvest(iso: string, existing: Party[]): Party[] {
  const file = PARTIES.get(iso);
  const out = [...existing];
  const seen = new Set(existing.flatMap((p) => [p.token, p.id]));
  for (const raw of file?.items ?? []) {
    const mapped = resolveParty(iso, raw.id, raw.name, existing);
    if (seen.has(mapped.token) || seen.has(raw.id)) continue;
    seen.add(mapped.token);
    const family = existing.find((p) => p.token === mapped.token)?.family ?? guessFamily(raw.id, raw.name);
    out.push({
      id: mapped.token,
      token: mapped.token,
      abbr: { native: mapped.abbr, en: mapped.abbr },
      name: { native: raw.name || raw.id, en: raw.name || raw.id },
      aliases: raw.id !== mapped.token ? [raw.id] : [],
      family,
    });
  }
  return out;
}

function overlayFeatured(harvest: RosterMember[], featured: RosterMember[]): RosterMember[] {
  if (!featured.length) return harvest;
  const byKey = new Map<string, RosterMember>();
  for (const m of harvest) {
    for (const k of nameKeys(m.nameEn)) byKey.set(`${k}::${normName(m.districtEn ?? m.districtNative)}`, m);
    for (const k of nameKeys(m.nameEn)) if (!byKey.has(k)) byKey.set(k, m);
    byKey.set(`slug:${m.slug}`, m);
  }
  const claimed = new Set<string>();
  const extra: RosterMember[] = [];
  for (const f of featured) {
    let hit: RosterMember | undefined;
    for (const k of nameKeys(f.nameEn)) {
      hit = byKey.get(`${k}::${normName(f.districtEn ?? f.districtNative)}`) ?? byKey.get(k);
      if (hit) break;
    }
    if (!hit) {
      for (const k of nameKeys(f.nameNative)) {
        hit = byKey.get(k);
        if (hit) break;
      }
    }
    if (hit && !claimed.has(hit.slug)) {
      claimed.add(hit.slug);
      Object.assign(hit, {
        slug: f.slug,
        nameNative: f.nameNative || hit.nameNative,
        nameEn: f.nameEn || hit.nameEn,
        partyToken: f.partyToken || hit.partyToken,
        partyAbbr: f.partyAbbr || hit.partyAbbr,
        districtNative: f.districtNative || hit.districtNative,
        districtEn: f.districtEn || hit.districtEn,
        termLabel: f.termLabel || hit.termLabel,
        termCount: f.termCount || hit.termCount,
        former: hit.former,
        firstYear: f.firstYear,
        note: f.note,
        keepRate: f.keepRate,
        yes: f.yes,
        no: f.no,
        absent: f.absent,
        partyLine: f.partyLine,
        committees: f.committees,
        committeeRole: f.committeeRole,
        tickets: f.tickets,
        pledges: f.pledges,
        flips: f.flips,
        ...(f.money ? { money: f.money } : {}),
        voteOverrides: f.voteOverrides,
      });
    } else {
      extra.push({ ...f, former: true });
    }
  }
  return [...harvest, ...extra];
}

function overlayCommittees(kit: CountryKit): Committee[] {
  const file = COMMITTEES.get(kit.id);
  if (!file?.items.length) return kit.committees;
  const byId = new Map(kit.committees.map((c) => [c.id, c]));
  const byName = new Map(kit.committees.map((c) => [normName(c.name.en), c]));
  const used = new Set<string>();
  const out: Committee[] = [];
  for (const raw of file.items) {
    const id = asciiSlug(raw.id || raw.name_en) || `c-${shortHash(raw.name_en)}`;
    used.add(id);
    const prev = byId.get(id) ?? byName.get(normName(raw.name_en));
    if (prev) used.add(prev.id);
    out.push({
      id,
      kind: raw.kind === "special" ? "special" : "standing",
      name: { native: raw.name_native || raw.name_en, en: raw.name_en },
      seats: raw.seats ?? prev?.seats ?? 0,
      blurb: prev?.blurb ?? { native: raw.name_native || raw.name_en, en: raw.name_en },
      chairSlug: prev?.chairSlug ?? "",
      chairParty: prev?.chairParty ?? "",
      regulatory: raw.regulatory ?? prev?.regulatory,
      issueIds: prev?.issueIds,
    });
  }
  for (const c of kit.committees) {
    if (!used.has(c.id) && !byName.has(normName(c.name.en))) out.push(c);
  }
  return out;
}

function overlayVotes(kit: CountryKit): VoteDef[] {
  const file = VOTES.get(kit.id);
  if (!file?.items.length) return kit.votes;
  const harvested: VoteDef[] = file.items.map((raw) => {
    const dateLabel = raw.date;
    return {
      id: raw.id,
      date: raw.date,
      dateLabel: { native: dateLabel, en: dateLabel },
      instrument: { native: raw.instrument, en: raw.instrument },
      title: { native: raw.title, en: raw.title },
      result: raw.result,
      yea: raw.yea,
      nay: raw.nay,
      notVoting: raw.not_voting,
      issueId: raw.issue_id,
      secret: false,
      reconstructed: raw.reconstructed,
      blurb: {
        native: `서기 집계 ${raw.yea}–${raw.nay}. 개인 표는 싣지 않음. ${raw.source_url}`,
        en: `Clerk totals ${raw.yea}–${raw.nay}. Member marks not loaded. ${raw.source_url}`,
      },
      whip: {},
      yesMeans: "for" as const,
    };
  });
  // Clerk harvest replaces reconstructed sample votes. Do not keep an invented whip beside a clerk total.
  return harvested;
}

function overlayPledges(kit: CountryKit, members: RosterMember[]): RosterMember[] {
  const file = PLEDGES.get(kit.id);
  if (!file?.items.length) return members;
  const byKey = new Map<string, RosterMember>();
  for (const m of members) {
    for (const k of nameKeys(m.nameEn)) if (!byKey.has(k)) byKey.set(k, m);
    for (const k of nameKeys(m.nameNative)) if (!byKey.has(k)) byKey.set(k, m);
    byKey.set(`slug:${m.slug}`, m);
  }
  const touched = new Set<RosterMember>();
  for (const raw of file.items) {
    const sentence = (raw.sentence || "").trim();
    const url = (raw.source_url || "").trim();
    if (!sentence || !/^https?:\/\//i.test(url)) continue;
    let hit: RosterMember | undefined;
    for (const k of nameKeys(raw.member_name)) {
      hit = byKey.get(k);
      if (hit) break;
    }
    if (!hit && raw.member_id) {
      const idSlug = asciiSlug(raw.member_id);
      hit = members.find((m) => m.slug === idSlug || m.slug.startsWith(idSlug));
    }
    if (!hit) continue;
    const existing = hit.pledges ?? [];
    if (existing.some((p) => p.sourceUrl === url && p.text.en === sentence)) continue;
    const pledge: Pledge = {
      issueId: raw.issue_id,
      year: raw.year,
      session: raw.session,
      kind: "personal",
      scoring: true,
      stance: raw.stance,
      text: { native: sentence, en: sentence },
      source: { native: raw.source_label, en: raw.source_label },
      sourceUrl: url,
    };
    if (!touched.has(hit)) {
      hit.pledges = [...existing];
      touched.add(hit);
    }
    hit.pledges!.push(pledge);
  }
  return members;
}

const FINANCE_CAT: Record<string, Copy> = {
  individuals: { native: "개인", en: "Individuals" },
  pac: { native: "PAC·기타 정치위원회", en: "Other political committees (PACs)" },
  party: { native: "정당 위원회", en: "Party committees" },
  transfers: { native: "인가 위원회 이전", en: "Transfers from authorized committees" },
  candidate: { native: "후보 본인", en: "Candidate" },
};

function overlayFinance(kit: CountryKit, members: RosterMember[]): RosterMember[] {
  const file = FINANCE.get(kit.id);
  if (!file?.items.length) return members;
  const byKey = new Map<string, RosterMember>();
  for (const m of members) {
    for (const k of nameKeys(m.nameEn)) if (!byKey.has(k)) byKey.set(k, m);
    for (const k of nameKeys(m.nameNative)) if (!byKey.has(k)) byKey.set(k, m);
  }
  for (const raw of file.items) {
    if (raw.intake == null || Number.isNaN(raw.intake)) continue;
    let hit: RosterMember | undefined;
    for (const k of nameKeys(raw.member_name)) {
      hit = byKey.get(k);
      if (hit) break;
    }
    if (!hit) continue;
    const year = raw.cycle || 0;
    const money: Money = {
      intake: raw.intake,
      spend: raw.spend || 0,
      reconstructed: false,
      years: [{ year, in: raw.intake, out: raw.spend || 0, cash: raw.cash ?? 0 }],
      intakeBreak: (raw.categories ?? []).map((c) => ({
        label: FINANCE_CAT[c.id] ?? { native: c.label, en: c.label },
        amount: c.amount,
      })),
      spendBreak: [],
      pipeline: [],
    };
    if (raw.cash != null) money.years[0]!.cash = raw.cash;
    if (raw.donors?.length) {
      money.namedDonors = raw.donors
        .filter((d) => d.name && d.amount)
        .map((d) => ({
          name: d.name,
          amount: d.amount,
          kind: (d.kind === "990" || d.kind === "connected" || d.kind === "committee" ? d.kind : "pac") as
            | "pac"
            | "committee"
            | "990"
            | "connected",
          connected: d.connected || undefined,
          org: d.org || undefined,
        }));
    }
    hit.money = money;
  }
  return members;
}

function overlayLobbying(kit: CountryKit, members: RosterMember[]): RosterMember[] {
  const file = LOBBYING.get(kit.id);
  if (!file?.members?.length) return members;
  const byKey = new Map<string, RosterMember>();
  for (const m of members) {
    for (const k of nameKeys(m.nameEn)) if (!byKey.has(k)) byKey.set(k, m);
    for (const k of nameKeys(m.nameNative)) if (!byKey.has(k)) byKey.set(k, m);
  }
  for (const raw of file.members) {
    let hit: RosterMember | undefined;
    for (const k of nameKeys(raw.member_name)) {
      hit = byKey.get(k);
      if (hit) break;
    }
    if (!hit) continue;
    const breaks = (raw.registrants ?? [])
      .filter((r) => r.name && r.amount > 0)
      .map((r) => ({ label: { native: r.name, en: r.name }, amount: r.amount }));
    if (!breaks.length) continue;
    const prev = hit.money;
    const money: Money = {
      intake: prev?.intake ?? 0,
      spend: prev?.spend ?? 0,
      reconstructed: prev?.reconstructed ?? false,
      years: prev?.years ?? [],
      intakeBreak: prev?.intakeBreak ?? [],
      spendBreak: prev?.spendBreak ?? [],
      pipeline: prev?.pipeline ?? [],
      lobbyingBreak: breaks,
      namedDonors: prev?.namedDonors,
    };
    if (prev?.assets != null) {
      money.assets = prev.assets;
      money.assetsYear = prev.assetsYear;
      money.assetsSourced = prev.assetsSourced;
    }
    hit.money = money;
  }
  return members;
}

function overlayAssignments(kit: CountryKit, members: RosterMember[]): RosterMember[] {
  const file = ASSIGNMENTS.get(kit.id);
  if (!file?.items.length) return members;
  const byKey = new Map<string, RosterMember>();
  for (const m of members) {
    for (const k of nameKeys(m.nameEn)) if (!byKey.has(k)) byKey.set(k, m);
    for (const k of nameKeys(m.nameNative)) if (!byKey.has(k)) byKey.set(k, m);
  }
  for (const raw of file.items) {
    let hit: RosterMember | undefined;
    for (const k of nameKeys(raw.member_name)) {
      hit = byKey.get(k);
      if (hit) break;
    }
    if (!hit && raw.first && raw.last) {
      hit = byKey.get(normName(`${raw.first} ${raw.last}`)) ?? byKey.get(normName(`${raw.last} ${raw.first}`));
    }
    if (!hit) continue;
    const ids: string[] = [];
    const role: Record<string, "chair" | "whip" | "member"> = {};
    for (const c of raw.committees ?? []) {
      if (!c.id) continue;
      if (!ids.includes(c.id)) ids.push(c.id);
      if (c.role === "chair") role[c.id] = "chair";
      else if (!role[c.id]) role[c.id] = "member";
    }
    if (!ids.length) continue;
    hit.committees = ids;
    hit.committeeRole = role;
  }
  return members;
}

function applyCommitteeSeating(committees: Committee[], members: RosterMember[]): Committee[] {
  const tally = new Map<string, { n: number; chairSlug: string; chairParty: string }>();
  for (const m of members) {
    if (m.former) continue;
    for (const id of m.committees ?? []) {
      const cur = tally.get(id) ?? { n: 0, chairSlug: "", chairParty: "" };
      cur.n += 1;
      if (m.committeeRole?.[id] === "chair") {
        cur.chairSlug = m.slug;
        cur.chairParty = m.partyToken;
      }
      tally.set(id, cur);
    }
  }
  if (!tally.size) return committees;
  return committees.map((c) => {
    const hit = tally.get(c.id);
    if (!hit) return c;
    return {
      ...c,
      seats: hit.n,
      chairSlug: hit.chairSlug || c.chairSlug,
      chairParty: hit.chairParty || c.chairParty,
    };
  });
}

function registerFromLobbying(file: HarvestLobbying): LobbyingRegister {
  return {
    sourceUrl: file.source_url,
    year: file.year,
    incomplete: file.incomplete,
    note: {
      native: file.note,
      en: file.note,
    },
    clients: file.items.map((c) => ({
      name: c.name,
      amount: c.amount,
      filings: c.filings,
      house: c.house,
      issues: c.issues,
      sourceUrl: c.source_url,
    })),
    issues: (file.issues ?? []).map((i) => ({
      code: i.code,
      name: { native: i.name, en: i.name },
      filings: i.filings,
    })),
  };
}

function registerFromAwards(file: HarvestAwards): AwardsRegister {
  const row = (c: HarvestAwards["contractors"][number]) => ({
    name: c.name,
    amount: c.amount,
    uei: c.uei || undefined,
    agency: c.agency,
    filings: c.filings,
    sourceUrl: c.source_url,
  });
  return {
    sourceUrl: file.source_url,
    fy: file.fy,
    incomplete: file.incomplete,
    note: { native: file.note, en: file.note },
    contractors: file.contractors.map(row),
    grants: (file.grants ?? []).map(row),
    infrastructure: (file.infrastructure ?? []).map((c) => ({
      ...row(c),
      theme: c.theme,
      description: c.description,
      government: c.government,
    })),
    retailCrime: (file.retail_crime ?? []).map((c) => ({
      ...row(c),
      theme: c.theme,
      description: c.description,
      government: c.government,
    })),
  };
}

function registerFromRelated(file: HarvestRelated): RelatedRegister {
  return {
    sourceUrl: file.source_url,
    year: file.year,
    incomplete: file.incomplete,
    note: { native: file.note, en: file.note },
    items: file.items.map((it) => ({
      awardName: it.award_name,
      awardAmount: it.award_amount,
      uei: it.uei || undefined,
      agency: it.agency,
      lda: it.lda
        ? {
            client: it.lda.client,
            amount: it.lda.amount,
            filings: it.lda.filings,
            registrants: it.lda.registrants,
            issues: it.lda.issues,
            sourceUrl: it.lda.source_url,
          }
        : undefined,
      form990: it.form990
        ? { ein: it.form990.ein, name: it.form990.name, sourceUrl: it.form990.source_url }
        : undefined,
      affiliated: it.affiliated ?? [],
      theme: it.theme,
      description: it.description,
    })),
  };
}

/** Overlay primary-source sitting names onto a kit. Never invents a name. Korea is skipped. */
export function overlayHarvest(kit: CountryKit): CountryKit {
  if (kit.id === KR_CANONICAL) return kit;
  if (!MEMBERS.has(kit.id) && !COMMITTEES.has(kit.id) && !VOTES.has(kit.id) && !PLEDGES.has(kit.id) && !FINANCE.has(kit.id) && !LOBBYING.has(kit.id) && !AWARDS.has(kit.id) && !ASSIGNMENTS.has(kit.id) && !RELATED.has(kit.id)) {
    return kit;
  }
  const parties = partiesFromHarvest(kit.id, kit.parties);
  const used = new Set<string>(kit.members.map((m) => m.slug));
  const harvested = harvestToMembers(kit.id, parties, used);
  const members = overlayAssignments(
    kit,
    overlayLobbying(
      kit,
      overlayFinance(
        kit,
        overlayPledges(kit, harvested.length ? overlayFeatured(harvested, kit.members) : kit.members),
      ),
    ),
  );
  let committees = overlayCommittees(kit);
  if (ASSIGNMENTS.has(kit.id)) committees = applyCommitteeSeating(committees, members);
  const votes = overlayVotes(kit);
  const meta = META.get(kit.id);
  const comm = COMMITTEES.get(kit.id);
  const voteFile = VOTES.get(kit.id);
  const pledgeFile = PLEDGES.get(kit.id);
  const financeFile = FINANCE.get(kit.id);
  const lobbyFile = LOBBYING.get(kit.id);
  const awardsFile = AWARDS.get(kit.id);
  const assignFile = ASSIGNMENTS.get(kit.id);
  const relatedFile = RELATED.get(kit.id);
  const note = meta?.note;
  let dek = kit.dek;
  if (note) {
    dek = {
      native: `${kit.dek.native} 재임 명부는 1차 출처 ${meta?.roster_source ?? ""} (${harvested.length || members.length}명). ${note}`,
      en: `${kit.dek.en} Sitting roster is the primary source ${meta?.roster_source ?? ""} (${harvested.length || members.length} names). ${note}`,
    };
  }
  if (comm?.items.length) {
    dek = {
      native: `${dek.native} 상임위 ${comm.items.length} — ${comm.source_url}. 위원장은 원부가 붙인 것만.`,
      en: `${dek.en} Standing committees ${comm.items.length} — ${comm.source_url}. Chairs only where a register named them.`,
    };
  }
  if (voteFile?.items.length) {
    dek = {
      native: `${dek.native} 본회의 집계 ${voteFile.items.length} — ${voteFile.source_url}. 개인 표를 지어내지 않습니다.`,
      en: `${dek.en} Floor totals ${voteFile.items.length} — ${voteFile.source_url}. We do not invent member marks.`,
    };
  }
  if (pledgeFile?.items.length) {
    dek = {
      native: `${dek.native} 개인 공약 https ${pledgeFile.items.length} — 원문만. 정당 강령은 채점하지 않습니다.`,
      en: `${dek.en} Personal https pledges ${pledgeFile.items.length} — copied sentences only. The party ticket is not scored.`,
    };
  }
  if (financeFile?.items.length) {
    dek = {
      native: `${dek.native} 선거자금 ${financeFile.items.length} — 항목 비중 + 원부가 붙인 PAC 이름. 집 주소는 안 실음.`,
      en: `${dek.en} Campaign totals ${financeFile.items.length} — category share plus PAC names the FEC already printed. No home addresses.`,
    };
  }
  if (lobbyFile?.items.length) {
    dek = {
      native: `${dek.native} LDA 고객 ${lobbyFile.items.length} — 신고 이름만. 의원에게 붙이지 않음.`,
      en: `${dek.en} LDA clients ${lobbyFile.items.length} — names as filed. Not attached to a member.`,
    };
  }
  if (awardsFile?.contractors.length) {
    dek = {
      native: `${dek.native} 수주 ${awardsFile.contractors.length} — 낙찰 실명만. SAM 전원은 구멍.`,
      en: `${dek.en} Awardees ${awardsFile.contractors.length} — awarded names only. SAM’s full list stays a hole.`,
    };
  }
  if (assignFile?.items.length) {
    dek = {
      native: `${dek.native} 배석 ${assignFile.items.length} — 서기가 붙인 것만. 곱하지 않습니다.`,
      en: `${dek.en} Seating ${assignFile.items.length} — Clerk assignments only. We do not multiply seat × cash.`,
    };
  }
  if (relatedFile?.items.some((it) => it.lda)) {
    const n = relatedFile.items.filter((it) => it.lda).length;
    dek = {
      native: `${dek.native} 수주자 LDA ${n} — 고객 이름 일치만. 990은 정확 일치만. 곱하지 않습니다.`,
      en: `${dek.en} Awardee LDA ${n} — client name match only. 990 only on exact name. Not a quid.`,
    };
  }
  let voteDisclaimer = kit.voteDisclaimer;
  if (voteFile?.items.length) {
    voteDisclaimer = {
      native: `본회의 집계는 서기 원부입니다. 개인 표는 싣지 않습니다. 당론을 지어내지 않습니다. ${voteFile.source_url}`,
      en: `Chamber totals are the clerk file. Member-level marks are not loaded. We do not invent a whip. ${voteFile.source_url}`,
    };
  }
  let committeeDisclaimer = kit.committeeDisclaimer;
  if (assignFile?.items.length) {
    committeeDisclaimer = {
      native: `배석은 서기 MemberData.xml입니다. 위원장은 서기가 Chair로 찍은 것만. 자리와 후원을 곱하지 않습니다. ${assignFile.source_url}`,
      en: `Seating is the Clerk MemberData.xml. Chair only where the Clerk printed Chair. We do not multiply seat × cash. ${assignFile.source_url}`,
    };
  }
  let moneyDisclaimer = kit.moneyDisclaimer;
  let moneyChannels = kit.moneyChannels;
  let occupationTotals = kit.occupationTotals;
  if (financeFile?.items.length) {
    moneyDisclaimer = {
      native: `선거자금은 원부입니다. 항목 비중과, FEC가 이미 붙인 PAC·연결 단체 이름을 올립니다. 개인 집 주소는 싣지 않습니다. ${financeFile.source_url}`,
      en: `Campaign totals are the filing. Category share, plus PAC and connected-org names the FEC already printed. We do not store a home address. ${financeFile.source_url}`,
    };
    moneyChannels = moneyChannelsFor(kit).map((ch) =>
      ch.id === "financial"
        ? {
            ...ch,
            status: "sourced" as const,
            note: {
              native: `원부 합계 ${financeFile.items.length}명. 개인·PAC·정당·이전. PAC 이름은 PAS2. 집 주소 없음. 못 맞춘 의원은 구멍.`,
              en: `Filing totals for ${financeFile.items.length} members. Individuals, PACs, party, transfers. PAC names from PAS2. No home addresses. Unmatched members stay a hole.`,
            },
            sourceUrl: financeFile.source_url,
          }
        : ch,
    );
    const sums = new Map<string, { label: Copy; amount: number }>();
    for (const m of members) {
      for (const row of m.money?.intakeBreak ?? []) {
        const cur = sums.get(row.label.en) ?? { label: row.label, amount: 0 };
        cur.amount += row.amount;
        sums.set(row.label.en, cur);
      }
    }
    occupationTotals = [...sums.values()].sort((a, b) => b.amount - a.amount);
  }
  let lobbyingRegister = kit.lobbyingRegister;
  if (lobbyFile?.items.length) {
    lobbyingRegister = registerFromLobbying(lobbyFile);
    const channels = moneyChannels ?? moneyChannelsFor(kit);
    moneyChannels = channels.map((ch) =>
      ch.id === "lobbying"
        ? {
            ...ch,
            status: "sourced" as const,
            note: {
              native: `LDA 분기 신고 고객 ${lobbyFile.items.length} (표본). 의원 연결은 LD-203 고유 이름만. 고객을 의원에게 붙이지 않습니다.`,
              en: `LDA quarterly clients ${lobbyFile.items.length} (sample). Member links only from unique LD-203 honorees. We do not attach a client to a Representative.`,
            },
            sourceUrl: lobbyFile.source_url,
          }
        : ch,
    );
  }
  let awardsRegister = kit.awardsRegister;
  if (awardsFile?.contractors.length || awardsFile?.grants?.length) {
    awardsRegister = registerFromAwards(awardsFile);
    const channels = moneyChannels ?? moneyChannelsFor(kit);
    moneyChannels = channels.map((ch) => {
      if (ch.id === "contractors" && awardsFile.contractors.length) {
        return {
          ...ch,
          status: "sourced" as const,
          note: {
            native: `낙찰 ${awardsFile.contractors.length}. UEI는 따로. SAM 미낙찰은 구멍. 의원에게 붙이지 않습니다.`,
            en: `Awarded ${awardsFile.contractors.length}. Separate UEIs stay separate. Unawarded SAM stays a hole. We do not attach a recipient to a member.`,
          },
          sourceUrl: awardsFile.source_url,
        };
      }
      if (ch.id === "public" && (awardsFile.grants?.length ?? 0) > 0) {
        return {
          ...ch,
          status: "sourced" as const,
          note: {
            native: `교부금 수령 ${awardsFile.grants!.length}. 선거자금과 합치지 않습니다. 의원에게 붙이지 않습니다.`,
            en: `Grant recipients ${awardsFile.grants!.length}. Not mashed into campaign cash. We do not attach a recipient to a member.`,
          },
          sourceUrl: awardsFile.source_url,
        };
      }
      return ch;
    });
  }
  let relatedRegister = kit.relatedRegister;
  let moneyMethods = kit.moneyMethods;
  if (relatedFile?.items.length) {
    relatedRegister = registerFromRelated(relatedFile);
    const ldaN = relatedFile.items.filter((it) => it.lda).length;
    const nineN = relatedFile.items.filter((it) => it.form990).length;
    const channels = moneyChannels ?? moneyChannelsFor(kit);
    moneyChannels = channels.map((ch) =>
      ch.id === "related"
        ? {
            ...ch,
            status: "sourced" as const,
            note: {
              native: `수주자 LDA ${ldaN}. 990 정확 일치 ${nineN}. 재단을 계약자에 붙이지 않습니다. 공생은 대가가 아닙니다.`,
              en: `Awardee LDA ${ldaN}. Exact-name 990 ${nineN}. We do not attach a foundation to the contractor. Co-occurrence is not a quid.`,
            },
            sourceUrl: relatedFile.source_url,
          }
        : ch,
    );
    moneyMethods = moneyMethodsFor(kit).map((m) =>
      m.id === "990-after-award"
        ? {
            ...m,
            status: "sourced" as const,
            note: {
              native: `USASpending 수주자 ${relatedFile.items.length}명에 대해 990 이름을 조회했습니다. 정확 일치만 올립니다. 재단·사우회는 다른 EIN입니다.`,
              en: `Looked up 990 names for ${relatedFile.items.length} awardees. Exact match only. A foundation or employee club is a different EIN.`,
            },
          }
        : m,
    );
  }
  return { ...kit, parties, members, committees, votes, dek, voteDisclaimer, committeeDisclaimer, moneyDisclaimer, moneyChannels, occupationTotals, lobbyingRegister, awardsRegister, relatedRegister, moneyMethods };
}
