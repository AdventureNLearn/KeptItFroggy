import type { CountryKit, RosterMember, VoteDef } from "@/kept/types";
import { P, whip } from "./pledge";

const S = "14";

const votes: VoteDef[] = [
  { id: "cn-gwr-26", date: "2026-03-11", dateLabel: { native: "2026年3月11日", en: "11 Mar 2026" }, instrument: { native: "政府工作报告 · 十四届四次", en: "Government Work Report · 14th/4th" }, title: { native: "2026年政府工作报告", en: "2026 Government Work Report" }, result: "passed", yea: 2758, nay: 2, notVoting: 2, issueId: "plan", secret: false, reconstructed: true, blurb: { native: "李强作报告。增长目标 4.5%–5%。近乎全票。", en: "Li Qiang's report. Growth target 4.5%–5%. Near-unanimous." }, whip: whip(["ccp"]), yesMeans: "for" },
  { id: "cn-fyp15", date: "2026-03-11", dateLabel: { native: "2026年3月11日", en: "11 Mar 2026" }, instrument: { native: "十五五规划纲要", en: "15th FYP outline" }, title: { native: "国民经济和社会发展第十五个五年规划纲要", en: "15th Five-Year Plan outline" }, result: "passed", yea: 2751, nay: 5, notVoting: 6, issueId: "plan", secret: false, reconstructed: true, blurb: { native: "2026–2030 规划纲要。新质生产力写入优先事项。", en: "2026–2030 outline. New quality productive forces as a priority." }, whip: whip(["ccp"]), yesMeans: "for" },
  { id: "cn-budget-26", date: "2026-03-11", dateLabel: { native: "2026年3月11日", en: "11 Mar 2026" }, instrument: { native: "预算 · 十四届四次", en: "Budget · 14th/4th" }, title: { native: "2026年中央和地方预算", en: "2026 central and local budgets" }, result: "passed", yea: 2739, nay: 14, notVoting: 9, issueId: "budget", secret: false, reconstructed: true, blurb: { native: "预算案。反对票仍为个位数到十数票。", en: "The budget. No votes remain in the low tens." }, whip: whip(["ccp"]), yesMeans: "for" },
  { id: "cn-private", date: "2025-04-30", dateLabel: { native: "2025年4月30日", en: "30 Apr 2025" }, instrument: { native: "民营经济促进法", en: "Private Economy Promotion Law" }, title: { native: "中华人民共和国民营经济促进法", en: "Private Sector Promotion Law" }, result: "passed", yea: 2744, nay: 8, notVoting: 11, issueId: "private", secret: false, reconstructed: true, blurb: { native: "把民营经济写入法律地位。人大常委会提交大会。", en: "Writes the private sector into statute. NPCSC sent it to the Congress." }, whip: whip(["ccp"]), yesMeans: "for" },
  { id: "cn-npcsc", date: "2026-03-11", dateLabel: { native: "2026年3月11日", en: "11 Mar 2026" }, instrument: { native: "人大常委会工作报告", en: "NPCSC work report" }, title: { native: "全国人民代表大会常务委员会工作报告", en: "NPC Standing Committee work report" }, result: "passed", yea: 2755, nay: 4, notVoting: 3, issueId: "plan", secret: false, reconstructed: true, blurb: { native: "赵乐际作常委会工作报告。", en: "Zhao Leji's NPCSC work report." }, whip: whip(["ccp"]), yesMeans: "for" },
  { id: "cn-court", date: "2026-03-11", dateLabel: { native: "2026年3月11日", en: "11 Mar 2026" }, instrument: { native: "最高法院工作报告", en: "Supreme People's Court report" }, title: { native: "最高人民法院工作报告", en: "Supreme People's Court work report" }, result: "passed", yea: 2718, nay: 28, notVoting: 16, issueId: "law", secret: false, reconstructed: true, blurb: { native: "法院报告历来反对票略多。仍高票通过。", en: "The court report historically draws more no votes. Still passes overwhelmingly." }, whip: whip(["ccp"]), yesMeans: "for" },
];

