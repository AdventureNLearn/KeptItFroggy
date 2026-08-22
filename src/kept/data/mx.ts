import type { CountryKit, RosterMember, VoteDef } from "@/kept/types";
import { P, whip } from "./pledge";

const S = "66";

const votes: VoteDef[] = [
  { id: "mx-judicial", date: "2024-09-04", dateLabel: { native: "4 sep 2024", en: "4 Sep 2024" }, instrument: { native: "Reforma constitucional", en: "Constitutional reform" }, title: { native: "Reforma judicial — elección popular de jueces", en: "Judicial reform — popular election of judges" }, result: "passed", yea: 359, nay: 135, notVoting: 6, issueId: "judicial", secret: false, reconstructed: true, blurb: { native: "Morena y aliados alcanzan dos tercios. PAN y PRI en contra.", en: "Morena and allies hit two-thirds. PAN and PRI no." }, whip: whip(["morena", "mc"], ["pan", "pri"]), yesMeans: "for" },
  { id: "mx-ine-budget", date: "2024-12-18", dateLabel: { native: "18 dic 2024", en: "18 Dec 2024" }, instrument: { native: "Presupuesto 2025", en: "2025 budget" }, title: { native: "Recorte al INE para la elección judicial", en: "INE cut for the judicial election" }, result: "passed", yea: 348, nay: 140, notVoting: 12, issueId: "electoral", secret: false, reconstructed: true, blurb: { native: "El presupuesto del INE queda 67% debajo de lo pedido.", en: "The INE budget lands 67% below what it asked." }, whip: whip(["morena"], ["pan", "pri", "mc"]), yesMeans: "for" },
  { id: "mx-energy", date: "2025-03-12", dateLabel: { native: "12 mar 2025", en: "12 Mar 2025" }, instrument: { native: "Ley de la industria eléctrica", en: "Electricity industry law" }, title: { native: "Preferencia de CFE en el despacho", en: "CFE preference in dispatch" }, result: "passed", yea: 341, nay: 148, notVoting: 11, issueId: "energy", secret: false, reconstructed: true, blurb: { native: "Se refuerza CFE. PAN habla de USMCA; Morena vota el Plan C.", en: "CFE is reinforced. PAN cites USMCA; Morena votes Plan C." }, whip: whip(["morena"], ["pan", "pri", "mc"]), yesMeans: "for" },
  { id: "mx-sspc", date: "2024-09-30", dateLabel: { native: "30 sep 2024", en: "30 Sep 2024" }, instrument: { native: "Guardia Nacional", en: "National Guard" }, title: { native: "Guardia Nacional a la Defensa", en: "National Guard under Defence" }, result: "passed", yea: 353, nay: 138, notVoting: 9, issueId: "security", secret: false, reconstructed: true, blurb: { native: "La Guardia pasa a la Sedena. Oposición denuncia militarización.", en: "The Guard moves under Sedena. Opposition calls it militarisation." }, whip: whip(["morena"], ["pan", "pri", "mc"]), yesMeans: "for" },
  { id: "mx-judicial-tweak", date: "2026-05-28", dateLabel: { native: "28 may 2026", en: "28 May 2026" }, instrument: { native: "Ajuste judicial", en: "Judicial adjustment" }, title: { native: "Ajuste a la elección judicial 2028", en: "Tweak to the 2028 judicial election" }, result: "passed", yea: 362, nay: 118, notVoting: 20, issueId: "judicial", secret: false, reconstructed: true, blurb: { native: "Sheinbaum manda ajustes: menos candidatos, comité de idoneidad. Morena a favor.", en: "Sheinbaum sends tweaks: fewer candidates, fitness committee. Morena aye." }, whip: whip(["morena", "mc"], ["pan", "pri"]), yesMeans: "for" },
  { id: "mx-budget-26", date: "2025-11-15", dateLabel: { native: "15 nov 2025", en: "15 Nov 2025" }, instrument: { native: "PEF 2026", en: "2026 budget" }, title: { native: "Presupuesto de Egresos 2026", en: "2026 expenditure budget" }, result: "passed", yea: 350, nay: 132, notVoting: 18, issueId: "electoral", secret: false, reconstructed: true, blurb: { native: "Programas sociales y CFE. PAN vota en contra del paquete.", en: "Social programmes and CFE. PAN votes against the package." }, whip: whip(["morena"], ["pan", "pri"], ["mc"]), yesMeans: "for" },
];

