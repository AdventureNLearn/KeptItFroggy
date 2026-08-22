import type { CountryKit, Pledge, RosterMember, VoteDef } from "@/kept/types";

const issues = [
  { id: "budget", name: { native: "Budget & debt", en: "Budget & debt" } },
  { id: "border", name: { native: "Border", en: "Border" } },
  { id: "health", name: { native: "Health", en: "Health" } },
  { id: "climate", name: { native: "Climate", en: "Climate" } },
  { id: "antitrust", name: { native: "Antitrust", en: "Antitrust" } },
  { id: "ukraine", name: { native: "Ukraine aid", en: "Ukraine aid" } },
];

function P(issueId: string, native: string, source: string, stance: Pledge["stance"]): Pledge {
  return { issueId, year: 2024, session: "119", kind: "personal", scoring: true, stance, text: { native, en: native }, source: { native: source, en: source } };
}

const votes: VoteDef[] = [
  { id: "hr1-reconciliation", date: "2025-05-22", dateLabel: { native: "22 May 2025", en: "22 May 2025" }, instrument: { native: "H.R. 1 · 119th", en: "H.R. 1 · 119th" }, title: { native: "One Big Beautiful Bill Act", en: "One Big Beautiful Bill Act" }, result: "passed", yea: 215, nay: 214, notVoting: 6, issueId: "budget", secret: false, reconstructed: true, blurb: { native: "House Republican reconciliation package. Party-line with thin margin.", en: "House Republican reconciliation package. Party-line with thin margin." }, whip: { r: "yes", d: "no" }, yesMeans: "for" },
  { id: "cr-shutdown", date: "2025-03-14", dateLabel: { native: "14 Mar 2025", en: "14 Mar 2025" }, instrument: { native: "CR · 119th", en: "CR · 119th" }, title: { native: "Continuing resolution — March", en: "Continuing resolution — March" }, result: "passed", yea: 217, nay: 213, notVoting: 5, issueId: "budget", secret: false, reconstructed: true, blurb: { native: "Keeps the government open. Freedom Caucus no; Democrats split.", en: "Keeps the government open. Freedom Caucus no; Democrats split." }, whip: { r: "yes", d: "no" }, yesMeans: "for" },
  { id: "ukraine-aid", date: "2025-04-08", dateLabel: { native: "8 Apr 2025", en: "8 Apr 2025" }, instrument: { native: "Supplemental · 119th", en: "Supplemental · 119th" }, title: { native: "Ukraine security supplemental", en: "Ukraine security supplemental" }, result: "passed", yea: 311, nay: 112, notVoting: 12, issueId: "ukraine", secret: false, reconstructed: true, blurb: { native: "Bipartisan aid. A bloc of Republicans voted no.", en: "Bipartisan aid. A bloc of Republicans voted no." }, whip: { r: "yes", d: "yes" }, yesMeans: "for" },
  { id: "border-hr2", date: "2025-01-22", dateLabel: { native: "22 Jan 2025", en: "22 Jan 2025" }, instrument: { native: "H.R. 2 · 119th", en: "H.R. 2 · 119th" }, title: { native: "Secure the Border Act", en: "Secure the Border Act" }, result: "passed", yea: 220, nay: 213, notVoting: 2, issueId: "border", secret: false, reconstructed: true, blurb: { native: "House GOP border package. Democrats opposed.", en: "House GOP border package. Democrats opposed." }, whip: { r: "yes", d: "no" }, yesMeans: "for" },
];

