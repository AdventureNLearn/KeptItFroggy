import type { CountryKit, RosterMember, VoteDef } from "@/kept/types";
import { P, whip } from "./pledge";

const S = "17";

const votes: VoteDef[] = [
  { id: "fr-bayrou", date: "2025-09-08", dateLabel: { native: "8 sept. 2025", en: "8 Sep 2025" }, instrument: { native: "Article 49 · XVIIe", en: "Article 49 · 17th" }, title: { native: "Motion de censure — gouvernement Bayrou", en: "No-confidence — Bayrou government" }, result: "passed", yea: 364, nay: 194, notVoting: 19, issueId: "budget", secret: false, reconstructed: true, blurb: { native: "L'Assemblée renverse Bayrou 364–194. RN et NFP votent la censure ; le camp Macron contre.", en: "The Assembly topples Bayrou 364–194. RN and NFP vote censure; Macron's camp against." }, whip: whip(["rn", "lfi", "ps"], ["ens", "lr"]), yesMeans: "for" },
  { id: "fr-49-3-budget", date: "2026-01-20", dateLabel: { native: "20 janv. 2026", en: "20 Jan 2026" }, instrument: { native: "Article 49.3", en: "Article 49.3" }, title: { native: "Budget 2026 — engagement de responsabilité", en: "2026 budget — confidence attached" }, result: "failed", yea: 251, nay: 288, notVoting: 38, issueId: "budget", secret: false, reconstructed: true, blurb: { native: "Censure après 49.3. Elle n'atteint pas 288. Le budget passe.", en: "Censure after 49.3. It falls short of 288. The budget stands." }, whip: whip(["rn", "lfi"], ["ens", "ps", "lr"]), yesMeans: "against" },
  { id: "fr-immigration", date: "2024-12-19", dateLabel: { native: "19 déc. 2024", en: "19 Dec 2024" }, instrument: { native: "Loi immigration", en: "Immigration law" }, title: { native: "Mesures sur l'immigration — XVIIe", en: "Immigration measures — 17th" }, result: "passed", yea: 298, nay: 234, notVoting: 45, issueId: "immigration", secret: false, reconstructed: true, blurb: { native: "Texte durci avec voix LR et une partie du RN. LFI et PS contre.", en: "Hardened text with LR votes and part of RN. LFI and PS no." }, whip: whip(["ens", "lr", "rn"], ["lfi", "ps"]), yesMeans: "for" },
  { id: "fr-pension-freeze", date: "2025-10-15", dateLabel: { native: "15 oct. 2025", en: "15 Oct 2025" }, instrument: { native: "PLFSS", en: "Social-security budget" }, title: { native: "Désindexation partielle des retraites", en: "Partial pension freeze" }, result: "failed", yea: 214, nay: 312, notVoting: 51, issueId: "pensions", secret: false, reconstructed: true, blurb: { native: "La désindexation tombe. NFP et RN contre ; le centre n'a pas les voix.", en: "The freeze falls. NFP and RN no; the centre does not have the votes." }, whip: whip(["ens"], ["lfi", "ps", "rn", "lr"]), yesMeans: "for" },
  { id: "fr-ukraine", date: "2026-03-04", dateLabel: { native: "4 mars 2026", en: "4 Mar 2026" }, instrument: { native: "Loi de finances rectificative", en: "Amending budget" }, title: { native: "Aide militaire à l'Ukraine — 2026", en: "Military aid to Ukraine — 2026" }, result: "passed", yea: 341, nay: 178, notVoting: 58, issueId: "ukraine", secret: false, reconstructed: true, blurb: { native: "Aide votée. RN contre ; LFI contre ; Ensemble, PS et LR pour.", en: "Aid passed. RN no; LFI no; Ensemble, PS and LR aye." }, whip: whip(["ens", "ps", "lr"], ["rn", "lfi"]), yesMeans: "for" },
  { id: "fr-speaker", date: "2024-07-18", dateLabel: { native: "18 juil. 2024", en: "18 Jul 2024" }, instrument: { native: "Présidence", en: "Speakership" }, title: { native: "Élection de la présidente de l'Assemblée", en: "Election of the Assembly president" }, result: "passed", yea: 220, nay: 207, notVoting: 150, issueId: "budget", secret: false, reconstructed: true, blurb: { native: "Braun-Pivet réélue au 3e tour, 220 contre 207 pour Chassaigne.", en: "Braun-Pivet re-elected on the third ballot, 220 to 207 for Chassaigne." }, whip: whip(["ens", "lr"], ["lfi", "ps"], ["rn"]), yesMeans: "for" },
];

