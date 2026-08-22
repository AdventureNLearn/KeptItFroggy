import type {
  CountryKit,
  MemberScore,
  Pledge,
  RosterMember,
  ScoreMark,
  ScoredVote,
  VoteChoice,
  VoteDef,
} from "./types";
import { termCountFromLabel } from "./format";
import {
  extractSourceUrl,
  isSourcedPledge,
  keptRate,
  mayShowRate,
  thresholdFor,
  type KernelPledge,
} from "./kernel";

export function partyOf(kit: CountryKit, token: string) {
  return kit.parties.find((p) => p.token === token || p.id === token);
}

export function asKernelPledge(p: Pledge | undefined): KernelPledge | null {
  if (!p) return null;
  const sentence = (p.text.en || p.text.native).trim();
  const sourceUrl = p.sourceUrl || extractSourceUrl(p.source.en) || extractSourceUrl(p.source.native);
  return { sentence, sourceUrl };
}

export function pledgeHasHttps(p: Pledge): boolean {
  return isSourcedPledge(asKernelPledge(p));
}

/** Personal pledges only. The party ticket is never a scoring input. */
export function memberPledges(kit: CountryKit, m: RosterMember): Pledge[] {
  return (m.pledges ?? []).filter((p) => p.kind === "personal");
}

/** Party platform copy for the profile. Not the test. */
export function ticketPledges(kit: CountryKit, m: RosterMember): Pledge[] {
  return kit.platformPledges[m.partyToken] ?? [];
}

export function scoringPledges(kit: CountryKit, m: RosterMember): Pledge[] {
  return memberPledges(kit, m).filter((p) => p.scoring && pledgeHasHttps(p));
}

export function latestPledge(
  kit: CountryKit,
  m: RosterMember,
  issueId: string,
): Pledge | undefined {
  const all = memberPledges(kit, m).filter((p) => p.issueId === issueId);
  if (!all.length) return undefined;
  return all.reduce((a, b) => (a.year >= b.year ? a : b));
}

export function latestSourcedPledge(
  kit: CountryKit,
  m: RosterMember,
  issueId: string,
): Pledge | undefined {
  const all = scoringPledges(kit, m).filter((p) => p.issueId === issueId);
  if (!all.length) return undefined;
  return all.reduce((a, b) => (a.year >= b.year ? a : b));
}

export function reconstructChoice(
  kit: CountryKit,
  m: RosterMember,
  vote: VoteDef,
): VoteChoice {
  if (m.voteOverrides?.[vote.id]) return m.voteOverrides[vote.id]!;
  if (vote.secret) {
    // Only score secret ballots when the member published a position.
    return "unscored";
  }
  const whip = vote.whip[m.partyToken];
  if (whip) return whip;
  // Clerk harvest with no member file: unscored, not absent. Do not invent marks.
  if (!vote.reconstructed) return "unscored";
  return "absent";
}

export function markFor(
  kit: CountryKit,
  m: RosterMember,
  vote: VoteDef,
  choice: VoteChoice,
): ScoreMark {
  if (vote.secret && choice === "unscored") return "secret";
  if (choice === "absent" || choice === "abstain") return "absent";
  if (choice === "unscored") return "secret";
  const pledge = latestSourcedPledge(kit, m, vote.issueId);
  if (!pledge) return choice === "yes" ? "yes" : "no";
  const keptYes = pledge.stance === "for" ? vote.yesMeans === "for" : vote.yesMeans === "against";
  const ayeKeeps = keptYes;
  if (choice === "yes") return ayeKeeps ? "kept" : "broken";
  if (choice === "no") return ayeKeeps ? "broken" : "kept";
  return "absent";
}

export function scoredVotes(kit: CountryKit, m: RosterMember): ScoredVote[] {
  return kit.votes.map((vote) => {
    const choice = reconstructChoice(kit, m, vote);
    return { vote, choice, mark: markFor(kit, m, vote, choice) };
  });
}

