import type {
  Committee,
  Copy,
  CountryKit,
  MoneyChannel,
  MoneyMethod,
  MoneySource,
  MoneyStatus,
  RelatedOrg,
  RosterMember,
} from "./types.ts";

const KR_REGULATORY = new Set([
  "judiciary",
  "policy",
  "finance",
  "science",
  "admin",
  "industry",
  "health",
  "climate",
  "land",
  "budget",
]);

const KR_ISSUES: Record<string, string[]> = {
  judiciary: ["prosecution", "democracy"],
  policy: ["tax"],
  finance: ["tax"],
  science: ["media"],
  foreign: ["security"],
  defense: ["security"],
  admin: ["elections"],
  industry: ["energy"],
  health: ["health"],
  climate: ["labor", "energy"],
  land: ["housing"],
  budget: ["tax"],
};

const HOLE: MoneyChannel[] = [
  {
    id: "financial",
    name: { native: "후원·선거자금", en: "Financial support" },
    note: {
      native: "선거자금 공개가 있는 나라도 원부가 붙인 이름만 올립니다. 없는 이름은 구멍입니다.",
      en: "Even where campaign filings are public, names print only as filed. An unnamed cell stays a hole.",
    },
    status: "hole",
  },
  {
    id: "lobbying",
    name: { native: "로비 지원", en: "Lobbying support" },
    note: {
      native: "로비 신고를 이 키트에 붙이기 전입니다. 고객 명단을 해시로 채우지 않습니다.",
      en: "Lobbying filings are not loaded on this kit. We do not fill client lists from a hash.",
    },
    status: "hole",
  },
  {
    id: "public",
    name: { native: "공공 자금", en: "Public money" },
    note: {
      native: "보조금·계약·교부금은 별도 파이프입니다. 선거자금과 합산해 영향력 점수를 만들지 않습니다.",
      en: "Grants, contracts, and subsidies are a separate pipe. We do not mash them with campaign cash into an influence score.",
    },
    status: "hole",
  },
  {
    id: "contractors",
    name: { native: "입찰·방위 계약", en: "Bidders & defense contractors" },
    note: {
      native: "연방 계약 수주자는 USASpending에 있습니다. 낙찰되지 않은 입찰자 전원은 SAM 구멍입니다. 이름을 지어내지 않습니다.",
      en: "Awarded contractors sit on USASpending. The full bidder universe (SAM) stays a hole. We do not invent names.",
    },
    status: "hole",
  },
  {
    id: "assets",
    name: { native: "재산", en: "Assets" },
    note: {
      native: "재산공개가 있는 자리만 올립니다. 없는 자리는 비웁니다.",
      en: "Asset filings print only where a public register exists. Empty seats stay empty.",
    },
    status: "hole",
  },
  {
    id: "related",
    name: { native: "관련 단체·990", en: "Related entities" },
    note: {
      native: "공익법인 결산, 관련 LLC, 내부자 거래, 990이 붙인 법인. 네트워크를 지어내지 않습니다.",
      en: "Nonprofit filings, related LLCs, insider deals, and corporations the 990 already named. We do not invent a network.",
    },
    status: "hole",
  },
];

const KR_CHANNELS: MoneyChannel[] = [
  {
    id: "financial",
    name: { native: "후원·선거자금", en: "Financial support" },
    note: {
      native: "후원회·정당 이전·국고보조금. 기업·노조 기부는 정치자금법으로 금지입니다. 3백만 원 초과 실명은 선관위 공개분이면 그대로 올립니다.",
      en: "Support associations, party transfers, public subsidy. Corporate and union gifts are banned. Names above 3 million won print only as the NEC already published them.",
    },
    status: "reconstructed",
    source: { native: "중앙선관위 정치자금", en: "NEC political funds" },
    sourceUrl: "https://www.nec.go.kr",
  },
  {
    id: "lobbying",
    name: { native: "로비 지원", en: "Lobbying support" },
    note: {
      native: "한국은 미국식 LDA 로비 신고가 없습니다. 기업 기부가 금지라서 로비 고객 명단을 지어내지 않습니다. 이 칸은 구조적 구멍입니다.",
      en: "Korea has no LDA-style lobby register. Corporate gifts are banned, so we do not invent a client list. This cell is a structural hole.",
    },
    status: "banned",
  },
  {
    id: "public",
    name: { native: "국고보조금", en: "Public subsidy" },
    note: {
      native: "국고보조금은 후원 파이프 안의 한 칸입니다. 별도 영향력 점수로 합치지 않습니다.",
      en: "The public subsidy sits inside the support-association pipe. It is not a second influence score.",
    },
    status: "reconstructed",
    source: { native: "정치자금법 국고보조금", en: "Political Funds Act subsidy" },
    sourceUrl: "https://www.nec.go.kr",
  },
  {
    id: "contractors",
    name: { native: "방위 조달", en: "Defense procurement" },
    note: {
      native: "방위사업청 조달은 다음 게이트입니다. 방산업체를 지어내지 않습니다.",
      en: "Defense Acquisition Program Administration awards are a later gate. We do not invent contractors.",
    },
    status: "hole",
  },
  {
    id: "assets",
    name: { native: "재산", en: "Assets" },
    note: {
      native: "공직자 재산공개가 있는 의원만 출처로 올립니다. 나머지는 재구성하거나 비웁니다.",
      en: "Asset totals print as sourced only where a public ethics filing exists. The rest are reconstructed or empty.",
    },
    status: "reconstructed",
  },
  {
    id: "related",
    name: { native: "공익법인·관련 단체", en: "Related entities" },
    note: {
      native: "국세청 공익법인 공시와 관련 법인은 다음 게이트입니다. 990을 베껴 오지 않았고, 단체를 지어내지 않습니다.",
      en: "National Tax Service public-interest filings and related entities are a later gate. We did not copy 990s in. We do not invent orgs.",
    },
    status: "hole",
    source: { native: "국세청 공익법인", en: "NTS public-interest corps" },
    sourceUrl: "https://www.nts.go.kr",
  },
];

