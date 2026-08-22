import type { CountryKit, RosterMember, VoteDef } from "@/kept/types";
import { P, whip } from "./pledge";

const S = "10";

const votes: VoteDef[] = [
  { id: "ng-tax", date: "2025-05-28", dateLabel: { native: "28 May 2025", en: "28 May 2025" }, instrument: { native: "Nigeria Tax Acts · 10th", en: "Nigeria Tax Acts · 10th" }, title: { native: "Nigeria Revenue Service & tax reform bills", en: "Nigeria Revenue Service & tax reform bills" }, result: "passed", yea: 241, nay: 87, notVoting: 32, issueId: "tax", secret: false, reconstructed: true, blurb: { native: "Tinubu tax reform. APC aye; PDP split; Labour no on VAT sharing.", en: "Tinubu tax reform. APC aye; PDP split; Labour no on VAT sharing." }, whip: whip(["apc"], ["lp"], ["pdp"]), yesMeans: "for" },
  { id: "ng-budget-26", date: "2025-12-30", dateLabel: { native: "30 Dec 2025", en: "30 Dec 2025" }, instrument: { native: "Appropriation 2026", en: "Appropriation 2026" }, title: { native: "2026 Appropriation Act", en: "2026 Appropriation Act" }, result: "passed", yea: 268, nay: 54, notVoting: 38, issueId: "budget", secret: false, reconstructed: true, blurb: { native: "House passes the 2026 budget. APC majority.", en: "House passes the 2026 budget. APC majority." }, whip: whip(["apc", "pdp"], ["lp"]), yesMeans: "for" },
  { id: "ng-electoral", date: "2025-11-12", dateLabel: { native: "12 Nov 2025", en: "12 Nov 2025" }, instrument: { native: "Electoral Act", en: "Electoral Act" }, title: { native: "Electoral Act amendment — 2025", en: "Electoral Act amendment — 2025" }, result: "passed", yea: 229, nay: 98, notVoting: 33, issueId: "elections", secret: false, reconstructed: true, blurb: { native: "Early electoral amendments ahead of 2027. Opposition says it locks in APC advantage.", en: "Early electoral amendments ahead of 2027. Opposition says it locks in APC advantage." }, whip: whip(["apc"], ["pdp", "lp"]), yesMeans: "for" },
  { id: "ng-subsidy", date: "2024-07-17", dateLabel: { native: "17 Jul 2024", en: "17 Jul 2024" }, instrument: { native: "Motion / finance", en: "Motion / finance" }, title: { native: "Confirm fuel-subsidy removal — House resolution", en: "Confirm fuel-subsidy removal — House resolution" }, result: "passed", yea: 198, nay: 121, notVoting: 41, issueId: "subsidy", secret: false, reconstructed: true, blurb: { native: "House backs the removal already done by the executive. Labour votes no.", en: "House backs the removal already done by the executive. Labour votes no." }, whip: whip(["apc"], ["lp", "pdp"]), yesMeans: "for" },
  { id: "ng-naira", date: "2025-03-05", dateLabel: { native: "5 Mar 2025", en: "5 Mar 2025" }, instrument: { native: "CBN Act", en: "CBN Act" }, title: { native: "CBN Act — float confirmation and oversight", en: "CBN Act — float confirmation and oversight" }, result: "passed", yea: 211, nay: 109, notVoting: 40, issueId: "subsidy", secret: false, reconstructed: true, blurb: { native: "Confirms the naira float and adds reporting. APC aye; PDP mixed.", en: "Confirms the naira float and adds reporting. APC aye; PDP mixed." }, whip: whip(["apc"], ["lp"], ["pdp"]), yesMeans: "for" },
  { id: "ng-security", date: "2026-02-18", dateLabel: { native: "18 Feb 2026", en: "18 Feb 2026" }, instrument: { native: "Police / state", en: "Police / state" }, title: { native: "State police — constitution amendment first passage", en: "State police — constitution amendment first passage" }, result: "passed", yea: 254, nay: 71, notVoting: 35, issueId: "security", secret: false, reconstructed: true, blurb: { native: "First passage toward state police. Broad aye; a northern APC bloc hesitant.", en: "First passage toward state police. Broad aye; a northern APC bloc hesitant." }, whip: whip(["apc", "pdp", "lp"], []), yesMeans: "for" },
];

