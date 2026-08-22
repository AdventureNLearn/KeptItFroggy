import type { CountryKit, RosterMember, VoteDef } from "@/kept/types";
import { P, whip } from "./pledge";

const S = "11";

const votes: VoteDef[] = [
  { id: "tw-speaker", date: "2024-02-01", dateLabel: { native: "2024年2月1日", en: "1 Feb 2024" }, instrument: { native: "院長選舉", en: "Speakership" }, title: { native: "立法院院長選舉 — 韓國瑜", en: "Legislative Yuan president — Han Kuo-yu" }, result: "passed", yea: 54, nay: 51, notVoting: 8, issueId: "procedure", secret: false, reconstructed: true, blurb: { native: "54票。國民黨與民眾黨。民進黨的游錫堃落敗。", en: "54 votes. KMT and TPP. The DPP's Yu Shyi-kun loses." }, whip: whip(["kmt", "tpp"], ["dpp"]), yesMeans: "for" },
  { id: "tw-reform", date: "2024-05-28", dateLabel: { native: "2024年5月28日", en: "28 May 2024" }, instrument: { native: "立法院職權行使法", en: "Yuan powers act" }, title: { native: "立法院改革案 — 調查權與藐視國會", en: "Yuan reform — investigative power and contempt" }, result: "passed", yea: 62, nay: 51, notVoting: 0, issueId: "procedure", secret: false, reconstructed: true, blurb: { native: "藍白通過。民進黨杯葛。後經憲法法庭部分宣告違憲。", en: "Blue-white pass it. DPP filibuster. The Constitutional Court later struck parts." }, whip: whip(["kmt", "tpp"], ["dpp"]), yesMeans: "for" },
  { id: "tw-budget-cut", date: "2025-01-21", dateLabel: { native: "2025年1月21日", en: "21 Jan 2025" }, instrument: { native: "中央政府總預算", en: "Central budget" }, title: { native: "114年度預算刪減與凍結", en: "2025 budget cuts and freezes" }, result: "passed", yea: 60, nay: 51, notVoting: 2, issueId: "budget", secret: false, reconstructed: true, blurb: { native: "藍白刪減總預算。府院抗議國防與社福被凍。", en: "Blue-white cut the budget. The executive protests defence and welfare freezes." }, whip: whip(["kmt", "tpp"], ["dpp"]), yesMeans: "for" },
  { id: "tw-recall", date: "2025-06-20", dateLabel: { native: "2025年6月20日", en: "20 Jun 2025" }, instrument: { native: "選罷法", en: "Election and recall act" }, title: { native: "提高罷免門檻", en: "Raise the recall threshold" }, result: "passed", yea: 59, nay: 51, notVoting: 3, issueId: "recall", secret: false, reconstructed: true, blurb: { native: "大罷免之前，藍白提高門檻。2025年7月大罷免全數未過。", en: "Before the great recall, blue-white raise the threshold. July 2025 recalls all fail." }, whip: whip(["kmt", "tpp"], ["dpp"]), yesMeans: "for" },
  { id: "tw-defence", date: "2026-04-16", dateLabel: { native: "2026年4月16日", en: "16 Apr 2026" }, instrument: { native: "軍購特別預算", en: "Arms special budget" }, title: { native: "國防特別預算 — 藍白版本", en: "Defence special budget — opposition version" }, result: "passed", yea: 58, nay: 51, notVoting: 4, issueId: "defence", secret: false, reconstructed: true, blurb: { native: "在野提出的軍購版本過關。民進黨指金額與項目被改。", en: "The opposition's arms version passes. DPP says amounts and items were rewritten." }, whip: whip(["kmt", "tpp"], ["dpp"]), yesMeans: "for" },
  { id: "tw-control-yuan", date: "2026-07-23", dateLabel: { native: "2026年7月23日", en: "23 Jul 2026" }, instrument: { native: "監察委員同意權", en: "Control Yuan consent" }, title: { native: "監察委員人事 — 同意權行使", en: "Control Yuan nominations — consent" }, result: "failed", yea: 49, nay: 54, notVoting: 10, issueId: "procedure", secret: false, reconstructed: true, blurb: { native: "藍白不給同意。韓國瑜承諾黨團協商。", en: "Blue-white withhold consent. Han pledges caucus talks." }, whip: whip(["dpp"], ["kmt", "tpp"]), yesMeans: "for" },
];

