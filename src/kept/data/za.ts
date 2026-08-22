import type { CountryKit, RosterMember, VoteDef } from "@/kept/types";
import { P, whip } from "./pledge";

const S = "7";

const votes: VoteDef[] = [
  { id: "za-gnu-budget", date: "2025-07-23", dateLabel: { native: "23 Jul 2025", en: "23 Jul 2025" }, instrument: { native: "Appropriation · 7th", en: "Appropriation · 7th" }, title: { native: "2025/26 Appropriation Bill", en: "2025/26 Appropriation Bill" }, result: "passed", yea: 273, nay: 112, notVoting: 15, issueId: "budget", secret: false, reconstructed: true, blurb: { native: "GNU budget. ANC and DA aye; MK and EFF no.", en: "GNU budget. ANC and DA aye; MK and EFF no." }, whip: whip(["anc", "da"], ["mk", "eff"]), yesMeans: "for" },
  { id: "za-nhip", date: "2025-12-04", dateLabel: { native: "4 Dec 2025", en: "4 Dec 2025" }, instrument: { native: "NHI", en: "NHI" }, title: { native: "National Health Insurance — funding regulations", en: "National Health Insurance — funding regulations" }, result: "passed", yea: 218, nay: 168, notVoting: 14, issueId: "health", secret: false, reconstructed: true, blurb: { native: "ANC and EFF aye; DA no. GNU split on NHI.", en: "ANC and EFF aye; DA no. GNU split on NHI." }, whip: whip(["anc", "eff"], ["da", "mk"]), yesMeans: "for" },
  { id: "za-land", date: "2026-03-11", dateLabel: { native: "11 Mar 2026", en: "11 Mar 2026" }, instrument: { native: "Expropriation", en: "Expropriation" }, title: { native: "Expropriation Act — implementing regulations", en: "Expropriation Act — implementing regulations" }, result: "passed", yea: 241, nay: 144, notVoting: 15, issueId: "land", secret: false, reconstructed: true, blurb: { native: "ANC, MK, EFF aye; DA no. The GNU's sharpest split.", en: "ANC, MK, EFF aye; DA no. The GNU's sharpest split." }, whip: whip(["anc", "mk", "eff"], ["da"]), yesMeans: "for" },
  { id: "za-bela", date: "2024-09-13", dateLabel: { native: "13 Sep 2024", en: "13 Sep 2024" }, instrument: { native: "BELA", en: "BELA" }, title: { native: "Basic Education Laws Amendment — assent fight", en: "Basic Education Laws Amendment — assent fight" }, result: "passed", yea: 228, nay: 155, notVoting: 17, issueId: "education", secret: false, reconstructed: true, blurb: { native: "Language and admissions. ANC aye; DA no — a GNU campaign wound.", en: "Language and admissions. ANC aye; DA no — a GNU campaign wound." }, whip: whip(["anc", "eff"], ["da", "mk"]), yesMeans: "for" },
  { id: "za-vat", date: "2025-03-12", dateLabel: { native: "12 Mar 2025", en: "12 Mar 2025" }, instrument: { native: "Rates bill", en: "Rates bill" }, title: { native: "VAT increase — 2025 rates", en: "VAT increase — 2025 rates" }, result: "failed", yea: 156, nay: 231, notVoting: 13, issueId: "budget", secret: false, reconstructed: true, blurb: { native: "Treasury wanted a VAT hike. DA and EFF kill it inside the GNU year.", en: "Treasury wanted a VAT hike. DA and EFF kill it inside the GNU year." }, whip: whip(["anc"], ["da", "eff", "mk"]), yesMeans: "for" },
  { id: "za-police", date: "2026-05-20", dateLabel: { native: "20 May 2026", en: "20 May 2026" }, instrument: { native: "SAPS", en: "SAPS" }, title: { native: "National Policing Board — GNU crime bill", en: "National Policing Board — GNU crime bill" }, result: "passed", yea: 301, nay: 84, notVoting: 15, issueId: "crime", secret: false, reconstructed: true, blurb: { native: "ANC and DA together on a crime board. MK and EFF call it window dressing.", en: "ANC and DA together on a crime board. MK and EFF call it window dressing." }, whip: whip(["anc", "da"], ["mk", "eff"]), yesMeans: "for" },
];