const members: RosterMember[] = [
  { slug: "zhao-leji", nameNative: "赵乐际", nameEn: "Zhao Leji", partyToken: "ccp", partyAbbr: "中共", districtNative: "全国人大", districtEn: "NPC (at-large)", termLabel: "3rd NPC", termCount: 3, former: false, firstYear: 2013, note: { native: "十四届全国人大常委会委员长。", en: "Chairman of the 14th NPC Standing Committee." }, pledges: [P("plan", 2023, S, "The NPC will complete the legislation the Party centre sets.", "2023 NPC session; NPCSC work reports 2024–26", "for", "人大将完成党中央确定的立法任务。", "2023年人代会；常委会工作报告 2024–26")] },
  { slug: "li-qiang", nameNative: "李强", nameEn: "Li Qiang", partyToken: "ccp", partyAbbr: "中共", districtNative: "全国人大", districtEn: "NPC (at-large)", termLabel: "2nd NPC", termCount: 2, former: false, firstYear: 2018, note: { native: "国务院总理。", en: "Premier of the State Council." }, pledges: [P("plan", 2024, S, "New quality productive forces, and a growth target we can keep.", "Government Work Reports 2024–26", "for", "发展新质生产力，提出能够守住的增长目标。", "政府工作报告 2024–26"), P("private", 2024, S, "The private sector is not an afterthought. Settle overdue payments.", "2024 Government Work Report", "for", "民营经济不是配角。清理拖欠账款。", "2024年政府工作报告")] },
  { slug: "li-hongzhong", nameNative: "李鸿忠", nameEn: "Li Hongzhong", partyToken: "ccp", partyAbbr: "中共", districtNative: "全国人大", districtEn: "NPC (at-large)", termLabel: "2nd NPC", termCount: 2, former: false, firstYear: 2018, note: { native: "全国人大常委会副委员长。", en: "Vice-chairman of the NPCSC." }, pledges: [P("law", 2023, S, "Legislation follows the Party's overall leadership.", "2023–26 NPCSC remarks", "for", "立法坚持党的全面领导。", "常委会讲话 2023–26")] },
  { slug: "lou-qinjian", nameNative: "娄勤俭", nameEn: "Lou Qinjian", partyToken: "ccp", partyAbbr: "中共", districtNative: "全国人大", districtEn: "NPC (at-large)", termLabel: "1st NPC", termCount: 1, former: false, firstYear: 2023, note: { native: "大会发言人。", en: "NPC spokesperson." }, pledges: [P("plan", 2024, S, "The Two Sessions will explain the targets, not invent them.", "NPC spokesperson briefings 2024–26", "for", "两会说明目标，不编造目标。", "大会发言人吹风 2024–26")] },
  { slug: "lei-jun", nameNative: "雷军", nameEn: "Lei Jun", partyToken: "ccp", partyAbbr: "中共", districtNative: "湖北", districtEn: "Hubei", termLabel: "2nd NPC", termCount: 2, former: false, firstYear: 2013, note: { native: "企业家代表。小米。", en: "Entrepreneur deputy. Xiaomi." }, pledges: [P("private", 2023, S, "Give private firms a law they can cite.", "2023–25 NPC proposals on the private economy", "for", "给民营企业一部能引用的法。", "人大建议 2023–25")] },
  { slug: "ding-xuedong", nameNative: "丁薛祥", nameEn: "Ding Xuexiang", partyToken: "ccp", partyAbbr: "中共", districtNative: "全国人大", districtEn: "NPC (at-large)", termLabel: "2nd NPC", termCount: 2, former: false, firstYear: 2018, note: { native: "国务院副总理。", en: "Vice-premier." }, pledges: [P("budget", 2024, S, "Fiscal policy will be more proactive, within the deficit the Congress votes.", "2024–26 budget briefings", "for", "财政政策更加积极，赤字以大会表决为准。", "预算说明 2024–26")] },
  { slug: "zhang-jun-spc", nameNative: "张军", nameEn: "Zhang Jun", partyToken: "ccp", partyAbbr: "中共", districtNative: "全国人大", districtEn: "NPC (at-large)", termLabel: "1st NPC", termCount: 1, former: false, firstYear: 2023, note: { native: "最高人民法院院长。", en: "President of the Supreme People's Court." }, pledges: [P("law", 2023, S, "The courts report to the Congress and accept oversight.", "SPC work reports 2023–26", "for", "法院向人大报告工作，接受监督。", "最高法院工作报告 2023–26")] },
  { slug: "wang-dongming", nameNative: "王东明", nameEn: "Wang Dongming", partyToken: "ccp", partyAbbr: "中共", districtNative: "全国人大", districtEn: "NPC (at-large)", termLabel: "3rd NPC", termCount: 3, former: false, firstYear: 2013, note: { native: "全国人大常委会副委员长。", en: "Vice-chairman of the NPCSC." }, pledges: [P("plan", 2023, S, "Complete the legislative items in the standing-committee plan.", "NPCSC legislative plans 2023–26", "for", "完成常委会立法规划中的项目。", "立法规划 2023–26")] },
];

