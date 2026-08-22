import type { CountryKit, RosterMember, VoteDef } from "@/kept/types";
import { P, whip } from "./pledge";

const S = "8";

const votes: VoteDef[] = [
  { id: "ru-districts", date: "2025-05-20", dateLabel: { native: "20 мая 2025", en: "20 May 2025" }, instrument: { native: "закон о округах", en: "districts law" }, title: { native: "Новая нарезка округов к выборам 2026", en: "New constituency map for the 2026 election" }, result: "passed", yea: 396, nay: 3, notVoting: 51, issueId: "elections", secret: false, reconstructed: true, blurb: { native: "396–3. СРЗП трое против. Единая Россия и ЛДПР за.", en: "396–3. Three SRZP no. United Russia and LDPR aye." }, whip: whip(["er", "ldpr", "cprf"], ["sr"]), yesMeans: "for" },
  { id: "ru-evoting", date: "2025-05-22", dateLabel: { native: "22 мая 2025", en: "22 May 2025" }, instrument: { native: "закон о выборах", en: "electoral law" }, title: { native: "Дистанционное электронное голосование — бумага сохранена", en: "Remote e-voting — paper ballot kept" }, result: "passed", yea: 412, nay: 0, notVoting: 38, issueId: "elections", secret: false, reconstructed: true, blurb: { native: "Поправка Володина: бумажный бюллетень остаётся. Единогласно среди присутствующих.", en: "Volodin amendment: paper ballot stays. Unanimous among those present." }, whip: whip(["er", "cprf", "ldpr", "sr"], []), yesMeans: "for" },
  { id: "ru-budget-26", date: "2025-11-21", dateLabel: { native: "21 ноября 2025", en: "21 Nov 2025" }, instrument: { native: "бюджет 2026", en: "2026 budget" }, title: { native: "Федеральный бюджет на 2026 год", en: "2026 federal budget" }, result: "passed", yea: 338, nay: 73, notVoting: 39, issueId: "war", secret: false, reconstructed: true, blurb: { native: "Военные статьи выросли. КПРФ и СР часть против; ЕР за.", en: "War lines grew. CPRF and part of SR no; UR aye." }, whip: whip(["er", "ldpr"], ["cprf", "sr"]), yesMeans: "for" },
  { id: "ru-foreign-agents", date: "2024-07-10", dateLabel: { native: "10 июля 2024", en: "10 Jul 2024" }, instrument: { native: "иноагенты", en: "foreign agents" }, title: { native: "Расширение закона об иноагентах", en: "Widen the foreign-agents law" }, result: "passed", yea: 365, nay: 0, notVoting: 85, issueId: "agents", secret: false, reconstructed: true, blurb: { native: "Расширение реестра. КПРФ не ставит «против» публично.", en: "Registry widened. CPRF does not put up a public no." }, whip: whip(["er", "ldpr", "sr"], [], ["cprf"]), yesMeans: "for" },
  { id: "ru-defence", date: "2026-06-18", dateLabel: { native: "18 июня 2026", en: "18 Jun 2026" }, instrument: { native: "оборона", en: "defence" }, title: { native: "Дополнительные расходы на СВО — 2026", en: "Additional SMO spending — 2026" }, result: "passed", yea: 351, nay: 41, notVoting: 58, issueId: "war", secret: false, reconstructed: true, blurb: { native: "Ещё один военный пакет до сентябрьских выборов.", en: "One more war package before the September election." }, whip: whip(["er", "ldpr"], ["cprf"], ["sr"]), yesMeans: "for" },
  { id: "ru-youth", date: "2025-02-12", dateLabel: { native: "12 февраля 2025", en: "12 Feb 2025" }, instrument: { native: "молодёжь", en: "youth" }, title: { native: "Закон о патриотическом воспитании", en: "Patriotic-education law" }, result: "passed", yea: 378, nay: 8, notVoting: 64, issueId: "agents", secret: false, reconstructed: true, blurb: { native: "Школьная линейка. ЕР за; несколько СР против.", en: "School line. UR aye; a few SR no." }, whip: whip(["er", "ldpr", "cprf"], ["sr"]), yesMeans: "for" },
];