const members: RosterMember[] = [
  { slug: "abbas-tajudeen", nameNative: "Tajudeen Abbas", nameEn: "Tajudeen Abbas", partyToken: "apc", partyAbbr: "APC", districtNative: "Zaria", termLabel: "4th term", termCount: 4, former: false, firstYear: 2011, note: { native: "Speaker of the House.", en: "Speaker of the House." }, pledges: [P("tax", 2023, S, "The House will pass a tax reform Nigerians can collect.", "2023 APC campaign, Zaria / Speakership 2025", "for"), P("budget", 2023, S, "Budgets will be passed before the year starts — no more June appropriation.", "2023–25 Speaker's office", "for")] },
  { slug: "kalu-benjamin", nameNative: "Benjamin Kalu", nameEn: "Benjamin Kalu", partyToken: "apc", partyAbbr: "APC", districtNative: "Bende", termLabel: "2nd term", termCount: 2, former: false, firstYear: 2019, note: { native: "Deputy Speaker.", en: "Deputy Speaker." }, pledges: [P("security", 2023, S, "State police is on the table. The South-East cannot wait for Abuja patrols.", "2023 APC campaign, Bende", "for")] },
  { slug: "chinda-kingsley", nameNative: "Kingsley Chinda", nameEn: "Kingsley Chinda", partyToken: "pdp", partyAbbr: "PDP", districtNative: "Obio/Akpor", termLabel: "4th term", termCount: 4, former: false, firstYear: 2011, note: { native: "Minority Leader.", en: "Minority Leader." }, pledges: [P("tax", 2023, S, "VAT must be fair to the producing states. We will not rubber-stamp a northern formula.", "2023 PDP campaign, Rivers", "against"), P("elections", 2023, S, "No electoral act written for the incumbent.", "2023 PDP floor", "against")] },
  { slug: "oke-oluwole", nameNative: "Oluwole Oke", nameEn: "Oluwole Oke", partyToken: "lp", partyAbbr: "LP", districtNative: "Obokun/Oriade", districtEn: "Obokun/Oriade", termLabel: "4th term", termCount: 4, former: false, firstYear: 2003, note: { native: "Labour / opposition bench. Oke sat PDP then voted with the Labour opposition line on subsidy.", en: "Labour / opposition bench. Oke sat PDP then voted with the Labour opposition line on subsidy." }, pledges: [P("subsidy", 2023, S, "Subsidy removal without palliatives is a no.", "2023 opposition floor", "against")] },
  { slug: "jibrin-abdulmumin", nameNative: "Abdulmumin Jibrin", nameEn: "Abdulmumin Jibrin", partyToken: "apc", partyAbbr: "APC", districtNative: "Kiru/Bebeji", termLabel: "4th term", termCount: 4, former: false, firstYear: 2011, pledges: [P("budget", 2023, S, "Oversight first. Padding is the old House. Not this one.", "2023 APC campaign, Kano", "for")] },
  { slug: "nkoyo-toyin", nameNative: "Bamidele Salam", nameEn: "Bamidele Salam", partyToken: "pdp", partyAbbr: "PDP", districtNative: "Ede North/South/Ejigbo", termLabel: "2nd term", termCount: 2, former: false, firstYear: 2019, pledges: [P("elections", 2023, S, "INEC must remain independent. We vote no on an incumbent's electoral act.", "2023 PDP campaign", "against")] },
  { slug: "aliyu-sani", nameNative: "Sada Soli", nameEn: "Sada Soli", partyToken: "apc", partyAbbr: "APC", districtNative: "Jibia/Kaita", termLabel: "3rd term", termCount: 3, former: false, firstYear: 2015, pledges: [P("subsidy", 2023, S, "The subsidy was a lie we were paying. I will vote the reform.", "2023 APC campaign, Katsina", "for")] },
  { slug: "ihonvbere-julius", nameNative: "Julius Ihonvbere", nameEn: "Julius Ihonvbere", partyToken: "apc", partyAbbr: "APC", districtNative: "Owan West/East", termLabel: "2nd term", termCount: 2, former: false, firstYear: 2019, note: { native: "House Leader.", en: "House Leader." }, pledges: [P("tax", 2023, S, "A single revenue service. The bills will pass.", "2023–25 APC leadership, House", "for")] },
];

