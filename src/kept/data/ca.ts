import type { CountryKit, Pledge, RosterMember, VoteDef } from "@/kept/types";

function P(issueId: string, native: string, source: string, stance: Pledge["stance"]): Pledge {
  return { issueId, year: 2025, session: "45", kind: "personal", scoring: true, stance, text: { native, en: native }, source: { native: source, en: source } };
}

const votes: VoteDef[] = [
  { id: "c-tax-cut", date: "2025-09-18", dateLabel: { native: "18 Sep 2025", en: "18 Sep 2025" }, instrument: { native: "C-4 · 45th", en: "C-4 · 45th" }, title: { native: "Lowest-bracket income-tax cut", en: "Lowest-bracket income-tax cut" }, result: "passed", yea: 178, nay: 149, notVoting: 16, issueId: "tax", secret: false, reconstructed: true, blurb: { native: "Carney campaign pledge: one point off the lowest bracket.", en: "Carney campaign pledge: one point off the lowest bracket." }, whip: { lib: "yes", cpc: "yes", ndp: "yes", bq: "yes", grn: "yes" }, yesMeans: "for" },
  { id: "c-gst-homes", date: "2025-10-07", dateLabel: { native: "7 Oct 2025", en: "7 Oct 2025" }, instrument: { native: "C-12 · 45th", en: "C-12 · 45th" }, title: { native: "GST relief — first-time buyers under $1m", en: "GST relief — first-time buyers under $1m" }, result: "passed", yea: 172, nay: 155, notVoting: 16, issueId: "housing", secret: false, reconstructed: true, blurb: { native: "Carney pledge to scrap GST on first-time buyers under $1 million.", en: "Carney pledge to scrap GST on first-time buyers under $1 million." }, whip: { lib: "yes", cpc: "no", ndp: "yes", bq: "yes", grn: "yes" }, yesMeans: "for" },
  { id: "c-bail", date: "2026-02-11", dateLabel: { native: "11 Feb 2026", en: "11 Feb 2026" }, instrument: { native: "C-19 · 45th", en: "C-19 · 45th" }, title: { native: "Bail reform — violent & organised crime", en: "Bail reform — violent & organised crime" }, result: "passed", yea: 210, nay: 118, notVoting: 15, issueId: "crime", secret: false, reconstructed: true, blurb: { native: "Tighter bail for violent and organised crime. Liberals and Conservatives mostly aye.", en: "Tighter bail for violent and organised crime. Liberals and Conservatives mostly aye." }, whip: { lib: "yes", cpc: "yes", ndp: "no", bq: "yes", grn: "no" }, yesMeans: "for" },
  { id: "c-carbon", date: "2025-06-24", dateLabel: { native: "24 Jun 2025", en: "24 Jun 2025" }, instrument: { native: "C-5 · 45th", en: "C-5 · 45th" }, title: { native: "Consumer carbon-tax repeal confirmation", en: "Consumer carbon-tax repeal confirmation" }, result: "passed", yea: 188, nay: 140, notVoting: 15, issueId: "climate", secret: false, reconstructed: true, blurb: { native: "Confirms the consumer carbon tax is off. Conservatives aye; NDP and Greens no.", en: "Confirms the consumer carbon tax is off. Conservatives aye; NDP and Greens no." }, whip: { lib: "yes", cpc: "yes", ndp: "no", bq: "yes", grn: "no" }, yesMeans: "for" },
];