const US_CHANNELS: MoneyChannel[] = [
  {
    id: "financial",
    name: { native: "Campaign receipts", en: "Financial support" },
    note: {
      native: "FEC 합계와 PAS2 PAC 이름은 공개입니다. 원부가 붙인 이름만 올립니다. 개인 집 주소는 싣지 않습니다.",
      en: "FEC totals and PAS2 PAC names are public. Names print only where the filing already named them. We do not store a home address.",
    },
    status: "hole",
    source: { native: "FEC campaign finance", en: "FEC campaign finance" },
    sourceUrl: "https://www.fec.gov/data/",
  },
  {
    id: "lobbying",
    name: { native: "LDA filings", en: "Lobbying support" },
    note: {
      native: "Senate/House LDA reports name clients and issues. This kit has not loaded them. Empty is honest.",
      en: "Senate/House LDA reports name clients and issues. This kit has not loaded them. Empty is honest.",
    },
    status: "hole",
    source: { native: "Lobbying Disclosure Act", en: "Lobbying Disclosure Act" },
    sourceUrl: "https://lda.senate.gov/system/public/",
  },
  {
    id: "public",
    name: { native: "Awards, grants, contracts", en: "Public money" },
    note: {
      native: "USASpending is the statutory awards desk. Trace the recipient, the awarding agency, and the committee that oversees that agency — separately. A first-ever federal contract is a flag: pull SAM, then the 990. Do not fold grants into a campaign-cash score.",
      en: "USASpending is the statutory awards desk. Trace the recipient, the awarding agency, and the committee that oversees that agency — separately. A first-ever federal contract is a flag: pull SAM, then the 990. Do not fold grants into a campaign-cash score.",
    },
    status: "hole",
    source: { native: "USAspending.gov", en: "USAspending.gov" },
    sourceUrl: "https://www.usaspending.gov/",
  },
  {
    id: "contractors",
    name: { native: "Bidders & defense contractors", en: "Bidders & defense contractors" },
    note: {
      native: "Live USASpending: awarded contractors, default DoD. Search any federal bidder who won. SAM eligible-but-unawarded stays a hole. LDA lobbyists for those orgs stay a hole. We do not invent a network from the award.",
      en: "Live USASpending: awarded contractors, default DoD. Search any federal bidder who won. SAM eligible-but-unawarded stays a hole. LDA lobbyists for those orgs stay a hole. We do not invent a network from the award.",
    },
    status: "sourced",
    source: { native: "USAspending.gov", en: "USAspending.gov" },
    sourceUrl: "https://www.usaspending.gov/",
  },
  {
    id: "related",
    name: { native: "Form 990 & related entities", en: "Related entities" },
    note: {
      native: "교부금 다음 수령자 990: 사업비, 관련 LLC, Schedule L, 임원 보수, 원부가 붙인 기부·계약 법인. 없는 EIN은 비웁니다. 비슷한 재단을 붙이지 않습니다.",
      en: "After the award, read the recipient’s 990: mission spend, related LLCs, Schedule L, officer pay, and corporations the 990 already named. Empty EIN stays empty. We do not attach a look-alike foundation.",
    },
    status: "hole",
    source: { native: "IRS Form 990", en: "IRS Form 990" },
    sourceUrl: "https://projects.propublica.org/nonprofits/",
  },
  {
    id: "assets",
    name: { native: "Personal financial disclosure", en: "Assets" },
    note: {
      native: "House and Senate annual disclosures are public. This sample does not reconstruct ranges as cash.",
      en: "House and Senate annual disclosures are public. This sample does not reconstruct ranges as cash.",
    },
    status: "hole",
  },
];

const US_SOURCES: MoneySource[] = [
  {
    id: "fec",
    name: { native: "FEC", en: "FEC" },
    url: "https://www.fec.gov/data/",
    covers: { native: "Candidate and PAC receipts. Named donors, not a vibe.", en: "Candidate and PAC receipts. Named donors, not a vibe." },
  },
  {
    id: "lda",
    name: { native: "LDA", en: "LDA" },
    url: "https://lda.senate.gov/system/public/",
    covers: { native: "Who paid to lobby which issue. Client names, not inferred friends.", en: "Who paid to lobby which issue. Client names, not inferred friends." },
  },
  {
    id: "usaspending",
    name: { native: "USAspending", en: "USAspending" },
    url: "https://www.usaspending.gov/",
    covers: {
      native: "Federal awards: contracts, grants, loans. Follow the recipient through the agency.",
      en: "Federal awards: contracts, grants, loans. Follow the recipient through the agency.",
    },
  },
  {
    id: "990",
    name: { native: "Form 990", en: "Form 990" },
    url: "https://projects.propublica.org/nonprofits/",
    covers: {
      native: "After the award: mission ratio, related orgs, Schedule L, officer pay, who sits on the board.",
      en: "After the award: mission ratio, related orgs, Schedule L, officer pay, who sits on the board.",
    },
  },
  {
    id: "sam",
    name: { native: "SAM.gov", en: "SAM.gov" },
    url: "https://sam.gov/",
    covers: {
      native: "Who is eligible to take a federal contract. A first-ever award to a charged org is a flag, not a score.",
      en: "Who is eligible to take a federal contract. A first-ever award to a charged org is a flag, not a score.",
    },
  },
  {
    id: "pacer",
    name: { native: "PACER", en: "PACER" },
    url: "https://pacer.uscourts.gov/",
    covers: {
      native: "Federal court receipts. No allegation without a docket. Settlements, charges, bankruptcy.",
      en: "Federal court receipts. No allegation without a docket. Settlements, charges, bankruptcy.",
    },
  },
  {
    id: "superpac",
    name: { native: "Super PAC / IE", en: "Super PAC / IE" },
    url: "https://www.fec.gov/data/raising-spending/?tab=spending",
    covers: {
      native: "Independent expenditures and Super PAC spend. A separate pile from candidate receipts. Dark-money cells stay empty until a filing is loaded.",
      en: "Independent expenditures and Super PAC spend. A separate pile from candidate receipts. Dark-money cells stay empty until a filing is loaded.",
    },
  },
  {
    id: "fara",
    name: { native: "FARA", en: "FARA" },
    url: "https://efile.fara.gov/ords/fara/f?p=1381:1",
    covers: {
      native: "Foreign Agents Registration. Who is paid to influence US policy for a foreign principal. Empty until a filing is loaded.",
      en: "Foreign Agents Registration. Who is paid to influence US policy for a foreign principal. Empty until a filing is loaded.",
    },
  },
  {
    id: "opensecrets-defense",
    name: { native: "OpenSecrets defense", en: "OpenSecrets defense" },
    url: "https://www.opensecrets.org/industries/indus?ind=D",
    covers: {
      native: "Defense-sector PACs and lobbying totals. A sector rollup, not a named donor on this desk.",
      en: "Defense-sector PACs and lobbying totals. A sector rollup, not a named donor on this desk.",
    },
  },
];

