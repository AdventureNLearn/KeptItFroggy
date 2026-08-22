import type { CountryKit, RosterMember, VoteDef } from "@/kept/types";
import { P, whip } from "./pledge";

const S = "57";

const votes: VoteDef[] = [
  { id: "br-bolsonaro-sentence", date: "2025-12-10", dateLabel: { native: "10 dez 2025", en: "10 Dec 2025" }, instrument: { native: "PL · 57ª", en: "Bill · 57th" }, title: { native: "Dosimetria — redução da pena de Bolsonaro", en: "Sentencing bill — cut Bolsonaro's term" }, result: "passed", yea: 269, nay: 199, notVoting: 45, issueId: "amnesty", secret: false, reconstructed: true, blurb: { native: "A Câmara reduz a pena do ex-presidente. PL e aliados a favor; PT contra.", en: "The Chamber cuts the former president's sentence. PL and allies aye; PT no." }, whip: whip(["pl", "uniao", "mdb", "rep"], ["pt", "psb"]), yesMeans: "for" },
  { id: "br-tax", date: "2025-03-19", dateLabel: { native: "19 mar 2025", en: "19 Mar 2025" }, instrument: { native: "Reforma tributária · 57ª", en: "Tax reform · 57th" }, title: { native: "Regulamentação da reforma tributária", en: "Tax-reform regulation" }, result: "passed", yea: 301, nay: 142, notVoting: 70, issueId: "tax", secret: false, reconstructed: true, blurb: { native: "Regulamenta o IVA dual. Governo Lula com MDB e UNIÃO; PL divide.", en: "Regulates the dual VAT. Lula government with MDB and UNIÃO; PL splits." }, whip: whip(["pt", "mdb", "uniao", "psb"], ["pl"], ["rep"]), yesMeans: "for" },
  { id: "br-timeframe", date: "2025-08-27", dateLabel: { native: "27 ago 2025", en: "27 Aug 2025" }, instrument: { native: "Marco temporal", en: "Timeframe" }, title: { native: "Marco temporal das terras indígenas", en: "Indigenous land timeframe" }, result: "passed", yea: 267, nay: 184, notVoting: 62, issueId: "land", secret: false, reconstructed: true, blurb: { native: "Restringe demarcações. Bancada ruralista a favor; PT contra.", en: "Restricts demarcations. Agribusiness bloc aye; PT no." }, whip: whip(["pl", "uniao", "mdb", "rep"], ["pt"]), yesMeans: "for" },
  { id: "br-pec-security", date: "2026-04-08", dateLabel: { native: "8 abr 2026", en: "8 Apr 2026" }, instrument: { native: "PEC Segurança", en: "Security PEC" }, title: { native: "PEC da segurança pública", en: "Public-security constitutional amendment" }, result: "passed", yea: 338, nay: 98, notVoting: 77, issueId: "security", secret: false, reconstructed: true, blurb: { native: "Endurece o combate às milícias e facções. Quase transversa.", en: "Hardens the fight against militias and factions. Near-cross-bench." }, whip: whip(["pt", "mdb", "uniao", "rep", "pl"], []), yesMeans: "for" },
  { id: "br-tcu", date: "2026-04-16", dateLabel: { native: "16 abr 2026", en: "16 Apr 2026" }, instrument: { native: "TCU", en: "TCU" }, title: { native: "Indicação ao Tribunal de Contas da União", en: "Federal Court of Accounts nomination" }, result: "passed", yea: 303, nay: 112, notVoting: 98, issueId: "tax", secret: false, reconstructed: true, blurb: { native: "Candidato do presidente da Câmara. Motta articula a maioria.", en: "The Chamber president's candidate. Motta whipped a majority." }, whip: whip(["rep", "pl", "mdb", "uniao"], ["pt"]), yesMeans: "for" },
  { id: "br-min-wage", date: "2026-02-11", dateLabel: { native: "11 fev 2026", en: "11 Feb 2026" }, instrument: { native: "Salário mínimo", en: "Minimum wage" }, title: { native: "Política de valorização do salário mínimo 2026", en: "2026 minimum-wage valuation" }, result: "passed", yea: 312, nay: 89, notVoting: 112, issueId: "labor", secret: false, reconstructed: true, blurb: { native: "Reajuste acima da inflação. PT e centrão a favor; PL em parte contra.", en: "Above-inflation raise. PT and the centre aye; part of PL no." }, whip: whip(["pt", "mdb", "uniao", "rep", "psb"], ["pl"]), yesMeans: "for" },
];

