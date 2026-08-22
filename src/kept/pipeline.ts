import { NAMED_SCORING, corpusSummary, kitFor } from "./kits";
import { harvestCensus, harvestSittingCount } from "./data/load-roster";
import { moneyChannelsFor, moneySourcesFor, regulatoryCommittees, seatedOnRegulatory } from "./influence";
import { SITTING_ROSTER_ISOS } from "./roster-ids";
import type { Copy, CountryKit, MoneyStatus } from "./types";

/** Scoring desks that get the later-phase money / vote overlay. */
export const PIPELINE_FOCUS = ["ar", "br", "ca", "mx", "us"] as const;
export type PipelineDeskId = (typeof PIPELINE_FOCUS)[number];

export const PIPELINE_AGENTS = [
  { id: "roster", name: { native: "명부", en: "Roster" }, note: { native: "재임 이름. 1차 출처만.", en: "Sitting names. Primary source only." } },
  { id: "parties", name: { native: "정당", en: "Parties" }, note: { native: "공개 등록부.", en: "Public registry." } },
  { id: "votes", name: { native: "표결", en: "Votes" }, note: { native: "본회의 집계. 지어내지 말 것.", en: "Chamber totals. Do not invent." } },
  { id: "pledges", name: { native: "공약", en: "Pledges" }, note: { native: "http(s) 있는 개인 공약만 채점.", en: "Personal pledges score only with http(s)." } },
  { id: "committees", name: { native: "위원회", en: "Committees" }, note: { native: "상임위. 빈 배석은 비움.", en: "Standing committees. Empty seats stay empty." } },
  { id: "financial", name: { native: "후원", en: "Financial" }, note: { native: "선거자금 원부. 실명 금지.", en: "Campaign filings. No invented donors." } },
  { id: "lobbying", name: { native: "로비", en: "Lobbying" }, note: { native: "로비 등록. 고객을 지어내지 않음.", en: "Lobby register. No invented clients." } },
  { id: "public", name: { native: "공공자금", en: "Public money" }, note: { native: "교부금·계약. 수주 실명만.", en: "Awards and contracts. Awarded names only." } },
  { id: "contractors", name: { native: "입찰·계약", en: "Bidders" }, note: { native: "수주자. SAM 전원은 구멍.", en: "Awardees. SAM’s full list stays a hole." } },
  { id: "related", name: { native: "990·이후", en: "After award" }, note: { native: "수주자 LDA. 990은 정확 일치만.", en: "LDA for awardees. 990 only on exact name." } },
  { id: "influence", name: { native: "영향력", en: "Influence" }, note: { native: "규제위 × 후원 기반. 곱하지 않음.", en: "Regulatory seat × fundraising base. Do not multiply." } },
] as const;

export type PipelineAgentId = (typeof PIPELINE_AGENTS)[number]["id"];
export type PhaseStatus = "done" | "partial" | "open";

