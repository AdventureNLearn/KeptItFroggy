import type { AtlasDesk, CountryKit } from "./types";
import { getDesk } from "./atlas";
import { extractSourceUrl } from "./kernel";
import { buildSkKit } from "./data/sk";
import { buildUsKit } from "./data/us";
import { buildCaKit } from "./data/ca";
import { buildArKit } from "./data/ar";
import { buildAuKit } from "./data/au";
import { buildBrKit } from "./data/br";
import { buildCnKit } from "./data/cn";
import { buildDeKit } from "./data/de";
import { buildFrKit } from "./data/fr";
import { buildGbKit } from "./data/gb";
import { buildIlKit } from "./data/il";
import { buildInKit } from "./data/in";
import { buildJpKit } from "./data/jp";
import { buildMxKit } from "./data/mx";
import { buildNgKit } from "./data/ng";
import { buildRuKit } from "./data/ru";
import { buildTrKit } from "./data/tr";
import { buildTwKit } from "./data/tw";
import { buildZaKit } from "./data/za";
import { IDENTITY } from "./data/identity";
import { buildRosterKit } from "./data/harvest-kit";
import { KR_CANONICAL, overlayHarvest } from "./data/load-roster";
import { ROSTER_ONLY_ISOS, isRosterOnly as rosterOnlyId } from "./roster-ids";

const scoringBuilders: Record<string, () => CountryKit> = {
  ar: buildArKit,
  au: buildAuKit,
  br: buildBrKit,
  ca: buildCaKit,
  cn: buildCnKit,
  de: buildDeKit,
  fr: buildFrKit,
  gb: buildGbKit,
  il: buildIlKit,
  in: buildInKit,
  jp: buildJpKit,
  kr: buildSkKit,
  mx: buildMxKit,
  ng: buildNgKit,
  ru: buildRuKit,
  tr: buildTrKit,
  tw: buildTwKit,
  us: buildUsKit,
  za: buildZaKit,
};

const rosterBuilders: Record<string, () => CountryKit> = Object.fromEntries(
  ROSTER_ONLY_ISOS.map((id) => [id, () => buildRosterKit(id)]),
);

const fullBuilders: Record<string, () => CountryKit> = { ...scoringBuilders, ...rosterBuilders };

const cache = new Map<string, CountryKit>();

export function kitFor(id: string): CountryKit | undefined {
  const desk = getDesk(id);
  if (!desk) return undefined;
  const key = desk.id;
  const hit = cache.get(key);
  if (hit) return hit;
  const build = fullBuilders[key];
  if (!build) return identityKit(desk);
  const raw = build();
  const kit = key === KR_CANONICAL ? raw : overlayHarvest(raw);
  cache.set(key, kit);
  return kit;
}

export function hasFullCorpus(id: string): boolean {
  const desk = getDesk(id);
  return Boolean(desk && scoringBuilders[desk.id]);
}

export function hasSittingRoster(id: string): boolean {
  const desk = getDesk(id);
  return Boolean(desk && fullBuilders[desk.id]);
}

/** Identity / atlas desk: legislature facts, no invented members or quotes. */
export function identityKit(desk: AtlasDesk): CountryKit {
  const cached = cache.get(desk.id);
  if (cached) return cached;
  const extra = IDENTITY[desk.id];
  const kit: CountryKit = {
    id: desk.id,
    localeDefault: "en",
    nativeLang: { native: desk.languages[0]?.toUpperCase() ?? "EN", en: "EN" },
    englishLang: { native: "EN", en: "EN" },
    masthead: { native: desk.name.native, en: "Kept" },
    legislature: desk.legislature,
    session: extra?.session ?? { native: "키트 없음", en: "Kit not loaded" },
    sessionOrdinal: 0,
    sessionUnit: "parliament",
    electionYears: extra?.electionYears ?? [],
    tagline: { native: "약속을 지켰습니까?", en: "Did they keep their word?" },
    dek: desk.notes ?? {
      native:
        "이 책상은 아직 나라 키트가 없습니다. 제도·블록·체크리스트만 올립니다. 의원 명부와 출처 있는 공약은 키트를 채운 뒤에만 채점합니다.",
      en: "This desk has no country kit yet. Structure, blocs, and the checklist only. Members and sourced pledges are scored only after the kit is filled.",
    },
    districtNoun: { native: "district", en: "district" },
    memberNoun: { native: "member", en: "member" },
    currency: { native: "", en: "", scale: 1, scaleLabel: { native: "", en: "" } },
    moneyDisclaimer: { native: "코퍼스 없음.", en: "No corpus." },
    committeeDisclaimer: { native: "코퍼스 없음.", en: "No corpus." },
    voteDisclaimer: {
      native: "코퍼스 없음. 표결을 지어내지 않습니다.",
      en: "No corpus. We do not invent votes.",
    },
    secretDisclaimer: { native: "", en: "" },
    parties: extra?.parties ?? [],
    issues: [],
    votes: [],
    committees: [],
    members: [],
    platformPledges: {},
  };
  cache.set(desk.id, kit);
  return kit;
}

export function corpusSummary(kit: CountryKit) {
  const sitting = kit.members.filter((m) => !m.former).length;
  const personal = kit.members.flatMap((m) => (m.pledges ?? []).filter((p) => p.kind === "personal"));
  const https = personal.filter((p) => Boolean(p.sourceUrl || extractSourceUrl(p.source.en) || extractSourceUrl(p.source.native)));
  return {
    members: kit.members.length,
    sitting,
    votes: kit.votes.length,
    issues: kit.issues.length,
    parties: kit.parties.length,
    committees: kit.committees.length,
    reconstructed: kit.votes.filter((v) => v.reconstructed).length,
    personalPledges: personal.length,
    httpsPledges: https.length,
    loaded: kit.members.length > 0 && kit.votes.length > 0,
  };
}

/** Homepage claims 19. Gold catalog named 13. The other six are sample desks. */
export const NAMED_SCORING = [
  "ar",
  "br",
  "ca",
  "mx",
  "us",
  "ng",
  "za",
  "cn",
  "in",
  "il",
  "jp",
  "kr",
  "tw",
] as const;

export function isNamedScoring(id: string): boolean {
  return (NAMED_SCORING as readonly string[]).includes(id);
}

export function isRosterOnly(id: string): boolean {
  return rosterOnlyId(id);
}