export function decorateCommittee(kitId: string, c: Committee): Committee {
  if (c.regulatory != null) return c;
  if (kitId === "kr") {
    return { ...c, regulatory: KR_REGULATORY.has(c.id), issueIds: KR_ISSUES[c.id] };
  }
  if (kitId === "us") {
    return { ...c, regulatory: c.id === "judiciary", issueIds: c.id === "judiciary" ? ["antitrust"] : [] };
  }
  return c;
}

export function kitCommittees(kit: CountryKit): Committee[] {
  return kit.committees.map((c) => decorateCommittee(kit.id, c));
}

export function regulatoryCommittees(kit: CountryKit): Committee[] {
  return kitCommittees(kit).filter((c) => c.regulatory);
}

export function intelCommittees(kit: CountryKit): Committee[] {
  return kitCommittees(kit).filter((c) => {
    const hay = `${c.id} ${c.name.en} ${c.name.native}`.toLowerCase();
    return /intel|intelligence|secret intelligence|security service/.test(hay);
  });
}

export function seatedOnRegulatory(kit: CountryKit): number {
  const ids = new Set(regulatoryCommittees(kit).map((c) => c.id));
  if (!ids.size) return 0;
  return kit.members.filter((m) => !m.former && (m.committees ?? []).some((id) => ids.has(id))).length;
}

export function moneyChannelsFor(kit: CountryKit): MoneyChannel[] {
  if (kit.moneyChannels?.length) return kit.moneyChannels;
  if (kit.id === "kr") return KR_CHANNELS;
  if (kit.id === "us") return US_CHANNELS;
  return HOLE;
}

export function moneySourcesFor(kit: CountryKit): MoneySource[] {
  if (kit.moneySources?.length) return kit.moneySources;
  if (kit.id === "us") return US_SOURCES;
  if (kit.id === "kr") {
    return [
      {
        id: "nec",
        name: { native: "중앙선관위", en: "NEC" },
        url: "https://www.nec.go.kr",
        covers: {
          native: "정치자금 수입·지출. 실명은 공개분 이상만. 여기서는 이름을 지어내지 않습니다.",
          en: "Political-funds intake and spend. Names only where the register prints them. We do not invent them here.",
        },
      },
      {
        id: "nts",
        name: { native: "국세청 공익법인", en: "NTS public-interest" },
        url: "https://www.nts.go.kr",
        covers: {
          native: "공익법인 결산공시. 관련 단체와 내부자 거래를 다음 게이트에 붙입니다.",
          en: "Public-interest corporation filings. Related orgs and insider deals are a later gate.",
        },
      },
    ];
  }
  if (kit.id === "ca") return CA_SOURCES;
  if (kit.id === "mx") return MX_SOURCES;
  if (kit.id === "ar") return AR_SOURCES;
  if (kit.id === "br") return BR_SOURCES;
  return [];
}

const CA_SOURCES: MoneySource[] = [
  {
    id: "elections-canada",
    name: { native: "Elections Canada", en: "Elections Canada" },
    url: "https://www.elections.ca/",
    covers: {
      native: "Political-party and candidate returns. Names print only where the return names them.",
      en: "Political-party and candidate returns. Names print only where the return names them.",
    },
  },
  {
    id: "lobbying-ca",
    name: { native: "Commissioner of Lobbying", en: "Commissioner of Lobbying" },
    url: "https://lobbycanada.gc.ca/",
    covers: {
      native: "Federal lobbyist registry. Client lists stay empty until a filing is loaded.",
      en: "Federal lobbyist registry. Client lists stay empty until a filing is loaded.",
    },
  },
  {
    id: "open-gov-ca",
    name: { native: "Open Government Canada", en: "Open Government Canada" },
    url: "https://search.open.canada.ca/contracts/",
    covers: {
      native: "Proactive disclosure of federal contracts. Awarded names only.",
      en: "Proactive disclosure of federal contracts. Awarded names only.",
    },
  },
];

const MX_SOURCES: MoneySource[] = [
  {
    id: "ine",
    name: { native: "INE", en: "INE" },
    url: "https://www.ine.mx/",
    covers: {
      native: "Campaign-finance reports. Names print only where INE already prints them.",
      en: "Campaign-finance reports. Names print only where INE already prints them.",
    },
  },
  {
    id: "compranet",
    name: { native: "CompraNet", en: "CompraNet" },
    url: "https://www.gob.mx/compranet",
    covers: {
      native: "Federal procurement. Awarded contractors only. Unawarded bidders stay a hole.",
      en: "Federal procurement. Awarded contractors only. Unawarded bidders stay a hole.",
    },
  },
];

