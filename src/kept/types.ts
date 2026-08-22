export type Locale = "native" | "en";
export type KitStatus = "full" | "identity" | "atlas";
export type System =
  | "presidential"
  | "semi-presidential"
  | "parliamentary"
  | "constitutional-monarchy"
  | "absolute-monarchy"
  | "one-party"
  | "transitional"
  | "military";
export type Chambers = "unicameral" | "bicameral" | "none";
export type Electoral = "fptp" | "pr" | "mixed" | "appointed" | "other";
export type Pluralism = "competitive" | "dominant-party" | "one-party" | "none" | "transitional";
export type Region = "africa" | "americas" | "asia" | "europe" | "oceania";

export type VoteChoice = "yes" | "no" | "abstain" | "absent" | "unscored";
export type ScoreMark = "kept" | "broken" | "yes" | "no" | "absent" | "secret";
export type PledgeKind = "personal" | "platform";

export type Copy = { native: string; en: string };

export type CompareModule =
  | "pipes"
  | "names"
  | "influence"
  | "infrastructure"
  | "retail"
  | "oversight"
  | "structure"
  | "pluralism"
  | "blocs"
  | "alignment"
  | "corpus"
  | "issues";

export const STREAM_MODULES: { id: CompareModule; label: Copy }[] = [
  { id: "pipes", label: { native: "파이프", en: "Pipes" } },
  { id: "names", label: { native: "공유 이름", en: "Shared names" } },
  { id: "influence", label: { native: "규제 연결", en: "Regulatory ties" } },
  { id: "infrastructure", label: { native: "기반시설", en: "Infrastructure" } },
  { id: "retail", label: { native: "유통절도", en: "Retail crime" } },
  { id: "oversight", label: { native: "정보·FOIA", en: "Intel / FOIA" } },
];

export const GOVERNANCE_MODULES: { id: CompareModule; label: Copy }[] = [
  { id: "structure", label: { native: "제도", en: "Structure" } },
  { id: "pluralism", label: { native: "경쟁 구조", en: "Pluralism" } },
  { id: "blocs", label: { native: "블록", en: "Blocs" } },
  { id: "alignment", label: { native: "정렬·대립", en: "Aligned / opposed" } },
  { id: "corpus", label: { native: "채점 코퍼스", en: "Scoring corpus" } },
  { id: "issues", label: { native: "쟁점", en: "Issues" } },
];

export const COMPARE_MODULES: { id: CompareModule; label: Copy }[] = [...STREAM_MODULES, ...GOVERNANCE_MODULES];

export interface AtlasDesk {
  id: string;
  aliases: string[];
  iso3: string;
  name: Copy;
  legislature: Copy;
  chamberFocus: Copy;
  system: System;
  chambers: Chambers;
  seats: number | null;
  electoral: Electoral;
  pluralism: Pluralism;
  region: Region;
  languages: string[];
  blocs: string[];
  kit: KitStatus;
  unMember: boolean;
  notes?: Copy;
}

export interface Party {
  id: string;
  token: string;
  abbr: Copy;
  name: Copy;
  aliases: string[];
  family: "left" | "center" | "right" | "other";
}

export interface Issue {
  id: string;
  name: Copy;
}

export interface TermTicket {
  session: string;
  year: number;
  partyId: string;
  partyLabel: Copy;
}

export interface Pledge {
  issueId: string;
  session: string;
  year: number;
  kind: PledgeKind;
  text: Copy;
  source: Copy;
  /** http(s) URL required to score. Citation without a URL is shown, not scored. */
  sourceUrl?: string;
  scoring: boolean;
  stance: "for" | "against" | "mixed";
}

export interface Flip {
  issueId: string;
  fromYear: number;
  from: Copy;
  toYear: number;
  to: Copy;
}

export interface VoteDef {
  id: string;
  date: string;
  dateLabel: Copy;
  instrument: Copy;
  title: Copy;
  result: "passed" | "failed" | "no-quorum";
  yea: number;
  nay: number;
  notVoting: number;
  issueId: string;
  secret: boolean;
  reconstructed: boolean;
  blurb: Copy;
  whip: Record<string, VoteChoice | null>;
  yesMeans: "for" | "against";
}

export interface Committee {
  id: string;
  kind: "standing" | "special";
  name: Copy;
  seats: number;
  blurb: Copy;
  chairSlug: string;
  chairParty: string;
  /** Oversees agencies, licensed markets, or public money. */
  regulatory?: boolean;
  /** Issues this committee writes. */
  issueIds?: string[];
}

export interface RosterMember {
  slug: string;
  nameNative: string;
  nameEn: string;
  partyToken: string;
  partyAbbr: string;
  districtNative: string;
  districtEn?: string;
  termLabel: string;
  termCount: number;
  former: boolean;
  firstYear?: number;
  note?: Copy;
  keepRate?: number | null;
  yes?: number | null;
  no?: number | null;
  absent?: number | null;
  partyLine?: number | null;
  committees?: string[];
  committeeRole?: Record<string, "chair" | "whip" | "member">;
  tickets?: TermTicket[];
  pledges?: Pledge[];
  flips?: Flip[];
  money?: Money;
  voteOverrides?: Record<string, VoteChoice>;
}

