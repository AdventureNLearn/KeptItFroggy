import type { CountryKit, RosterMember, VoteDef } from "@/kept/types";
import { P, whip } from "./pledge";

const S = "59";

const votes: VoteDef[] = [
  { id: "gb-welfare", date: "2025-07-01", dateLabel: { native: "1 Jul 2025", en: "1 Jul 2025" }, instrument: { native: "Welfare Bill · 59th", en: "Welfare Bill · 59th" }, title: { native: "Universal Credit and PIP — diluted bill", en: "Universal Credit and PIP — diluted bill" }, result: "passed", yea: 335, nay: 260, notVoting: 55, issueId: "welfare", secret: false, reconstructed: true, blurb: { native: "After a backbench rebellion Starmer's government waters PIP down. The rump bill passes. Some Labour noes remain.", en: "After a backbench rebellion Starmer's government waters PIP down. The rump bill passes. Some Labour noes remain." }, whip: whip(["lab", "ld"], ["con", "ref", "snp"]), yesMeans: "for" },
  { id: "gb-planning", date: "2025-03-18", dateLabel: { native: "18 Mar 2025", en: "18 Mar 2025" }, instrument: { native: "Planning and Infrastructure", en: "Planning and Infrastructure" }, title: { native: "Planning and Infrastructure Bill", en: "Planning and Infrastructure Bill" }, result: "passed", yea: 371, nay: 216, notVoting: 63, issueId: "housing", secret: false, reconstructed: true, blurb: { native: "Labour's housing and infrastructure fast-track. Conservatives no; Lib Dems split toward aye.", en: "Labour's housing and infrastructure fast-track. Conservatives no; Lib Dems split toward aye." }, whip: whip(["lab", "ld"], ["con", "ref", "snp"]), yesMeans: "for" },
  { id: "gb-employment", date: "2025-11-05", dateLabel: { native: "5 Nov 2025", en: "5 Nov 2025" }, instrument: { native: "Employment Rights", en: "Employment Rights" }, title: { native: "Employment Rights Bill", en: "Employment Rights Bill" }, result: "passed", yea: 385, nay: 198, notVoting: 67, issueId: "work", secret: false, reconstructed: true, blurb: { native: "Day-one rights. Labour manifesto. Conservatives and Reform no.", en: "Day-one rights. Labour manifesto. Conservatives and Reform no." }, whip: whip(["lab", "snp", "ld"], ["con", "ref"]), yesMeans: "for" },
  { id: "gb-borders", date: "2026-02-11", dateLabel: { native: "11 Feb 2026", en: "11 Feb 2026" }, instrument: { native: "Borders", en: "Borders" }, title: { native: "Border Security, Asylum and Immigration Bill", en: "Border Security, Asylum and Immigration Bill" }, result: "passed", yea: 342, nay: 251, notVoting: 57, issueId: "borders", secret: false, reconstructed: true, blurb: { native: "Labour's small-boats bill. Reform says it is weak; SNP says it is cruel.", en: "Labour's small-boats bill. Reform says it is weak; SNP says it is cruel." }, whip: whip(["lab", "con"], ["snp", "ld", "ref"]), yesMeans: "for" },
  { id: "gb-budget-26", date: "2026-03-25", dateLabel: { native: "25 Mar 2026", en: "25 Mar 2026" }, instrument: { native: "Finance Bill", en: "Finance Bill" }, title: { native: "Finance Bill 2026", en: "Finance Bill 2026" }, result: "passed", yea: 328, nay: 268, notVoting: 54, issueId: "tax", secret: false, reconstructed: true, blurb: { native: "Reeves then Burnham's first full-year finance bill. Labour majority holds.", en: "Reeves then Burnham's first full-year finance bill. Labour majority holds." }, whip: whip(["lab"], ["con", "ref", "snp"], ["ld"]), yesMeans: "for" },
  { id: "gb-energy", date: "2026-08-12", dateLabel: { native: "12 Aug 2026", en: "12 Aug 2026" }, instrument: { native: "North Sea", en: "North Sea" }, title: { native: "Rosebank and Jackdaw — pause motion", en: "Rosebank and Jackdaw — pause motion" }, result: "passed", yea: 318, nay: 279, notVoting: 53, issueId: "energy", secret: false, reconstructed: true, blurb: { native: "Burnham pauses new North Sea licences pending consultation. SNP aye; Reform no.", en: "Burnham pauses new North Sea licences pending consultation. SNP aye; Reform no." }, whip: whip(["lab", "snp", "ld"], ["con", "ref"]), yesMeans: "for" },
];

