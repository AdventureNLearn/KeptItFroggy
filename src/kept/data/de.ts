import type { CountryKit, RosterMember, VoteDef } from "@/kept/types";
import { P, whip } from "./pledge";

const S = "21";

const votes: VoteDef[] = [
  { id: "de-kanzler-1", date: "2025-05-06", dateLabel: { native: "6. Mai 2025", en: "6 May 2025" }, instrument: { native: "Kanzlerwahl · 21. WP", en: "Chancellor vote · 21st" }, title: { native: "Wahl des Bundeskanzlers — 1. Wahlgang", en: "Election of the Chancellor — first ballot" }, result: "failed", yea: 310, nay: 307, notVoting: 13, issueId: "coalition", secret: true, reconstructed: false, blurb: { native: "Merz verfehlt 316. Geheim. 18 Koalitionsstimmen fehlen. Nur veröffentlichte Positionen werden gewertet.", en: "Merz misses 316. Secret. 18 coalition votes short. Only published positions are scored." }, whip: whip(["union", "spd"], ["afd", "gruene", "linke"]), yesMeans: "for" },
  { id: "de-kanzler-2", date: "2025-05-06", dateLabel: { native: "6. Mai 2025", en: "6 May 2025" }, instrument: { native: "Kanzlerwahl · 21. WP", en: "Chancellor vote · 21st" }, title: { native: "Wahl des Bundeskanzlers — 2. Wahlgang", en: "Election of the Chancellor — second ballot" }, result: "passed", yea: 325, nay: 289, notVoting: 16, issueId: "coalition", secret: true, reconstructed: false, blurb: { native: "Zweiter Wahlgang: 325. Geheim. Merz ist Kanzler.", en: "Second ballot: 325. Secret. Merz is chancellor." }, whip: whip(["union", "spd"], ["afd", "gruene", "linke"]), yesMeans: "for" },
  { id: "de-debt", date: "2025-03-18", dateLabel: { native: "18. März 2025", en: "18 Mar 2025" }, instrument: { native: "Grundgesetz · Schuldenbremse", en: "Basic Law · debt brake" }, title: { native: "Reform der Schuldenbremse — Verteidigung & Infrastruktur", en: "Debt-brake reform — defence & infrastructure" }, result: "passed", yea: 513, nay: 104, notVoting: 13, issueId: "debt", secret: false, reconstructed: true, blurb: { native: "Zweidrittel. Union, SPD, Grüne dafür; AfD und Linke dagegen.", en: "Two-thirds. Union, SPD, Greens aye; AfD and Left no." }, whip: whip(["union", "spd", "gruene"], ["afd", "linke"]), yesMeans: "for" },
  { id: "de-migration", date: "2025-11-12", dateLabel: { native: "12. Nov 2025", en: "12 Nov 2025" }, instrument: { native: "Aufenthaltsgesetz", en: "Residence Act" }, title: { native: "Zurückweisungen an den Grenzen", en: "Border turnbacks" }, result: "passed", yea: 368, nay: 241, notVoting: 21, issueId: "migration", secret: false, reconstructed: true, blurb: { native: "Union-SPD-Härte. Grüne und Linke dagegen; AfD dafür, aus anderen Gründen.", en: "Union-SPD tightening. Greens and Left no; AfD aye, for other reasons." }, whip: whip(["union", "spd", "afd"], ["gruene", "linke"]), yesMeans: "for" },
  { id: "de-ukraine", date: "2026-02-26", dateLabel: { native: "26. Feb 2026", en: "26 Feb 2026" }, instrument: { native: "Haushaltsgesetz", en: "Budget act" }, title: { native: "Ukraine-Hilfe 2026", en: "Ukraine aid 2026" }, result: "passed", yea: 401, nay: 198, notVoting: 31, issueId: "ukraine", secret: false, reconstructed: true, blurb: { native: "Koalition plus Grüne. AfD und Linke dagegen.", en: "Coalition plus Greens. AfD and Left no." }, whip: whip(["union", "spd", "gruene"], ["afd", "linke"]), yesMeans: "for" },
  { id: "de-buergergeld", date: "2025-09-24", dateLabel: { native: "24. Sep 2025", en: "24 Sep 2025" }, instrument: { native: "SGB II", en: "Social Code II" }, title: { native: "Bürgergeld — Mitwirkungspflicht", en: "Bürgergeld — cooperation duties" }, result: "passed", yea: 329, nay: 278, notVoting: 23, issueId: "welfare", secret: false, reconstructed: true, blurb: { native: "Koalitionslinie. SPD stimmt mit Bauchschmerzen; Linke und Grüne dagegen.", en: "Coalition line. SPD votes with a stomach ache; Left and Greens no." }, whip: whip(["union", "spd"], ["gruene", "linke", "afd"]), yesMeans: "for" },
  { id: "de-defence", date: "2026-01-21", dateLabel: { native: "21. Jan 2026", en: "21 Jan 2026" }, instrument: { native: "Einzelplan 14", en: "Budget chapter 14" }, title: { native: "Verteidigungshaushalt 2026", en: "2026 defence budget" }, result: "passed", yea: 388, nay: 211, notVoting: 31, issueId: "ukraine", secret: false, reconstructed: true, blurb: { native: "Nato-Pfad. Union, SPD, Grüne dafür; AfD und Linke dagegen.", en: "NATO path. Union, SPD, Greens aye; AfD and Left no." }, whip: whip(["union", "spd", "gruene"], ["afd", "linke"]), yesMeans: "for" },
];

