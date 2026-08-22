import type { CountryKit } from "@/kept/types";
import { requireDesk } from "@/kept/atlas";
import { harvestMeta } from "./load-roster";

const SESSION: Record<string, { native: string; en: string; ordinal: number; years: number[] }> = {
  it: { native: "XIX legislatura", en: "19th legislature", ordinal: 19, years: [2018, 2022] },
  es: { native: "XV legislatura", en: "15th Cortes", ordinal: 15, years: [2019, 2023] },
  pl: { native: "10. kadencja Sejmu", en: "10th Sejm", ordinal: 10, years: [2019, 2023] },
  ua: { native: "IX скликання", en: "9th convocation", ordinal: 9, years: [2014, 2019] },
  nz: { native: "54th Parliament", en: "54th Parliament", ordinal: 54, years: [2020, 2023] },
  id: { native: "DPR 2024–2029", en: "DPR 2024–2029", ordinal: 2024, years: [2019, 2024] },
  ph: { native: "20th Congress", en: "20th Congress", ordinal: 20, years: [2022, 2025] },
  eg: { native: "House 2021–", en: "House 2021–", ordinal: 2021, years: [2020, 2025] },
  ke: { native: "13th Parliament", en: "13th Parliament", ordinal: 13, years: [2017, 2022] },
  gh: { native: "9th Parliament", en: "9th Parliament", ordinal: 9, years: [2020, 2024] },
};

const NOUN: Record<string, { district: { native: string; en: string }; member: { native: string; en: string } }> = {
  it: { district: { native: "collegio", en: "constituency" }, member: { native: "deputato", en: "deputy" } },
  es: { district: { native: "circunscripción", en: "constituency" }, member: { native: "diputado", en: "deputy" } },
  pl: { district: { native: "okręg", en: "constituency" }, member: { native: "poseł", en: "MP" } },
  ua: { district: { native: "округ", en: "constituency" }, member: { native: "народний депутат", en: "MP" } },
  nz: { district: { native: "electorate", en: "electorate" }, member: { native: "MP", en: "MP" } },
  id: { district: { native: "daerah pemilihan", en: "constituency" }, member: { native: "anggota DPR", en: "MP" } },
  ph: { district: { native: "district", en: "district" }, member: { native: "representative", en: "representative" } },
  eg: { district: { native: "دائرة", en: "constituency" }, member: { native: "نائب", en: "MP" } },
  ke: { district: { native: "constituency", en: "constituency" }, member: { native: "MP", en: "MP" } },
  gh: { district: { native: "constituency", en: "constituency" }, member: { native: "MP", en: "MP" } },
};

export function buildRosterKit(iso: string): CountryKit {
  const desk = requireDesk(iso);
  const meta = harvestMeta(iso);
  const session = SESSION[iso] ?? {
    native: meta?.session || desk.legislature.native,
    en: meta?.session || desk.legislature.en,
    ordinal: 0,
    years: [],
  };
  const noun = NOUN[iso] ?? {
    district: { native: "district", en: "district" },
    member: { native: "member", en: "member" },
  };
  const seed: CountryKit = {
    id: iso,
    localeDefault: "en",
    nativeLang: { native: (desk.languages[0] ?? "en").toUpperCase(), en: "EN" },
    englishLang: { native: "EN", en: "EN" },
    masthead: { native: "지켰나", en: "Kept" },
    legislature: desk.legislature,
    session: { native: session.native, en: session.en },
    sessionOrdinal: session.ordinal,
    sessionUnit: "parliament",
    electionYears: session.years,
    tagline: { native: "약속을 지켰습니까?", en: "Did they keep their word?" },
    dek: {
      native:
        "재임 명부는 1차 출처입니다. 표결과 개인 공약은 다음 게이트입니다. 이름을 지어내지 않습니다. 구멍이 있으면 구멍으로 둡니다.",
      en: "Sitting names are the primary source. Votes and personal pledges are a later gate. We do not invent names. A hole stays a hole.",
    },
    districtNoun: noun.district,
    memberNoun: noun.member,
    currency: { native: "", en: "", scale: 1, scaleLabel: { native: "", en: "" } },
    moneyDisclaimer: { native: "돈 명부는 아직입니다. 원부가 붙인 이름만 올립니다.", en: "Money is a later gate. Names print only as filed." },
    committeeDisclaimer: { native: "위원회는 아직입니다. 배석을 해시로 채우지 않습니다.", en: "Committees are a later gate. We do not fill seats from a hash." },
    voteDisclaimer: { native: "표결을 지어내지 않습니다.", en: "We do not invent votes." },
    secretDisclaimer: { native: "", en: "" },
    parties: [],
    issues: [],
    votes: [],
    committees: [],
    members: [],
    platformPledges: {},
  };
  return seed;
}