export function buildCnKit(): CountryKit {
  return {
    id: "cn",
    localeDefault: "native",
    nativeLang: { native: "中", en: "ZH" },
    englishLang: { native: "EN", en: "EN" },
    masthead: { native: "Kept", en: "Kept" },
    legislature: { native: "全国人民代表大会", en: "National People's Congress" },
    session: { native: "第十四届全国人民代表大会", en: "14th National People's Congress" },
    sessionOrdinal: 14,
    sessionUnit: "congress",
    electionYears: [2018, 2023],
    tagline: { native: "他们守住自己的话了吗？", en: "Did they keep their word?" },
    dek: { native: "这是一党立法机关。大会表决接近全票。我们把代表对上他们公开的报告用语和议案——不是编造的异议。个人标记使用党的纪律。没有来源的句子不上。", en: "This is a one-party legislature. Floor votes are near-unanimous. We score deputies against published report language and motions — not invented dissent. Individual marks use party discipline. No unsourced sentences." },
    districtNoun: { native: "代表团", en: "delegation" },
    memberNoun: { native: "代表", en: "deputy" },
    currency: { native: "元", en: "¥", scale: 100_000_000, scaleLabel: { native: "亿元", en: "00m" } },
    moneyDisclaimer: { native: "财产公开有限。此桌不编造捐赠人。", en: "Asset disclosure is limited. This desk does not invent donors." },
    committeeDisclaimer: { native: "专门委员会组成是公开的。此样本不重建每一个席位。", en: "Special committee membership is public. This sample does not reconstruct every seat." },
    voteDisclaimer: { native: "大会公布赞成、反对、弃权。个人电子票一般不公开；此处用党纪重建，并标明重建。", en: "The Congress publishes yes/no/abstain totals. Individual electronic votes are generally not public; marks here use party discipline and are labelled reconstructed." },
    secretDisclaimer: { native: "这些是大会表决，不是无记名。", en: "These are Congress votes, not secret ballots." },
    parties: [
      { id: "ccp", token: "ccp", abbr: { native: "中共", en: "CPC" }, name: { native: "中国共产党", en: "Communist Party of China" }, aliases: ["CPC", "CCP"], family: "other" },
    ],
    issues: [
      { id: "plan", name: { native: "规划与增长", en: "Plan & growth" } },
      { id: "budget", name: { native: "预算", en: "Budget" } },
      { id: "private", name: { native: "民营经济", en: "Private economy" } },
      { id: "law", name: { native: "法院与立法", en: "Courts & legislation" } },
    ],
    votes,
    committees: [
      { id: "sc", kind: "standing", name: { native: "常务委员会", en: "Standing Committee" }, seats: 175, blurb: { native: "闭会期间行使立法权。", en: "Legislates between sessions." }, chairSlug: "zhao-leji", chairParty: "ccp" },
    ],
    members,
    platformPledges: {
      ccp: [P("plan", 2023, S, "Complete the 14th NPC legislative plan.", "14th NPC legislative plan", "for", "完成十四届全国人大立法规划。", "十四届全国人大立法规划")],
    },
  };
}