export function scoreMember(kit: CountryKit, m: RosterMember): MemberScore {
  const rows = scoredVotes(kit, m);
  const th = thresholdFor(kit.id);
  let kept = 0;
  let broken = 0;
  let yes = 0;
  let no = 0;
  let absent = 0;
  let lineHits = 0;
  let lineN = 0;
  for (const row of rows) {
    if (row.choice === "yes") yes += 1;
    else if (row.choice === "no") no += 1;
    else if (row.choice === "absent" || row.choice === "abstain") absent += 1;
    if (row.mark === "kept") kept += 1;
    if (row.mark === "broken") broken += 1;
    const whip = row.vote.whip[m.partyToken];
    if (whip && (whip === "yes" || whip === "no") && (row.choice === "yes" || row.choice === "no")) {
      lineN += 1;
      if (row.choice === whip) lineHits += 1;
    }
  }
  const scored = kept + broken;
  const rate = keptRate({ kept, broke: broken });
  const show = mayShowRate({ kept, broke: broken }, th);
  const partyLine = lineN >= th ? Math.round((lineHits / lineN) * 100) : null;
  return {
    kept,
    broken,
    rate: show && rate != null ? Math.round(rate * 100) : null,
    yes,
    no,
    absent,
    partyLine,
    scored,
    threshold: th,
    incomplete: scored < th,
    httpsPledges: scoringPledges(kit, m).length,
  };
}

export function displayRate(kit: CountryKit, m: RosterMember): MemberScore {
  // Kernel only. Scraped remix percentages are not a second rate.
  return scoreMember(kit, m);
}

export function detectFlips(m: RosterMember): NonNullable<RosterMember["flips"]> {
  if (m.flips?.length) return m.flips;
  const byIssue = new Map<string, Pledge[]>();
  for (const p of m.pledges ?? []) {
    if (p.kind !== "personal") continue;
    const list = byIssue.get(p.issueId) ?? [];
    list.push(p);
    byIssue.set(p.issueId, list);
  }
  const flips = [];
  for (const [issueId, list] of byIssue) {
    const sorted = [...list].sort((a, b) => a.year - b.year);
    const first = sorted[0];
    const last = sorted[sorted.length - 1];
    if (first && last && first.stance !== last.stance && first.year !== last.year) {
      flips.push({
        issueId,
        fromYear: first.year,
        from: first.text,
        toYear: last.year,
        to: last.text,
      });
    }
  }
  return flips;
}

export function hydrateTermCount(m: RosterMember): number {
  return m.termCount || termCountFromLabel(m.termLabel);
}

export function sittingMembers(kit: CountryKit): RosterMember[] {
  return kit.members.filter((m) => !m.former);
}

export function gapMembers(kit: CountryKit): RosterMember[] {
  const th = thresholdFor(kit.id);
  return sittingMembers(kit)
    .map((m) => ({ m, s: displayRate(kit, m) }))
    .filter((x) => x.s.rate != null && x.s.scored >= th)
    .sort((a, b) => (a.s.rate ?? 0) - (b.s.rate ?? 0))
    .slice(0, 8)
    .map((x) => x.m);
}

export function whipMembers(kit: CountryKit): RosterMember[] {
  return sittingMembers(kit)
    .map((m) => ({ m, s: displayRate(kit, m) }))
    .filter((x) => x.s.partyLine != null)
    .sort((a, b) => (b.s.partyLine ?? 0) - (a.s.partyLine ?? 0) || (b.s.rate ?? 0) - (a.s.rate ?? 0))
    .slice(0, 8)
    .map((x) => x.m);
}

export function findMember(kit: CountryKit, slug: string): RosterMember | undefined {
  return kit.members.find((m) => m.slug === slug);
}

export function membersOnCommittee(kit: CountryKit, committeeId: string): RosterMember[] {
  const c = kit.committees.find((x) => x.id === committeeId);
  const assigned = kit.members.filter((m) => !m.former && m.committees?.includes(committeeId));
  if (assigned.length) return assigned;
  if (!c) return [];
  // Chairs are public fact. Do not invent the rest of the seating graph.
  const chair = kit.members.find((m) => m.slug === c.chairSlug);
  return chair ? [chair] : [];
}

export function searchMembers(kit: CountryKit, q: string): RosterMember[] {
  const s = q.trim().toLowerCase();
  if (!s) return kit.members;
  return kit.members.filter((m) => {
    return (
      m.nameNative.toLowerCase().includes(s) ||
      m.nameEn.toLowerCase().includes(s) ||
      m.districtNative.toLowerCase().includes(s) ||
      (m.districtEn ?? "").toLowerCase().includes(s) ||
      m.partyAbbr.toLowerCase().includes(s) ||
      m.slug.includes(s)
    );
  });
}