export const PIPELINE_PHASES: {
  id: number;
  agents: PipelineAgentId[];
  status: PhaseStatus;
  name: Copy;
  gate: Copy;
}[] = [
  {
    id: 0,
    agents: ["roster"],
    status: "done",
    name: { native: "0 · 재임 명부", en: "0 · Sitting roster" },
    gate: {
      native: "28개 책상. 1차 출처 이름만. 표본 키트에 없는 이름은 재임으로 올리지 않습니다.",
      en: "28 desks. Primary-source names only. Featured names that are not in the harvest do not sit.",
    },
  },
  {
    id: 1,
    agents: ["parties"],
    status: "done",
    name: { native: "1 · 정당 등록부", en: "1 · Party registry" },
    gate: {
      native: "수확 정당 + 키트 별칭. 당적을 점수로 쓰지 않습니다.",
      en: "Harvest parties plus kit aliases. Party is profile, not the score.",
    },
  },
  {
    id: 2,
    agents: ["committees"],
    status: "partial",
    name: { native: "2 · 상임위원회", en: "2 · Standing committees" },
    gate: {
      native: "공개 목록에서 위원회 이름. 위원장·배석은 원부가 있을 때만. 못 가져온 책상은 구멍.",
      en: "Committee names from the public list. Chairs and seats only where a register prints them. Desks we could not fetch stay holes.",
    },
  },
  {
    id: 3,
    agents: ["votes"],
    status: "partial",
    name: { native: "3 · 본회의 표결", en: "3 · Floor votes" },
    gate: {
      native: "본회의 집계는 재구성할 수 있음. 개인 표는 서기·의사록이 있을 때만. 지어내지 않음.",
      en: "Chamber totals may be reconstructed. Member-level marks wait for a clerk or Hansard. Do not invent them.",
    },
  },
  {
    id: 4,
    agents: ["pledges"],
    status: "partial",
    name: { native: "4 · 개인 공약", en: "4 · Personal pledges" },
    gate: {
      native: "채점은 http(s) 출처가 있는 개인 문장만. 정당 강령은 보여 주고 채점하지 않습니다.",
      en: "Score only a personal sentence with an http(s) source. The party ticket is shown, never scored.",
    },
  },
  {
    id: 5,
    agents: ["financial"],
    status: "partial",
    name: { native: "5 · 선거자금", en: "5 · Campaign finance" },
    gate: {
      native: "FEC·선관위·INE·TSE 원부. 원부가 붙인 PAC·법인 이름은 올립니다. 집 주소는 안 실음.",
      en: "FEC, NEC, INE, TSE returns. PAC and corporation names print as filed. No home addresses.",
    },
  },
  {
    id: 6,
    agents: ["lobbying"],
    status: "partial",
    name: { native: "6 · 로비 등록", en: "6 · Lobbying registers" },
    gate: {
      native: "LDA·캐나다 로비관. 고객 명단은 신고를 싣기 전까지 구멍.",
      en: "LDA and the Commissioner of Lobbying. Client lists stay a hole until a filing is loaded.",
    },
  },
  {
    id: 7,
    agents: ["public", "contractors"],
    status: "partial",
    name: { native: "7 · 공공 교부금·계약", en: "7 · Public awards & contractors" },
    gate: {
      native: "미국은 USASpending 실시간 수주자. 다른 책상과 SAM 전원은 구멍.",
      en: "US: live USASpending awardees. Other desks and SAM’s full bidder list stay holes.",
    },
  },
  {
    id: 8,
    agents: ["influence"],
    status: "partial",
    name: { native: "8 · 규제위 × 후원 기반", en: "8 · Regulatory seat × fundraising base" },
    gate: {
      native: "두 시선을 나란히 올립니다. 곱해 점수 만들지 않습니다.",
      en: "Print both lenses. Do not multiply them into a score.",
    },
  },
  {
    id: 9,
    agents: ["related"],
    status: "partial",
    name: { native: "9 · 수주 다음 LDA·990", en: "9 · After the award" },
    gate: {
      native: "수주자 이름으로 LDA를 찾습니다. 990이 붙인 법인·관련 단체는 올립니다. 다른 EIN 재단을 붙이지 않습니다. 공생은 대가가 아닙니다. SAM은 구멍.",
      en: "LDA for awarded names. Corporations and related orgs the 990 already named print. Do not attach a different EIN. Co-occurrence is not a quid. SAM stays a hole.",
    },
  },
];

export interface MetricCell {
  agent: PipelineAgentId;
  status: MoneyStatus | "empty";
  count: number;
  note: Copy;
}

export interface DeskPipeline {
  id: string;
  sitting: number;
  votes: number;
  httpsPledges: number;
  committees: number;
  cells: MetricCell[];
}

function channelStatus(kit: CountryKit, id: string): MoneyStatus | "empty" {
  const ch = moneyChannelsFor(kit).find((c) => c.id === id);
  return ch?.status ?? "empty";
}