const AR_SOURCES: MoneySource[] = [
  {
    id: "cne",
    name: { native: "Cámara Nacional Electoral", en: "Cámara Nacional Electoral" },
    url: "https://www.electoral.gov.ar/",
    covers: {
      native: "Campaign-finance filings. Names print only where the register names them.",
      en: "Campaign-finance filings. Names print only where the register names them.",
    },
  },
  {
    id: "comprar",
    name: { native: "COMPR.AR", en: "COMPR.AR" },
    url: "https://comprar.gob.ar/",
    covers: {
      native: "Federal procurement. Awarded names only.",
      en: "Federal procurement. Awarded names only.",
    },
  },
];

const BR_SOURCES: MoneySource[] = [
  {
    id: "tse",
    name: { native: "TSE", en: "TSE" },
    url: "https://www.tse.jus.br/",
    covers: {
      native: "Electoral accounts. Names print only where TSE already prints them.",
      en: "Electoral accounts. Names print only where TSE already prints them.",
    },
  },
  {
    id: "portal-transparencia",
    name: { native: "Portal da Transparência", en: "Portal da Transparência" },
    url: "https://www.portaltransparencia.gov.br/",
    covers: {
      native: "Federal awards and contracts. Awarded names only.",
      en: "Federal awards and contracts. Awarded names only.",
    },
  },
];

/** How this desk reads filings. No third-party reporter is a source. */
export const METHOD_CREDIT: Copy = {
  native:
    "방법은 공개 신고의 순서입니다. 원부가 이미 붙인 이름(PAC, 법인, 계약자, 990 관련 단체)은 올립니다. 개인 집 주소는 싣지 않습니다. 제3자 취재를 코퍼스로 집어넣지 않습니다.",
  en: "Methods are sequences on public filings. Names a register already printed — PAC, corporation, contractor, 990 related org — go on the page. We do not store a home address. Third-party reporting is not a corpus.",
};

export function filingDesksFor(kit: CountryKit): MoneySource[] {
  return moneySourcesFor(kit).filter((s) => s.kind !== "method");
}

export function methodCreditsFor(kit: CountryKit): MoneySource[] {
  return moneySourcesFor(kit).filter((s) => s.kind === "method");
}

const FILING: Copy = { native: "공개 신고", en: "Public filing" };

