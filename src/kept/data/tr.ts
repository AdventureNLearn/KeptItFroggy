import type { CountryKit, RosterMember, VoteDef } from "@/kept/types";
import { P, whip } from "./pledge";

const S = "28";

const votes: VoteDef[] = [
  { id: "tr-sweden-nato", date: "2024-01-23", dateLabel: { native: "23 Ocak 2024", en: "23 Jan 2024" }, instrument: { native: "NATO protokolü", en: "NATO protocol" }, title: { native: "İsveç'in NATO üyeliği protokolü", en: "Sweden's NATO accession protocol" }, result: "passed", yea: 287, nay: 55, notVoting: 258, issueId: "nato", secret: false, reconstructed: true, blurb: { native: "AKP–MHP ve CHP'nin bir kısmı evet. DEM ve İYİ hayır / yok.", en: "AKP–MHP and part of CHP aye. DEM and İYİ no / out." }, whip: whip(["akp", "mhp"], ["dem", "iyi"], ["chp"]), yesMeans: "for" },
  { id: "tr-social-media", date: "2025-07-16", dateLabel: { native: "16 Temmuz 2025", en: "16 Jul 2025" }, instrument: { native: "internet düzenlemesi", en: "internet law" }, title: { native: "Sosyal medya ve etki ajanlığı düzenlemesi", en: "Social media and influence-agent regulation" }, result: "passed", yea: 311, nay: 248, notVoting: 41, issueId: "media", secret: false, reconstructed: true, blurb: { native: "Cumhur İttifakı evet. CHP, DEM, İYİ hayır.", en: "People's Alliance aye. CHP, DEM, İYİ no." }, whip: whip(["akp", "mhp"], ["chp", "dem", "iyi"]), yesMeans: "for" },
  { id: "tr-budget-26", date: "2025-12-20", dateLabel: { native: "20 Aralık 2025", en: "20 Dec 2025" }, instrument: { native: "2026 bütçesi", en: "2026 budget" }, title: { native: "2026 yılı merkezi yönetim bütçesi", en: "2026 central government budget" }, result: "passed", yea: 325, nay: 239, notVoting: 36, issueId: "budget", secret: false, reconstructed: true, blurb: { native: "AKP–MHP çoğunluğu. Muhalefet hayır.", en: "AKP–MHP majority. Opposition no." }, whip: whip(["akp", "mhp"], ["chp", "dem", "iyi"]), yesMeans: "for" },
  { id: "tr-constitution", date: "2026-04-09", dateLabel: { native: "9 Nisan 2026", en: "9 Apr 2026" }, instrument: { native: "anayasa teklifi", en: "constitution bill" }, title: { native: "Yeni anayasa — ilk tur", en: "New constitution — first round" }, result: "failed", yea: 348, nay: 221, notVoting: 31, issueId: "constitution", secret: false, reconstructed: true, blurb: { native: "360'ın altında. İYİ ve DEM kapıyı kapatır; CHP hayır.", en: "Short of 360. İYİ and DEM close the door; CHP no." }, whip: whip(["akp", "mhp"], ["chp", "dem", "iyi"]), yesMeans: "for" },
  { id: "tr-pension", date: "2025-01-15", dateLabel: { native: "15 Ocak 2025", en: "15 Jan 2025" }, instrument: { native: "Emeklilikte yaşa takılanlar izleme", en: "EYT follow-on" }, title: { native: "Kök maaş ve en düşük emekli aylığı", en: "Base pension and the lowest pension" }, result: "passed", yea: 401, nay: 98, notVoting: 101, issueId: "budget", secret: false, reconstructed: true, blurb: { native: "Taban aylık. CHP evet der; DEM karışık.", en: "Floor pension. CHP aye; DEM mixed." }, whip: whip(["akp", "mhp", "chp", "iyi"], [], ["dem"]), yesMeans: "for" },
  { id: "tr-speaker", date: "2025-06-03", dateLabel: { native: "3 Haziran 2025", en: "3 Jun 2025" }, instrument: { native: "TBMM Başkanlığı", en: "Speakership" }, title: { native: "TBMM Başkanı seçimi — Numan Kurtulmuş", en: "Speaker election — Numan Kurtulmuş" }, result: "passed", yea: 329, nay: 188, notVoting: 83, issueId: "constitution", secret: false, reconstructed: true, blurb: { native: "Kurtulmuş 329 ile yeniden seçilir.", en: "Kurtulmuş re-elected with 329." }, whip: whip(["akp", "mhp"], ["chp", "dem", "iyi"]), yesMeans: "for" },
];