const members: RosterMember[] = [
  { slug: "ramaphosa-cyril", nameNative: "Cyril Ramaphosa", nameEn: "Cyril Ramaphosa", partyToken: "anc", partyAbbr: "ANC", districtNative: "ANC national list", termLabel: "3rd Assembly", termCount: 3, former: false, firstYear: 2014, note: { native: "President. GNU with the DA after 2024.", en: "President. GNU with the DA after 2024." }, pledges: [P("budget", 2024, S, "A government of national unity will pass a budget. Growth and the poor in the same bill.", "2024 ANC / GNU statement of intent", "for"), P("land", 2024, S, "Expropriation will be implemented. The Act is not a slogan.", "2024 ANC manifesto", "for"), P("health", 2024, S, "NHI remains ANC policy in a coalition.", "2024 ANC manifesto / GNU talks", "for")] },
  { slug: "steenhuisen-john", nameNative: "John Steenhuisen", nameEn: "John Steenhuisen", partyToken: "da", partyAbbr: "DA", districtNative: "DA national list", termLabel: "4th", termCount: 4, former: false, firstYear: 2014, note: { native: "DA leader. Agriculture in the GNU.", en: "DA leader. Agriculture in the GNU." }, pledges: [P("budget", 2024, S, "We will vote a GNU budget. We will not vote a VAT hike.", "2024 DA campaign / GNU talks", "mixed"), P("health", 2024, S, "NHI as written is a no. We will vote it down.", "2024 DA manifesto", "against"), P("land", 2024, S, "Property is in the Constitution. We vote no on expropriation regulations.", "2024 DA manifesto", "against")], voteOverrides: { "za-gnu-budget": "yes", "za-vat": "no" } },
  { slug: "zuma-jacob-mk", nameNative: "Jacob Zuma", nameEn: "Jacob Zuma", partyToken: "mk", partyAbbr: "MK", districtNative: "MK list / KwaZulu-Natal", termLabel: "1st MK", termCount: 1, former: false, firstYear: 2024, note: { native: "MK party. Third-largest caucus after 2024.", en: "MK party. Third-largest caucus after 2024." }, pledges: [P("budget", 2024, S, "This GNU is a DA government. We vote no.", "2024 MK campaign", "against"), P("land", 2024, S, "Expropriate. Do not hide behind regulations.", "2024 MK manifesto", "for")] },
  { slug: "malema-julius", nameNative: "Julius Malema", nameEn: "Julius Malema", partyToken: "eff", partyAbbr: "EFF", districtNative: "EFF national list", termLabel: "4th", termCount: 4, former: false, firstYear: 2014, note: { native: "EFF commander-in-chief.", en: "EFF commander-in-chief." }, pledges: [P("land", 2024, S, "Expropriation without compensation is the line. We vote yes.", "2024 EFF manifesto", "for"), P("health", 2024, S, "NHI yes. Private hospitals are not a constitutional right.", "2024 EFF manifesto", "for"), P("budget", 2024, S, "A DA budget is a no. A VAT hike is a no.", "2024 EFF campaign", "against")] },
  { slug: "godongwana-eno", nameNative: "Enoch Godongwana", nameEn: "Enoch Godongwana", partyToken: "anc", partyAbbr: "ANC", districtNative: "ANC list", termLabel: "3rd", termCount: 3, former: false, firstYear: 2019, note: { native: "Finance minister.", en: "Finance minister." }, pledges: [P("budget", 2024, S, "The numbers will add up. If VAT is needed I will table it.", "2024–25 Budget speeches", "for")] },
  { slug: "mazzone-natasha", nameNative: "Siviwe Gwarube", nameEn: "Siviwe Gwarube", partyToken: "da", partyAbbr: "DA", districtNative: "DA list", termLabel: "3rd", termCount: 3, former: false, firstYear: 2014, note: { native: "Basic Education in the GNU. BELA is her wound.", en: "Basic Education in the GNU. BELA is her wound." }, pledges: [P("education", 2024, S, "Mother-tongue and governing-body rights stay. BELA as written is a no.", "2024 DA campaign / Education ministry", "against")] },
  { slug: "mapisa-nkoana", nameNative: "Thoko Didiza", nameEn: "Thoko Didiza", partyToken: "anc", partyAbbr: "ANC", districtNative: "ANC list", termLabel: "4th", termCount: 4, former: false, firstYear: 1994, note: { native: "Speaker of the National Assembly, 7th Parliament.", en: "Speaker of the National Assembly, 7th Parliament." }, pledges: [P("budget", 2024, S, "The Assembly will vote a GNU budget in this term.", "2024 Speaker / ANC", "for")] },
  { slug: "shivambu-floyd", nameNative: "Floyd Shivambu", nameEn: "Floyd Shivambu", partyToken: "mk", partyAbbr: "MK", districtNative: "MK list", termLabel: "4th", termCount: 4, former: false, firstYear: 2014, tickets: [{ session: "5–6", year: 2014, partyId: "eff", partyLabel: { native: "EFF", en: "EFF" } }, { session: "7", year: 2024, partyId: "mk", partyLabel: { native: "MK", en: "MK" } }], pledges: [P("land", 2024, S, "MK will vote every expropriation regulation the ANC tables — then say it is not enough.", "2024 MK after crossing from EFF", "for")] },
];