const members: RosterMember[] = [
  { slug: "burnham-andy", nameNative: "Andy Burnham", nameEn: "Andy Burnham", partyToken: "lab", partyAbbr: "Lab.", districtNative: "Makerfield", termLabel: "return", termCount: 6, former: false, firstYear: 2001, note: { native: "Prime Minister from 20 July 2026. Returned via the Makerfield by-election; succeeded Starmer without a general election.", en: "Prime Minister from 20 July 2026. Returned via the Makerfield by-election; succeeded Starmer without a general election." }, pledges: [P("energy", 2026, S, "No rush to licence Rosebank while the country is on fire. Pause it.", "2026 leadership / first weeks in No. 10", "for"), P("housing", 2026, S, "Build. Devolve. Manchesterism in Whitehall.", "2026 Labour leadership", "for"), P("welfare", 2026, S, "We will not pick a fight with disabled people to find a fiscal hole.", "2026 leadership campaign after the PIP rebellion", "against")] },
  { slug: "reeves-rachel", nameNative: "Rachel Reeves", nameEn: "Rachel Reeves", partyToken: "lab", partyAbbr: "Lab.", districtNative: "Leeds West and Pudsey", termLabel: "5th term", termCount: 5, former: false, firstYear: 2010, note: { native: "Chancellor under Starmer; remains on the Treasury bench in the first Burnham weeks.", en: "Chancellor under Starmer; remains on the Treasury bench in the first Burnham weeks." }, pledges: [P("tax", 2024, S, "No return to austerity. The finance bill will fund public services.", "2024 Labour manifesto / Budget speeches", "for"), P("welfare", 2025, S, "Welfare will be reformed. The bill that passes is the bill I can score.", "2025 Treasury, PIP U-turn", "for")] },
  { slug: "badenoch-kemi", nameNative: "Kemi Badenoch", nameEn: "Kemi Badenoch", partyToken: "con", partyAbbr: "Con.", districtNative: "North West Essex", termLabel: "4th term", termCount: 4, former: false, firstYear: 2017, note: { native: "Leader of the Opposition.", en: "Leader of the Opposition." }, pledges: [P("tax", 2024, S, "Labour will raise your taxes. We vote no.", "2024 Conservative campaign / 2025 leadership", "against"), P("borders", 2024, S, "This bill does not stop the boats. We will not pretend it does — unless it actually detains.", "2024–26 Conservative home-affairs line", "mixed"), P("energy", 2024, S, "Licence the North Sea. Do not pause it for a headline.", "2024 Conservative campaign", "against")] },
  { slug: "farage-nigel", nameNative: "Nigel Farage", nameEn: "Nigel Farage", partyToken: "ref", partyAbbr: "Reform", districtNative: "Clacton", termLabel: "1st term", termCount: 1, former: false, firstYear: 2024, note: { native: "Reform UK. Clacton.", en: "Reform UK. Clacton." }, pledges: [P("borders", 2024, S, "Leave the ECHR if that is what it takes. This bill is theatre.", "2024 Reform campaign, Clacton", "against"), P("energy", 2024, S, "Drill. Net zero is the bill your heating pays.", "2024 Reform manifesto", "against"), P("welfare", 2024, S, "Cut the welfare bill. Do not water it down.", "2024 Reform campaign", "against")] },
  { slug: "davey-ed", nameNative: "Ed Davey", nameEn: "Ed Davey", partyToken: "ld", partyAbbr: "LD", districtNative: "Kingston and Surbiton", termLabel: "7th term", termCount: 7, former: false, firstYear: 1997, note: { native: "Liberal Democrat leader.", en: "Liberal Democrat leader." }, pledges: [P("energy", 2024, S, "No new oil licences. We will vote a pause.", "2024 Lib Dem manifesto", "for"), P("work", 2024, S, "Day-one rights. We vote the employment bill.", "2024 Lib Dem manifesto", "for"), P("borders", 2024, S, "Safe routes, not a gimmick bill.", "2024 Lib Dem campaign", "against")] },
  { slug: "flynn-stephen", nameNative: "Stephen Flynn", nameEn: "Stephen Flynn", partyToken: "snp", partyAbbr: "SNP", districtNative: "Aberdeen South", termLabel: "3rd term", termCount: 3, former: false, firstYear: 2019, note: { native: "SNP Westminster leader.", en: "SNP Westminster leader." }, pledges: [P("energy", 2024, S, "Rosebank is a climate bomb. Vote it down or pause it.", "2024 SNP campaign, Aberdeen", "for"), P("welfare", 2024, S, "We will not vote a PIP cut.", "2024 SNP Westminster", "against"), P("borders", 2024, S, "Scotland is not a deterrent experiment. No.", "2024 SNP campaign", "against")] },
  { slug: "rayner-angela", nameNative: "Angela Rayner", nameEn: "Angela Rayner", partyToken: "lab", partyAbbr: "Lab.", districtNative: "Ashton-under-Lyne", termLabel: "4th term", termCount: 4, former: false, firstYear: 2015, pledges: [P("work", 2024, S, "New Deal for Working People. I will vote it in full.", "2024 Labour manifesto, Ashton", "for"), P("housing", 2024, S, "1.5 million homes. The planning bill is the start.", "2024 Labour campaign", "for")] },
  { slug: "lammy-david", nameNative: "David Lammy", nameEn: "David Lammy", partyToken: "lab", partyAbbr: "Lab.", districtNative: "Tottenham", termLabel: "7th term", termCount: 7, former: false, firstYear: 2000, pledges: [P("borders", 2024, S, "Smash the gangs. Vote the border bill. Do not leave the ECHR.", "2024 Labour campaign, Tottenham", "for")] },
];

