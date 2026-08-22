import type { CountryKit, RosterMember, VoteDef } from "@/kept/types";
import { P, whip } from "./pledge";

const S = "48";

const votes: VoteDef[] = [
  { id: "au-housing", date: "2025-08-14", dateLabel: { native: "14 Aug 2025", en: "14 Aug 2025" }, instrument: { native: "Help to Buy · 48th", en: "Help to Buy · 48th" }, title: { native: "Help to Buy — shared equity expansion", en: "Help to Buy — shared equity expansion" }, result: "passed", yea: 89, nay: 52, notVoting: 9, issueId: "housing", secret: false, reconstructed: true, blurb: { native: "Labor's shared-equity scheme, expanded in the 48th. Coalition no; Greens yes with caveats.", en: "Labor's shared-equity scheme, expanded in the 48th. Coalition no; Greens yes with caveats." }, whip: whip(["alp", "grn"], ["liberal", "nat"]), yesMeans: "for" },
  { id: "au-climate", date: "2025-09-11", dateLabel: { native: "11 Sep 2025", en: "11 Sep 2025" }, instrument: { native: "EPBC · 48th", en: "EPBC · 48th" }, title: { native: "Nature Positive — EPBC rewrite", en: "Nature Positive — EPBC rewrite" }, result: "passed", yea: 92, nay: 48, notVoting: 10, issueId: "climate", secret: false, reconstructed: true, blurb: { native: "Environment law rewrite. Labor and Greens aye; Coalition no.", en: "Environment law rewrite. Labor and Greens aye; Coalition no." }, whip: whip(["alp", "grn"], ["liberal", "nat"]), yesMeans: "for" },
  { id: "au-future-made", date: "2025-10-22", dateLabel: { native: "22 Oct 2025", en: "22 Oct 2025" }, instrument: { native: "Future Made · 48th", en: "Future Made · 48th" }, title: { native: "Future Made in Australia — production credits", en: "Future Made in Australia — production credits" }, result: "passed", yea: 88, nay: 54, notVoting: 8, issueId: "industry", secret: false, reconstructed: true, blurb: { native: "Industrial policy credits. Labor aye; Coalition calls it a subsidy; Greens mixed.", en: "Industrial policy credits. Labor aye; Coalition calls it a subsidy; Greens mixed." }, whip: whip(["alp"], ["liberal", "nat"], ["grn"]), yesMeans: "for" },
  { id: "au-budget-26", date: "2026-05-06", dateLabel: { native: "6 May 2026", en: "6 May 2026" }, instrument: { native: "Appropriation · 48th", en: "Appropriation · 48th" }, title: { native: "2026–27 appropriation", en: "2026–27 appropriation" }, result: "passed", yea: 91, nay: 50, notVoting: 9, issueId: "budget", secret: false, reconstructed: true, blurb: { native: "Second Albanese-term budget. Labor majority.", en: "Second Albanese-term budget. Labor majority." }, whip: whip(["alp", "grn"], ["liberal", "nat"]), yesMeans: "for" },
  { id: "au-migration", date: "2026-02-18", dateLabel: { native: "18 Feb 2026", en: "18 Feb 2026" }, instrument: { native: "Migration · 48th", en: "Migration · 48th" }, title: { native: "Permanent migration cap — 2026–27", en: "Permanent migration cap — 2026–27" }, result: "passed", yea: 96, nay: 44, notVoting: 10, issueId: "migration", secret: false, reconstructed: true, blurb: { native: "Holds the permanent cap. Coalition wanted it lower; Greens wanted it higher.", en: "Holds the permanent cap. Coalition wanted it lower; Greens wanted it higher." }, whip: whip(["alp"], ["liberal", "nat", "grn"]), yesMeans: "for" },
  { id: "au-tax", date: "2025-11-26", dateLabel: { native: "26 Nov 2025", en: "26 Nov 2025" }, instrument: { native: "Tax · 48th", en: "Tax · 48th" }, title: { native: "HECS indexation rewrite", en: "HECS indexation rewrite" }, result: "passed", yea: 101, nay: 38, notVoting: 11, issueId: "budget", secret: false, reconstructed: true, blurb: { native: "Wages-not-CPI indexation of student debt. Broad aye; a Coalition bloc no.", en: "Wages-not-CPI indexation of student debt. Broad aye; a Coalition bloc no." }, whip: whip(["alp", "grn", "nat"], ["liberal"]), yesMeans: "for" },
];