export function deskPipeline(id: string): DeskPipeline | null {
  const kit = kitFor(id);
  if (!kit) return null;
  const sum = corpusSummary(kit);
  const sitting = Math.max(sum.sitting, harvestSittingCount(id));
  const cells: MetricCell[] = [
    {
      agent: "roster",
      status: sitting > 0 ? "sourced" : "hole",
      count: sitting,
      note: { native: `${sitting} 재임`, en: `${sitting} sitting` },
    },
    {
      agent: "parties",
      status: sum.parties > 0 ? "sourced" : "hole",
      count: sum.parties,
      note: { native: `${sum.parties} 정당`, en: `${sum.parties} parties` },
    },
    {
      agent: "votes",
      status: sum.votes === 0 ? "hole" : sum.reconstructed === sum.votes ? "reconstructed" : "sourced",
      count: sum.votes,
      note: {
        native: sum.reconstructed ? `${sum.votes}표 · 재구성 ${sum.reconstructed}` : `${sum.votes}표`,
        en: sum.reconstructed ? `${sum.votes} votes · ${sum.reconstructed} reconstructed` : `${sum.votes} votes`,
      },
    },
    {
      agent: "pledges",
      status: sum.httpsPledges > 0 ? "sourced" : sum.personalPledges > 0 ? "reconstructed" : "hole",
      count: sum.httpsPledges,
      note: {
        native: `https ${sum.httpsPledges} / 개인 ${sum.personalPledges}`,
        en: `https ${sum.httpsPledges} / personal ${sum.personalPledges}`,
      },
    },
    {
      agent: "committees",
      status: sum.committees > 2 ? "sourced" : sum.committees > 0 ? "reconstructed" : "hole",
      count: sum.committees,
      note: {
        native: `${sum.committees}위 · 규제 ${regulatoryCommittees(kit).length}`,
        en: `${sum.committees} committees · ${regulatoryCommittees(kit).length} regulatory`,
      },
    },
    {
      agent: "financial",
      status: channelStatus(kit, "financial"),
      count: kit.members.filter((m) => m.money).length,
      note: { native: "원부 이름만 · 주소 없음", en: "filed names · no addresses" },
    },
    {
      agent: "lobbying",
      status: channelStatus(kit, "lobbying"),
      count: kit.lobbyingRegister?.clients.length ?? 0,
      note: {
        native: kit.lobbyingRegister ? `고객 ${kit.lobbyingRegister.clients.length} · 의원 연결 별도` : "고객 명단 미적재",
        en: kit.lobbyingRegister ? `${kit.lobbyingRegister.clients.length} clients · member links separate` : "client lists not loaded",
      },
    },
    {
      agent: "public",
      status: channelStatus(kit, "public"),
      count: kit.awardsRegister?.grants.length ?? 0,
      note: { native: "수주 실명만", en: "awarded names only" },
    },
    {
      agent: "contractors",
      status: channelStatus(kit, "contractors"),
      count: kit.awardsRegister?.contractors.length ?? 0,
      note: {
        native: kit.awardsRegister?.contractors.length ? `낙찰 ${kit.awardsRegister.contractors.length} · SAM 구멍` : id === "us" ? "USASpending 실시간" : "구멍",
        en: kit.awardsRegister?.contractors.length ? `${kit.awardsRegister.contractors.length} awarded · SAM hole` : id === "us" ? "live USASpending" : "hole",
      },
    },
    {
      agent: "related",
      status: channelStatus(kit, "related"),
      count: kit.relatedRegister?.items.filter((it) => it.lda).length ?? 0,
      note: { native: "공생 ≠ 대가", en: "co-occurrence ≠ quid" },
    },
    {
      agent: "influence",
      status: seatedOnRegulatory(kit) ? "sourced" : "hole",
      count: seatedOnRegulatory(kit),
      note: { native: "곱하지 않음", en: "not multiplied" },
    },
  ];
  return { id, sitting, votes: sum.votes, httpsPledges: sum.httpsPledges, committees: sum.committees, cells };
}

export function pipelineSnapshot() {
  return PIPELINE_FOCUS.map((id) => deskPipeline(id)).filter((d): d is DeskPipeline => Boolean(d));
}