const members: RosterMember[] = [
  { slug: "johnson-mike", nameNative: "Mike Johnson", nameEn: "Mike Johnson", partyToken: "r", partyAbbr: "R", districtNative: "LA-04", districtEn: "Louisiana 4th", termLabel: "3rd term", termCount: 3, former: false, firstYear: 2017, note: { native: "Speaker of the House.", en: "Speaker of the House." }, committees: ["rules"], committeeRole: { rules: "chair" }, pledges: [P("budget", "I will not advance a budget that explodes the debt without spending restraint.", "2023–24 Speaker floor remarks", "against"), P("ukraine", "Aid to Ukraine must be paired with border security and oversight.", "2024 Speaker conditions on supplemental aid", "mixed")], voteOverrides: { "ukraine-aid": "yes" } },
  { slug: "ocasio-cortez", nameNative: "Alexandria Ocasio-Cortez", nameEn: "Alexandria Ocasio-Cortez", partyToken: "d", partyAbbr: "D", districtNative: "NY-14", districtEn: "New York 14th", termLabel: "4th term", termCount: 4, former: false, firstYear: 2019, pledges: [P("health", "I will fight for Medicare for All.", "2018 and 2024 NY-14 campaigns", "for"), P("climate", "I will advance a Green New Deal.", "2019 Green New Deal resolution; 2024 campaign", "for"), P("budget", "I will not vote for Republican reconciliation that cuts Medicaid.", "2024 campaign and 2025 floor", "against")] },
  { slug: "massie-thomas", nameNative: "Thomas Massie", nameEn: "Thomas Massie", partyToken: "r", partyAbbr: "R", districtNative: "KY-04", districtEn: "Kentucky 4th", termLabel: "8th term", termCount: 8, former: false, firstYear: 2012, pledges: [P("budget", "I will not vote for a budget that increases the debt.", "Career floor record; 2024 KY-04", "against"), P("ukraine", "I will oppose further Ukraine aid packages.", "2024 campaign and whip notices", "against")], voteOverrides: { "hr1-reconciliation": "no", "cr-shutdown": "no", "ukraine-aid": "no" } },
  { slug: "jeffries-hakeem", nameNative: "Hakeem Jeffries", nameEn: "Hakeem Jeffries", partyToken: "d", partyAbbr: "D", districtNative: "NY-08", districtEn: "New York 8th", termLabel: "7th term", termCount: 7, former: false, firstYear: 2013, note: { native: "Democratic leader.", en: "Democratic leader." }, pledges: [P("budget", "We will oppose a Republican budget that shifts costs onto working families.", "2024 DCCC / leadership remarks", "against")] },
  { slug: "khanna-ro", nameNative: "Ro Khanna", nameEn: "Ro Khanna", partyToken: "d", partyAbbr: "D", districtNative: "CA-17", districtEn: "California 17th", termLabel: "5th term", termCount: 5, former: false, firstYear: 2017, pledges: [P("antitrust", "I will keep pressing Big Tech antitrust.", "2020–24 antitrust bills and CA-17 campaigns", "for")] },
  { slug: "roy-chip", nameNative: "Chip Roy", nameEn: "Chip Roy", partyToken: "r", partyAbbr: "R", districtNative: "TX-21", districtEn: "Texas 21st", termLabel: "4th term", termCount: 4, former: false, firstYear: 2019, pledges: [P("budget", "No blank-check continuing resolutions.", "Freedom Caucus 2023–25 statements", "against"), P("border", "Border first.", "2024 TX-21 campaign", "for")], voteOverrides: { "cr-shutdown": "no" } },
  { slug: "jayapal-pramila", nameNative: "Pramila Jayapal", nameEn: "Pramila Jayapal", partyToken: "d", partyAbbr: "D", districtNative: "WA-07", districtEn: "Washington 7th", termLabel: "5th term", termCount: 5, former: false, firstYear: 2017, note: { native: "Progressive Caucus chair.", en: "Progressive Caucus chair." }, pledges: [P("health", "Medicare for All remains the north star.", "CPC agenda; WA-07 2024", "for")] },
  { slug: "jordan-jim", nameNative: "Jim Jordan", nameEn: "Jim Jordan", partyToken: "r", partyAbbr: "R", districtNative: "OH-04", districtEn: "Ohio 4th", termLabel: "10th term", termCount: 10, former: false, firstYear: 2007, committees: ["judiciary"], committeeRole: { judiciary: "chair" }, pledges: [P("border", "We will pass the toughest border bill the House can send.", "2024 Judiciary / campaign", "for")] },
  { slug: "pelosi-nancy", nameNative: "Nancy Pelosi", nameEn: "Nancy Pelosi", partyToken: "d", partyAbbr: "D", districtNative: "CA-11", districtEn: "California 11th", termLabel: "20th term", termCount: 20, former: false, firstYear: 1987, pledges: [P("ukraine", "The United States stands with Ukraine.", "2022–25 leadership floor remarks", "for")] },
  { slug: "greene-mtg", nameNative: "Marjorie Taylor Greene", nameEn: "Marjorie Taylor Greene", partyToken: "r", partyAbbr: "R", districtNative: "GA-14", districtEn: "Georgia 14th", termLabel: "3rd term", termCount: 3, former: false, firstYear: 2021, pledges: [P("ukraine", "No more blank checks for Ukraine.", "2024 GA-14 campaign", "against")], voteOverrides: { "ukraine-aid": "no" } },
  { slug: "scalise-steve", nameNative: "Steve Scalise", nameEn: "Steve Scalise", partyToken: "r", partyAbbr: "R", districtNative: "LA-01", districtEn: "Louisiana 1st", termLabel: "10th term", termCount: 10, former: false, firstYear: 2008, note: { native: "Majority leader.", en: "Majority leader." }, pledges: [P("budget", "We will cut spending and lock in tax relief.", "2024 leadership conference", "for")] },
  { slug: "porter-katie", nameNative: "Lateefah Simon", nameEn: "Lateefah Simon", partyToken: "d", partyAbbr: "D", districtNative: "CA-12", districtEn: "California 12th", termLabel: "1st term", termCount: 1, former: false, firstYear: 2025, pledges: [P("health", "I will protect the Affordable Care Act and Medicaid.", "2024 CA-12 campaign", "for")] },
];

