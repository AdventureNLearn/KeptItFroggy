import { harvestCensus } from "./data/load-roster";
import { ROSTER_ONLY_ISOS } from "./roster-ids";

/** Next honest public desk after the sitting roster. Never a blog. */
export const PACK_NEXT: Record<
  string,
  { committees?: string; votes?: string; finance?: string; lobby?: string; awards?: string }
> = {
  us: {
    committees: "https://clerk.house.gov/",
    votes: "https://clerk.house.gov/",
    finance: "https://www.fec.gov/data/",
    lobby: "https://lda.senate.gov/system/public/",
    awards: "https://www.usaspending.gov/",
    // oversight gates — public only
  },
  ca: {
    committees: "https://www.ourcommons.ca/",
    votes: "https://www.ourcommons.ca/",
    finance: "https://www.elections.ca/",
    lobby: "https://lobbycanada.gc.ca/",
    awards: "https://open.canada.ca/",
  },
  gb: {
    committees: "https://committees.parliament.uk/",
    votes: "https://votes.parliament.uk/",
    finance: "https://www.electoralcommission.org.uk/",
  },
  kr: {
    committees: "https://www.assembly.go.kr/",
    votes: "https://www.assembly.go.kr/",
    finance: "https://www.nec.go.kr/",
  },
  mx: {
    committees: "https://www.diputados.gob.mx/",
    votes: "https://www.diputados.gob.mx/",
    finance: "https://www.ine.mx/",
  },
  br: {
    committees: "https://www.camara.leg.br/",
    votes: "https://www.camara.leg.br/",
    finance: "https://www.tse.jus.br/",
    awards: "https://www.portaltransparencia.gov.br/",
  },
  ar: {
    committees: "https://www.diputados.gov.ar/",
    votes: "https://www.diputados.gov.ar/",
  },
  au: {
    committees: "https://www.aph.gov.au/",
    votes: "https://www.aph.gov.au/",
    finance: "https://www.aec.gov.au/",
  },
  de: {
    committees: "https://www.bundestag.de/",
    votes: "https://www.bundestag.de/",
  },
  fr: {
    committees: "https://www.assemblee-nationale.fr/",
    votes: "https://www.assemblee-nationale.fr/",
  },
  es: {
    committees: "https://www.congreso.es/",
    votes: "https://www.congreso.es/",
  },
  jp: {
    committees: "https://www.shugiin.go.jp/",
    votes: "https://www.shugiin.go.jp/",
  },
  tw: {
    committees: "https://www.ly.gov.tw/",
    votes: "https://www.ly.gov.tw/",
  },
  il: {
    committees: "https://main.knesset.gov.il/",
    votes: "https://main.knesset.gov.il/",
  },
  in: { committees: "https://sansad.in/", votes: "https://sansad.in/" },
  nz: { votes: "https://www.parliament.nz/", finance: "https://elections.nz/" },
  ng: { votes: "https://www.nass.gov.ng/" },
  za: { votes: "https://www.parliament.gov.za/" },
  it: { votes: "https://www.camera.it/" },
  pl: { votes: "https://www.sejm.gov.pl/" },
  ua: { votes: "https://www.rada.gov.ua/" },
  id: { votes: "https://www.dpr.go.id/" },
  ph: { votes: "https://www.congress.gov.ph/" },
  tr: { votes: "https://www.tbmm.gov.tr/" },
  eg: { votes: "https://www.parliament.gov.eg/" },
  ke: { votes: "https://www.parliament.go.ke/" },
  gh: { votes: "https://www.parliament.gh/" },
  cn: { committees: "https://www.npc.gov.cn/" },
};

export const PACK_RULES = `GLOBAL PACK — how a volunteer fills a country kit
This is a global harvest. 28 desks. A hole is honest. Padding is vandalism.
1. Primary source only. http(s) URL on the file. retrieved as an ISO date.
2. Do not invent sitting names, whip marks, donor names, lobby clients, or awards.
3. Do not pad claimed seats. 338 of 343 stays 338.
4. Party is profile, never the score. Score a personal pledge with an http(s) URL only.
5. Chamber totals may be reconstructed and must be labelled. Member-level votes wait for a clerk or Hansard.
6. Filed names (PAC, corp, contractor, 990 org) print as filed. No home addresses.
7. Separate pipes: finance ≠ lobbying ≠ grants ≠ contracts ≠ 990. Do not mash into an influence score.
8. Co-occurrence is not a quid.
9. Files live as harvest/{iso}/{members|parties|committees|votes|pledges|finance|lobbying|awards|assignments|related}.json
10. Set incomplete:true if the crawl is partial. A partial file beats a fake complete one.
11. Next gate is the next public register, not a newspaper. Point volunteers at /pipeline.

Phase order: 0 roster → 1 parties → 2 committees (names; chairs only if printed) → 3 floor votes → 4 personal pledges with URL → 5 campaign finance → 6 lobby register → 7 awards/contractors → 8 regulatory seat × fundraising (do not multiply) → 9 LDA/990 after the award.`;

export function packBrief(): string {
  const rows = harvestCensus();
  const rosterOnly = new Set<string>(ROSTER_ONLY_ISOS as readonly string[]);
  const lines = [PACK_RULES, "", "LIVE HOLES (from harvest census, not a vibe):"];
  for (const r of rows) {
    const holes: string[] = [];
    if (!r.committees) holes.push("committees");
    if (!r.votes) holes.push("votes");
    if (!r.pledges) holes.push("pledges");
    if (!r.finance) holes.push("finance");
    if (!r.lobbying) holes.push("lobbying");
    if (!r.contractors && !r.grants) holes.push("awards");
    if (!r.assignments) holes.push("assignments");
    if (!r.related) holes.push("related");
    const next = PACK_NEXT[r.iso];
    const hint = next
      ? ` next=${[!r.committees && next.committees, !r.votes && next.votes, !r.finance && next.finance, !r.lobbying && next.lobby, !r.contractors && !r.grants && next.awards].filter(Boolean)[0] ?? "no public desk wired"}`
      : "";
    const kind = rosterOnly.has(r.iso) ? "roster-only" : "scoring";
    const filled = [
      r.committees && `comm ${r.committees}`,
      r.votes && `votes ${r.votes}`,
      r.pledges && `pledges ${r.pledges}`,
      r.finance && `finance ${r.finance}`,
      r.lobbying && `lobby ${r.lobbying}`,
      (r.contractors || r.grants) && `awards c${r.contractors}/g${r.grants}`,
      r.related && `related ${r.related}`,
    ].filter(Boolean);
    lines.push(
      `- ${r.iso.toUpperCase()} ${r.chamber} sitting ${r.sitting}${r.seats ? `/${r.seats}` : ""} ${kind} sourced=[${filled.join("; ") || "roster+parties only"}] holes=[${holes.join(",") || "none"}] roster=${r.source}${hint}`,
    );
  }
  return lines.join("\n");
}