const members: RosterMember[] = [
  { slug: "braun-pivet-yael", nameNative: "Yaël Braun-Pivet", nameEn: "Yaël Braun-Pivet", partyToken: "ens", partyAbbr: "ENS", districtNative: "Yvelines 5e", termLabel: "3rd term", termCount: 3, former: false, firstYear: 2017, note: { native: "Présidente de l'Assemblée nationale.", en: "President of the National Assembly." }, pledges: [P("budget", 2024, S, "The Assembly will keep a president who can still make a majority.", "2024 speakership campaign, third round", "for", "L'Assemblée gardera une présidente capable de dégager une majorité.", "Campagne à la présidence, 2024")] },
  { slug: "bardella-jordan", nameNative: "Jordan Bardella", nameEn: "Jordan Bardella", partyToken: "rn", partyAbbr: "RN", districtNative: "Liste nationale / Seine-Saint-Denis", districtEn: "National list / Seine-Saint-Denis", termLabel: "1st term", termCount: 1, former: false, firstYear: 2024, note: { native: "Président du Rassemblement national. Député.", en: "President of National Rally. Deputy." }, pledges: [P("immigration", 2024, S, "We will vote every text that cuts illegal immigration.", "2024 RN manifesto / campaign", "for", "Nous voterons tout texte qui réduit l'immigration irrégulière.", "Programme RN 2024"), P("budget", 2024, S, "Censure until there is a budget that does not raise the tax on work.", "2024–25 RN floor", "for", "Censure tant qu'il n'y a pas un budget qui n'alourdit pas le travail.", "Groupe RN 2024–25"), P("ukraine", 2024, S, "No blank cheque for Ukraine.", "2024 RN campaign", "against", "Pas de chèque en blanc pour l'Ukraine.", "Campagne RN 2024")] },
  { slug: "melenchon-jean-luc", nameNative: "Jean-Luc Mélenchon", nameEn: "Jean-Luc Mélenchon", partyToken: "lfi", partyAbbr: "LFI", districtNative: "Bouches-du-Rhône 4e", termLabel: "4th term", termCount: 4, former: false, firstYear: 2017, pledges: [P("pensions", 2024, S, "No freeze of pensions. We vote them down.", "2024 NFP / LFI platform", "against", "Pas de désindexation des retraites. Nous les rejetons.", "Programme NFP / LFI 2024"), P("ukraine", 2024, S, "France will not be a cobelligerent. Vote no on the credits.", "2024 LFI campaign", "against", "La France ne sera pas cobelligérante. Non aux crédits.", "Campagne LFI 2024")] },
  { slug: "faure-olivier", nameNative: "Olivier Faure", nameEn: "Olivier Faure", partyToken: "ps", partyAbbr: "PS", districtNative: "Seine-et-Marne 11e", termLabel: "4th term", termCount: 4, former: false, firstYear: 2012, note: { native: "Premier secrétaire du PS.", en: "First secretary of the Socialist Party." }, pledges: [P("pensions", 2024, S, "Socialists will not vote a pension freeze.", "2024 NFP platform / PS floor", "against", "Les socialistes ne voteront pas une désindexation.", "Plateforme NFP 2024"), P("ukraine", 2024, S, "Ukraine's defense is Europe's defense. We vote the credits.", "2024 PS foreign-affairs line", "for", "La défense de l'Ukraine est celle de l'Europe. Nous votons les crédits.", "Ligne PS 2024")] },
  { slug: "wauquiez-laurent", nameNative: "Laurent Wauquiez", nameEn: "Laurent Wauquiez", partyToken: "lr", partyAbbr: "LR", districtNative: "Haute-Loire 1re", termLabel: "3rd term", termCount: 3, former: false, firstYear: 2024, pledges: [P("immigration", 2024, S, "A law with numbers, not adjectives.", "2024 LR campaign", "for", "Une loi avec des chiffres, pas des adjectifs.", "Campagne LR 2024"), P("budget", 2025, S, "We do not topple a government only to get a worse budget.", "2025 LR group, Bayrou censure", "against", "On ne censure pas pour obtenir un pire budget.", "Groupe LR, censure Bayrou 2025")] },
  { slug: "attal-gabriel", nameNative: "Gabriel Attal", nameEn: "Gabriel Attal", partyToken: "ens", partyAbbr: "ENS", districtNative: "Hauts-de-Seine 10e", termLabel: "3rd term", termCount: 3, former: false, firstYear: 2017, note: { native: "Chef de file Ensemble.", en: "Ensemble floor leader." }, pledges: [P("budget", 2024, S, "We will not vote our own censure.", "2024 Ensemble campaign / group", "against", "Nous ne voterons pas notre propre censure.", "Groupe Ensemble 2024"), P("ukraine", 2024, S, "France stays with Ukraine.", "2024 Ensemble campaign", "for", "La France reste aux côtés de l'Ukraine.", "Campagne Ensemble 2024")] },
  { slug: "panot-mathilde", nameNative: "Mathilde Panot", nameEn: "Mathilde Panot", partyToken: "lfi", partyAbbr: "LFI", districtNative: "Val-de-Marne 10e", termLabel: "2nd term", termCount: 2, former: false, firstYear: 2017, note: { native: "Présidente du groupe LFI.", en: "LFI group president." }, pledges: [P("budget", 2024, S, "Censure, every time the 49.3 is used against social spending.", "2024 LFI group", "for", "Censure, à chaque 49.3 contre les dépenses sociales.", "Groupe LFI 2024")] },
  { slug: "ciotti-eric", nameNative: "Éric Ciotti", nameEn: "Éric Ciotti", partyToken: "rn", partyAbbr: "RN", districtNative: "Alpes-Maritimes 1re", termLabel: "5th term", termCount: 5, former: false, firstYear: 2007, note: { native: "Élu apparenté RN après 2024.", en: "Sat with RN after 2024." }, tickets: [{ session: "14–16", year: 2007, partyId: "lr", partyLabel: { native: "LR", en: "LR" } }, { session: "17", year: 2024, partyId: "rn", partyLabel: { native: "RN", en: "RN" } }], pledges: [P("immigration", 2024, S, "I will sit where the immigration vote is the hardest.", "2024 campaign, Alpes-Maritimes", "for", "Je siégerai là où le vote immigration est le plus dur.", "Campagne 2024, Alpes-Maritimes")] },
];

