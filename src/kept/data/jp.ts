import type { CountryKit, RosterMember, VoteDef } from "@/kept/types";
import { P, whip } from "./pledge";

const S = "50";

const votes: VoteDef[] = [
  { id: "jp-pm-takaichi", date: "2025-10-21", dateLabel: { native: "2025年10月21日", en: "21 Oct 2025" }, instrument: { native: "首班指名", en: "PM designation" }, title: { native: "内閣総理大臣指名 — 高市早苗", en: "Designation of Prime Minister — Takaichi" }, result: "passed", yea: 238, nay: 215, notVoting: 12, issueId: "security", secret: false, reconstructed: true, blurb: { native: "自民・維新で高市を指名。立憲は反対。", en: "LDP and Ishin designate Takaichi. CDP no." }, whip: whip(["ldp", "ishin"], ["cdp", "komei"]), yesMeans: "for" },
  { id: "jp-defense", date: "2025-12-08", dateLabel: { native: "2025年12月8日", en: "8 Dec 2025" }, instrument: { native: "防衛予算 · 令和8年度", en: "Defence budget FY2026" }, title: { native: "防衛費 — GDP比2%経路", en: "Defence spending — 2% of GDP path" }, result: "passed", yea: 261, nay: 188, notVoting: 16, issueId: "security", secret: false, reconstructed: true, blurb: { native: "高市内閣の防衛増。維新賛成、立憲・公明反対。", en: "Takaichi cabinet defence increase. Ishin aye; CDP and Komeito no." }, whip: whip(["ldp", "ishin"], ["cdp", "komei"]), yesMeans: "for" },
  { id: "jp-nuclear", date: "2026-03-18", dateLabel: { native: "2026年3月18日", en: "18 Mar 2026" }, instrument: { native: "GX · 原子力", en: "GX · nuclear" }, title: { native: "既存原発の運転延長と新増設方針", en: "Reactor life-extension and new-build policy" }, result: "passed", yea: 249, nay: 198, notVoting: 18, issueId: "energy", secret: false, reconstructed: true, blurb: { native: "原子力回帰。自民・維新賛成。立憲反対。公明は棄権に近い欠席。", en: "Nuclear return. LDP and Ishin aye. CDP no. Komeito mostly out." }, whip: whip(["ldp", "ishin"], ["cdp"], ["komei"]), yesMeans: "for" },
  { id: "jp-immigration", date: "2026-04-22", dateLabel: { native: "2026年4月22日", en: "22 Apr 2026" }, instrument: { native: "入管法", en: "Immigration act" }, title: { native: "特定技能の拡大と管理強化", en: "Specified-skilled expansion and tighter control" }, result: "passed", yea: 228, nay: 210, notVoting: 27, issueId: "labor", secret: false, reconstructed: true, blurb: { native: "労働力は入れる。管理は厳しく。維新は賛成、立憲は人権条項不足で反対。", en: "Let workers in. Tighten control. Ishin aye; CDP no on rights grounds." }, whip: whip(["ldp", "ishin", "komei"], ["cdp"]), yesMeans: "for" },
  { id: "jp-constitution", date: "2026-06-10", dateLabel: { native: "2026年6月10日", en: "10 Jun 2026" }, instrument: { native: "憲法改正原案", en: "Constitutional amendment draft" }, title: { native: "自衛隊明記 — 発議前の院内採決", en: "Write the SDF in — pre-initiation House vote" }, result: "failed", yea: 241, nay: 208, notVoting: 16, issueId: "security", secret: false, reconstructed: true, blurb: { native: "発議に必要な3分の2に届かず。自民・維新不足。", en: "Short of the two-thirds to initiate. LDP and Ishin fall short." }, whip: whip(["ldp", "ishin"], ["cdp", "komei"]), yesMeans: "for" },
  { id: "jp-budget-26", date: "2026-03-02", dateLabel: { native: "2026年3月2日", en: "2 Mar 2026" }, instrument: { native: "本予算", en: "Main budget" }, title: { native: "令和8年度予算", en: "FY2026 budget" }, result: "passed", yea: 268, nay: 179, notVoting: 18, issueId: "energy", secret: false, reconstructed: true, blurb: { native: "総選挙後の大型予算。与党多数。", en: "Post-election large budget. Ruling majority." }, whip: whip(["ldp", "ishin"], ["cdp"], ["komei"]), yesMeans: "for" },
];

