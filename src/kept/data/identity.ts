import type { Copy, Party } from "@/kept/types";

/** Legislature-level identity. No members, no quotes. */
export interface IdentityFacts {
  session: Copy;
  electionYears: number[];
  parties: Party[];
}

function p(
  id: string,
  token: string,
  abbrN: string,
  abbrE: string,
  nameN: string,
  nameE: string,
  family: Party["family"],
  aliases: string[] = [],
): Party {
  return { id, token, abbr: { native: abbrN, en: abbrE }, name: { native: nameN, en: nameE }, aliases, family };
}

/** G20-ish identity desks. Party names are public registries, not a scoring corpus. */
export const IDENTITY: Record<string, IdentityFacts> = {
  ar: {
    session: { native: "Período 2023–2027", en: "2023–2027 Chamber" },
    electionYears: [2019, 2021, 2023],
    parties: [
      p("lla", "lla", "LLA", "LLA", "La Libertad Avanza", "La Libertad Avanza", "right"),
      p("uxp", "uxp", "UxP", "UxP", "Unión por la Patria", "Union for the Homeland", "left"),
      p("pro", "pro", "PRO", "PRO", "Propuesta Republicana", "Republican Proposal", "right"),
      p("ucr", "ucr", "UCR", "UCR", "Unión Cívica Radical", "Radical Civic Union", "center"),
    ],
  },
  au: {
    session: { native: "48th Parliament", en: "48th Parliament" },
    electionYears: [2016, 2019, 2022, 2025],
    parties: [
      p("alp", "alp", "ALP", "ALP", "Australian Labor Party", "Australian Labor Party", "left"),
      p("lib", "lib", "Lib.", "Lib.", "Liberal Party", "Liberal Party", "right"),
      p("nat", "nat", "Nat.", "Nat.", "National Party", "National Party", "right"),
      p("grn", "grn", "Greens", "Greens", "Australian Greens", "Australian Greens", "left"),
    ],
  },
  br: {
    session: { native: "57ª Legislatura", en: "57th Legislature" },
    electionYears: [2018, 2022],
    parties: [
      p("pt", "pt", "PT", "PT", "Partido dos Trabalhadores", "Workers' Party", "left"),
      p("pl", "pl", "PL", "PL", "Partido Liberal", "Liberal Party", "right"),
      p("mdb", "mdb", "MDB", "MDB", "Movimento Democrático Brasileiro", "Brazilian Democratic Movement", "center"),
      p("uniao", "uniao", "UNIÃO", "UNIÃO", "União Brasil", "Brazil Union", "right"),
    ],
  },
  cn: {
    session: { native: "第十四届全国人民代表大会", en: "14th National People's Congress" },
    electionYears: [2018, 2023],
    parties: [
      p("ccp", "ccp", "中共", "CPC", "中国共产党", "Communist Party of China", "other", ["CPC", "CCP"]),
    ],
  },
  fr: {
    session: { native: "XVIIe législature", en: "17th legislature" },
    electionYears: [2017, 2022, 2024],
    parties: [
      p("ens", "ens", "ENS", "ENS", "Ensemble", "Ensemble", "center"),
      p("rn", "rn", "RN", "RN", "Rassemblement National", "National Rally", "right"),
      p("lfi", "lfi", "LFI", "LFI", "La France Insoumise", "La France Insoumise", "left"),
      p("lr", "lr", "LR", "LR", "Les Républicains", "The Republicans", "right"),
      p("ps", "ps", "PS", "PS", "Parti socialiste", "Socialist Party", "left"),
    ],
  },
  de: {
    session: { native: "21. Bundestag", en: "21st Bundestag" },
    electionYears: [2017, 2021, 2025],
    parties: [
      p("union", "union", "CDU/CSU", "CDU/CSU", "CDU/CSU", "CDU/CSU", "right"),
      p("spd", "spd", "SPD", "SPD", "Sozialdemokratische Partei", "Social Democratic Party", "left"),
      p("gruene", "grn", "Grüne", "Greens", "Bündnis 90/Die Grünen", "Alliance 90/The Greens", "left"),
      p("afd", "afd", "AfD", "AfD", "Alternative für Deutschland", "Alternative for Germany", "right"),
      p("fdp", "fdp", "FDP", "FDP", "Freie Demokratische Partei", "Free Democratic Party", "center"),
      p("linke", "linke", "Linke", "Left", "Die Linke", "The Left", "left"),
    ],
  },
  in: {
    session: { native: "18वीं लोकसभा", en: "18th Lok Sabha" },
    electionYears: [2014, 2019, 2024],
    parties: [
      p("bjp", "bjp", "भाजपा", "BJP", "भारतीय जनता पार्टी", "Bharatiya Janata Party", "right"),
      p("inc", "inc", "कांग्रेस", "INC", "भारतीय राष्ट्रीय कांग्रेस", "Indian National Congress", "center"),
      p("aap", "aap", "आप", "AAP", "आम आदमी पार्टी", "Aam Aadmi Party", "center"),
      p("tmc", "tmc", "TMC", "TMC", "All India Trinamool Congress", "All India Trinamool Congress", "center"),
    ],
  },
  il: {
    session: { native: "הכנסת ה-25", en: "25th Knesset" },
    electionYears: [2019, 2021, 2022],
    parties: [
      p("likud", "likud", "ליכוד", "Likud", "הליכוד", "Likud", "right"),
      p("yesh", "yesh", "יש עתיד", "Yesh Atid", "יש עתיד", "Yesh Atid", "center"),
      p("nu", "nu", "מחנה הממלכתי", "National Unity", "המחנה הממלכתי", "National Unity", "center"),
      p("shas", "shas", "ש״ס", "Shas", "ש״ס", "Shas", "right"),
    ],
  },
  jp: {
    session: { native: "第50回衆議院", en: "50th House of Representatives" },
    electionYears: [2017, 2021, 2024],
    parties: [
      p("ldp", "ldp", "自民", "LDP", "自由民主党", "Liberal Democratic Party", "right"),
      p("cdp", "cdp", "立憲", "CDP", "立憲民主党", "Constitutional Democratic Party", "left"),
      p("ishin", "ishin", "維新", "Ishin", "日本維新の会", "Japan Innovation Party", "right"),
      p("komei", "komei", "公明", "Komeito", "公明党", "Komeito", "center"),
    ],
  },
  mx: {
    session: { native: "LXVI Legislatura", en: "66th Legislature" },
    electionYears: [2018, 2021, 2024],
    parties: [
      p("morena", "morena", "Morena", "Morena", "Movimiento Regeneración Nacional", "National Regeneration Movement", "left"),
      p("pan", "pan", "PAN", "PAN", "Partido Acción Nacional", "National Action Party", "right"),
      p("pri", "pri", "PRI", "PRI", "Partido Revolucionario Institucional", "Institutional Revolutionary Party", "center"),
      p("mc", "mc", "MC", "MC", "Movimiento Ciudadano", "Citizens' Movement", "center"),
    ],
  },
  ng: {
    session: { native: "10th National Assembly", en: "10th National Assembly" },
    electionYears: [2019, 2023],
    parties: [
      p("apc", "apc", "APC", "APC", "All Progressives Congress", "All Progressives Congress", "right"),
      p("pdp", "pdp", "PDP", "PDP", "People's Democratic Party", "People's Democratic Party", "center"),
      p("lp", "lp", "LP", "LP", "Labour Party", "Labour Party", "left"),
    ],
  },
  ru: {
    session: { native: "VIII созыв", en: "8th State Duma" },
    electionYears: [2016, 2021],
    parties: [
      p("er", "er", "ЕР", "UR", "Единая Россия", "United Russia", "right"),
      p("cprf", "cprf", "КПРФ", "CPRF", "КПРФ", "Communist Party", "left"),
      p("ldpr", "ldpr", "ЛДПР", "LDPR", "ЛДПР", "Liberal Democratic Party", "right"),
      p("sr", "sr", "СР", "SR", "Справедливая Россия", "A Just Russia", "left"),
    ],
  },
  za: {
    session: { native: "7th Parliament", en: "7th Parliament" },
    electionYears: [2014, 2019, 2024],
    parties: [
      p("anc", "anc", "ANC", "ANC", "African National Congress", "African National Congress", "left"),
      p("da", "da", "DA", "DA", "Democratic Alliance", "Democratic Alliance", "center"),
      p("mk", "mk", "MK", "MK", "uMkhonto weSizwe", "uMkhonto weSizwe", "left"),
      p("eff", "eff", "EFF", "EFF", "Economic Freedom Fighters", "Economic Freedom Fighters", "left"),
    ],
  },
  tr: {
    session: { native: "28. dönem", en: "28th Parliament" },
    electionYears: [2018, 2023],
    parties: [
      p("akp", "akp", "AKP", "AKP", "Adalet ve Kalkınma Partisi", "Justice and Development Party", "right"),
      p("chp", "chp", "CHP", "CHP", "Cumhuriyet Halk Partisi", "Republican People's Party", "left"),
      p("mhp", "mhp", "MHP", "MHP", "Milliyetçi Hareket Partisi", "Nationalist Movement Party", "right"),
      p("dem", "dem", "DEM", "DEM", "DEM Parti", "DEM Party", "left"),
      p("iyi", "iyi", "İYİ", "İYİ", "İYİ Parti", "Good Party", "center"),
    ],
  },
  gb: {
    session: { native: "59th Parliament", en: "59th Parliament" },
    electionYears: [2015, 2017, 2019, 2024],
    parties: [
      p("lab", "lab", "Lab.", "Lab.", "Labour", "Labour", "left"),
      p("con", "con", "Con.", "Con.", "Conservative", "Conservative", "right"),
      p("ld", "ld", "LD", "LD", "Liberal Democrats", "Liberal Democrats", "center"),
      p("snp", "snp", "SNP", "SNP", "Scottish National Party", "Scottish National Party", "other"),
      p("ref", "reform", "Reform", "Reform", "Reform UK", "Reform UK", "right"),
    ],
  },
  tw: {
    session: { native: "第11屆立法院", en: "11th Legislative Yuan" },
    electionYears: [2016, 2020, 2024],
    parties: [
      p("dpp", "dpp", "民進黨", "DPP", "民主進步黨", "Democratic Progressive Party", "left"),
      p("kmt", "kmt", "國民黨", "KMT", "中國國民黨", "Kuomintang", "right"),
      p("tpp", "tpp", "民眾黨", "TPP", "台灣民眾黨", "Taiwan People's Party", "center"),
    ],
  },
};