export function pipelineFilled(d: DeskPipeline): number {
  return d.cells.filter((c) => c.status === "sourced" || c.status === "reconstructed").length;
}

export function rosterPhase() {
  const rows = harvestCensus();
  const sitting = rows.reduce((n, r) => n + r.sitting, 0);
  const incomplete = rows.filter((r) => r.incomplete).length;
  return {
    desks: rows.length,
    sitting,
    incomplete,
    claimed: SITTING_ROSTER_ISOS.length,
    rows,
  };
}

export function committeePhase() {
  const rows = harvestCensus().filter((r) => r.committees > 0);
  const committees = rows.reduce((n, r) => n + r.committees, 0);
  return {
    desks: rows.length,
    committees,
    incomplete: rows.filter((r) => r.committeesIncomplete).length,
    holes: SITTING_ROSTER_ISOS.length - rows.length,
    rows,
  };
}

export function votePhase() {
  const rows = harvestCensus().filter((r) => r.votes > 0);
  const votes = rows.reduce((n, r) => n + r.votes, 0);
  return {
    desks: rows.length,
    votes,
    holes: SITTING_ROSTER_ISOS.length - rows.length,
    rows,
  };
}

export function pledgePhase() {
  const rows = harvestCensus().filter((r) => r.pledges > 0);
  const pledges = rows.reduce((n, r) => n + r.pledges, 0);
  return {
    desks: rows.length,
    pledges,
    incomplete: rows.filter((r) => r.pledgesIncomplete).length,
    holes: SITTING_ROSTER_ISOS.length - rows.length,
    rows,
  };
}

export function financePhase() {
  const rows = harvestCensus().filter((r) => r.finance > 0);
  const members = rows.reduce((n, r) => n + r.finance, 0);
  return {
    desks: rows.length,
    members,
    incomplete: rows.filter((r) => r.financeIncomplete).length,
    holes: SITTING_ROSTER_ISOS.length - rows.length,
    rows,
  };
}

export function lobbyPhase() {
  const rows = harvestCensus().filter((r) => r.lobbying > 0);
  const clients = rows.reduce((n, r) => n + r.lobbying, 0);
  const members = rows.reduce((n, r) => n + r.lobbyingMembers, 0);
  return {
    desks: rows.length,
    clients,
    members,
    incomplete: rows.filter((r) => r.lobbyingIncomplete).length,
    holes: SITTING_ROSTER_ISOS.length - rows.length,
    rows,
  };
}

export function awardsPhase() {
  const rows = harvestCensus().filter((r) => r.contractors > 0 || r.grants > 0);
  const contractors = rows.reduce((n, r) => n + r.contractors, 0);
  const grants = rows.reduce((n, r) => n + r.grants, 0);
  return {
    desks: rows.length,
    contractors,
    grants,
    incomplete: rows.filter((r) => r.awardsIncomplete).length,
    holes: SITTING_ROSTER_ISOS.length - rows.length,
    rows,
  };
}

export function influencePhase() {
  const rows = harvestCensus().filter((r) => r.assignments > 0);
  const seated = rows.reduce((n, r) => n + r.assignments, 0);
  return {
    desks: rows.length,
    seated,
    incomplete: rows.filter((r) => r.assignmentsIncomplete).length,
    holes: SITTING_ROSTER_ISOS.length - rows.length,
    rows,
  };
}

export function relatedPhase() {
  const rows = harvestCensus().filter((r) => r.related > 0);
  const items = rows.reduce((n, r) => n + r.related, 0);
  return {
    desks: rows.length,
    items,
    incomplete: rows.filter((r) => r.relatedIncomplete).length,
    holes: SITTING_ROSTER_ISOS.length - rows.length,
    rows,
  };
}

export function phaseStatusLabel(s: PhaseStatus, loc: "native" | "en"): string {
  if (s === "done") return loc === "en" ? "done" : "완료";
  if (s === "partial") return loc === "en" ? "partial" : "일부";
  return loc === "en" ? "open" : "미착수";
}

export { NAMED_SCORING, PIPELINE_FOCUS as PIPELINE_DESKS };