const members: RosterMember[] = [
  { slug: "gutierrez-luna", nameNative: "Sergio Gutiérrez Luna", nameEn: "Sergio Gutiérrez Luna", partyToken: "morena", partyAbbr: "Morena", districtNative: "Veracruz", termLabel: "3rd term", termCount: 3, former: false, firstYear: 2018, note: { native: "Coordinación de Morena en San Lázaro / presidencia de la Mesa en la LXV–LXVI.", en: "Morena coordination in San Lázaro / board presidency across LXV–LXVI." }, pledges: [P("judicial", 2024, S, "Judges will be elected. Plan C passes in September.", "2024 Morena campaign / floor, September reform", "for", "Los jueces se eligen. El Plan C pasa en septiembre.", "Campaña Morena 2024")] },
  { slug: "romero-jorge", nameNative: "Jorge Romero Herrera", nameEn: "Jorge Romero Herrera", partyToken: "pan", partyAbbr: "PAN", districtNative: "Ciudad de México", termLabel: "3rd term", termCount: 3, former: false, firstYear: 2015, note: { native: "Coordinador del PAN.", en: "PAN coordinator." }, pledges: [P("judicial", 2024, S, "Popular election of judges is the end of an independent court. We vote no.", "2024 PAN campaign / September floor", "against", "La elección popular de jueces es el fin de un tribunal independiente. Votamos no.", "Campaña PAN 2024"), P("energy", 2024, S, "We will not vote a CFE monopoly that breaks the treaty.", "2024 PAN energy line", "against", "No votamos un monopolio de CFE que rompa el tratado.", "Línea energética PAN 2024")] },
  { slug: "moreira-ruben", nameNative: "Rubén Moreira", nameEn: "Rubén Moreira", partyToken: "pri", partyAbbr: "PRI", districtNative: "Coahuila", termLabel: "3rd term", termCount: 3, former: false, firstYear: 2018, note: { native: "Coordinador del PRI.", en: "PRI coordinator." }, pledges: [P("judicial", 2024, S, "The PRI does not hand the Court to a party list.", "2024 PRI floor, judicial reform", "against", "El PRI no entrega la Corte a una lista de partido.", "Recinto PRI 2024")] },
  { slug: "monreal-rif", nameNative: "Ricardo Monreal", nameEn: "Ricardo Monreal", partyToken: "morena", partyAbbr: "Morena", districtNative: "Zacatecas (plurinominal)", districtEn: "Zacatecas / list", termLabel: "career", termCount: 6, former: false, firstYear: 1991, note: { native: "Operador de Morena en el Congreso.", en: "Morena operator in Congress." }, pledges: [P("judicial", 2024, S, "The people will elect judges. I will whip the two-thirds.", "2024 Morena, Plan C", "for", "El pueblo elige jueces. Yo amarro los dos tercios.", "Morena, Plan C 2024"), P("security", 2024, S, "The Guard belongs with Defence.", "2024 Morena security line", "for", "La Guardia es de la Defensa.", "Línea de seguridad Morena 2024")] },
  { slug: "chiodi-mc", nameNative: "Ivonne Ortega", nameEn: "Ivonne Ortega", partyToken: "mc", partyAbbr: "MC", districtNative: "Yucatán / lista MC", districtEn: "MC list", termLabel: "2nd term", termCount: 2, former: false, firstYear: 2021, pledges: [P("electoral", 2024, S, "Do not starve the INE to win a court.", "2024 MC campaign", "against", "No se mata de hambre al INE para ganar una corte.", "Campaña MC 2024")] },
  { slug: "alavez-mario", nameNative: "Carlos Puente", nameEn: "Carlos Puente Salas", partyToken: "morena", partyAbbr: "PVEM/Morena", districtNative: "Zacatecas", termLabel: "4th term", termCount: 4, former: false, firstYear: 2009, pledges: [P("energy", 2024, S, "CFE first. That is the Fourth Transformation.", "2024 green-Morena alliance", "for", "CFE primero. Esa es la Cuarta Transformación.", "Alianza verde-Morena 2024")] },
  { slug: "limon-kenia", nameNative: "Kenia López Rabadán", nameEn: "Kenia López Rabadán", partyToken: "pan", partyAbbr: "PAN", districtNative: "Lista nacional PAN", districtEn: "PAN national list", termLabel: "3rd term", termCount: 3, former: false, firstYear: 2018, pledges: [P("security", 2024, S, "The Guard under the army is militarisation. No.", "2024 PAN floor", "against", "La Guardia bajo el Ejército es militarización. No.", "Recinto PAN 2024")] },
  { slug: "fernandez-noroña", nameNative: "Gerardo Fernández Noroña", nameEn: "Gerardo Fernández Noroña", partyToken: "morena", partyAbbr: "Morena", districtNative: "Lista PT/Morena", districtEn: "PT/Morena list", termLabel: "2nd term", termCount: 2, former: false, firstYear: 2024, note: { native: "Presidencia del Senado en la LXVI — sentado aquí como bancada de la 4T en el Congreso.", en: "Senate presidency in the LXVI — seated here as the 4T bench in Congress." }, pledges: [P("judicial", 2024, S, "The people above the Court.", "2024 4T campaign", "for", "El pueblo por encima de la Corte.", "Campaña 4T 2024")] },
];