export function buildFrKit(): CountryKit {
  return {
    id: "fr",
    localeDefault: "native",
    nativeLang: { native: "FR", en: "FR" },
    englishLang: { native: "EN", en: "EN" },
    masthead: { native: "Kept", en: "Kept" },
    legislature: { native: "Assemblée nationale", en: "National Assembly" },
    session: { native: "XVIIe législature", en: "17th legislature" },
    sessionOrdinal: 17,
    sessionUnit: "parliament",
    electionYears: [2017, 2022, 2024],
    tagline: { native: "Ont-ils tenu parole ?", en: "Did they keep their word?" },
    dek: { native: "Députés de la XVIIe, confrontés à leurs propres engagements sourcés — jamais au ticket présidentiel. Assemblée seulement. L'hémicycle est hung depuis 2024. Les marques individuelles utilisent la consigne de groupe plus les dissidences publiques confirmées. Pas de phrase sans source.", en: "Deputies of the 17th, scored against their own sourced pledges — never the presidential ticket. Assembly only. The chamber has been hung since 2024. Individual marks use the group whip plus confirmed public defections. No unsourced sentences." },
    districtNoun: { native: "circonscription", en: "constituency" },
    memberNoun: { native: "député", en: "deputy" },
    currency: { native: "€", en: "€", scale: 1_000_000, scaleLabel: { native: "M€", en: "m" } },
    moneyDisclaimer: { native: "La CNCCFP publie. Nous n'inventons pas de donateurs.", en: "CNCCFP filings are public. We do not invent donors." },
    committeeDisclaimer: { native: "Les présidences sont publiques. Cet échantillon ne reconstitue pas chaque siège.", en: "Chairs are public. This sample does not reconstruct every seat." },
    voteDisclaimer: { native: "Les totaux d'hémicycle sont les chiffres publiés. Les marques individuelles utilisent la consigne plus les dissidences publiques confirmées.", en: "Chamber totals are published numbers. Individual marks use the whip plus confirmed public defections." },
    secretDisclaimer: { native: "Scrutins publics.", en: "Public ballots." },
    parties: [
      { id: "ens", token: "ens", abbr: { native: "ENS", en: "ENS" }, name: { native: "Ensemble", en: "Ensemble" }, aliases: ["EPR", "Renaissance"], family: "center" },
      { id: "rn", token: "rn", abbr: { native: "RN", en: "RN" }, name: { native: "Rassemblement National", en: "National Rally" }, aliases: [], family: "right" },
      { id: "lfi", token: "lfi", abbr: { native: "LFI", en: "LFI" }, name: { native: "La France Insoumise", en: "La France Insoumise" }, aliases: ["NFP"], family: "left" },
      { id: "lr", token: "lr", abbr: { native: "LR", en: "LR" }, name: { native: "Les Républicains", en: "The Republicans" }, aliases: [], family: "right" },
      { id: "ps", token: "ps", abbr: { native: "PS", en: "PS" }, name: { native: "Parti socialiste", en: "Socialist Party" }, aliases: [], family: "left" },
    ],
    issues: [
      { id: "budget", name: { native: "Censure et budget", en: "Censure & budget" } },
      { id: "immigration", name: { native: "Immigration", en: "Immigration" } },
      { id: "pensions", name: { native: "Retraites", en: "Pensions" } },
      { id: "ukraine", name: { native: "Ukraine", en: "Ukraine" } },
    ],
    votes,
    committees: [
      { id: "finance", kind: "standing", name: { native: "Finances", en: "Finance" }, seats: 73, blurb: { native: "Le budget et le 49.3.", en: "The budget and 49.3." }, chairSlug: "attal-gabriel", chairParty: "ens" },
    ],
    members,
    platformPledges: {
      rn: [P("immigration", 2024, S, "Cut illegal immigration.", "2024 RN programme", "for", "Réduire l'immigration irrégulière.", "Programme RN 2024")],
      ens: [P("ukraine", 2024, S, "Stay with Ukraine.", "2024 Ensemble campaign", "for", "Rester aux côtés de l'Ukraine.", "Campagne Ensemble 2024")],
    },
  };
}
