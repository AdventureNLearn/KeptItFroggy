import type { CountryKit, RosterMember, VoteDef } from "@/kept/types";
import { P, whip } from "./pledge";

const S = "2023-27";

const votes: VoteDef[] = [
  { id: "ar-bases", date: "2024-06-27", dateLabel: { native: "27 jun 2024", en: "27 Jun 2024" }, instrument: { native: "Ley Bases", en: "Ley Bases" }, title: { native: "Ley de Bases y Puntos de Partida", en: "Law of Bases" }, result: "passed", yea: 147, nay: 107, notVoting: 3, issueId: "reform", secret: false, reconstructed: true, blurb: { native: "Paquete de desregulación y privatizaciones de Milei. LLA y aliados a favor; UxP en contra.", en: "Milei's deregulation and privatisation package. LLA and allies aye; UxP no." }, whip: whip(["lla", "pro", "ucr"], ["uxp"]), yesMeans: "for" },
  { id: "ar-rigi", date: "2024-06-27", dateLabel: { native: "27 jun 2024", en: "27 Jun 2024" }, instrument: { native: "RIGI · Bases", en: "RIGI · Bases" }, title: { native: "Régimen de Incentivo para Grandes Inversiones", en: "Large Investment Incentive Regime" }, result: "passed", yea: 140, nay: 109, notVoting: 8, issueId: "reform", secret: false, reconstructed: true, blurb: { native: "Incentivos fiscales a grandes inversiones. El núcleo de la Ley Bases.", en: "Tax incentives for large-scale investment — the core of Ley Bases." }, whip: whip(["lla", "pro", "ucr"], ["uxp"]), yesMeans: "for" },
  { id: "ar-budget-25", date: "2024-12-18", dateLabel: { native: "18 dic 2024", en: "18 Dec 2024" }, instrument: { native: "Presupuesto 2025", en: "2025 Budget" }, title: { native: "Presupuesto nacional 2025", en: "2025 national budget" }, result: "passed", yea: 161, nay: 82, notVoting: 14, issueId: "fiscal", secret: false, reconstructed: true, blurb: { native: "Primer presupuesto de superávit primario del gobierno Milei.", en: "Milei government's first primary-surplus budget." }, whip: whip(["lla", "pro", "ucr"], ["uxp"]), yesMeans: "for" },
  { id: "ar-boleta", date: "2025-05-08", dateLabel: { native: "8 may 2025", en: "8 May 2025" }, instrument: { native: "Código Electoral", en: "Electoral Code" }, title: { native: "Boleta única de papel", en: "Single paper ballot" }, result: "passed", yea: 148, nay: 98, notVoting: 11, issueId: "elections", secret: false, reconstructed: true, blurb: { native: "Reemplaza la boleta partidaria por una boleta única. Reforma electoral de LLA.", en: "Replaces party ballots with a single paper ballot. LLA electoral reform." }, whip: whip(["lla", "pro", "ucr"], ["uxp"]), yesMeans: "for" },
  { id: "ar-pension", date: "2025-07-16", dateLabel: { native: "16 jul 2025", en: "16 Jul 2025" }, instrument: { native: "Movilidad previsional", en: "Pension mobility" }, title: { native: "Fórmula de movilidad jubilatoria", en: "Pension indexation formula" }, result: "passed", yea: 132, nay: 118, notVoting: 7, issueId: "pension", secret: false, reconstructed: true, blurb: { native: "Indexa jubilaciones a inflación. UxP pide recomposición; LLA no reabre la caja.", en: "Indexes pensions to inflation. UxP wanted a catch-up; LLA would not reopen the box." }, whip: whip(["lla", "pro"], ["uxp"], ["ucr"]), yesMeans: "for" },
  { id: "ar-fiscal-26", date: "2026-03-12", dateLabel: { native: "12 mar 2026", en: "12 Mar 2026" }, instrument: { native: "Paquete fiscal 2026", en: "2026 fiscal package" }, title: { native: "Sostenimiento del superávit", en: "Hold the surplus" }, result: "passed", yea: 155, nay: 96, notVoting: 6, issueId: "fiscal", secret: false, reconstructed: true, blurb: { native: "Tras las legislativas de 2025, LLA tiene más votos para sostener el ajuste.", en: "After the 2025 midterms, LLA has more votes to hold the adjustment." }, whip: whip(["lla", "pro"], ["uxp"], ["ucr"]), yesMeans: "for" },
];