export function buildMxKit(): CountryKit {
  return {
    id: "mx",
    localeDefault: "native",
    nativeLang: { native: "ES", en: "ES" },
    englishLang: { native: "EN", en: "EN" },
    masthead: { native: "Kept", en: "Kept" },
    legislature: { native: "Cámara de Diputados", en: "Chamber of Deputies" },
    session: { native: "LXVI Legislatura", en: "66th Legislature" },
    sessionOrdinal: 66,
    sessionUnit: "congress",
    electionYears: [2018, 2021, 2024],
    tagline: { native: "¿Cumplieron su palabra?", en: "Did they keep their word?" },
    dek: { native: "Diputados de la LXVI, contrastados con sus propias promesas con fuente — nunca la fórmula presidencial. Cámara solamente. Sheinbaum no sienta aquí; se puntúa a quien vota. Marcas individuales: disciplina de bancada más fugas públicas confirmadas. Sin frases inventadas.", en: "Deputies of the 66th, scored against their own sourced pledges — never the presidential ticket. Chamber only. Sheinbaum does not sit here; we score those who vote. Individual marks: whip plus confirmed public defections. No unsourced sentences." },
    districtNoun: { native: "distrito", en: "district" },
    memberNoun: { native: "diputado", en: "deputy" },
    currency: { native: "$", en: "MXN", scale: 1_000_000, scaleLabel: { native: "mdp", en: "m" } },
    moneyDisclaimer: { native: "INAI e INE publican. No inventamos donantes.", en: "INAI and INE publish. We do not invent donors." },
    committeeDisclaimer: { native: "Juntas son públicas. Esta muestra no reconstruye cada comisión.", en: "Boards are public. This sample does not reconstruct every assignment." },
    voteDisclaimer: { native: "Totales de recinto publicados. Marcas individuales: bancada más fugas confirmadas.", en: "Chamber totals published. Individual marks: whip plus confirmed defections." },
    secretDisclaimer: { native: "Votaciones nominales.", en: "Recorded votes." },
    parties: [
      { id: "morena", token: "morena", abbr: { native: "Morena", en: "Morena" }, name: { native: "Movimiento Regeneración Nacional", en: "National Regeneration Movement" }, aliases: ["4T", "PT", "PVEM"], family: "left" },
      { id: "pan", token: "pan", abbr: { native: "PAN", en: "PAN" }, name: { native: "Partido Acción Nacional", en: "National Action Party" }, aliases: [], family: "right" },
      { id: "pri", token: "pri", abbr: { native: "PRI", en: "PRI" }, name: { native: "Partido Revolucionario Institucional", en: "Institutional Revolutionary Party" }, aliases: [], family: "center" },
      { id: "mc", token: "mc", abbr: { native: "MC", en: "MC" }, name: { native: "Movimiento Ciudadano", en: "Citizens' Movement" }, aliases: [], family: "center" },
    ],
    issues: [
      { id: "judicial", name: { native: "Reforma judicial", en: "Judicial reform" } },
      { id: "electoral", name: { native: "INE y presupuesto", en: "INE & budget" } },
      { id: "energy", name: { native: "CFE", en: "CFE" } },
      { id: "security", name: { native: "Guardia Nacional", en: "National Guard" } },
    ],
    votes,
    committees: [
      { id: "constitutional", kind: "standing", name: { native: "Puntos Constitucionales", en: "Constitutional Points" }, seats: 40, blurb: { native: "Plan C entra por aquí.", en: "Plan C comes through here." }, chairSlug: "gutierrez-luna", chairParty: "morena", regulatory: true, issueIds: ["judicial"] },
      { id: "hacienda", kind: "standing", name: { native: "Hacienda y Crédito Público", en: "Finance" }, seats: 0, blurb: { native: "PEF y SAT.", en: "Budget and tax authority." }, chairSlug: "", chairParty: "", regulatory: true, issueIds: ["electoral"] },
      { id: "energia", kind: "standing", name: { native: "Energía", en: "Energy" }, seats: 0, blurb: { native: "CFE y CNH.", en: "CFE and hydrocarbons." }, chairSlug: "", chairParty: "", regulatory: true, issueIds: ["energy"] },
      { id: "justicia", kind: "standing", name: { native: "Justicia", en: "Justice" }, seats: 0, blurb: { native: "Poder Judicial.", en: "The courts." }, chairSlug: "", chairParty: "", regulatory: true, issueIds: ["judicial"] },
      { id: "gobernacion", kind: "standing", name: { native: "Gobernación y Población", en: "Interior" }, seats: 0, blurb: { native: "Segob.", en: "Interior ministry." }, chairSlug: "", chairParty: "", regulatory: true, issueIds: ["security"] },
      { id: "seguridad", kind: "standing", name: { native: "Seguridad Ciudadana", en: "Public Security" }, seats: 0, blurb: { native: "SSPC y Guardia.", en: "SSPC and the Guard." }, chairSlug: "", chairParty: "", regulatory: true, issueIds: ["security"] },
    ],
    members,
    platformPledges: {
      morena: [P("judicial", 2024, S, "Elect the judges.", "2024 Morena / Plan C", "for", "Que el pueblo elija jueces.", "Morena / Plan C 2024")],
      pan: [P("judicial", 2024, S, "No to electing the Court.", "2024 PAN campaign", "against", "No a elegir la Corte.", "Campaña PAN 2024")],
    },
  };
}