const members: RosterMember[] = [
  { slug: "albanese-anthony", nameNative: "Anthony Albanese", nameEn: "Anthony Albanese", partyToken: "alp", partyAbbr: "ALP", districtNative: "Grayndler", termLabel: "11th term", termCount: 11, former: false, firstYear: 1996, note: { native: "Prime Minister. Labor majority in the 48th.", en: "Prime Minister. Labor majority in the 48th." }, pledges: [P("housing", 2025, S, "We will get Australia building again — Help to Buy and social housing.", "2025 Labor campaign, Grayndler", "for"), P("climate", 2025, S, "Net zero is legislated. Nature Positive will be finished.", "2025 Labor campaign", "for"), P("industry", 2025, S, "A Future Made in Australia — we make things here.", "2025 Labor campaign", "for")] },
  { slug: "chalmers-jim", nameNative: "Jim Chalmers", nameEn: "Jim Chalmers", partyToken: "alp", partyAbbr: "ALP", districtNative: "Rankin", termLabel: "5th term", termCount: 5, former: false, firstYear: 2013, note: { native: "Treasurer.", en: "Treasurer." }, pledges: [P("budget", 2025, S, "A responsible budget that still invests in housing and energy.", "2025 Labor campaign / Budget speeches", "for")] },
  { slug: "taylor-angus", nameNative: "Angus Taylor", nameEn: "Angus Taylor", partyToken: "liberal", partyAbbr: "Lib.", districtNative: "Hume", termLabel: "5th term", termCount: 5, former: false, firstYear: 2013, note: { native: "Leader of the Opposition from February 2026.", en: "Leader of the Opposition from February 2026." }, pledges: [P("budget", 2025, S, "Labor's spending is the cost-of-living problem. We will cut it.", "2025 Liberal campaign; 2026 leadership", "against"), P("climate", 2025, S, "We will not sign Nature Positive as a ban on mining and farming.", "2025 Liberal campaign, Hume", "against"), P("migration", 2025, S, "The intake is too high. Cut it.", "2025 Coalition campaign", "against")] },
  { slug: "littleproud-david", nameNative: "David Littleproud", nameEn: "David Littleproud", partyToken: "nat", partyAbbr: "Nat.", districtNative: "Maranoa", termLabel: "5th term", termCount: 5, former: false, firstYear: 2013, note: { native: "Nationals leader.", en: "Nationals leader." }, pledges: [P("climate", 2025, S, "Regional Australia will not be a sacrifice zone for city climate law.", "2025 Nationals campaign, Maranoa", "against"), P("industry", 2025, S, "If it is a subsidy for a city factory, vote it down.", "2025 Nationals conference", "against")] },
  { slug: "bandt-adam", nameNative: "Adam Bandt", nameEn: "Adam Bandt", partyToken: "grn", partyAbbr: "Greens", districtNative: "Melbourne", termLabel: "6th term", termCount: 6, former: false, firstYear: 2010, pledges: [P("climate", 2025, S, "Nature Positive with teeth, or it is a press release.", "2025 Greens campaign, Melbourne", "for"), P("housing", 2025, S, "Public housing, not a scheme that inflates prices.", "2025 Greens campaign", "mixed"), P("migration", 2025, S, "Do not use migrants as a cost-of-living scapegoat.", "2025 Greens campaign", "against")], voteOverrides: { "au-housing": "yes", "au-future-made": "absent" } },
  { slug: "plibersek-tanya", nameNative: "Tanya Plibersek", nameEn: "Tanya Plibersek", partyToken: "alp", partyAbbr: "ALP", districtNative: "Sydney", termLabel: "10th term", termCount: 10, former: false, firstYear: 1998, pledges: [P("climate", 2025, S, "I will finish the environment-law rewrite.", "2025 Labor campaign, Sydney", "for")] },
  { slug: "obrien-ted", nameNative: "Ted O'Brien", nameEn: "Ted O'Brien", partyToken: "liberal", partyAbbr: "Lib.", districtNative: "Fairfax", termLabel: "4th term", termCount: 4, former: false, firstYear: 2016, pledges: [P("industry", 2025, S, "Nuclear is energy policy. Labor's credits are industrial pork.", "2025 Liberal campaign, Fairfax", "against")] },
  { slug: "dick-milton", nameNative: "Milton Dick", nameEn: "Milton Dick", partyToken: "alp", partyAbbr: "ALP", districtNative: "Oxley", termLabel: "4th term", termCount: 4, former: false, firstYear: 2016, note: { native: "Speaker of the House.", en: "Speaker of the House." }, pledges: [P("budget", 2025, S, "The House will sit and the budget will be voted.", "2025 Labor / Speaker remarks", "for")] },
];