export interface Money {
  intake: number;
  spend: number;
  assets?: number;
  assetsYear?: number;
  assetsDelta?: number;
  assetsSourced?: boolean;
  reconstructed?: boolean;
  years: { year: number; in: number; out: number; cash: number }[];
  /** Campaign / support-association mix. Categories plus named filers when a filing prints them. */
  intakeBreak: { label: Copy; amount: number }[];
  spendBreak: { label: Copy; amount: number }[];
  pipeline: { label: Copy; amount: number }[];
  /** LDA-style lobbying. Empty array is a hole — we do not invent clients. */
  lobbyingBreak?: { label: Copy; amount: number }[];
  /** Names a public filing already printed. No home addresses. */
  namedDonors?: NamedDonor[];
}

export interface NamedDonor {
  name: string;
  amount: number;
  kind: "pac" | "committee" | "990" | "connected";
  connected?: string;
  org?: string;
}

export type MoneyChannelId = "financial" | "lobbying" | "public" | "contractors" | "assets" | "related";
export type MoneyStatus = "sourced" | "reconstructed" | "hole" | "banned";

export interface MoneyChannel {
  id: MoneyChannelId;
  name: Copy;
  note: Copy;
  status: MoneyStatus;
  source?: Copy;
  sourceUrl?: string;
}

export interface MoneySource {
  id: string;
  name: Copy;
  url: string;
  covers: Copy;
  /** primary = a public filing desk. method = an investigator whose research we do not claim. */
  kind?: "primary" | "method";
}

export interface MoneyMethod {
  id: string;
  name: Copy;
  note: Copy;
  status: MoneyStatus;
  sourceUrl?: string;
  citedFrom?: Copy;
}

export interface EthicsCategory {
  id: string;
  name: Copy;
  note: Copy;
}

export interface LobbyingClient {
  name: string;
  amount: number;
  filings: number;
  house?: boolean;
  issues?: string[];
  sourceUrl?: string;
}

export interface LobbyingRegister {
  sourceUrl: string;
  year: number;
  incomplete: boolean;
  note: Copy;
  clients: LobbyingClient[];
  issues: { code: string; name: Copy; filings: number }[];
}

export interface AwardRow {
  name: string;
  amount: number;
  uei?: string;
  agency?: string;
  filings?: number;
  sourceUrl?: string;
  theme?: string;
  description?: string;
  government?: boolean;
}

export interface AwardsRegister {
  sourceUrl: string;
  fy: string;
  incomplete: boolean;
  note: Copy;
  contractors: AwardRow[];
  grants: AwardRow[];
  infrastructure?: AwardRow[];
  retailCrime?: AwardRow[];
}

export interface RelatedLda {
  client: string;
  amount: number;
  filings: number;
  registrants: { name: string; amount: number; filings?: number }[];
  issues: string[];
  sourceUrl?: string;
}

export interface RelatedOrg {
  awardName: string;
  awardAmount: number;
  uei?: string;
  agency?: string;
  lda?: RelatedLda;
  form990?: { ein: string; name: string; sourceUrl?: string };
  affiliated: string[];
  theme?: string;
  description?: string;
}

export interface RelatedRegister {
  sourceUrl: string;
  year: number;
  incomplete: boolean;
  note: Copy;
  items: RelatedOrg[];
}

export interface CountryKit {
  id: string;
  localeDefault: Locale;
  nativeLang: Copy;
  englishLang: Copy;
  masthead: Copy;
  legislature: Copy;
  session: Copy;
  sessionOrdinal: number;
  sessionUnit: "assembly" | "congress" | "parliament";
  electionYears: number[];
  tagline: Copy;
  dek: Copy;
  districtNoun: Copy;
  memberNoun: Copy;
  currency: { native: string; en: string; scale: number; scaleLabel: Copy };
  moneyDisclaimer: Copy;
  committeeDisclaimer: Copy;
  voteDisclaimer: Copy;
  secretDisclaimer: Copy;
  parties: Party[];
  issues: Issue[];
  votes: VoteDef[];
  committees: Committee[];
  members: RosterMember[];
  platformPledges: Record<string, Pledge[]>;
  occupationTotals?: { label: Copy; amount: number }[];
  moneyChannels?: MoneyChannel[];
  moneySources?: MoneySource[];
  moneyMethods?: MoneyMethod[];
  /** Public ethics categories only. No amounts, no confidential annex. */
  ethics?: { disclaimer: Copy; categories: EthicsCategory[] };
  /** LDA / lobby register. Client names only where a filing already names them. */
  lobbyingRegister?: LobbyingRegister;
  /** Awarded contractors and grant recipients. SAM eligible-but-unawarded stays a hole. */
  awardsRegister?: AwardsRegister;
  /** LDA for awarded names. 990 only on exact name match. Not a score. */
  relatedRegister?: RelatedRegister;
}

export interface ScoredVote {
  vote: VoteDef;
  choice: VoteChoice;
  mark: ScoreMark;
}

export interface MemberScore {
  kept: number;
  broken: number;
  rate: number | null;
  yes: number;
  no: number;
  absent: number;
  partyLine: number | null;
  scored: number;
  threshold: number;
  incomplete: boolean;
  httpsPledges: number;
}

export interface AlignmentCell {
  a: string;
  b: string;
  shared: string[];
  opposed: string[];
  systemMatch: boolean;
  pluralismMatch: boolean;
  electoralMatch: boolean;
}