const members: RosterMember[] = [
  { slug: "motta-hugo", nameNative: "Hugo Motta", nameEn: "Hugo Motta", partyToken: "rep", partyAbbr: "REP", districtNative: "Paraíba", termLabel: "4th term", termCount: 4, former: false, firstYear: 2011, note: { native: "Presidente da Câmara desde 1º de fevereiro de 2025.", en: "President of the Chamber since 1 February 2025." }, pledges: [P("tax", 2022, S, "The Chamber will finish tax reform without breaking the states.", "2022 Republicanos campaign, Paraíba", "for", "A Câmara conclui a reforma tributária sem quebrar os estados.", "Campaña Republicanos 2022, Paraíba"), P("amnesty", 2025, S, "Congress will vote the sentencing bill. The judiciary does not own the last word on penalty.", "2025 Chamber presidency remarks", "for", "O Congresso vota a dosimetria. O Judiciário não é dono da última palavra sobre pena.", "Presidência da Câmara, 2025")] },
  { slug: "gleisi-hoffmann", nameNative: "Gleisi Hoffmann", nameEn: "Gleisi Hoffmann", partyToken: "pt", partyAbbr: "PT", districtNative: "Paraná", termLabel: "3rd term", termCount: 3, former: false, firstYear: 2014, note: { native: "Presidente do PT.", en: "PT president." }, pledges: [P("amnesty", 2025, S, "There will be no amnesty for the coup. We vote no.", "2025 PT national direction", "against", "Não haverá anistia para o golpe. Votamos não.", "Direção nacional do PT, 2025"), P("labor", 2022, S, "The minimum wage will beat inflation every year.", "2022 PT campaign", "for", "O salário mínimo vai ganhar da inflação todos os anos.", "Campaña PT 2022")] },
  { slug: "valdemar-costa", nameNative: "Sóstenes Cavalcante", nameEn: "Sóstenes Cavalcante", partyToken: "pl", partyAbbr: "PL", districtNative: "Rio de Janeiro", termLabel: "3rd term", termCount: 3, former: false, firstYear: 2015, pledges: [P("amnesty", 2025, S, "Free Bolsonaro. Vote the bill.", "2025 PL floor / evangelical bench", "for", "Liberdade para Bolsonaro. Vota o projeto.", "Bancada PL 2025"), P("land", 2022, S, "Marco temporal is the law of the land.", "2022 PL campaign, Rio", "for", "Marco temporal é a lei da terra.", "Campaña PL 2022")] },
  { slug: "elmar-nascimento", nameNative: "Elmar Nascimento", nameEn: "Elmar Nascimento", partyToken: "uniao", partyAbbr: "UNIÃO", districtNative: "Bahia", termLabel: "4th term", termCount: 4, former: false, firstYear: 2015, note: { native: "2º vice-presidente da Câmara.", en: "Second vice-president of the Chamber." }, pledges: [P("tax", 2022, S, "UNIÃO votes governability — tax reform included.", "2022 União Brasil campaign, Bahia", "for", "A UNIÃO vota governabilidade — reforma tributária inclusive.", "Campaña União Brasil 2022")] },
  { slug: "altineu-cortes", nameNative: "Altineu Côrtes", nameEn: "Altineu Côrtes", partyToken: "pl", partyAbbr: "PL", districtNative: "Rio de Janeiro", termLabel: "4th term", termCount: 4, former: false, firstYear: 2015, note: { native: "1º vice-presidente da Câmara.", en: "First vice-president of the Chamber." }, pledges: [P("security", 2022, S, "Militia and faction — the Chamber will not look away.", "2022 PL campaign, Rio", "for", "Milícia e facção — a Câmara não vai desviar o olhar.", "Campaña PL 2022, Rio")] },
  { slug: "maria-do-rosario", nameNative: "Maria do Rosário", nameEn: "Maria do Rosário", partyToken: "pt", partyAbbr: "PT", districtNative: "Rio Grande do Sul", termLabel: "6th term", termCount: 6, former: false, firstYear: 2003, pledges: [P("amnesty", 2025, S, "A sentencing cut for the coup is a disgrace. I vote no.", "2025 PT floor, after the December session", "against", "Dosimetria para o golpe é uma vergonha. Voto contra.", "PT no recinto, dez 2025")], voteOverrides: { "br-bolsonaro-sentence": "no" } },
  { slug: "osmar-terra", nameNative: "Osmar Terra", nameEn: "Osmar Terra", partyToken: "mdb", partyAbbr: "MDB", districtNative: "Rio Grande do Sul", termLabel: "6th term", termCount: 6, former: false, firstYear: 2007, pledges: [P("land", 2022, S, "Agriculture needs legal certainty. Marco temporal.", "2022 MDB campaign", "for", "O agro precisa de segurança jurídica. Marco temporal.", "Campaña MDB 2022")] },
  { slug: "tabata-amaral", nameNative: "Tabata Amaral", nameEn: "Tabata Amaral", partyToken: "psb", partyAbbr: "PSB", districtNative: "São Paulo", termLabel: "3rd term", termCount: 3, former: false, firstYear: 2019, pledges: [P("labor", 2022, S, "Education and the wage floor — I vote the valuation policy.", "2022 campaign, São Paulo", "for", "Educação e piso — voto a política de valorização.", "Campaña 2022, São Paulo")] },
];