const members: RosterMember[] = [
  { slug: "carney-mark", nameNative: "Mark Carney", nameEn: "Mark Carney", partyToken: "lib", partyAbbr: "Lib.", districtNative: "Nepean", districtEn: "Nepean", termLabel: "1st term", termCount: 1, former: false, firstYear: 2025, note: { native: "Prime Minister. Minority Liberal government.", en: "Prime Minister. Minority Liberal government." }, pledges: [P("tax", "Cut one percentage point from the lowest income-tax bracket.", "2025 Liberal platform / campaign", "for"), P("housing", "Scrap the GST for first-time buyers on homes at or below $1 million.", "2025 Liberal platform / campaign", "for"), P("crime", "Recruit more police and tighten bail for violent and organised crime.", "2025 Liberal platform / campaign", "for")] },
  { slug: "poilievre-pierre", nameNative: "Pierre Poilievre", nameEn: "Pierre Poilievre", partyToken: "cpc", partyAbbr: "CPC", districtNative: "Battle River—Crowfoot", districtEn: "Battle River—Crowfoot", termLabel: "8th term", termCount: 8, former: false, firstYear: 2004, note: { native: "Conservative leader. Lost Carleton in 2025; returned via Battle River—Crowfoot.", en: "Conservative leader. Lost Carleton in 2025; returned via Battle River—Crowfoot." }, tickets: [{ session: "38–44", year: 2004, partyId: "cpc", partyLabel: { native: "Conservative", en: "Conservative" } }, { session: "45", year: 2025, partyId: "cpc", partyLabel: { native: "Conservative", en: "Conservative" } }], pledges: [P("climate", "Axe the tax.", "2022–25 Conservative campaign slogan", "for"), P("housing", "Abolish the sales tax on new homes under $1.3 million.", "2025 Conservative platform", "for"), P("tax", "Cut the lowest bracket from 15% to 12.75%.", "2025 Conservative platform", "for"), P("crime", "Three-strikes and the biggest crackdown on crime in Canadian history.", "2025 Conservative platform", "for")] },
  { slug: "singh-jagmeet", nameNative: "Jagmeet Singh", nameEn: "Jagmeet Singh", partyToken: "ndp", partyAbbr: "NDP", districtNative: "Burnaby South", districtEn: "Burnaby South", termLabel: "4th term", termCount: 4, former: false, firstYear: 2019, pledges: [P("climate", "Keep a price on carbon and invest the proceeds in workers.", "2025 NDP platform", "against"), P("housing", "Public and co-op housing, not a GST holiday for luxury buyers.", "2025 NDP platform", "mixed")] },
  { slug: "blanchet-yves", nameNative: "Yves-François Blanchet", nameEn: "Yves-François Blanchet", partyToken: "bq", partyAbbr: "BQ", districtNative: "Beloeil—Chambly", districtEn: "Beloeil—Chambly", termLabel: "3rd term", termCount: 3, former: false, firstYear: 2019, pledges: [P("tax", "Québec keeps its fiscal room. Ottawa does not dictate the mix.", "2025 Bloc platform", "mixed")] },
  { slug: "may-elizabeth", nameNative: "Elizabeth May", nameEn: "Elizabeth May", partyToken: "grn", partyAbbr: "Green", districtNative: "Saanich—Gulf Islands", districtEn: "Saanich—Gulf Islands", termLabel: "6th term", termCount: 6, former: false, firstYear: 2011, pledges: [P("climate", "A consumer carbon price is climate policy, not a slogan to axe.", "2025 Green campaign", "against")] },
  { slug: "freeland-chrystia", nameNative: "Chrystia Freeland", nameEn: "Chrystia Freeland", partyToken: "lib", partyAbbr: "Lib.", districtNative: "University—Rosedale", districtEn: "University—Rosedale", termLabel: "4th term", termCount: 4, former: false, firstYear: 2015, pledges: [P("tax", "The lowest-bracket cut will be paid for without cutting transfers.", "2025 Liberal campaign, Toronto", "for")] },
  { slug: "scheer-andrew", nameNative: "Andrew Scheer", nameEn: "Andrew Scheer", partyToken: "cpc", partyAbbr: "CPC", districtNative: "Regina—Qu'Appelle", districtEn: "Regina—Qu'Appelle", termLabel: "8th term", termCount: 8, former: false, firstYear: 2004, pledges: [P("climate", "Axe the tax.", "2025 Conservative campaign", "for")] },
  { slug: "leblanc-dominic", nameNative: "Dominic LeBlanc", nameEn: "Dominic LeBlanc", partyToken: "lib", partyAbbr: "Lib.", districtNative: "Beauséjour", districtEn: "Beauséjour", termLabel: "8th term", termCount: 8, former: false, firstYear: 2000, pledges: [P("crime", "Tighter bail for violent crime, without Americanizing the code.", "2025 Liberal campaign", "for")] },
];