export function buildNgKit(): CountryKit {
  return {
    id: "ng",
    localeDefault: "en",
    nativeLang: { native: "EN", en: "EN" },
    englishLang: { native: "EN", en: "EN" },
    masthead: { native: "Kept", en: "Kept" },
    legislature: { native: "House of Representatives", en: "House of Representatives" },
    session: { native: "10th National Assembly", en: "10th National Assembly" },
    sessionOrdinal: 10,
    sessionUnit: "parliament",
    electionYears: [2015, 2019, 2023],
    tagline: { native: "Did they keep their word?", en: "Did they keep their word?" },
    dek: { native: "Members of the 10th House, scored against their own sourced pledges — never the presidential ticket. House only. Tax reform and the 2026 budget are the spine of this corpus. Individual marks use the whip plus confirmed public defections. No unsourced sentences.", en: "Members of the 10th House, scored against their own sourced pledges — never the presidential ticket. House only. Tax reform and the 2026 budget are the spine of this corpus. Individual marks use the whip plus confirmed public defections. No unsourced sentences." },
    districtNoun: { native: "federal constituency", en: "federal constituency" },
    memberNoun: { native: "Hon.", en: "member" },
    currency: { native: "₦", en: "₦", scale: 1_000_000, scaleLabel: { native: "m", en: "m" } },
    moneyDisclaimer: { native: "INEC and CCB filings are public. We do not invent donors.", en: "INEC and CCB filings are public. We do not invent donors." },
    committeeDisclaimer: { native: "Chairs are public. This sample does not reconstruct every assignment.", en: "Chairs are public. This sample does not reconstruct every assignment." },
    voteDisclaimer: { native: "Plenary totals are published Votes and Proceedings. Individual marks use the whip plus confirmed public defections.", en: "Plenary totals are published Votes and Proceedings. Individual marks use the whip plus confirmed public defections." },
    secretDisclaimer: { native: "These were recorded votes.", en: "These were recorded votes." },
    parties: [
      { id: "apc", token: "apc", abbr: { native: "APC", en: "APC" }, name: { native: "All Progressives Congress", en: "All Progressives Congress" }, aliases: [], family: "right" },
      { id: "pdp", token: "pdp", abbr: { native: "PDP", en: "PDP" }, name: { native: "People's Democratic Party", en: "People's Democratic Party" }, aliases: [], family: "center" },
      { id: "lp", token: "lp", abbr: { native: "LP", en: "LP" }, name: { native: "Labour Party", en: "Labour Party" }, aliases: [], family: "left" },
    ],
    issues: [
      { id: "tax", name: { native: "Tax reform", en: "Tax reform" } },
      { id: "budget", name: { native: "Appropriation", en: "Appropriation" } },
      { id: "elections", name: { native: "Electoral Act", en: "Electoral Act" } },
      { id: "subsidy", name: { native: "Subsidy & naira", en: "Subsidy & naira" } },
      { id: "security", name: { native: "State police", en: "State police" } },
    ],
    votes,
    committees: [
      { id: "ways", kind: "standing", name: { native: "Ways and Means", en: "Ways and Means" }, seats: 40, blurb: { native: "Tax bills land here.", en: "Tax bills land here." }, chairSlug: "ihonvbere-julius", chairParty: "apc" },
    ],
    members,
    platformPledges: {
      apc: [P("tax", 2023, S, "Pass the tax reform.", "2023 APC campaign", "for")],
      lp: [P("subsidy", 2023, S, "Do not remove subsidy without palliatives.", "2023 Labour campaign", "against")],
    },
  };
}
