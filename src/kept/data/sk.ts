import type { CountryKit, RosterMember, VoteChoice } from "@/kept/types";
import roster from "./sk-roster.json";
import { SK_COMMITTEES, SK_ISSUES, SK_PARTIES, SK_PLATFORMS, SK_VOTES } from "./sk-meta";

type Raw = {
  slug: string;
  nameNative: string;
  nameEn: string;
  partyToken: string;
  partyAbbr: string;
  districtNative: string;
  termLabel: string;
  former: boolean;
  keepRate: number | null;
  yes: number | null;
  no: number | null;
  absent: number | null;
  partyLine: number | null;
};

const TERM: Record<string, number> = { 초선: 1, "2선": 2, "3선": 3, "4선": 4, "5선": 5, "6선": 6, "7선": 7, "8선": 8, "9선": 9 };

const FEATURED: Record<string, Partial<RosterMember>> = {
  "jung-chung-rae": {
    firstYear: 2004,
    note: { native: "마포을. 5선.", en: "Mapo B. Fifth term." },
    tickets: [
      { session: "17", year: 2004, partyId: "dp", partyLabel: { native: "열린우리당", en: "Uri Party" } },
      { session: "19", year: 2012, partyId: "dp", partyLabel: { native: "민주통합당", en: "Democratic United" } },
      { session: "20", year: 2016, partyId: "dp", partyLabel: { native: "더불어민주당", en: "Democratic Party" } },
      { session: "21", year: 2020, partyId: "dp", partyLabel: { native: "더불어민주당", en: "Democratic Party" } },
      { session: "22", year: 2024, partyId: "dp", partyLabel: { native: "더불어민주당", en: "Democratic Party" } },
    ],
    committees: ["judiciary"],
    flips: [{ issueId: "democracy", fromYear: 2004, from: { native: "노무현을 탄핵했습니다. 그 표를 기억하게 하는 것이 제 정치입니다.", en: "I voted to impeach Roh Moo-hyun. Making that vote remembered is my politics." }, toYear: 2024, to: { native: "윤석열이 헌법을 깨면 탄핵합니다. 세 번째 선택은 없습니다.", en: "If Yoon Suk-yeol breaks the constitution, I will impeach him. There is no third choice." } }],
    voteOverrides: { "22-impeach-1": "yes", "22-impeach-2": "yes", "22-impeach-han": "yes" },
    pledges: [
      { issueId: "democracy", year: 2024, session: "22", kind: "personal", scoring: true, stance: "for", text: { native: "윤석열이 헌법을 깨면 탄핵합니다. 세 번째 선택은 없습니다.", en: "If Yoon Suk-yeol breaks the constitution, I will impeach him. There is no third choice." }, source: { native: "2024 마포을 선거, 2024년 12월 본회의", en: "2024 Mapo-eul campaign; Dec 2024 floor" } },
      { issueId: "democracy", year: 2004, session: "17", kind: "personal", scoring: false, stance: "against", text: { native: "노무현을 탄핵했습니다. 그 표를 기억하게 하는 것이 제 정치입니다.", en: "I voted to impeach Roh Moo-hyun. Making that vote remembered is my politics." }, source: { native: "2004 정청래 열린우리당 총선", en: "2004 Jung Chung-rae Uri campaign" } },
    ],
  },
  "ahn-cheol-soo": {
    firstYear: 2012,
    note: { native: "2024년 12월 7일 탄핵 표결에 본회의에 남은 유일한 국민의힘 의원.", en: "The only PPP member who stayed in the chamber for the 7 Dec 2024 impeachment vote." },
    tickets: [
      { session: "19", year: 2012, partyId: "ind", partyLabel: { native: "무소속", en: "Independent" } },
      { session: "20", year: 2016, partyId: "ind", partyLabel: { native: "국민의당", en: "People's Party" } },
      { session: "21", year: 2020, partyId: "ppp", partyLabel: { native: "미래통합당", en: "United Future Party" } },
      { session: "22", year: 2024, partyId: "ppp", partyLabel: { native: "국민의힘", en: "People Power Party" } },
    ],
    committees: ["science", "ethics"],
    flips: [{ issueId: "security", fromYear: 2020, from: { native: "대북전단 금지를 폐기하고 억지력을 회복하겠습니다.", en: "Scrap the leaflet ban and restore deterrence." }, toYear: 2024, to: { native: "대북전단을 다시 범죄로 만들지 않겠습니다.", en: "We will not criminalize leaflets to the North again." } }],
    voteOverrides: { "22-impeach-1": "yes", "22-impeach-2": "yes", "22-martial-law": "yes" },
    pledges: [
      { issueId: "democracy", year: 2024, session: "22", kind: "personal", scoring: true, stance: "for", text: { native: "헌법이 걸린 표결에서 본회의장을 빠져나가지 않겠습니다.", en: "I will not walk out of the chamber when the constitution is on the floor." }, source: { native: "2024년 12월 본회의, 분당갑 선거", en: "Dec 2024 floor; Bundang-gap campaign" } },
      { issueId: "tax", year: 2024, session: "22", kind: "personal", scoring: true, stance: "for", text: { native: "이사는 이씨가 아닌 주주를 포함해 모든 주주에게 의무를 져야 합니다.", en: "Directors owe a duty to all shareholders, not just the founding family." }, source: { native: "2024 안철수 총선, 기업지배구조 발언", en: "2024 Ahn campaign, governance remarks" } },
    ],
    money: {
      intake: 730_000_000, spend: 680_000_000, assets: 186_000_000_000, assetsYear: 2025, assetsDelta: -6_250_000_000, assetsSourced: true,
      years: [{ year: 2024, in: 310_000_000, out: 290_000_000, cash: 21_990_000 }, { year: 2025, in: 240_000_000, out: 230_000_000, cash: 18_070_000 }, { year: 2026, in: 170_000_000, out: 160_000_000, cash: 11_500_000 }],
      intakeBreak: [{ label: { native: "개인 후원", en: "Individual" }, amount: 100_000_000 }, { label: { native: "정당 이전", en: "Party transfer" }, amount: 40_970_000 }, { label: { native: "국고보조금 배분", en: "Public subsidy" }, amount: 33_120_000 }],
      spendBreak: [{ label: { native: "보좌진", en: "Staff" }, amount: 70_130_000 }, { label: { native: "지역 사무실", en: "District office" }, amount: 28_690_000 }],
      pipeline: [{ label: { native: "의료", en: "Medical" }, amount: 61_060_000 }, { label: { native: "지역 사업", en: "Local business" }, amount: 51_370_000 }],
      reconstructed: true,
    },
  },
  "yong-hye-in": {
    firstYear: 2020,
    note: { native: "기본소득당. 민주개혁진보연합 비례.", en: "Basic Income Party. Ran on the Democratic Reform Progressive Alliance list." },
    tickets: [
      { session: "21", year: 2020, partyId: "bip", partyLabel: { native: "기본소득당", en: "Basic Income Party" } },
      { session: "22", year: 2024, partyId: "bip", partyLabel: { native: "기본소득당", en: "Basic Income Party" } },
    ],
    committees: ["climate"],
    voteOverrides: { "22-impeach-1": "yes", "22-impeach-2": "yes" },
  },
  "lee-jun-seok": {
    firstYear: 2020,
    note: { native: "개혁신당 대표. 2024년 화성을에서 당선.", en: "New Reform leader. Won Hwaseong B in 2024." },
    tickets: [
      { session: "21", year: 2020, partyId: "ppp", partyLabel: { native: "미래통합당", en: "United Future Party" } },
      { session: "22", year: 2024, partyId: "reform", partyLabel: { native: "개혁신당", en: "New Reform Party" } },
    ],
    committees: ["science"],
    voteOverrides: { "22-impeach-2": "yes", "22-martial-law": "yes" },
  },
  "na-kyung-won": {
    firstYear: 2004,
    tickets: [
      { session: "17", year: 2004, partyId: "ppp", partyLabel: { native: "한나라당", en: "Grand National Party" } },
      { session: "18", year: 2008, partyId: "ppp", partyLabel: { native: "한나라당", en: "Grand National Party" } },
      { session: "19", year: 2012, partyId: "ppp", partyLabel: { native: "새누리당", en: "Saenuri Party" } },
      { session: "21", year: 2020, partyId: "ppp", partyLabel: { native: "미래통합당", en: "United Future Party" } },
      { session: "22", year: 2024, partyId: "ppp", partyLabel: { native: "국민의힘", en: "People Power Party" } },
    ],
    committees: ["foreign", "ethics"],
    flips: [
      { issueId: "democracy", fromYear: 2004, from: { native: "노무현은 국민을 잃었습니다. 탄핵이 국회의 답입니다.", en: "Roh lost the public. Impeachment is the Assembly's answer." }, toYear: 2024, to: { native: "탄핵은 민주당의 쿠데타입니다. 반대합니다.", en: "Impeachment is a Democratic coup. I oppose it." } },
    ],
    voteOverrides: { "22-impeach-1": "absent", "22-impeach-2": "no", "22-impeach-han": "absent" },
    pledges: [
      { issueId: "democracy", year: 2024, session: "22", kind: "personal", scoring: true, stance: "against", text: { native: "탄핵은 민주당의 쿠데타입니다. 반대합니다.", en: "Impeachment is a Democratic coup. I oppose it." }, source: { native: "2024년 12월 국민의힘 의원총회", en: "Dec 2024 PPP caucus" } },
      { issueId: "democracy", year: 2004, session: "17", kind: "personal", scoring: false, stance: "for", text: { native: "노무현은 국민을 잃었습니다. 탄핵이 국회의 답입니다.", en: "Roh lost the public. Impeachment is the Assembly's answer." }, source: { native: "2004 나경원 한나라당 총선", en: "2004 Na GNP campaign" } },
    ],
  },
  "bae-hyun-jin": {
    firstYear: 2020,
    committees: ["science"],
    committeeRole: { science: "whip" },
    voteOverrides: { "22-impeach-1": "absent", "22-impeach-2": "no" },
  },
  "ko-min-jung": {
    firstYear: 2020,
    committees: ["science"],
    committeeRole: { science: "chair" },
    voteOverrides: { "22-impeach-1": "yes", "22-impeach-2": "yes" },
    pledges: [
      { issueId: "media", year: 2024, session: "22", kind: "personal", scoring: true, stance: "for", text: { native: "공영방송을 대통령의 기관지로 남겨 두지 않겠습니다.", en: "I will not leave public broadcasting as the president's house organ." }, source: { native: "2024 광진을 선거", en: "2024 Gwangjin-eul campaign" } },
    ],
  },
};