const US_METHODS: MoneyMethod[] = [
  {
    id: "wire-first",
    name: { native: "Start with the wire", en: "Start with the wire" },
    note: {
      native: "Press release is not the start. Amount, date, and who signed. Then the filing.",
      en: "Press release is not the start. Amount, date, and who signed. Then the filing.",
    },
    status: "hole",
    citedFrom: FILING,
  },
  {
    id: "990-after-award",
    name: { native: "990 after the award", en: "990 after the award" },
    note: {
      native: "Find the grant on USASpending. Next: open the recipient 990. Mission spend vs fundraising vs related entities. Do not invent a chapter list.",
      en: "Find the grant on USASpending. Next: open the recipient 990. Mission spend vs fundraising vs related entities. Do not invent a chapter list.",
    },
    status: "hole",
    sourceUrl: "https://projects.propublica.org/nonprofits/",
    citedFrom: FILING,
  },
  {
    id: "private-inurement",
    name: { native: "Private inurement", en: "Private inurement" },
    note: {
      native: "A tax-exempt org’s net earnings cannot benefit an insider — board, officer, key employee. For-profit using the nonprofit name without fair-market pay is a flag. We do not score it until a 990 line exists.",
      en: "A tax-exempt org’s net earnings cannot benefit an insider — board, officer, key employee. For-profit using the nonprofit name without fair-market pay is a flag. We do not score it until a 990 line exists.",
    },
    status: "hole",
    sourceUrl: "https://www.irs.gov/charities-non-profits/charitable-organizations/inurement-private-benefit",
    citedFrom: FILING,
  },
  {
    id: "related-llcs",
    name: { native: "Related LLCs", en: "Related LLCs" },
    note: {
      native: "Map entities the 990 already names. Employee-owned companies, private-equity transfers, late state annuals. Do not grow a graph from a hash.",
      en: "Map entities the 990 already names. Employee-owned companies, private-equity transfers, late state annuals. Do not grow a graph from a hash.",
    },
    status: "hole",
    citedFrom: FILING,
  },
  {
    id: "pacer-receipts",
    name: { native: "PACER before the claim", en: "PACER before the claim" },
    note: {
      native: "No allegation without a docket. Charges, settlements, bankruptcy. Timing against the award date.",
      en: "No allegation without a docket. Charges, settlements, bankruptcy. Timing against the award date.",
    },
    status: "hole",
    sourceUrl: "https://pacer.uscourts.gov/",
    citedFrom: FILING,
  },
  {
    id: "first-contract",
    name: { native: "First-ever federal contract", en: "First-ever federal contract" },
    note: {
      native: "A charity with no prior federal awards that suddenly takes a large contract is a flag. Pull SAM, then the 990, then PACER. Not a score.",
      en: "A charity with no prior federal awards that suddenly takes a large contract is a flag. Pull SAM, then the 990, then PACER. Not a score.",
    },
    status: "hole",
    sourceUrl: "https://sam.gov/",
    citedFrom: FILING,
  },
  {
    id: "revolving-door",
    name: { native: "Timing: enforcement then clients", en: "Timing: enforcement then clients" },
    note: {
      native: "Dollar amounts, dates, and a pattern. When enforcement ends and clients appear, print both dates. Do not infer a quid.",
      en: "Dollar amounts, dates, and a pattern. When enforcement ends and clients appear, print both dates. Do not infer a quid.",
    },
    status: "hole",
    citedFrom: FILING,
  },
  {
    id: "superpac",
    name: { native: "Super PAC / dark money", en: "Super PAC / dark money" },
    note: {
      native: "Independent expenditures are a separate pile from candidate receipts. Empty until an FEC filing is loaded. We do not invent a dark-money network.",
      en: "Independent expenditures are a separate pile from candidate receipts. Empty until an FEC filing is loaded. We do not invent a dark-money network.",
    },
    status: "hole",
    sourceUrl: "https://www.fec.gov/data/raising-spending/?tab=spending",
    citedFrom: FILING,
  },
  {
    id: "board-capture",
    name: { native: "Board capture", en: "Board capture" },
    note: {
      native: "CEO chairs the board. Independent directors. Conflict-of-interest policy on the 990. Governance is a lens, not a smear.",
      en: "CEO chairs the board. Independent directors. Conflict-of-interest policy on the 990. Governance is a lens, not a smear.",
    },
    status: "hole",
    citedFrom: FILING,
  },
  {
    id: "intel-contractor",
    name: { native: "Intel–contractor revolving door", en: "Intel–contractor revolving door" },
    note: {
      native: "Do not stop at the PAC. Map seed money, DARPA/In-Q-Tel lineage, and who sits on the contractor board after leaving the agency. Print the filing. Do not infer a cabal.",
      en: "Do not stop at the PAC. Map seed money, DARPA/In-Q-Tel lineage, and who sits on the contractor board after leaving the agency. Print the filing. Do not infer a cabal.",
    },
    status: "hole",
    citedFrom: FILING,
  },
  {
    id: "board-interlock",
    name: { native: "Board interlocks", en: "Board interlocks" },
    note: {
      native: "The same names on contractor, think-tank, and advisory boards. Only names a filing or 8-K already prints. We do not grow a web from a vibe.",
      en: "The same names on contractor, think-tank, and advisory boards. Only names a filing or 8-K already prints. We do not grow a web from a vibe.",
    },
    status: "hole",
    citedFrom: FILING,
  },
  {
    id: "public-private-fusion",
    name: { native: "Public–private fusion", en: "Public–private fusion" },
    note: {
      native: "Follow the award to DHS/DoD, then the board, then the 990 or 10-K. The scandal is the institution, not the employee.",
      en: "Follow the award to DHS/DoD, then the board, then the 990 or 10-K. The scandal is the institution, not the employee.",
    },
    status: "hole",
    citedFrom: FILING,
  },
  {
    id: "cutouts",
    name: { native: "Cutouts", en: "Cutouts" },
    note: {
      native: "The employee is not the principal. When the asset falls, the shell is what hid the funder. Print the entity the award actually names.",
      en: "The employee is not the principal. When the asset falls, the shell is what hid the funder. Print the entity the award actually names.",
    },
    status: "hole",
    citedFrom: FILING,
  },
  {
    id: "follow-the-top",
    name: { native: "Follow the money to the top", en: "Follow the money to the top" },
    note: {
      native: "Sort by dollars. The structure at the top of the award list is the story, not the campaign slogan. Live USASpending does this sort. We do not invent a rank.",
      en: "Sort by dollars. The structure at the top of the award list is the story, not the campaign slogan. Live USASpending does this sort. We do not invent a rank.",
    },
    status: "sourced",
    sourceUrl: "https://www.usaspending.gov/",
    citedFrom: FILING,
  },
  {
    id: "shell-insulation",
    name: { native: "Shells as insulation", en: "Shells as insulation" },
    note: {
      native: "Separate UEIs and subsidiaries stay separate. Collapsing a parent-into-one is a choice. We print each award name as filed so the cutout remains visible.",
      en: "Separate UEIs and subsidiaries stay separate. Collapsing a parent-into-one is a choice. We print each award name as filed so the cutout remains visible.",
    },
    status: "sourced",
    citedFrom: FILING,
  },
  {
    id: "outsourced-work",
    name: { native: "Outsourced work through contractors", en: "Outsourced work through contractors" },
    note: {
      native: "Agencies buy through contractors. The award is the receipt. What the contractor did is a later docket — PACER, not a caption.",
      en: "Agencies buy through contractors. The award is the receipt. What the contractor did is a later docket — PACER, not a caption.",
    },
    status: "hole",
    citedFrom: FILING,
  },
  {
    id: "diy-filings",
    name: { native: "Primary documents only", en: "Primary documents only" },
    note: {
      native: "USASpending, SAM, LDA, FARA, 990, PACER. A commentary piece is not a source.",
      en: "USASpending, SAM, LDA, FARA, 990, PACER. A commentary piece is not a source.",
    },
    status: "sourced",
    citedFrom: FILING,
  },
  {
    id: "osint-public",
    name: { native: "OSINT, public signals only", en: "OSINT, public signals only" },
    note: {
      native: "공개 신호만. 비공개 코퍼스를 지어내지 않습니다. .gov가 시작입니다.",
      en: "Public signals only. We do not invent a classified corpus. The .gov page is the start.",
    },
    status: "sourced",
    citedFrom: FILING,
  },
  {
    id: "intel-oversight",
    name: { native: "Intel oversight by committee", en: "Intel oversight by committee" },
    note: {
      native: "정보위·동등 상임위의 공개 기록. 기밀 문서를 채우지 않습니다. 소관 위원회가 시작입니다.",
      en: "The public record of the intelligence committee (or equivalent). We do not fill a classified dump. The committee of jurisdiction is the start.",
    },
    status: "hole",
    sourceUrl: "https://intelligence.house.gov/",
    citedFrom: FILING,
  },
  {
    id: "foia-clock",
    name: { native: "FOIA clock by agency", en: "FOIA clock by agency" },
    note: {
      native: "FOIA.gov 연차와 열람실. 적체·면제는 원부대로. 준수 점수를 만들지 않습니다. 소관 위가 그 기관을 봅니다.",
      en: "FOIA.gov annual reports and agency reading rooms. Backlog and exemptions as filed. We do not mint a compliance score. The overseeing committee watches that agency.",
    },
    status: "hole",
    sourceUrl: "https://www.foia.gov/",
    citedFrom: FILING,
  },
  {
    id: "declass-calendar",
    name: { native: "Declassification calendar", en: "Declassification calendar" },
    note: {
      native: "NARA·ISOO 일정. 없는 달력은 구멍입니다. 기한을 지어내지 않습니다.",
      en: "NARA / ISOO schedules. A missing calendar is a hole. We do not invent a deadline.",
    },
    status: "hole",
    sourceUrl: "https://www.archives.gov/declassification",
    citedFrom: FILING,
  },
  {
    id: "hearing-record",
    name: { native: "Hearing attendance & testimony", en: "Hearing attendance & testimony" },
    note: {
      native: "GovInfo CHRG·위원회 아카이브. 출석은 서기 표입니다. 클립에서 추론하지 않습니다.",
      en: "GovInfo CHRG and the committee’s own archive. Attendance is a clerk mark. Do not infer it from a clip.",
    },
    status: "hole",
    sourceUrl: "https://www.govinfo.gov/app/collection/CHRG",
    citedFrom: FILING,
  },
  {
    id: "pledge-consistency",
    name: { native: "Multi-session pledge consistency", en: "Multi-session pledge consistency" },
    note: {
      native: "같은 사람, 회기 둘 이상, 같은 쟁점, 각 문장에 http(s). 정당 강령은 점수가 아닙니다. 문장이 더 실릴 때까지 구멍.",
      en: "Same person, more than one session, same issue, each sentence with http(s). The party ticket is never the score. Hole until more sourced sentences land.",
    },
    status: "hole",
    citedFrom: FILING,
  },
  {
    id: "sponsorship-tied",
    name: { native: "Sponsorship vs personal pledge", en: "Sponsorship vs personal pledge" },
    note: {
      native: "Congress.gov(또는 원 법안 목록)를 개인 공약과 대조. 싣기 전까지 구멍. 법안 성공률을 지어내지 않습니다.",
      en: "Congress.gov (or the chamber’s bill list) against the personal sentence. Empty until loaded. We do not invent a success rate.",
    },
    status: "hole",
    sourceUrl: "https://www.congress.gov/",
    citedFrom: FILING,
  },
  {
    id: "cross-border-pac",
    name: { native: "Cross-border PAC / donor stems", en: "Cross-border PAC / donor stems" },
    note: {
      native: "공유 흐름의 공유 이름. 책상 둘의 어간은 공생이지 법인 하나가 아닙니다. 미국·캐나다 밖 선거자금 수확은 아직 구멍.",
      en: "Streams → Shared names. A stem on two desks is co-occurrence, not one legal entity. Finance harvests outside US/Canada are still holes.",
    },
    status: "sourced",
    citedFrom: FILING,
  },
];