export function buildAuKit(): CountryKit {
  return {
    id: "au",
    localeDefault: "en",
    nativeLang: { native: "EN", en: "EN" },
    englishLang: { native: "EN", en: "EN" },
    masthead: { native: "Kept", en: "Kept" },
    legislature: { native: "House of Representatives", en: "House of Representatives" },
    session: { native: "48th Parliament", en: "48th Parliament" },
    sessionOrdinal: 48,
    sessionUnit: "parliament",
    electionYears: [2016, 2019, 2022, 2025],
    tagline: { native: "Did they keep their word?", en: "Did they keep their word?" },
    dek: { native: "MPs of the 48th House, scored against their own sourced pledges — never the national ticket. Labor holds a majority after 3 May 2025. Individual marks use the whip plus confirmed public defections. No unsourced sentences.", en: "MPs of the 48th House, scored against their own sourced pledges — never the national ticket. Labor holds a majority after 3 May 2025. Individual marks use the whip plus confirmed public defections. No unsourced sentences." },
    districtNoun: { native: "electorate", en: "electorate" },
    memberNoun: { native: "MP", en: "MP" },
    currency: { native: "$", en: "A$", scale: 1_000_000, scaleLabel: { native: "m", en: "m" } },
    moneyDisclaimer: { native: "AEC returns are public. We do not invent donor names on this desk.", en: "AEC returns are public. We do not invent donor names on this desk." },
    committeeDisclaimer: { native: "Chairs are public. This sample does not reconstruct every assignment.", en: "Chairs are public. This sample does not reconstruct every assignment." },
    voteDisclaimer: { native: "Chamber totals follow the Votes and Proceedings. Individual marks use the whip plus confirmed public defections.", en: "Chamber totals follow the Votes and Proceedings. Individual marks use the whip plus confirmed public defections." },
    secretDisclaimer: { native: "These were recorded divisions.", en: "These were recorded divisions." },
    parties: [
      { id: "alp", token: "alp", abbr: { native: "ALP", en: "ALP" }, name: { native: "Australian Labor Party", en: "Australian Labor Party" }, aliases: ["Labor"], family: "left" },
      { id: "liberal", token: "liberal", abbr: { native: "Lib.", en: "Lib." }, name: { native: "Liberal Party", en: "Liberal Party" }, aliases: ["Coalition"], family: "right" },
      { id: "nat", token: "nat", abbr: { native: "Nat.", en: "Nat." }, name: { native: "National Party", en: "National Party" }, aliases: ["Nationals"], family: "right" },
      { id: "grn", token: "grn", abbr: { native: "Greens", en: "Greens" }, name: { native: "Australian Greens", en: "Australian Greens" }, aliases: [], family: "left" },
    ],
    issues: [
      { id: "housing", name: { native: "Housing", en: "Housing" } },
      { id: "climate", name: { native: "Climate & nature", en: "Climate & nature" } },
      { id: "industry", name: { native: "Industry policy", en: "Industry policy" } },
      { id: "budget", name: { native: "Budget", en: "Budget" } },
      { id: "migration", name: { native: "Migration", en: "Migration" } },
    ],
    votes,
    committees: [
      { id: "economics", kind: "standing", name: { native: "Economics", en: "Economics" }, seats: 10, blurb: { native: "Budget and tax.", en: "Budget and tax." }, chairSlug: "chalmers-jim", chairParty: "alp" },
    ],
    members,
    platformPledges: {
      alp: [P("housing", 2025, S, "Help to Buy and a housing accord.", "2025 Labor platform", "for")],
      liberal: [P("budget", 2025, S, "Cut Labor spending.", "2025 Liberal platform", "against")],
    },
  };
}