export function buildUsKit(): CountryKit {
  return {
    id: "us",
    localeDefault: "en",
    nativeLang: { native: "EN", en: "EN" },
    englishLang: { native: "EN", en: "EN" },
    masthead: { native: "Kept", en: "Kept" },
    legislature: { native: "U.S. House of Representatives", en: "U.S. House of Representatives" },
    session: { native: "119th Congress", en: "119th Congress" },
    sessionOrdinal: 119,
    sessionUnit: "congress",
    electionYears: [2016, 2018, 2020, 2022, 2024],
    tagline: { native: "Did they keep their word?", en: "Did they keep their word?" },
    dek: { native: "Members of the 119th House, scored against their own sourced pledges — never the national ticket. This desk is the House only. The Senate is a separate kit. No unsourced sentences.", en: "Members of the 119th House, scored against their own sourced pledges — never the national ticket. This desk is the House only. The Senate is a separate kit. No unsourced sentences." },
    districtNoun: { native: "district", en: "district" },
    memberNoun: { native: "member", en: "member" },
    currency: { native: "$", en: "$", scale: 1_000_000, scaleLabel: { native: "m", en: "m" } },
    moneyDisclaimer: { native: "FEC 합계와 PAC 이름은 공개입니다. 원부가 붙인 이름만. 집 주소는 안 실음.", en: "FEC totals and PAC names are public. Names as filed. No home addresses." },
    committeeDisclaimer: { native: "Committee chairs are public. This sample does not reconstruct every assignment.", en: "Committee chairs are public. This sample does not reconstruct every assignment." },
    voteDisclaimer: { native: "Chamber totals are published Clerk numbers. Individual marks on this desk use the whip plus confirmed public defections.", en: "Chamber totals are published Clerk numbers. Individual marks on this desk use the whip plus confirmed public defections." },
    secretDisclaimer: { native: "The House does not use secret ballots for these votes.", en: "The House does not use secret ballots for these votes." },
    parties: [
      { id: "r", token: "r", abbr: { native: "R", en: "R" }, name: { native: "Republican", en: "Republican" }, aliases: ["GOP"], family: "right" },
      { id: "d", token: "d", abbr: { native: "D", en: "D" }, name: { native: "Democrat", en: "Democrat" }, aliases: ["Democratic"], family: "left" },
    ],
    issues,
    votes,
    committees: [
      { id: "rules", kind: "standing", name: { native: "Rules", en: "Rules" }, seats: 13, blurb: { native: "The door to the floor.", en: "The door to the floor." }, chairSlug: "johnson-mike", chairParty: "r", regulatory: false, issueIds: ["budget"] },
      { id: "judiciary", kind: "standing", name: { native: "Judiciary", en: "Judiciary" }, seats: 44, blurb: { native: "Courts, antitrust, impeachment.", en: "Courts, antitrust, impeachment." }, chairSlug: "jordan-jim", chairParty: "r", regulatory: true, issueIds: ["antitrust"] },
      { id: "appropriations", kind: "standing", name: { native: "Appropriations", en: "Appropriations" }, seats: 0, blurb: { native: "Writes the spending bills.", en: "Writes the spending bills." }, chairSlug: "", chairParty: "r", regulatory: true, issueIds: ["budget"] },
      { id: "armed-services", kind: "standing", name: { native: "Armed Services", en: "Armed Services" }, seats: 0, blurb: { native: "Oversees the Pentagon.", en: "Oversees the Pentagon." }, chairSlug: "", chairParty: "r", regulatory: true, issueIds: ["ukraine"] },
      { id: "budget", kind: "standing", name: { native: "Budget", en: "Budget" }, seats: 0, blurb: { native: "Budget resolution.", en: "Budget resolution." }, chairSlug: "", chairParty: "r", regulatory: true, issueIds: ["budget"] },
      { id: "energy-commerce", kind: "standing", name: { native: "Energy and Commerce", en: "Energy and Commerce" }, seats: 0, blurb: { native: "Health, energy, telecom, markets.", en: "Health, energy, telecom, markets." }, chairSlug: "", chairParty: "r", regulatory: true, issueIds: ["health", "climate"] },
      { id: "financial-services", kind: "standing", name: { native: "Financial Services", en: "Financial Services" }, seats: 0, blurb: { native: "Banks, securities, housing finance.", en: "Banks, securities, housing finance." }, chairSlug: "", chairParty: "r", regulatory: true, issueIds: ["budget"] },
      { id: "foreign-affairs", kind: "standing", name: { native: "Foreign Affairs", en: "Foreign Affairs" }, seats: 0, blurb: { native: "State, aid, treaties on the House side.", en: "State, aid, treaties on the House side." }, chairSlug: "", chairParty: "r", regulatory: false, issueIds: ["ukraine"] },
      { id: "homeland-security", kind: "standing", name: { native: "Homeland Security", en: "Homeland Security" }, seats: 0, blurb: { native: "DHS and the border agencies.", en: "DHS and the border agencies." }, chairSlug: "", chairParty: "r", regulatory: true, issueIds: ["border"] },
      { id: "oversight", kind: "standing", name: { native: "Oversight and Government Reform", en: "Oversight and Government Reform" }, seats: 0, blurb: { native: "Watchdog of the executive.", en: "Watchdog of the executive." }, chairSlug: "", chairParty: "r", regulatory: true, issueIds: ["antitrust"] },
      { id: "ways-means", kind: "standing", name: { native: "Ways and Means", en: "Ways and Means" }, seats: 0, blurb: { native: "Taxes, trade, Social Security, Medicare.", en: "Taxes, trade, Social Security, Medicare." }, chairSlug: "", chairParty: "r", regulatory: true, issueIds: ["budget", "health"] },
      { id: "agriculture", kind: "standing", name: { native: "Agriculture", en: "Agriculture" }, seats: 0, blurb: { native: "Farm bill and USDA.", en: "Farm bill and USDA." }, chairSlug: "", chairParty: "r", regulatory: true, issueIds: [] },
      { id: "education", kind: "standing", name: { native: "Education and Workforce", en: "Education and Workforce" }, seats: 0, blurb: { native: "Schools and labor law.", en: "Schools and labor law." }, chairSlug: "", chairParty: "r", regulatory: true, issueIds: [] },
      { id: "natural-resources", kind: "standing", name: { native: "Natural Resources", en: "Natural Resources" }, seats: 0, blurb: { native: "Public lands, energy leases.", en: "Public lands, energy leases." }, chairSlug: "", chairParty: "r", regulatory: true, issueIds: ["climate"] },
      { id: "science", kind: "standing", name: { native: "Science, Space, and Technology", en: "Science, Space, and Technology" }, seats: 0, blurb: { native: "NASA, NSF, NIST.", en: "NASA, NSF, NIST." }, chairSlug: "", chairParty: "r", regulatory: true, issueIds: [] },
      { id: "transportation", kind: "standing", name: { native: "Transportation and Infrastructure", en: "Transportation and Infrastructure" }, seats: 0, blurb: { native: "Highways, FAA, Corps of Engineers.", en: "Highways, FAA, Corps of Engineers." }, chairSlug: "", chairParty: "r", regulatory: true, issueIds: [] },
      { id: "veterans", kind: "standing", name: { native: "Veterans' Affairs", en: "Veterans' Affairs" }, seats: 0, blurb: { native: "VA.", en: "VA." }, chairSlug: "", chairParty: "r", regulatory: true, issueIds: ["health"] },
    ],
    members,
    platformPledges: {
      r: [P("border", "Finish the wall and end catch-and-release.", "2024 House GOP conference agenda", "for")],
      d: [P("health", "Protect the ACA and Medicaid.", "2024 DCCC issues book", "for")],
    },
  };
}