const KR_METHODS: MoneyMethod[] = [
  {
    id: "nts-filing",
    name: { native: "공익법인 결산 먼저", en: "Public-interest filing first" },
    note: {
      native: "보도자료가 시작이 아닙니다. 국세청 공익법인 공시, 관련 단체, 내부자 거래. 단체를 지어내지 않습니다.",
      en: "The press release is not the start. NTS public-interest filings, related orgs, insider deals. We do not invent orgs.",
    },
    status: "hole",
    sourceUrl: "https://www.nts.go.kr",
    citedFrom: FILING,
  },
];

export function moneyMethodsFor(kit: CountryKit): MoneyMethod[] {
  if (kit.moneyMethods?.length) return kit.moneyMethods;
  if (kit.id === "us") return US_METHODS;
  if (kit.id === "kr") return [...KR_METHODS, ...US_METHODS.filter((m) => m.id === "wire-first" || m.id === "private-inurement")];
  if (["ar", "br", "ca", "mx"].includes(kit.id))
    return US_METHODS.filter((m) =>
      ["wire-first", "follow-the-top", "diy-filings", "osint-public", "cross-border-pac", "intel-oversight", "hearing-record", "pledge-consistency"].includes(m.id),
    );
  return US_METHODS.filter((m) => m.id === "wire-first" || m.id === "osint-public" || m.id === "intel-oversight");
}

export function fundraisingMix(m: RosterMember): { label: Copy; amount: number; share: number }[] {
  const rows = m.money?.intakeBreak ?? [];
  const total = rows.reduce((s, r) => s + r.amount, 0);
  if (!total) return [];
  return rows
    .map((r) => ({ label: r.label, amount: r.amount, share: r.amount / total }))
    .sort((a, b) => b.amount - a.amount);
}

export function topFundraisingLabel(m: RosterMember): Copy | undefined {
  return fundraisingMix(m)[0]?.label;
}

export function namedDonorsOf(m: RosterMember) {
  return (m.money?.namedDonors ?? []).slice().sort((a, b) => b.amount - a.amount);
}

const NAME_DROP = new Set([
  "inc",
  "incorporated",
  "corp",
  "corporation",
  "co",
  "company",
  "ltd",
  "llc",
  "lp",
  "plc",
  "the",
  "of",
  "and",
  "group",
  "na",
  "usa",
  "us",
  "pac",
  "political",
  "action",
  "committee",
  "committees",
  "employees",
  "employee",
  "fund",
  "federal",
  "citizenship",
  "affiliation",
]);