export function buildCaKit(): CountryKit {
  return {
    id: "ca",
    localeDefault: "en",
    nativeLang: { native: "EN / FR", en: "EN / FR" },
    englishLang: { native: "EN", en: "EN" },
    masthead: { native: "Kept", en: "Kept" },
    legislature: { native: "House of Commons", en: "House of Commons" },
    session: { native: "45th Parliament", en: "45th Parliament" },
    sessionOrdinal: 45,
    sessionUnit: "parliament",
    electionYears: [2015, 2019, 2021, 2025],
    tagline: { native: "Did they keep their word?", en: "Did they keep their word?" },
    dek: { native: "MPs of the 45th Parliament, scored against their own sourced pledges — never the national ticket. English first; French is the other official language of the chamber. No unsourced sentences.", en: "MPs of the 45th Parliament, scored against their own sourced pledges — never the national ticket. English first; French is the other official language of the chamber. No unsourced sentences." },
    districtNoun: { native: "riding", en: "riding" },
    memberNoun: { native: "MP", en: "MP" },
    currency: { native: "$", en: "$", scale: 1_000_000, scaleLabel: { native: "m", en: "m" } },
    moneyDisclaimer: { native: "Elections Canada returns are public. We do not invent donor names on this desk.", en: "Elections Canada returns are public. We do not invent donor names on this desk." },
    committeeDisclaimer: { native: "Chairs are public. This sample does not reconstruct every assignment.", en: "Chairs are public. This sample does not reconstruct every assignment." },
    voteDisclaimer: { native: "Chamber totals follow the Journals. Individual marks use the whip plus confirmed public defections.", en: "Chamber totals follow the Journals. Individual marks use the whip plus confirmed public defections." },
    secretDisclaimer: { native: "These were recorded votes.", en: "These were recorded votes." },
    parties: [
      { id: "lib", token: "lib", abbr: { native: "Lib.", en: "Lib." }, name: { native: "Liberal", en: "Liberal" }, aliases: [], family: "center" },
      { id: "cpc", token: "cpc", abbr: { native: "CPC", en: "CPC" }, name: { native: "Conservative", en: "Conservative" }, aliases: ["CPC", "Tories"], family: "right" },
      { id: "ndp", token: "ndp", abbr: { native: "NDP", en: "NDP" }, name: { native: "New Democratic Party", en: "New Democratic Party" }, aliases: [], family: "left" },
      { id: "bq", token: "bq", abbr: { native: "BQ", en: "BQ" }, name: { native: "Bloc Québécois", en: "Bloc Québécois" }, aliases: [], family: "other" },
      { id: "grn", token: "grn", abbr: { native: "Green", en: "Green" }, name: { native: "Green Party", en: "Green Party" }, aliases: [], family: "left" },
    ],
    issues: [
      { id: "tax", name: { native: "Tax", en: "Tax" } },
      { id: "housing", name: { native: "Housing", en: "Housing" } },
      { id: "crime", name: { native: "Crime & bail", en: "Crime & bail" } },
      { id: "climate", name: { native: "Carbon price", en: "Carbon price" } },
    ],
    votes,
    committees: [
      { id: "finance", kind: "standing", name: { native: "Finance", en: "Finance" }, seats: 12, blurb: { native: "Tax and budget.", en: "Tax and budget." }, chairSlug: "", chairParty: "", regulatory: true, issueIds: ["tax"] },
      { id: "justice", kind: "standing", name: { native: "Justice and Human Rights", en: "Justice and Human Rights" }, seats: 0, blurb: { native: "Criminal code and courts.", en: "Criminal code and courts." }, chairSlug: "", chairParty: "", regulatory: true, issueIds: ["crime"] },
      { id: "oggo", kind: "standing", name: { native: "Government Operations", en: "Government Operations" }, seats: 0, blurb: { native: "Procurement and the public service.", en: "Procurement and the public service." }, chairSlug: "", chairParty: "", regulatory: true, issueIds: [] },
      { id: "envi", kind: "standing", name: { native: "Environment and Sustainable Development", en: "Environment and Sustainable Development" }, seats: 0, blurb: { native: "Climate statute and regulators.", en: "Climate statute and regulators." }, chairSlug: "", chairParty: "", regulatory: true, issueIds: ["climate"] },
      { id: "indu", kind: "standing", name: { native: "Industry and Technology", en: "Industry and Technology" }, seats: 0, blurb: { native: "Competition and telecom.", en: "Competition and telecom." }, chairSlug: "", chairParty: "", regulatory: true, issueIds: [] },
      { id: "hesa", kind: "standing", name: { native: "Health", en: "Health" }, seats: 0, blurb: { native: "Health Canada and the agencies.", en: "Health Canada and the agencies." }, chairSlug: "", chairParty: "", regulatory: true, issueIds: [] },
      { id: "secu", kind: "standing", name: { native: "Public Safety", en: "Public Safety" }, seats: 0, blurb: { native: "RCMP, CBSA, CSIS.", en: "RCMP, CBSA, CSIS." }, chairSlug: "", chairParty: "", regulatory: true, issueIds: ["crime"] },
      { id: "proc", kind: "standing", name: { native: "Procedure and House Affairs", en: "Procedure and House Affairs" }, seats: 0, blurb: { native: "The chamber's own rules.", en: "The chamber's own rules." }, chairSlug: "", chairParty: "", regulatory: false, issueIds: [] },
    ],
    members,
    platformPledges: {
      lib: [P("tax", "Cut one point from the lowest bracket.", "2025 Liberal platform", "for")],
      cpc: [P("climate", "Axe the tax.", "2025 Conservative platform", "for")],
    },
    ethics: {
      disclaimer: {
        native:
          "Public categories from the Conflict of Interest Code for Members. No amounts. No confidential annex. No named private donors.",
        en: "Public categories from the Conflict of Interest Code for Members. No amounts. No confidential annex. No named private donors.",
      },
      categories: [
        {
          id: "gifts",
          name: { native: "Gifts", en: "Gifts" },
          note: { native: "Public gift disclosures. No invented dollars.", en: "Public gift disclosures. No invented dollars." },
        },
        {
          id: "travel",
          name: { native: "Travel", en: "Travel" },
          note: { native: "Sponsored travel on the public list.", en: "Sponsored travel on the public list." },
        },
        {
          id: "outside",
          name: { native: "Outside activities", en: "Outside activities" },
          note: { native: "Declared outside activities. Incomplete is a state.", en: "Declared outside activities. Incomplete is a state." },
        },
        {
          id: "assets",
          name: { native: "Assets", en: "Assets" },
          note: { native: "Public asset classes, not valuations.", en: "Public asset classes, not valuations." },
        },
        {
          id: "liabilities",
          name: { native: "Liabilities", en: "Liabilities" },
          note: { native: "Public liability classes. Estimate bands stay labeled estimate.", en: "Public liability classes. Estimate bands stay labeled estimate." },
        },
        {
          id: "trusts",
          name: { native: "Trusts", en: "Trusts" },
          note: { native: "Blind trusts when disclosed. No private annex.", en: "Blind trusts when disclosed. No private annex." },
        },
      ],
    },
  };
}