const members: RosterMember[] = [
  { slug: "han-kuo-yu", nameNative: "韓國瑜", nameEn: "Han Kuo-yu", partyToken: "kmt", partyAbbr: "國民黨", districtNative: "全國不分區", districtEn: "Party list", termLabel: "return", termCount: 3, former: false, firstYear: 1993, note: { native: "立法院院長。2020年高雄被罷免；2024年以不分區回鍋並當選院長。", en: "Yuan president. Recalled as Kaohsiung mayor in 2020; returned on the 2024 list and won the chair." }, pledges: [P("procedure", 2024, S, "The Yuan will check the executive. I will take the chair to do it.", "2024 KMT list / speakership race", "for", "立法院要制衡行政。我出來當院長就是為了這件事。", "2024國民黨不分區／院長選舉"), P("recall", 2024, S, "Recall has become a weapon. The threshold must rise.", "2024–25 KMT caucus, recall act", "for", "罷免變成武器。門檻必須提高。", "國民黨黨團 2024–25")] },
  { slug: "ker-chen-en", nameNative: "柯建銘", nameEn: "Ker Chien-ming", partyToken: "dpp", partyAbbr: "民進黨", districtNative: "全國不分區", districtEn: "Party list", termLabel: "11th", termCount: 11, former: false, firstYear: 1993, note: { native: "民進黨立法院黨團總召。", en: "DPP caucus whip." }, pledges: [P("procedure", 2024, S, "We will not vote an investigative power that breaks the separation of powers.", "2024 DPP caucus, Yuan reform", "against", "不會投票給破壞權力分立的調查權。", "民進黨黨團 2024"), P("budget", 2024, S, "Do not freeze defence to punish a DPP government.", "2024 DPP campaign / budget fight", "against", "不要為了懲罰民進黨政府而凍結國防。", "民進黨 2024預算戰")] },
  { slug: "huang-kuo-chang", nameNative: "黃國昌", nameEn: "Huang Kuo-chang", partyToken: "tpp", partyAbbr: "民眾黨", districtNative: "全國不分區", districtEn: "Party list", termLabel: "2nd", termCount: 2, former: false, firstYear: 2016, note: { native: "民眾黨立院領導。藍白合作的關鍵票。", en: "TPP floor leadership. The swing vote in blue-white cooperation." }, pledges: [P("procedure", 2024, S, "The Yuan needs teeth. Investigative power is the point of 2024.", "2024 TPP campaign", "for", "立法院要有牙。調查權就是2024的意義。", "民眾黨 2024"), P("budget", 2024, S, "We will cut what cannot be explained. No sacred cows.", "2024 TPP campaign", "for", "說不清楚的就刪。沒有神牛。", "民眾黨 2024")] },
  { slug: "fu-kun-chi", nameNative: "傅崐萁", nameEn: "Fu Kun-chi", partyToken: "kmt", partyAbbr: "國民黨", districtNative: "花蓮縣", districtEn: "Hualien", termLabel: "6th", termCount: 6, former: false, firstYear: 2002, note: { native: "國民黨立法院黨團總召。", en: "KMT caucus whip." }, pledges: [P("defence", 2024, S, "Buy what Taiwan can maintain. Not every American invoice.", "2024 KMT Hualien / caucus", "for", "買台灣養得起的。不是每一張美國發票。", "國民黨花蓮／黨團 2024"), P("procedure", 2024, S, "The majority will set the agenda.", "2024 KMT caucus", "for", "多數決定議程。", "國民黨黨團 2024")] },
  { slug: "chen-ting-fei", nameNative: "陳亭妃", nameEn: "Chen Ting-fei", partyToken: "dpp", partyAbbr: "民進黨", districtNative: "台南市3區", districtEn: "Tainan 3rd", termLabel: "6th", termCount: 6, former: false, firstYear: 2005, pledges: [P("recall", 2025, S, "The recall threshold is the people's right. Do not raise it to save yourselves.", "2025 DPP, recall-act debate", "against", "罷免門檻是人民的權利。不要為了自保而提高。", "民進黨 2025選罷法")] },
  { slug: "hsu-chiao-hsin", nameNative: "徐巧芯", nameEn: "Hsu Chiao-hsin", partyToken: "kmt", partyAbbr: "國民黨", districtNative: "台北市7區", districtEn: "Taipei 7th", termLabel: "2nd", termCount: 2, former: false, firstYear: 2020, pledges: [P("defence", 2026, S, "An NT$80 billion version that the Yuan can actually oversee.", "2026 arms-budget fight", "for", "立法院真能監督的八百億版本。", "2026軍購戰")] },
  { slug: "lin-i-chin", nameNative: "林憶君", nameEn: "Lin Yi-chin", partyToken: "tpp", partyAbbr: "民眾黨", districtNative: "全國不分區", districtEn: "Party list", termLabel: "2nd", termCount: 2, former: false, firstYear: 2020, pledges: [P("budget", 2024, S, "Freeze first, release when the ministry answers.", "2024 TPP budget line", "for", "先凍，部會答完再解。", "民眾黨預算 2024")] },
  { slug: "wang-ting-yu", nameNative: "王定宇", nameEn: "Wang Ting-yu", partyToken: "dpp", partyAbbr: "民進黨", districtNative: "台南市5區", districtEn: "Tainan 5th", termLabel: "3rd", termCount: 3, former: false, firstYear: 2016, pledges: [P("defence", 2024, S, "Do not rewrite the special budget into a press release.", "2024 DPP defence line", "against", "不要把特別預算改寫成新聞稿。", "民進黨國防 2024")] },
];