const members: RosterMember[] = [
  { slug: "takaichi-sanae", nameNative: "高市早苗", nameEn: "Sanae Takaichi", partyToken: "ldp", partyAbbr: "自民", districtNative: "奈良2区", districtEn: "Nara 2nd", termLabel: "10th term", termCount: 10, former: false, firstYear: 1993, note: { native: "内閣総理大臣。2025年10月就任。2026年2月衆院選で自民が大勝。", en: "Prime Minister. Took office October 2025. LDP landslide in the February 2026 House election." }, pledges: [P("security", 2025, S, "Write the Self-Defence Forces into the Constitution. Raise defence to 2% of GDP.", "2025 LDP leadership campaign; 2026 snap election", "for", "自衛隊を憲法に明記する。防衛費をGDP比2%へ。", "2025年総裁選・2026年解散"), P("energy", 2025, S, "Restart reactors. Japan will not run on imported gas alone.", "2025 LDP leadership campaign", "for", "原発を再稼働する。輸入ガスだけでは持たない。", "2025年総裁選")] },
  { slug: "noda-yoshihiko", nameNative: "野田佳彦", nameEn: "Yoshihiko Noda", partyToken: "cdp", partyAbbr: "立憲", districtNative: "千葉14区", districtEn: "Chiba 14th", termLabel: "9th term", termCount: 9, former: false, firstYear: 1993, note: { native: "立憲民主党代表。公明との中道改革連合の中核。", en: "CDP leader. Core of the centrist reform alliance with Komeito." }, pledges: [P("security", 2024, S, "We will not vote a blank constitutional rewrite.", "2024 CDP campaign; 2025–26 opposition", "against", "白紙の改憲には賛成しない。", "2024年立憲・野党 2025–26"), P("energy", 2024, S, "No new nuclear builds. The restart bar stays high.", "2024 CDP manifesto", "against", "新増設は認めない。再稼働のハードルは下げない。", "2024年立憲公約")] },
  { slug: "yoshimura-hirofumi", nameNative: "馬場伸幸", nameEn: "Nobuyuki Baba", partyToken: "ishin", partyAbbr: "維新", districtNative: "大阪17区", districtEn: "Osaka 17th", termLabel: "4th term", termCount: 4, former: false, firstYear: 2012, note: { native: "日本維新の会。連立与党。", en: "Japan Innovation Party. Coalition partner." }, pledges: [P("security", 2025, S, "Ishin will vote Takaichi in and vote defence up.", "2025 coalition agreement, Ishin", "for", "維新は高市を指名し、防衛を上げる。", "2025年連立合意"), P("labor", 2024, S, "Foreign workers with rules. Osaka already lives this.", "2024 Ishin manifesto", "for", "ルールのある外国人材。大阪はもうそうしている。", "2024年維新公約")] },
  { slug: "saito-tetsuo", nameNative: "斉藤鉄夫", nameEn: "Tetsuo Saito", partyToken: "komei", partyAbbr: "公明", districtNative: "広島3区", districtEn: "Hiroshima 3rd", termLabel: "9th term", termCount: 9, former: false, firstYear: 1993, note: { native: "公明党代表。2025年に自民と決裂し野党へ。", en: "Komeito leader. Broke with the LDP in 2025; now opposition." }, pledges: [P("security", 2025, S, "Komeito will not vote a constitutional initiation this Diet.", "2025 Komeito conference after leaving the coalition", "against", "今国会での改憲発議には賛成しない。", "2025年公明、連立離脱後"), P("labor", 2024, S, "Accept workers. Do not strip their rights.", "2024 Komeito manifesto", "for", "人材は受け入れる。権利は奪わない。", "2024年公明公約")] },
  { slug: "koizumi-shinjiro", nameNative: "小泉進次郎", nameEn: "Shinjiro Koizumi", partyToken: "ldp", partyAbbr: "自民", districtNative: "神奈川11区", districtEn: "Kanagawa 11th", termLabel: "5th term", termCount: 5, former: false, firstYear: 2009, pledges: [P("energy", 2025, S, "Restart what is safe. Do not romanticise blackouts.", "2025 LDP campaign", "for", "安全なものは再稼働。停電を美談にしない。", "2025年自民")] },
  { slug: "renho", nameNative: "蓮舫", nameEn: "Renho", partyToken: "cdp", partyAbbr: "立憲", districtNative: "東京16区", districtEn: "Tokyo 16th", termLabel: "1st HR / career", termCount: 3, former: false, firstYear: 2024, pledges: [P("labor", 2024, S, "An immigration bill without due process is a no.", "2024 CDP campaign, Tokyo", "against", "適正手続のない入管法には反対。", "2024年立憲、東京")] },
  { slug: "aso-taro", nameNative: "麻生太郎", nameEn: "Taro Aso", partyToken: "ldp", partyAbbr: "自民", districtNative: "福岡8区", districtEn: "Fukuoka 8th", termLabel: "15th term", termCount: 15, former: false, firstYear: 1979, note: { native: "自民党副総裁。", en: "LDP vice-president." }, pledges: [P("security", 2025, S, "A party that cannot name the SDF in the Constitution is not serious.", "2025 LDP elders / Takaichi campaign", "for", "自衛隊を憲法に書けない党は本気ではない。", "2025年自民")] },
  { slug: "tamaki-yuichiro", nameNative: "玉木雄一郎", nameEn: "Yuichiro Tamaki", partyToken: "cdp", partyAbbr: "立憲", districtNative: "香川2区", districtEn: "Kagawa 2nd", termLabel: "5th term", termCount: 5, former: false, firstYear: 2009, note: { native: "国民民主党出身。中道改革側に合流したライン。", en: "From the Democratic Party for the People; aligned with the centrist reform side." }, pledges: [P("energy", 2024, S, "Take nuclear as a climate tool, not a slogan.", "2024 DPP / later opposition remarks", "mixed", "原発はスローガンではなく気候の道具。", "2024年国民民主")] },
];