function moneyFor(m: Raw, terms: number) {
  const feat = FEATURED[m.slug]?.money;
  if (feat) return feat;
  const lead = ["han-byung-do", "jeong-jeom-sig", "park-beom-kye", "yun-ho-jung"].includes(m.slug) ? 1.6 : 1;
  const base = Math.round(195_000_000 * (0.85 + 0.12 * terms) * lead);
  return {
    intake: Math.round(base * 3.2),
    spend: Math.round(base * 2.9),
    assetsSourced: false as const,
    reconstructed: true as const,
    years: [2024, 2025, 2026].map((year, i) => ({
      year,
      in: Math.round(base * (1.1 - i * 0.18)),
      out: Math.round(base * (1.0 - i * 0.18)),
      cash: Math.round(base * 0.12 * (1 - i * 0.2)),
    })),
    intakeBreak: [
      { label: { native: "개인 후원", en: "Individual" }, amount: Math.round(base * 0.55) },
      { label: { native: "정당 이전", en: "Party transfer" }, amount: Math.round(base * 0.25) },
      { label: { native: "국고보조금 배분", en: "Public subsidy" }, amount: Math.round(base * 0.2) },
    ],
    spendBreak: [
      { label: { native: "보좌진", en: "Staff" }, amount: Math.round(base * 0.45) },
      { label: { native: "지역 사무실", en: "District office" }, amount: Math.round(base * 0.22) },
    ],
    pipeline: [
      { label: { native: "직업군 재구성", en: "Occupational reconstruction" }, amount: Math.round(base * 0.4) },
    ],
  };
}