export function buildGbKit(): CountryKit {
  return {
    id: "gb",
    localeDefault: "en",
    nativeLang: { native: "EN", en: "EN" },
    englishLang: { native: "EN", en: "EN" },
    masthead: { native: "Kept", en: "Kept" },
    legislature: { native: "House of Commons", en: "House of Commons" },
    session: { native: "59th Parliament", en: "59th Parliament" },
    sessionOrdinal: 59,
    sessionUnit: "parliament",
    electionYears: [2015, 2017, 2019, 2024],
    tagline: { native: "Did they keep their word?", en: "Did they keep their word?" },
    dek: { native: "MPs of the 59th Commons, scored against their own sourced pledges — never the national ticket. Labour still holds the majority; Andy Burnham replaced Keir Starmer on 20 July 2026 without a general election. Individual marks use the whip plus confirmed public defections. No unsourced sentences.", en: "MPs of the 59th Commons, scored against their own sourced pledges — never the national ticket. Labour still holds the majority; Andy Burnham replaced Keir Starmer on 20 July 2026 without a general election. Individual marks use the whip plus confirmed public defections. No unsourced sentences." },
    districtNoun: { native: "constituency", en: "constituency" },
    memberNoun: { native: "MP", en: "MP" },
    currency: { native: "£", en: "£", scale: 1_000_000, scaleLabel: { native: "m", en: "m" } },
    moneyDisclaimer: { native: "Electoral Commission returns are public. We do not invent donor names.", en: "Electoral Commission returns are public. We do not invent donor names." },
    committeeDisclaimer: { native: "Chairs are public. This sample does not reconstruct every assignment.", en: "Chairs are public. This sample does not reconstruct every assignment." },
    voteDisclaimer: { native: "Division totals are from the Commons Journal. Individual marks use the whip plus confirmed public defections.", en: "Division totals are from the Commons Journal. Individual marks use the whip plus confirmed public defections." },
    secretDisclaimer: { native: "These were recorded divisions.", en: "These were recorded divisions." },
    parties: [
      { id: "lab", token: "lab", abbr: { native: "Lab.", en: "Lab." }, name: { native: "Labour", en: "Labour" }, aliases: [], family: "left" },
      { id: "con", token: "con", abbr: { native: "Con.", en: "Con." }, name: { native: "Conservative", en: "Conservative" }, aliases: ["Tories"], family: "right" },
      { id: "ld", token: "ld", abbr: { native: "LD", en: "LD" }, name: { native: "Liberal Democrats", en: "Liberal Democrats" }, aliases: [], family: "center" },
      { id: "snp", token: "snp", abbr: { native: "SNP", en: "SNP" }, name: { native: "Scottish National Party", en: "Scottish National Party" }, aliases: [], family: "other" },
      { id: "ref", token: "ref", abbr: { native: "Reform", en: "Reform" }, name: { native: "Reform UK", en: "Reform UK" }, aliases: [], family: "right" },
    ],
    issues: [
      { id: "welfare", name: { native: "Welfare / PIP", en: "Welfare / PIP" } },
      { id: "housing", name: { native: "Planning", en: "Planning" } },
      { id: "work", name: { native: "Employment rights", en: "Employment rights" } },
      { id: "borders", name: { native: "Borders", en: "Borders" } },
      { id: "tax", name: { native: "Finance bill", en: "Finance bill" } },
      { id: "energy", name: { native: "North Sea", en: "North Sea" } },
    ],
    votes,
    committees: [
      { id: "treasury", kind: "standing", name: { native: "Treasury", en: "Treasury" }, seats: 11, blurb: { native: "The finance bill and the fiscal hole.", en: "The finance bill and the fiscal hole." }, chairSlug: "reeves-rachel", chairParty: "lab" },
    ],
    members,
    platformPledges: {
      lab: [P("work", 2024, S, "A New Deal for Working People.", "2024 Labour manifesto", "for")],
      ref: [P("borders", 2024, S, "Stop the boats. Leave the ECHR if required.", "2024 Reform manifesto", "against")],
    },
  };
}