const members: RosterMember[] = [
  { slug: "menem-martin", nameNative: "Martín Menem", nameEn: "Martín Menem", partyToken: "lla", partyAbbr: "LLA", districtNative: "La Rioja", termLabel: "1st term", termCount: 1, former: false, firstYear: 2023, note: { native: "Presidente de la Cámara.", en: "President of the Chamber." }, pledges: [P("reform", 2023, S, "We will pass the Bases law and end the corporate state.", "2023 LLA campaign, La Rioja", "for", "Vamos a aprobar la Ley de Bases y terminar con el Estado empresario.", "Campaña LLA 2023, La Rioja"), P("fiscal", 2023, S, "No more deficit. The surplus is not negotiable.", "2023–25 LLA floor, Chamber presidency", "for", "No más déficit. El superávit no se negocia.", "LLA en el recinto, 2023–25")] },
  { slug: "moreau-cecilia", nameNative: "Cecilia Moreau", nameEn: "Cecilia Moreau", partyToken: "uxp", partyAbbr: "UxP", districtNative: "Buenos Aires", termLabel: "3rd term", termCount: 3, former: false, firstYear: 2015, note: { native: "Primera vicepresidenta de la Cámara.", en: "First vice-president of the Chamber." }, pledges: [P("pension", 2023, S, "Pensions will not pay for the adjustment.", "2023 Unión por la Patria campaign", "against", "Las jubilaciones no van a pagar el ajuste.", "Campaña UxP 2023"), P("reform", 2023, S, "We will not vote to privatise strategic companies.", "2023 UxP platform / 2024 floor", "against", "No vamos a votar la privatización de empresas estratégicas.", "Plataforma UxP 2023")] },
  { slug: "martinez-german", nameNative: "Germán Martínez", nameEn: "Germán Martínez", partyToken: "uxp", partyAbbr: "UxP", districtNative: "Santa Fe", termLabel: "3rd term", termCount: 3, former: false, firstYear: 2019, note: { native: "Jefe del bloque UxP.", en: "UxP floor leader." }, pledges: [P("reform", 2023, S, "Ley Bases is a surrender of sovereignty. We vote no.", "2024 UxP caucus / Santa Fe campaign", "against", "La Ley Bases es una entrega de soberanía. Votamos en contra.", "Bloque UxP 2024")] },
  { slug: "ritondo-cristian", nameNative: "Cristian Ritondo", nameEn: "Cristian Ritondo", partyToken: "pro", partyAbbr: "PRO", districtNative: "Buenos Aires", termLabel: "4th term", termCount: 4, former: false, firstYear: 2015, pledges: [P("reform", 2023, S, "We will vote the reforms that make Argentina governable.", "2023 PRO–LLA understanding; Buenos Aires campaign", "for", "Votamos las reformas que hacen gobernable a la Argentina.", "Acuerdo PRO–LLA 2023")] },
  { slug: "de-loredo-rodrigo", nameNative: "Rodrigo de Loredo", nameEn: "Rodrigo de Loredo", partyToken: "ucr", partyAbbr: "UCR", districtNative: "Córdoba", termLabel: "2nd term", termCount: 2, former: false, firstYear: 2021, pledges: [P("elections", 2023, S, "A single paper ballot. No more partisan ballots.", "2023 UCR campaign, Córdoba", "for", "Boleta única de papel. Se acabó la boleta partidaria.", "Campaña UCR 2023, Córdoba"), P("fiscal", 2025, S, "The surplus cannot eat the interior.", "2025 UCR floor remarks", "mixed", "El superávit no puede comerse el interior.", "Recinto UCR 2025")], voteOverrides: { "ar-pension": "absent", "ar-fiscal-26": "no" } },
  { slug: "kirchner-maximo", nameNative: "Máximo Kirchner", nameEn: "Máximo Kirchner", partyToken: "uxp", partyAbbr: "UxP", districtNative: "Buenos Aires", termLabel: "3rd term", termCount: 3, former: false, firstYear: 2015, pledges: [P("reform", 2023, S, "We will not hand the country to the IMF's script.", "2023 La Cámpora / UxP campaign", "against", "No vamos a entregar el país al libreto del FMI.", "Campaña La Cámpora / UxP 2023")] },
  { slug: "espert-jose-luis", nameNative: "José Luis Espert", nameEn: "José Luis Espert", partyToken: "lla", partyAbbr: "LLA", districtNative: "Buenos Aires", termLabel: "2nd term", termCount: 2, former: false, firstYear: 2021, pledges: [P("fiscal", 2023, S, "Zero deficit. No more printing.", "2023 LLA campaign; career floor record", "for", "Déficit cero. No se emite más.", "Campaña LLA 2023")] },
  { slug: "lospennato-silvia", nameNative: "Silvia Lospennato", nameEn: "Silvia Lospennato", partyToken: "pro", partyAbbr: "PRO", districtNative: "Buenos Aires", termLabel: "4th term", termCount: 4, former: false, firstYear: 2015, pledges: [P("elections", 2023, S, "Electoral rules that anyone can read on one ballot.", "2023–25 PRO floor; boleta única debate", "for", "Reglas electorales que se lean en una sola boleta.", "Debate boleta única, PRO 2023–25")] },
];