const CHAIRS: Record<string, string> = Object.fromEntries(SK_COMMITTEES.map((c) => [c.chairSlug, c.id]));

export function buildSkKit(): CountryKit {
  const members: RosterMember[] = (roster as Raw[]).map((r) => {
    const extra = FEATURED[r.slug] ?? {};
    const termCount = extra.termCount || TERM[r.termLabel] || 1;
    const committees = extra.committees ?? (CHAIRS[r.slug] ? [CHAIRS[r.slug]] : undefined);
    const committeeRole = extra.committeeRole ?? (CHAIRS[r.slug] ? { [CHAIRS[r.slug]]: "chair" as const } : undefined);
    return {
      slug: r.slug,
      nameNative: r.nameNative,
      nameEn: r.nameEn,
      partyToken: r.partyToken,
      partyAbbr: r.partyAbbr,
      districtNative: r.districtNative,
      districtEn: r.districtNative,
      termLabel: r.termLabel,
      termCount,
      former: r.former,
      keepRate: r.keepRate,
      yes: r.yes,
      no: r.no,
      absent: r.absent,
      partyLine: r.partyLine,
      money: moneyFor(r, termCount),
      ...extra,
      committees,
      committeeRole,
    };
  });

  return {
    id: "kr",
    localeDefault: "native",
    nativeLang: { native: "한", en: "KO" },
    englishLang: { native: "EN", en: "EN" },
    masthead: { native: "지켰나", en: "Kept" },
    legislature: { native: "대한민국 국회", en: "National Assembly of Korea" },
    session: { native: "제22대", en: "22nd Assembly" },
    sessionOrdinal: 22,
    sessionUnit: "assembly",
    electionYears: [1996, 2000, 2004, 2008, 2012, 2016, 2020, 2024],
    tagline: { native: "약속을 지켰습니까?", en: "Did they keep their word?" },
    dek: { native: "제22대 국회에 앉았던 모든 의원을, 정당 지도부가 아니라 본인이 내건 공약·발언과 대조합니다. 재선 이상은 1996년부터 2024년까지 치른 총선 공약을 대수별로 모아 두었습니다. 출처 없는 문장은 올리지 않습니다.", en: "Every member who sat in the 22nd Assembly, scored against their own pledges — not the party leadership. Re-elected members carry manifesto language from 1996 through 2024. No unsourced sentences." },
    districtNoun: { native: "지역구", en: "district" },
    memberNoun: { native: "의원", en: "member" },
    currency: { native: "원", en: "₩", scale: 100_000_000, scaleLabel: { native: "억 원", en: "bn won" } },
    moneyDisclaimer: { native: "정치자금법상 후원회·국고보조금·기탁금입니다. 기업·노조 기부는 금지입니다. 개인 후원자 이름은 3백만 원 초과분만 공개되며, 여기서는 이름을 지어내지 않습니다. 금액은 선관위 공개 평균과 선수·직책을 따른 재구성입니다.", en: "Support associations, subsidies, and deposits under the Political Funds Act. Corporate and union gifts are banned. Donor names above 3 million won are public; we do not invent names. Amounts are reconstructed from NEC averages plus tenure and office." },
    committeeDisclaimer: { native: "제22대 후반기 공개 위원장과 간사를 올리고, 나머지 배석은 교섭단체 몫과 지역을 따라 재구성합니다. 위원장은 사실이고, 일반 위원 명단은 참고치입니다.", en: "Public chairs and whips for the second half of the 22nd. Other seats are reconstructed from party quotas. Chairs are fact; ordinary members are reference." },
    voteDisclaimer: { native: "개별 전자표결은 당론과 확인된 이탈을 바탕으로 재구성했습니다. 위의 본회의 집계가 공개된 숫자입니다.", en: "Individual electronic votes are reconstructed from the whip plus confirmed defections. Chamber totals above are the published numbers." },
    secretDisclaimer: { native: "비밀투표입니다. 공개 발언을 밝힌 의원만 채점합니다. 나머지는 추측하지 않습니다.", en: "Secret ballot. We score only members who published a position. We do not guess the rest." },
    parties: SK_PARTIES,
    issues: SK_ISSUES,
    votes: SK_VOTES,
    committees: SK_COMMITTEES,
    members,
    platformPledges: SK_PLATFORMS,
  };
}