const members: RosterMember[] = [
  { slug: "kurtulmus-numan", nameNative: "Numan Kurtulmuş", nameEn: "Numan Kurtulmuş", partyToken: "akp", partyAbbr: "AKP", districtNative: "İstanbul", termLabel: "4th term", termCount: 4, former: false, firstYear: 2011, note: { native: "TBMM Başkanı.", en: "Speaker of the Assembly." }, pledges: [P("constitution", 2023, S, "A civilian constitution is this term's work. The speakership will put it on the floor.", "2023 AKP campaign / 2025 speakership", "for", "Sivil anayasa bu dönemin işi. Başkanlık gündeme getirecek.", "AKP 2023 / Başkanlık 2025")] },
  { slug: "ozel-ozgur", nameNative: "Özgür Özel", nameEn: "Özgür Özel", partyToken: "chp", partyAbbr: "CHP", districtNative: "Manisa", termLabel: "4th term", termCount: 4, former: false, firstYear: 2011, note: { native: "CHP Genel Başkanı.", en: "CHP leader." }, pledges: [P("constitution", 2023, S, "We will not vote a constitution written for one man.", "2023 CHP campaign", "against", "Tek adam için yazılmış anayasaya evet demeyeceğiz.", "CHP 2023"), P("media", 2023, S, "Influence-agent bills are censorship. We vote no.", "2023–25 CHP floor", "against", "Etki ajanlığı sansürdür. Hayır oyu.", "CHP grup 2023–25"), P("nato", 2023, S, "NATO enlargement is not a blank cheque. We will read the protocol.", "2023 CHP foreign-affairs line", "mixed", "NATO genişlemesi açık çek değil. Protokolü okuyacağız.", "CHP dış politika 2023")] },
  { slug: "bahceli-devlet", nameNative: "Devlet Bahçeli", nameEn: "Devlet Bahçeli", partyToken: "mhp", partyAbbr: "MHP", districtNative: "Osmaniye", termLabel: "career", termCount: 8, former: false, firstYear: 1999, note: { native: "MHP Genel Başkanı. Cumhur İttifakı.", en: "MHP leader. People's Alliance." }, pledges: [P("nato", 2023, S, "Sweden will pass when terror clauses are met. Then we vote yes.", "2023 MHP / alliance remarks", "for", "Terör maddeleri tamamsa İsveç geçer. Evet oyu.", "MHP 2023"), P("constitution", 2023, S, "A new constitution with the Alliance.", "2023 MHP campaign", "for", "İttifak'la yeni anayasa.", "MHP 2023")] },
  { slug: "tul-pinar", nameNative: "Tülay Hatimoğulları", nameEn: "Tülay Hatimoğulları", partyToken: "dem", partyAbbr: "DEM", districtNative: "Adana", termLabel: "2nd term", termCount: 2, former: false, firstYear: 2023, note: { native: "DEM Parti eş genel başkanı.", en: "DEM Party co-chair." }, pledges: [P("nato", 2023, S, "No to Sweden while Kurdish politics is on trial.", "2023 DEM campaign", "against", "Kürt siyaseti yargılanırken İsveç'e hayır.", "DEM 2023"), P("media", 2025, S, "This bill is a gag. We vote no.", "2025 DEM group, social-media law", "against", "Bu tasarı ağız tıkacı. Hayır.", "DEM grup 2025")] },
  { slug: "dervisoglu-musavat", nameNative: "Müsavat Dervişoğlu", nameEn: "Müsavat Dervişoğlu", partyToken: "iyi", partyAbbr: "İYİ", districtNative: "İzmir", termLabel: "3rd term", termCount: 3, former: false, firstYear: 2018, note: { native: "İYİ Parti Genel Başkanı.", en: "Good Party leader." }, pledges: [P("constitution", 2023, S, "İYİ will not be the 360th vote for an Erdoğan constitution.", "2023 İYİ campaign", "against", "Erdoğan anayasasına 360. oy İYİ'den çıkmaz.", "İYİ 2023"), P("nato", 2024, S, "National interest first. We will not be herded on Sweden.", "2024 İYİ group", "against", "Önce milli menfaat. İsveç'te sürüklenmeyiz.", "İYİ grup 2024")] },
  { slug: "turhan-lutfuh", nameNative: "Efkan Ala", nameEn: "Efkan Ala", partyToken: "akp", partyAbbr: "AKP", districtNative: "Erzurum / grup", districtEn: "AKP group", termLabel: "3rd", termCount: 3, former: false, firstYear: 2015, note: { native: "AKP grup başkanvekili hattı.", en: "AKP deputy whip line." }, pledges: [P("media", 2025, S, "The street will not be run from overseas accounts. Vote the bill.", "2025 AKP group, social-media law", "for", "Sokak yurt dışı hesaplardan yönetilmez. Tasarıyı geçirin.", "AKP grup 2025")] },
  { slug: "gergerlioglu-ozan", nameNative: "Ömer Faruk Gergerlioğlu", nameEn: "Ömer Faruk Gergerlioğlu", partyToken: "dem", partyAbbr: "DEM", districtNative: "Kocaeli", termLabel: "2nd term", termCount: 2, former: false, firstYear: 2018, pledges: [P("media", 2025, S, "I have been the bill. I vote no.", "2025 DEM floor", "against", "Bu tasarı benim dosyam. Hayır.", "DEM grup 2025")] },
  { slug: "tezcan-bulent", nameNative: "Bülent Tezcan", nameEn: "Bülent Tezcan", partyToken: "chp", partyAbbr: "CHP", districtNative: "Aydın", termLabel: "4th term", termCount: 4, former: false, firstYear: 2011, pledges: [P("budget", 2023, S, "We will not vote a budget that eats pensions and calls it growth.", "2023 CHP campaign, Aydın", "against", "Emekliliği yiyip büyüme diyen bütçeye evet yok.", "CHP Aydın 2023")] },
];