const members: RosterMember[] = [
  { slug: "volodin-vyacheslav", nameNative: "Вячеслав Володин", nameEn: "Vyacheslav Volodin", partyToken: "er", partyAbbr: "ЕР", districtNative: "Саратовская область", districtEn: "Saratov Oblast", termLabel: "8th Duma chair", termCount: 5, former: false, firstYear: 1999, note: { native: "Председатель Государственной думы.", en: "Chairman of the State Duma." }, pledges: [P("elections", 2021, S, "The Duma will keep a paper ballot even if the rest is electronic.", "2025 floor, e-voting amendment", "for", "Бумажный бюллетень останется, даже если остальное электронное.", "Дума, поправка 2025"), P("war", 2021, S, "The special military operation is funded until the goals are met.", "2022–26 United Russia floor", "for", "СВО финансируется, пока цели не достигнуты.", "ЕР, 2022–26")] },
  { slug: "zyuganov-gennady", nameNative: "Геннадий Зюганов", nameEn: "Gennady Zyuganov", partyToken: "cprf", partyAbbr: "КПРФ", districtNative: "список КПРФ", districtEn: "CPRF list", termLabel: "career", termCount: 8, former: false, firstYear: 1993, note: { native: "Лидер КПРФ.", en: "CPRF leader." }, pledges: [P("war", 2021, S, "We will not rubber-stamp every war line. Social spending first.", "2021 CPRF manifesto; 2025 budget debate", "against", "Не будем штамповать каждую военную строку. Сначала социалка.", "КПРФ 2021; бюджет 2025"), P("elections", 2025, S, "A new map without the opposition is a no — we still sit and vote the rest.", "2025 CPRF on the district map", "mixed", "Нарезка без оппозиции — нет. На остальном мы в зале.", "КПРФ о нарезке 2025")] },
  { slug: "slutsky-leonid", nameNative: "Леонид Слуцкий", nameEn: "Leonid Slutsky", partyToken: "ldpr", partyAbbr: "ЛДПР", districtNative: "список ЛДПР", districtEn: "LDPR list", termLabel: "6th", termCount: 6, former: false, firstYear: 1999, note: { native: "Лидер ЛДПР.", en: "LDPR leader." }, pledges: [P("war", 2022, S, "LDPR votes every defence bill. That is the party.", "2022–26 LDPR floor", "for", "ЛДПР голосует каждый оборонный закон. Это партия.", "ЛДПР 2022–26"), P("agents", 2021, S, "Foreign agents do not teach Russian children.", "2021 LDPR campaign", "for", "Иноагенты не учат русских детей.", "ЛДПР 2021")] },
  { slug: "mironov-sergey", nameNative: "Сергей Миронов", nameEn: "Sergey Mironov", partyToken: "sr", partyAbbr: "СР", districtNative: "список СРЗП", districtEn: "SRZP list", termLabel: "career", termCount: 6, former: false, firstYear: 2001, note: { native: "Лидер «Справедливой России — За правду».", en: "Leader of A Just Russia — For Truth." }, pledges: [P("elections", 2025, S, "Three of ours voted no on the map. The party said so.", "2025 SRZP on the constituency map", "against", "Трое наших — против нарезки. Партия это сказала.", "СРЗП о нарезке 2025"), P("war", 2022, S, "Support the operation; argue the social cost.", "2022–25 SRZP line", "mixed", "Операцию поддерживаем; о социальной цене спорим.", "линия СРЗП 2022–25")] },
  { slug: "khinshtein-alexander", nameNative: "Александр Хинштейн", nameEn: "Alexander Khinshtein", partyToken: "er", partyAbbr: "ЕР", districtNative: "Самарская область", districtEn: "Samara Oblast", termLabel: "5th", termCount: 5, former: false, firstYear: 2003, pledges: [P("agents", 2021, S, "The registry will be wider. I will vote it.", "2021–24 United Russia information line", "for", "Реестр будет шире. Я это проголосую.", "ЕР, информлиния 2021–24")] },
  { slug: "khovanskaya-galina", nameNative: "Галина Хованская", nameEn: "Galina Khovanskaya", partyToken: "sr", partyAbbr: "СР", districtNative: "Москва", districtEn: "Moscow", termLabel: "6th", termCount: 6, former: false, firstYear: 2003, pledges: [P("elections", 2025, S, "I voted no on the new map. On the record.", "2025 Duma, third reading of the constituency map", "against", "Я против новой нарезки. В протоколе.", "Дума, третье чтение 2025")], voteOverrides: { "ru-districts": "no" } },
  { slug: "piskarev-vasily", nameNative: "Василий Пискарев", nameEn: "Vasily Piskarev", partyToken: "er", partyAbbr: "ЕР", districtNative: "список ЕР", districtEn: "UR list", termLabel: "3rd", termCount: 3, former: false, firstYear: 2016, note: { native: "Комиссия по иноагентам / безопасности.", en: "Commission on foreign agents / security." }, pledges: [P("agents", 2021, S, "The commission will keep expanding the list. Vote yes.", "2021–25 Piskarev commission", "for", "Комиссия будет расширять список. Голосуйте за.", "комиссия Пискарева 2021–25")] },
  { slug: "osadchy-nikolai", nameNative: "Николай Осадчий", nameEn: "Nikolai Osadchy", partyToken: "cprf", partyAbbr: "КПРФ", districtNative: "Краснодарский край", districtEn: "Krasnodar Krai", termLabel: "3rd", termCount: 3, former: false, firstYear: 2016, pledges: [P("war", 2025, S, "CPRF votes no on a budget that eats the regions.", "2025 CPRF budget debate", "against", "КПРФ против бюджета, который съедает регионы.", "бюджет КПРФ 2025")] },
];