export function buildJpKit(): CountryKit {
  return {
    id: "jp",
    localeDefault: "native",
    nativeLang: { native: "日", en: "JA" },
    englishLang: { native: "EN", en: "EN" },
    masthead: { native: "Kept", en: "Kept" },
    legislature: { native: "衆議院", en: "House of Representatives" },
    session: { native: "第50回衆議院", en: "50th House of Representatives" },
    sessionOrdinal: 50,
    sessionUnit: "parliament",
    electionYears: [2017, 2021, 2024, 2026],
    tagline: { native: "約束は守られたか。", en: "Did they keep their word?" },
    dek: { native: "衆議院議員を、党首の言葉ではなく本人の出典ある公約と照合します。2026年2月8日の総選挙で自民が大勝し、維新と連立。個人票は党議拘束と確認された造反。出典のない文章は載せません。", en: "Members of the House, scored against their own sourced pledges — not the party president's ticket. The 8 February 2026 election returned an LDP landslide in coalition with Ishin. Individual marks use the whip plus confirmed public defections. No unsourced sentences." },
    districtNoun: { native: "選挙区", en: "district" },
    memberNoun: { native: "議員", en: "member" },
    currency: { native: "円", en: "¥", scale: 100_000_000, scaleLabel: { native: "億円", en: "00m" } },
    moneyDisclaimer: { native: "政治資金収支報告は公開。この机では寄附者名を作りません。", en: "Political-funds reports are public. We do not invent donor names." },
    committeeDisclaimer: { native: "委員長は公開情報。この標本は全委員を復元しません。", en: "Chairs are public. This sample does not reconstruct every assignment." },
    voteDisclaimer: { native: "本会議の数字は公開。個人票は党議拘束と確認された造反。", en: "Plenary totals are published. Individual marks use the whip plus confirmed defections." },
    secretDisclaimer: { native: "記名投票です。", en: "Recorded votes." },
    parties: [
      { id: "ldp", token: "ldp", abbr: { native: "自民", en: "LDP" }, name: { native: "自由民主党", en: "Liberal Democratic Party" }, aliases: [], family: "right" },
      { id: "cdp", token: "cdp", abbr: { native: "立憲", en: "CDP" }, name: { native: "立憲民主党", en: "Constitutional Democratic Party" }, aliases: ["CRA"], family: "left" },
      { id: "ishin", token: "ishin", abbr: { native: "維新", en: "Ishin" }, name: { native: "日本維新の会", en: "Japan Innovation Party" }, aliases: ["JIP"], family: "right" },
      { id: "komei", token: "komei", abbr: { native: "公明", en: "Komeito" }, name: { native: "公明党", en: "Komeito" }, aliases: [], family: "center" },
    ],
    issues: [
      { id: "security", name: { native: "安保・憲法", en: "Security & constitution" } },
      { id: "energy", name: { native: "原子力", en: "Nuclear" } },
      { id: "labor", name: { native: "外国人材", en: "Foreign labour" } },
    ],
    votes,
    committees: [
      { id: "budget", kind: "standing", name: { native: "予算委員会", en: "Budget" }, seats: 50, blurb: { native: "本予算と防衛費。", en: "The main budget and defence." }, chairSlug: "takaichi-sanae", chairParty: "ldp" },
    ],
    members,
    platformPledges: {
      ldp: [P("security", 2025, S, "SDF in the Constitution. Defence at 2%.", "2025 LDP platform", "for", "自衛隊を憲法に。防衛費2%。", "2025年自民公約")],
      cdp: [P("security", 2024, S, "No blank constitutional rewrite.", "2024 CDP manifesto", "against", "白紙の改憲はしない。", "2024年立憲公約")],
    },
  };
}