export function foldEntity(s: string): string {
  const n = (s || "")
    .normalize("NFKD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
  return n
    .split(/\s+/)
    .filter((w) => w && !NAME_DROP.has(w))
    .join(" ");
}

function entityStems(s: string): string[] {
  const k = foldEntity(s);
  if (!k) return [];
  const parts = k.split(" ");
  const out = new Set<string>([k]);
  if (parts.length >= 2) out.add(parts.slice(0, 2).join(" "));
  if (parts.length >= 3) out.add(parts.slice(0, 3).join(" "));
  return [...out];
}

/** Public House jurisdiction → awarding agencies. Not a score. */
const US_OVERSIGHT: Record<string, { agencies: string[]; role: "authorizes" | "funds" }> = {
  "armed-services": {
    agencies: ["department of defense", "department of the army", "department of the navy", "department of the air force"],
    role: "authorizes",
  },
  intelligence: { agencies: ["department of defense", "office of the director of national intelligence"], role: "authorizes" },
  "homeland-security": { agencies: ["department of homeland security"], role: "authorizes" },
  "veterans-affairs": { agencies: ["department of veterans affairs"], role: "authorizes" },
  agriculture: { agencies: ["department of agriculture"], role: "authorizes" },
  "energy-and-commerce": {
    agencies: ["department of energy", "department of health and human services", "federal communications commission"],
    role: "authorizes",
  },
  "financial-services": { agencies: ["department of the treasury"], role: "authorizes" },
  "transportation-and-infrastructure": { agencies: ["department of transportation"], role: "authorizes" },
  "natural-resources": { agencies: ["department of the interior"], role: "authorizes" },
  "science-space-and-technology": {
    agencies: ["national aeronautics and space administration", "department of energy", "national science foundation"],
    role: "authorizes",
  },
  judiciary: { agencies: ["department of justice"], role: "authorizes" },
  "ways-and-means": { agencies: ["department of the treasury", "internal revenue service"], role: "authorizes" },
  appropriations: { agencies: ["*"], role: "funds" },
};

function agencyMatches(committeeId: string, agency: string): "authorizes" | "funds" | null {
  const spec = US_OVERSIGHT[committeeId];
  if (!spec) return null;
  if (spec.agencies.includes("*")) return "funds";
  const a = (agency || "").toLowerCase();
  if (!a) return null;
  return spec.agencies.some((x) => a.includes(x) || x.includes(a)) ? spec.role : null;
}

export interface RegulatoryTieMember {
  slug: string;
  nameEn: string;
  pacName: string;
  pacAmount: number;
  committeeIds: string[];
  chair: boolean;
}

export interface RegulatoryTie {
  key: string;
  entity: string;
  awardName?: string;
  awardAmount: number;
  agency?: string;
  ldaAmount: number;
  ldaFilings: number;
  role: "authorizes" | "funds";
  theme?: string;
  description?: string;
  committees: { id: string; name: Copy; role: "authorizes" | "funds" }[];
  members: RegulatoryTieMember[];
}

function indexKeys(name: string, into: Map<string, string[]>, id: string) {
  for (const k of entityStems(name)) {
    if (k.length < 4 && !k.includes(" ")) continue;
    const arr = into.get(k) ?? [];
    if (!arr.includes(id)) arr.push(id);
    into.set(k, arr);
  }
}

export function regulatoryTies(kit: CountryKit): RegulatoryTie[] {
  const awards = [...(kit.awardsRegister?.contractors ?? []), ...(kit.awardsRegister?.grants ?? [])];
  const related = kit.relatedRegister?.items ?? [];
  if (!awards.length && !related.length) return [];

  const awardById = new Map<string, (typeof awards)[number]>();
  const awardKeys = new Map<string, string[]>();
  awards.forEach((row, i) => {
    const id = `a${i}`;
    awardById.set(id, row);
    indexKeys(row.name, awardKeys, id);
  });
  const ldaById = new Map<string, (typeof related)[number]>();
  const ldaKeys = new Map<string, string[]>();
  related.forEach((row, i) => {
    if (!row.lda) return;
    const id = `l${i}`;
    ldaById.set(id, row);
    indexKeys(row.lda.client || row.awardName, ldaKeys, id);
    indexKeys(row.awardName, ldaKeys, id);
  });

  const lookup = (name: string, map: Map<string, string[]>) => {
    const hits = new Set<string>();
    for (const k of entityStems(name)) {
      for (const id of map.get(k) ?? []) hits.add(id);
    }
    return [...hits];
  };

  const committees = kitCommittees(kit);
  const bySlug = new Map(kit.members.filter((m) => !m.former).map((m) => [m.slug, m]));
  const acc = new Map<string, RegulatoryTie>();

  for (const m of bySlug.values()) {
    const seats = m.committees ?? [];
    if (!seats.length) continue;
    for (const d of namedDonorsOf(m)) {
      const label = d.connected || d.name;
      const awardIds = [...new Set([...lookup(d.name, awardKeys), ...lookup(d.connected || "", awardKeys)])];
      const ldaIds = [...new Set([...lookup(d.name, ldaKeys), ...lookup(d.connected || "", ldaKeys)])];
      if (!awardIds.length && !ldaIds.length) continue;
      const award = awardIds.map((id) => awardById.get(id)!).sort((a, b) => b.amount - a.amount)[0];
      const ldaRow = ldaIds.map((id) => ldaById.get(id)!).sort((a, b) => (b.lda?.amount ?? 0) - (a.lda?.amount ?? 0))[0];
      const agency = award?.agency || ldaRow?.agency || "";
      const roles: { id: string; name: Copy; role: "authorizes" | "funds" }[] = [];
      for (const cid of seats) {
        const matched = agency ? agencyMatches(cid, agency) : null;
        if (!matched) continue;
        const c = committees.find((x) => x.id === cid);
        if (!c) continue;
        if (!roles.some((r) => r.id === cid)) roles.push({ id: cid, name: c.name, role: matched });
      }
      if (!roles.length) continue;
      const key = foldEntity(label) || label;
      const cur =
        acc.get(key) ??
        ({
          key,
          entity: award?.name || ldaRow?.lda?.client || label,
          awardName: award?.name,
          awardAmount: award?.amount ?? 0,
          agency: award?.agency || ldaRow?.agency,
          ldaAmount: ldaRow?.lda?.amount ?? 0,
          ldaFilings: ldaRow?.lda?.filings ?? 0,
          role: roles.some((r) => r.role === "authorizes") ? "authorizes" : "funds",
          committees: [],
          members: [],
        } satisfies RegulatoryTie);
      for (const r of roles) {
        if (!cur.committees.some((c) => c.id === r.id)) cur.committees.push(r);
      }
      if (roles.some((r) => r.role === "authorizes")) cur.role = "authorizes";
      if (!cur.members.some((x) => x.slug === m.slug)) {
        cur.members.push({
          slug: m.slug,
          nameEn: m.nameEn,
          pacName: d.name,
          pacAmount: d.amount,
          committeeIds: roles.map((r) => r.id),
          chair: roles.some((r) => m.committeeRole?.[r.id] === "chair"),
        });
      }
      acc.set(key, cur);
    }
  }

  const themed = [
    ...(kit.awardsRegister?.infrastructure ?? []).filter((r) => !r.government),
    ...(kit.awardsRegister?.retailCrime ?? []),
  ];
  const ldaByFold = new Map<string, RelatedOrg>();
  for (const it of kit.relatedRegister?.items ?? []) {
    if (it.lda) ldaByFold.set(foldEntity(it.lda.client) || foldEntity(it.awardName), it);
    ldaByFold.set(foldEntity(it.awardName), it);
  }
  for (const row of themed) {
    const agency = row.agency || "";
    const roles: { id: string; name: Copy; role: "authorizes" | "funds" }[] = [];
    for (const c of committees) {
      const matched = agency ? agencyMatches(c.id, agency) : null;
      if (matched) roles.push({ id: c.id, name: c.name, role: matched });
    }
    if (!roles.length) continue;
    const key = foldEntity(row.name) || row.name;
    const ldaHit = ldaByFold.get(key) || ldaByFold.get(foldEntity(row.name));
    const cur =
      acc.get(key) ??
      ({
        key,
        entity: row.name,
        awardName: row.name,
        awardAmount: row.amount,
        agency: row.agency,
        ldaAmount: ldaHit?.lda?.amount ?? 0,
        ldaFilings: ldaHit?.lda?.filings ?? 0,
        role: roles.some((r) => r.role === "authorizes") ? "authorizes" : "funds",
        theme: row.theme,
        description: row.description,
        committees: [],
        members: [],
      } satisfies RegulatoryTie);
    cur.theme = cur.theme || row.theme;
    cur.description = cur.description || row.description;
    if (row.amount > cur.awardAmount) {
      cur.awardAmount = row.amount;
      cur.awardName = row.name;
      cur.entity = row.name;
    }
    for (const r of roles) {
      if (!cur.committees.some((c) => c.id === r.id)) cur.committees.push(r);
    }
    if (roles.some((r) => r.role === "authorizes")) cur.role = "authorizes";
    acc.set(key, cur);
  }

  return [...acc.values()]
    .map((t) => ({
      ...t,
      members: t.members.sort((a, b) => b.pacAmount - a.pacAmount),
    }))
    .sort((a, b) => {
      if (a.role !== b.role) return a.role === "authorizes" ? -1 : 1;
      return b.awardAmount - a.awardAmount || b.ldaAmount - a.ldaAmount;
    });
}

export function tiesForCommittee(ties: RegulatoryTie[], committeeId: string): RegulatoryTie[] {
  return ties.filter((t) => t.committees.some((c) => c.id === committeeId));
}

export function tiesForMember(ties: RegulatoryTie[], slug: string): RegulatoryTie[] {
  return ties.filter((t) => t.members.some((m) => m.slug === slug));
}

export function moneyMethod(m: RosterMember): MoneyStatus {
  if (!m.money) return "hole";
  if (m.money.reconstructed) return "reconstructed";
  return "sourced";
}

export function hasMoneyDesk(kit: CountryKit): boolean {
  return kit.members.some((m) => !m.former && m.money);
}

export function channelStatusLabel(status: MoneyStatus, loc: "native" | "en"): string {
  const map: Record<MoneyStatus, Copy> = {
    sourced: { native: "출처", en: "sourced" },
    reconstructed: { native: "재구성", en: "reconstructed" },
    hole: { native: "구멍", en: "hole" },
    banned: { native: "금지·해당 없음", en: "banned / none" },
  };
  return loc === "en" ? map[status].en : map[status].native;
}

export interface CoverageRow {
  id: string;
  name: Copy;
  status: MoneyStatus | "method";
  note: Copy;
}

export function moneyCoverage(kit: CountryKit): CoverageRow[] {
  const channels = moneyChannelsFor(kit);
  const methods = moneyMethodsFor(kit);
  const sourced = channels.filter((c) => c.status === "sourced").length;
  const holes = channels.filter((c) => c.status === "hole" || c.status === "banned").length;
  return [
    {
      id: "summary",
      name: { native: "파이프 현황", en: "Pipe inventory" },
      status: sourced ? "sourced" : "hole",
      note: {
        native: `파이프 ${channels.length} · 출처 ${sourced} · 구멍 ${holes}. 방법을 인용합니다. 코퍼스를 긁지 않습니다.`,
        en: `${channels.length} pipes · ${sourced} sourced · ${holes} holes. Methods are cited. Corpora are not scraped.`,
      },
    },
    ...channels.map((c) => ({
      id: `ch-${c.id}`,
      name: c.name,
      status: c.status,
      note: c.note,
    })),
    ...methods.map((m) => ({
      id: `m-${m.id}`,
      name: m.name,
      status: m.status,
      note: {
        native: `${m.citedFrom ? tNative(m.citedFrom) + " · " : ""}${m.note.native}`,
        en: `${m.citedFrom ? m.citedFrom.en + " · " : ""}${m.note.en}`,
      },
    })),
  ];
}

function tNative(c: Copy): string {
  return c.native;
}