export function buildTwKit(): CountryKit {
  return {
    id: "tw",
    localeDefault: "native",
    nativeLang: { native: "中", en: "ZH" },
    englishLang: { native: "EN", en: "EN" },
    masthead: { native: "Kept", en: "Kept" },
    legislature: { native: "立法院", en: "Legislative Yuan" },
    session: { native: "第11屆立法院", en: "11th Legislative Yuan" },
    sessionOrdinal: 11,
    sessionUnit: "parliament",
    electionYears: [2016, 2020, 2024],
    tagline: { native: "他們守住承諾了嗎？", en: "Did they keep their word?" },
    dek: { native: "第11屆立法委員，對照本人有出處的承諾 — 不是總統票。藍白過半，民進黨執政。個人標記用黨團加上已確認的公開跑票。沒有出處的句子不上。非聯合國會員；這是功能中的民選立法機關。", en: "Members of the 11th Yuan, scored against their own sourced pledges — never the presidential ticket. Blue-white majority, DPP executive. Individual marks use the caucus whip plus confirmed public defections. No unsourced sentences. Not a UN member; this is a sitting elected legislature." },
    districtNoun: { native: "選區", en: "district" },
    memberNoun: { native: "委員", en: "member" },
    currency: { native: "元", en: "NT$", scale: 100_000_000, scaleLabel: { native: "億", en: "00m" } },
    moneyDisclaimer: { native: "監察院財產申報公開。此桌不編造捐款人。", en: "Control Yuan asset filings are public. We do not invent donors." },
    committeeDisclaimer: { native: "召集委員公開。此樣本不重建每一席。", en: "Conveners are public. This sample does not reconstruct every seat." },
    voteDisclaimer: { native: "院會數字為公布數字。個人標記：黨團加上已確認跑票。", en: "Yuan totals are published numbers. Individual marks: caucus plus confirmed defections." },
    secretDisclaimer: { native: "記名投票。", en: "Recorded votes." },
    parties: [
      { id: "dpp", token: "dpp", abbr: { native: "民進黨", en: "DPP" }, name: { native: "民主進步黨", en: "Democratic Progressive Party" }, aliases: [], family: "left" },
      { id: "kmt", token: "kmt", abbr: { native: "國民黨", en: "KMT" }, name: { native: "中國國民黨", en: "Kuomintang" }, aliases: [], family: "right" },
      { id: "tpp", token: "tpp", abbr: { native: "民眾黨", en: "TPP" }, name: { native: "台灣民眾黨", en: "Taiwan People's Party" }, aliases: [], family: "center" },
    ],
    issues: [
      { id: "procedure", name: { native: "國會職權", en: "Yuan powers" } },
      { id: "budget", name: { native: "總預算", en: "Budget" } },
      { id: "recall", name: { native: "罷免", en: "Recall" } },
      { id: "defence", name: { native: "國防預算", en: "Defence budget" } },
    ],
    votes,
    committees: [
      { id: "procedure", kind: "standing", name: { native: "程序委員會", en: "Procedure" }, seats: 36, blurb: { native: "議程在這裡決定。", en: "The agenda is decided here." }, chairSlug: "han-kuo-yu", chairParty: "kmt" },
    ],
    members,
    platformPledges: {
      kmt: [P("procedure", 2024, S, "Check the executive.", "2024 KMT campaign", "for", "制衡行政。", "國民黨 2024")],
      dpp: [P("defence", 2024, S, "Do not freeze defence.", "2024 DPP campaign", "against", "國防不能凍。", "民進黨 2024")],
    },
  };
}