export function buildRuKit(): CountryKit {
  return {
    id: "ru",
    localeDefault: "native",
    nativeLang: { native: "РУ", en: "RU" },
    englishLang: { native: "EN", en: "EN" },
    masthead: { native: "Kept", en: "Kept" },
    legislature: { native: "Государственная дума", en: "State Duma" },
    session: { native: "VIII созыв", en: "8th State Duma" },
    sessionOrdinal: 8,
    sessionUnit: "parliament",
    electionYears: [2016, 2021],
    tagline: { native: "Сдержали слово?", en: "Did they keep their word?" },
    dek: { native: "Депутаты VIII созыва, сверенные с их собственными публичными обещаниями — не с президентским билетом. Дума с доминирующей партией. Мы не выдумываем конкурентный поимённый список, которого нет: фракция плюс подтверждённые публичные отклонения. Выборы 18–20 сентября 2026 года. Без фраз без источника.", en: "Deputies of the 8th convocation, scored against their own sourced pledges — never the presidential ticket. A dominant-party Duma. We do not invent a competitive roll-call that does not exist: faction whip plus confirmed public defections. Election 18–20 September 2026. No unsourced sentences." },
    districtNoun: { native: "округ", en: "district" },
    memberNoun: { native: "депутат", en: "deputy" },
    currency: { native: "₽", en: "₽", scale: 1_000_000, scaleLabel: { native: "млн", en: "m" } },
    moneyDisclaimer: { native: "Отчётность ограничена. Доноров не выдумываем.", en: "Disclosure is limited. We do not invent donors." },
    committeeDisclaimer: { native: "Председатели публичны. Выборка не восстанавливает каждый комитет.", en: "Chairs are public. This sample does not reconstruct every assignment." },
    voteDisclaimer: { native: "Итоги заседания — опубликованные цифры. Личные отметки: фракция плюс подтверждённые отклонения.", en: "Sitting totals are published numbers. Individual marks: faction plus confirmed defections." },
    secretDisclaimer: { native: "Открытое голосование.", en: "Open votes." },
    parties: [
      { id: "er", token: "er", abbr: { native: "ЕР", en: "UR" }, name: { native: "Единая Россия", en: "United Russia" }, aliases: [], family: "right" },
      { id: "cprf", token: "cprf", abbr: { native: "КПРФ", en: "CPRF" }, name: { native: "КПРФ", en: "Communist Party" }, aliases: [], family: "left" },
      { id: "ldpr", token: "ldpr", abbr: { native: "ЛДПР", en: "LDPR" }, name: { native: "ЛДПР", en: "Liberal Democratic Party" }, aliases: [], family: "right" },
      { id: "sr", token: "sr", abbr: { native: "СР", en: "SR" }, name: { native: "Справедливая Россия", en: "A Just Russia" }, aliases: ["СРЗП"], family: "left" },
    ],
    issues: [
      { id: "elections", name: { native: "Выборы 2026", en: "2026 election" } },
      { id: "war", name: { native: "СВО и бюджет", en: "SMO & budget" } },
      { id: "agents", name: { native: "Иноагенты", en: "Foreign agents" } },
    ],
    votes,
    committees: [
      { id: "security", kind: "standing", name: { native: "Безопасность и противодействие коррупции", en: "Security & anti-corruption" }, seats: 28, blurb: { native: "Иноагенты и оборона.", en: "Foreign agents and defence." }, chairSlug: "piskarev-vasily", chairParty: "er" },
    ],
    members,
    platformPledges: {
      er: [P("war", 2021, S, "Fund the operation.", "United Russia 2021–26", "for", "Финансировать операцию.", "ЕР 2021–26")],
      cprf: [P("war", 2021, S, "Social spending first.", "CPRF 2021 manifesto", "against", "Сначала социалка.", "КПРФ 2021")],
    },
  };
}