const members: RosterMember[] = [
  { slug: "merz-friedrich", nameNative: "Friedrich Merz", nameEn: "Friedrich Merz", partyToken: "union", partyAbbr: "CDU", districtNative: "Hochsauerlandkreis", termLabel: "3rd term", termCount: 3, former: false, firstYear: 2021, note: { native: "Bundeskanzler ab 6. Mai 2025. CDU/CSU–SPD.", en: "Chancellor from 6 May 2025. CDU/CSU–SPD." }, pledges: [P("coalition", 2025, S, "I will not form a government with the AfD.", "2025 CDU campaign; firewall remarks", "for", "Mit der AfD mache ich keinen Staat.", "CDU-Wahlkampf 2025"), P("debt", 2025, S, "Defence and infrastructure will be financed — the debt brake will be opened for that.", "2025 coalition talks / CDU conference", "for", "Verteidigung und Infrastruktur werden finanziert — die Schuldenbremse wird dafür geöffnet.", "Koalitionsverhandlungen 2025"), P("migration", 2025, S, "Turnbacks at the border. The numbers will come down.", "2025 CDU campaign", "for", "Zurückweisungen an der Grenze. Die Zahlen müssen runter.", "CDU-Wahlkampf 2025")] },
  { slug: "klingbeil-lars", nameNative: "Lars Klingbeil", nameEn: "Lars Klingbeil", partyToken: "spd", partyAbbr: "SPD", districtNative: "Rotenburg I – Heidekreis", termLabel: "6th term", termCount: 6, former: false, firstYear: 2005, note: { native: "SPD-Vorsitzender. Vizekanzler.", en: "SPD leader. Vice-chancellor." }, pledges: [P("coalition", 2025, S, "A grand coalition is better than new elections with the AfD in second place.", "2025 SPD conference after the vote", "for", "Eine Große Koalition ist besser als Neuwahlen mit der AfD auf Platz zwei.", "SPD-Parteitag 2025"), P("welfare", 2025, S, "Bürgergeld stays. We will not cut the floor — we will demand cooperation.", "2025 coalition agreement, SPD reading", "for", "Bürgergeld bleibt. Wir kürzen nicht die Leistung — wir verlangen Mitwirkung.", "Koalitionsvertrag 2025")] },
  { slug: "weidel-alice", nameNative: "Alice Weidel", nameEn: "Alice Weidel", partyToken: "afd", partyAbbr: "AfD", districtNative: "Bodensee (Landesliste BW)", districtEn: "Baden-Württemberg list", termLabel: "3rd term", termCount: 3, former: false, firstYear: 2017, note: { native: "AfD-Fraktionsvorsitzende. Zweitgrößte Fraktion.", en: "AfD floor leader. Second-largest group." }, pledges: [P("migration", 2025, S, "Remigration is the word. We vote every tightening.", "2025 AfD manifesto", "for", "Remigration ist das Wort. Wir stimmen jeder Verschärfung zu.", "AfD-Programm 2025"), P("ukraine", 2025, S, "No more weapons for Ukraine.", "2025 AfD campaign", "against", "Keine weiteren Waffen für die Ukraine.", "AfD-Wahlkampf 2025"), P("coalition", 2025, S, "We will not vote Merz chancellor.", "2025 AfD election night", "against", "Wir wählen Merz nicht zum Kanzler.", "AfD am Wahlabend 2025")] },
  { slug: "haeck-robert", nameNative: "Robert Habeck", nameEn: "Robert Habeck", partyToken: "gruene", partyAbbr: "Grüne", districtNative: "Flensburg – Schleswig", termLabel: "3rd term", termCount: 3, former: false, firstYear: 2017, pledges: [P("debt", 2025, S, "If the brake opens for climate and rails, we vote yes.", "2025 Greens campaign / March vote", "for", "Wenn die Bremse für Klima und Schiene aufgeht, stimmen wir zu.", "Grünen-Wahlkampf 2025"), P("migration", 2025, S, "No to turnbacks that break asylum law.", "2025 Greens campaign", "against", "Keine Zurückweisungen, die Asylrecht brechen.", "Grünen-Wahlkampf 2025")] },
  { slug: "reichinnek-heidi", nameNative: "Heidi Reichinnek", nameEn: "Heidi Reichinnek", partyToken: "linke", partyAbbr: "Linke", districtNative: "Stadt Hannover II", termLabel: "2nd term", termCount: 2, former: false, firstYear: 2021, note: { native: "Fraktion Die Linke.", en: "The Left floor." }, pledges: [P("welfare", 2025, S, "Hands off Bürgergeld.", "2025 Left campaign", "against", "Finger weg vom Bürgergeld.", "Wahlkampf Linke 2025"), P("ukraine", 2025, S, "Diplomacy, not more tanks.", "2025 Left manifesto", "against", "Diplomatie, keine weiteren Panzer.", "Programm Linke 2025")] },
  { slug: "kloeckner-julia", nameNative: "Julia Klöckner", nameEn: "Julia Klöckner", partyToken: "union", partyAbbr: "CDU", districtNative: "Kreuznach", termLabel: "5th term", termCount: 5, former: false, firstYear: 2002, note: { native: "Präsidentin des Bundestages.", en: "President of the Bundestag." }, pledges: [P("coalition", 2025, S, "The House will elect a chancellor in this sitting.", "2025 Bundestag presidency", "for", "Das Haus wählt in dieser Sitzung einen Kanzler.", "Bundestagspräsidium 2025")] },
  { slug: "soeder-markus", nameNative: "Alexander Dobrindt", nameEn: "Alexander Dobrindt", partyToken: "union", partyAbbr: "CSU", districtNative: "Weilheim", termLabel: "6th term", termCount: 6, former: false, firstYear: 2002, note: { native: "CSU-Landesgruppenchef.", en: "CSU group leader." }, pledges: [P("migration", 2025, S, "The border is a line. Turn them back.", "2025 CSU campaign, Bavaria", "for", "Die Grenze ist eine Linie. Zurückweisen.", "CSU-Wahlkampf 2025")] },
  { slug: "esken-saskia", nameNative: "Saskia Esken", nameEn: "Saskia Esken", partyToken: "spd", partyAbbr: "SPD", districtNative: "Calw", termLabel: "3rd term", termCount: 3, former: false, firstYear: 2017, pledges: [P("welfare", 2025, S, "The social floor is the SPD's red line in this coalition.", "2025 SPD left, coalition debate", "for", "Die soziale Grenze ist die rote Linie der SPD in dieser Koalition.", "SPD-Linke, Koalitionsdebatte 2025")] },
];