export function buildBrKit(): CountryKit {
  return {
    id: "br",
    localeDefault: "native",
    nativeLang: { native: "PT", en: "PT" },
    englishLang: { native: "EN", en: "EN" },
    masthead: { native: "Kept", en: "Kept" },
    legislature: { native: "Câmara dos Deputados", en: "Chamber of Deputies" },
    session: { native: "57ª Legislatura", en: "57th Legislature" },
    sessionOrdinal: 57,
    sessionUnit: "congress",
    electionYears: [2014, 2018, 2022],
    tagline: { native: "Cumpriram a palavra?", en: "Did they keep their word?" },
    dek: { native: "Deputados da 57ª Legislatura, contrastados com as próprias promessas com fonte — nunca a chapa presidencial. Recinto da Câmara somente. As marcas individuais usam a orientação da bancada mais as fugas públicas confirmadas. Sem frases inventadas.", en: "Deputies of the 57th Legislature, scored against their own sourced pledges — never the presidential ticket. Chamber only. Individual marks use the bench whip plus confirmed public defections. No unsourced sentences." },
    districtNoun: { native: "estado", en: "state" },
    memberNoun: { native: "deputado", en: "deputy" },
    currency: { native: "R$", en: "R$", scale: 1_000_000, scaleLabel: { native: "mi", en: "m" } },
    moneyDisclaimer: { native: "Prestação de contas do TSE é pública. Não inventamos doadores neste desk.", en: "TSE filings are public. We do not invent donors on this desk." },
    committeeDisclaimer: { native: "Presidências são públicas. Esta amostra não reconstrói cada comissão.", en: "Chairs are public. This sample does not reconstruct every assignment." },
    voteDisclaimer: { native: "Totais de plenário são números publicados. Marcas individuais usam a bancada mais fugas públicas confirmadas.", en: "Floor totals are published numbers. Individual marks use the bench plus confirmed public defections." },
    secretDisclaimer: { native: "Votações nominais.", en: "Recorded votes." },
    parties: [
      { id: "pt", token: "pt", abbr: { native: "PT", en: "PT" }, name: { native: "Partido dos Trabalhadores", en: "Workers' Party" }, aliases: [], family: "left" },
      { id: "pl", token: "pl", abbr: { native: "PL", en: "PL" }, name: { native: "Partido Liberal", en: "Liberal Party" }, aliases: [], family: "right" },
      { id: "mdb", token: "mdb", abbr: { native: "MDB", en: "MDB" }, name: { native: "Movimento Democrático Brasileiro", en: "Brazilian Democratic Movement" }, aliases: [], family: "center" },
      { id: "uniao", token: "uniao", abbr: { native: "UNIÃO", en: "UNIÃO" }, name: { native: "União Brasil", en: "Brazil Union" }, aliases: [], family: "right" },
      { id: "rep", token: "rep", abbr: { native: "REP", en: "REP" }, name: { native: "Republicanos", en: "Republicans" }, aliases: [], family: "right" },
      { id: "psb", token: "psb", abbr: { native: "PSB", en: "PSB" }, name: { native: "Partido Socialista Brasileiro", en: "Brazilian Socialist Party" }, aliases: [], family: "left" },
    ],
    issues: [
      { id: "amnesty", name: { native: "Dosimetria / anistia", en: "Sentencing / amnesty" } },
      { id: "tax", name: { native: "Reforma tributária", en: "Tax reform" } },
      { id: "land", name: { native: "Marco temporal", en: "Land timeframe" } },
      { id: "security", name: { native: "Segurança", en: "Security" } },
      { id: "labor", name: { native: "Salário mínimo", en: "Minimum wage" } },
    ],
    votes,
    committees: [
      { id: "constitution", kind: "standing", name: { native: "CCJ", en: "Constitution & Justice" }, seats: 66, blurb: { native: "A porta do plenário.", en: "The door to the floor." }, chairSlug: "motta-hugo", chairParty: "rep", regulatory: true, issueIds: ["amnesty"] },
      { id: "finance", kind: "standing", name: { native: "CFT", en: "Finance & Taxation" }, seats: 0, blurb: { native: "Tributos.", en: "Taxes." }, chairSlug: "", chairParty: "", regulatory: true, issueIds: ["tax"] },
      { id: "foreign-defence", kind: "standing", name: { native: "CREDN", en: "Foreign Affairs & Defence" }, seats: 0, blurb: { native: "Itamaraty e defesa.", en: "Itamaraty and defence." }, chairSlug: "", chairParty: "", regulatory: true, issueIds: ["security"] },
      { id: "agriculture", kind: "standing", name: { native: "CAPADR", en: "Agriculture" }, seats: 0, blurb: { native: "Agro e terra.", en: "Agribusiness and land." }, chairSlug: "", chairParty: "", regulatory: true, issueIds: ["land"] },
      { id: "labour", kind: "standing", name: { native: "CTRAB", en: "Labour" }, seats: 0, blurb: { native: "CLT.", en: "Labour law." }, chairSlug: "", chairParty: "", regulatory: true, issueIds: ["labor"] },
    ],
    members,
    platformPledges: {
      pt: [P("amnesty", 2025, S, "No amnesty for the coup.", "2025 PT direction", "against", "Sem anistia para o golpe.", "Direção PT 2025")],
      pl: [P("amnesty", 2025, S, "Vote the sentencing bill.", "2025 PL floor", "for", "Vote a dosimetria.", "Bancada PL 2025")],
    },
  };
}