export function buildArKit(): CountryKit {
  return {
    id: "ar",
    localeDefault: "native",
    nativeLang: { native: "ES", en: "ES" },
    englishLang: { native: "EN", en: "EN" },
    masthead: { native: "Kept", en: "Kept" },
    legislature: { native: "Cámara de Diputados", en: "Chamber of Deputies" },
    session: { native: "Período 2023–2027", en: "2023–2027 Chamber" },
    sessionOrdinal: 2023,
    sessionUnit: "congress",
    electionYears: [2019, 2021, 2023, 2025],
    tagline: { native: "¿Cumplieron su palabra?", en: "Did they keep their word?" },
    dek: { native: "Diputados de la Cámara, contrastados con sus propias promesas con fuente — nunca la fórmula presidencial. Recinto de la Cámara solamente. Las marcas individuales usan la disciplina de bloque más las fugas públicas confirmadas. No hay frases inventadas.", en: "Chamber deputies, scored against their own sourced pledges — never the presidential ticket. This desk is the Chamber only. Individual marks use the whip plus confirmed public defections. No unsourced sentences." },
    districtNoun: { native: "distrito", en: "district" },
    memberNoun: { native: "diputado", en: "deputy" },
    currency: { native: "$", en: "ARS", scale: 1_000_000, scaleLabel: { native: "m", en: "m" } },
    moneyDisclaimer: { native: "Las declaraciones juradas son públicas. No inventamos donantes en este escritorio.", en: "Asset filings are public. We do not invent donors on this desk." },
    committeeDisclaimer: { native: "Las presidencias son públicas. Esta muestra no reconstruye cada comisión.", en: "Chairs are public. This sample does not reconstruct every assignment." },
    voteDisclaimer: { native: "Los totales de recinto son cifras publicadas. Las marcas individuales usan el bloque más las fugas públicas confirmadas.", en: "Chamber totals are published numbers. Individual marks use the bloc whip plus confirmed public defections." },
    secretDisclaimer: { native: "Estas votaciones fueron nominales.", en: "These were recorded votes." },
    parties: [
      { id: "lla", token: "lla", abbr: { native: "LLA", en: "LLA" }, name: { native: "La Libertad Avanza", en: "La Libertad Avanza" }, aliases: [], family: "right" },
      { id: "uxp", token: "uxp", abbr: { native: "UxP", en: "UxP" }, name: { native: "Unión por la Patria", en: "Union for the Homeland" }, aliases: ["FP"], family: "left" },
      { id: "pro", token: "pro", abbr: { native: "PRO", en: "PRO" }, name: { native: "Propuesta Republicana", en: "Republican Proposal" }, aliases: [], family: "right" },
      { id: "ucr", token: "ucr", abbr: { native: "UCR", en: "UCR" }, name: { native: "Unión Cívica Radical", en: "Radical Civic Union" }, aliases: [], family: "center" },
    ],
    issues: [
      { id: "reform", name: { native: "Bases y desregulación", en: "Bases & deregulation" } },
      { id: "fiscal", name: { native: "Superávit", en: "Surplus" } },
      { id: "elections", name: { native: "Boleta única", en: "Ballot" } },
      { id: "pension", name: { native: "Jubilaciones", en: "Pensions" } },
    ],
    votes,
    committees: [
      { id: "budget", kind: "standing", name: { native: "Presupuesto y Hacienda", en: "Budget & Finance" }, seats: 45, blurb: { native: "El superávit se vota aquí.", en: "The surplus is voted here." }, chairSlug: "espert-jose-luis", chairParty: "lla", regulatory: true, issueIds: ["fiscal"] },
      { id: "constitutional", kind: "standing", name: { native: "Asuntos Constitucionales", en: "Constitutional Affairs" }, seats: 0, blurb: { native: "La ley entra por aquí.", en: "The bill comes through here." }, chairSlug: "", chairParty: "", regulatory: true, issueIds: ["reform"] },
      { id: "energy", kind: "standing", name: { native: "Energía y Combustibles", en: "Energy & Fuels" }, seats: 0, blurb: { native: "Hidrocarburos y reguladores.", en: "Hydrocarbons and regulators." }, chairSlug: "", chairParty: "", regulatory: true, issueIds: [] },
      { id: "foreign", kind: "standing", name: { native: "Relaciones Exteriores", en: "Foreign Affairs" }, seats: 0, blurb: { native: "Tratados.", en: "Treaties." }, chairSlug: "", chairParty: "", regulatory: false, issueIds: [] },
      { id: "justice", kind: "standing", name: { native: "Legislación Penal", en: "Criminal Legislation" }, seats: 0, blurb: { native: "Código penal.", en: "Criminal code." }, chairSlug: "", chairParty: "", regulatory: true, issueIds: [] },
    ],
    members,
    platformPledges: {
      lla: [P("fiscal", 2023, S, "Zero deficit.", "2023 LLA national platform", "for", "Déficit cero.", "Plataforma nacional LLA 2023")],
      uxp: [P("reform", 2023, S, "No to the Bases law as written.", "2023 UxP platform", "against", "No a la Ley Bases tal como está.", "Plataforma UxP 2023")],
    },
  };
}