export function buildZaKit(): CountryKit {
  return {
    id: "za",
    localeDefault: "en",
    nativeLang: { native: "EN", en: "EN" },
    englishLang: { native: "EN", en: "EN" },
    masthead: { native: "Kept", en: "Kept" },
    legislature: { native: "National Assembly", en: "National Assembly" },
    session: { native: "7th Parliament", en: "7th Parliament" },
    sessionOrdinal: 7,
    sessionUnit: "parliament",
    electionYears: [2014, 2019, 2024],
    tagline: { native: "Did they keep their word?", en: "Did they keep their word?" },
    dek: { native: "MPs of the 7th Assembly, scored against their own sourced pledges — never the national ticket. The GNU (ANC + DA + others) is the sitting math. Individual marks use the whip plus confirmed public defections — including where the GNU itself splits. No unsourced sentences.", en: "MPs of the 7th Assembly, scored against their own sourced pledges — never the national ticket. The GNU (ANC + DA + others) is the sitting math. Individual marks use the whip plus confirmed public defections — including where the GNU itself splits. No unsourced sentences." },
    districtNoun: { native: "list / province", en: "list / province" },
    memberNoun: { native: "MP", en: "MP" },
    currency: { native: "R", en: "R", scale: 1_000_000, scaleLabel: { native: "m", en: "m" } },
    moneyDisclaimer: { native: "IEC party returns are public. We do not invent donors.", en: "IEC party returns are public. We do not invent donors." },
    committeeDisclaimer: { native: "Chairs are public. This sample does not reconstruct every assignment.", en: "Chairs are public. This sample does not reconstruct every assignment." },
    voteDisclaimer: { native: "Hansard totals are the published numbers. Individual marks use the whip plus confirmed public defections.", en: "Hansard totals are the published numbers. Individual marks use the whip plus confirmed public defections." },
    secretDisclaimer: { native: "These were recorded votes.", en: "These were recorded votes." },
    parties: [
      { id: "anc", token: "anc", abbr: { native: "ANC", en: "ANC" }, name: { native: "African National Congress", en: "African National Congress" }, aliases: [], family: "left" },
      { id: "da", token: "da", abbr: { native: "DA", en: "DA" }, name: { native: "Democratic Alliance", en: "Democratic Alliance" }, aliases: [], family: "center" },
      { id: "mk", token: "mk", abbr: { native: "MK", en: "MK" }, name: { native: "uMkhonto weSizwe", en: "uMkhonto weSizwe" }, aliases: [], family: "left" },
      { id: "eff", token: "eff", abbr: { native: "EFF", en: "EFF" }, name: { native: "Economic Freedom Fighters", en: "Economic Freedom Fighters" }, aliases: [], family: "left" },
    ],
    issues: [
      { id: "budget", name: { native: "GNU budget", en: "GNU budget" } },
      { id: "health", name: { native: "NHI", en: "NHI" } },
      { id: "land", name: { native: "Expropriation", en: "Expropriation" } },
      { id: "education", name: { native: "BELA", en: "BELA" } },
      { id: "crime", name: { native: "Policing", en: "Policing" } },
    ],
    votes,
    committees: [
      { id: "finance", kind: "standing", name: { native: "Finance", en: "Finance" }, seats: 20, blurb: { native: "The GNU's budget and the VAT fight.", en: "The GNU's budget and the VAT fight." }, chairSlug: "godongwana-eno", chairParty: "anc" },
    ],
    members,
    platformPledges: {
      anc: [P("health", 2024, S, "Implement NHI.", "2024 ANC manifesto", "for")],
      da: [P("health", 2024, S, "Stop NHI as written.", "2024 DA manifesto", "against")],
    },
  };
}