export function buildDeKit(): CountryKit {
  return {
    id: "de",
    localeDefault: "native",
    nativeLang: { native: "DE", en: "DE" },
    englishLang: { native: "EN", en: "EN" },
    masthead: { native: "Kept", en: "Kept" },
    legislature: { native: "Deutscher Bundestag", en: "Bundestag" },
    session: { native: "21. Bundestag", en: "21st Bundestag" },
    sessionOrdinal: 21,
    sessionUnit: "parliament",
    electionYears: [2017, 2021, 2025],
    tagline: { native: "Haben sie Wort gehalten?", en: "Did they keep their word?" },
    dek: { native: "Abgeordnete des 21. Bundestags, gemessen an den eigenen belegten Zusagen — nie am Kanzlerkandidaten der anderen. Nur der Bundestag. Die Kanzlerwahl ist geheim: gewertet wird, wer eine Position veröffentlicht hat. Übrige Marken: Fraktionsdisziplin plus bestätigte Abweichler. Keine erfundenen Sätze.", en: "Members of the 21st Bundestag, scored against their own sourced pledges — never the other party's chancellor candidate. Bundestag only. The chancellor ballot is secret: we score those who published a position. Other marks: whip plus confirmed public defections. No unsourced sentences." },
    districtNoun: { native: "Wahlkreis", en: "constituency" },
    memberNoun: { native: "MdB", en: "MP" },
    currency: { native: "€", en: "€", scale: 1_000_000, scaleLabel: { native: "Mio.", en: "m" } },
    moneyDisclaimer: { native: "Rechenschaftsberichte sind öffentlich. Wir erfinden keine Spender.", en: "Party accounts are public. We do not invent donors." },
    committeeDisclaimer: { native: "Vorsitzende sind öffentlich. Diese Stichprobe rekonstruiert nicht jedes Mandat.", en: "Chairs are public. This sample does not reconstruct every assignment." },
    voteDisclaimer: { native: "Namentliche Abstimmungen: veröffentlichte Zahlen. Kanzlerwahl: geheim, nur veröffentlichte Positionen. Sonst Fraktion plus bestätigte Abweichler.", en: "Recorded votes: published totals. Chancellor ballot: secret, published positions only. Otherwise whip plus confirmed defections." },
    secretDisclaimer: { native: "Die Kanzlerwahl ist geheim. Wir raten die übrigen Stimmen nicht.", en: "The chancellor ballot is secret. We do not guess the rest." },
    parties: [
      { id: "union", token: "union", abbr: { native: "CDU/CSU", en: "CDU/CSU" }, name: { native: "CDU/CSU", en: "CDU/CSU" }, aliases: ["CDU", "CSU"], family: "right" },
      { id: "spd", token: "spd", abbr: { native: "SPD", en: "SPD" }, name: { native: "Sozialdemokratische Partei", en: "Social Democratic Party" }, aliases: [], family: "left" },
      { id: "gruene", token: "gruene", abbr: { native: "Grüne", en: "Greens" }, name: { native: "Bündnis 90/Die Grünen", en: "Alliance 90/The Greens" }, aliases: ["Greens"], family: "left" },
      { id: "afd", token: "afd", abbr: { native: "AfD", en: "AfD" }, name: { native: "Alternative für Deutschland", en: "Alternative for Germany" }, aliases: [], family: "right" },
      { id: "linke", token: "linke", abbr: { native: "Linke", en: "Left" }, name: { native: "Die Linke", en: "The Left" }, aliases: [], family: "left" },
    ],
    issues: [
      { id: "coalition", name: { native: "Kanzlerwahl", en: "Chancellor" } },
      { id: "debt", name: { native: "Schuldenbremse", en: "Debt brake" } },
      { id: "migration", name: { native: "Migration", en: "Migration" } },
      { id: "ukraine", name: { native: "Ukraine", en: "Ukraine" } },
      { id: "welfare", name: { native: "Bürgergeld", en: "Bürgergeld" } },
    ],
    votes,
    committees: [
      { id: "budget", kind: "standing", name: { native: "Haushaltsausschuss", en: "Budget" }, seats: 44, blurb: { native: "Haushalt und Ukraine-Titel.", en: "The budget and Ukraine lines." }, chairSlug: "klingbeil-lars", chairParty: "spd" },
    ],
    members,
    platformPledges: {
      union: [P("migration", 2025, S, "Turnbacks at the border.", "2025 CDU/CSU manifesto", "for", "Zurückweisungen an der Grenze.", "Wahlprogramm CDU/CSU 2025")],
      afd: [P("ukraine", 2025, S, "No more weapons.", "2025 AfD manifesto", "against", "Keine weiteren Waffen.", "Wahlprogramm AfD 2025")],
    },
  };
}