export function buildTrKit(): CountryKit {
  return {
    id: "tr",
    localeDefault: "native",
    nativeLang: { native: "TR", en: "TR" },
    englishLang: { native: "EN", en: "EN" },
    masthead: { native: "Kept", en: "Kept" },
    legislature: { native: "Türkiye Büyük Millet Meclisi", en: "Grand National Assembly" },
    session: { native: "28. dönem", en: "28th Parliament" },
    sessionOrdinal: 28,
    sessionUnit: "parliament",
    electionYears: [2015, 2018, 2023],
    tagline: { native: "Sözlerinde durdular mı?", en: "Did they keep their word?" },
    dek: { native: "28. dönem milletvekilleri, kendi kaynaklı vaatleriyle — Cumhurbaşkanı adayıyla değil. Sadece Meclis. Kişisel işaretler grup disiplini artı teyitli kamu isyanları. Kaynaksız cümle yok.", en: "MPs of the 28th term, scored against their own sourced pledges — never the presidential ticket. Assembly only. Individual marks use the group whip plus confirmed public defections. No unsourced sentences." },
    districtNoun: { native: "il", en: "province" },
    memberNoun: { native: "milletvekili", en: "MP" },
    currency: { native: "₺", en: "₺", scale: 1_000_000, scaleLabel: { native: "mn", en: "m" } },
    moneyDisclaimer: { native: "YSK bildirimleri kamu. Bağışçı uydurmuyoruz.", en: "YSK filings are public. We do not invent donors." },
    committeeDisclaimer: { native: "Başkanlıklar kamu. Bu örnek her komisyonu doldurmaz.", en: "Chairs are public. This sample does not reconstruct every assignment." },
    voteDisclaimer: { native: "Genel Kurul sayıları yayımlanan rakamlar. Kişisel işaret: grup artı teyitli isyan.", en: "Plenary totals are published numbers. Individual marks: group plus confirmed defections." },
    secretDisclaimer: { native: "Açık oylamalar.", en: "Open votes." },
    parties: [
      { id: "akp", token: "akp", abbr: { native: "AKP", en: "AKP" }, name: { native: "Adalet ve Kalkınma Partisi", en: "Justice and Development Party" }, aliases: ["AK Parti"], family: "right" },
      { id: "chp", token: "chp", abbr: { native: "CHP", en: "CHP" }, name: { native: "Cumhuriyet Halk Partisi", en: "Republican People's Party" }, aliases: [], family: "left" },
      { id: "mhp", token: "mhp", abbr: { native: "MHP", en: "MHP" }, name: { native: "Milliyetçi Hareket Partisi", en: "Nationalist Movement Party" }, aliases: [], family: "right" },
      { id: "dem", token: "dem", abbr: { native: "DEM", en: "DEM" }, name: { native: "DEM Parti", en: "DEM Party" }, aliases: ["HDP"], family: "left" },
      { id: "iyi", token: "iyi", abbr: { native: "İYİ", en: "İYİ" }, name: { native: "İYİ Parti", en: "Good Party" }, aliases: [], family: "center" },
    ],
    issues: [
      { id: "nato", name: { native: "NATO / İsveç", en: "NATO / Sweden" } },
      { id: "media", name: { native: "Sosyal medya", en: "Social media" } },
      { id: "budget", name: { native: "Bütçe ve emekli", en: "Budget & pensions" } },
      { id: "constitution", name: { native: "Anayasa", en: "Constitution" } },
    ],
    votes,
    committees: [
      { id: "constitution", kind: "standing", name: { native: "Anayasa Komisyonu", en: "Constitution" }, seats: 26, blurb: { native: "Yeni anayasa metni buradan çıkar.", en: "A new constitution text leaves here." }, chairSlug: "kurtulmus-numan", chairParty: "akp" },
    ],
    members,
    platformPledges: {
      akp: [P("constitution", 2023, S, "A new civilian constitution.", "2023 AKP campaign", "for", "Yeni sivil anayasa.", "AKP 2023")],
      chp: [P("constitution", 2023, S, "No constitution for one man.", "2023 CHP campaign", "against", "Tek adam anayasası yok.", "CHP 2023")],
    },
  };
}
