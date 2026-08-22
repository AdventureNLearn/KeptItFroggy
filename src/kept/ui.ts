const TOKEN_CLASS: Record<string, string> = {
  dp: "text-party-dp border-party-dp/30 bg-party-dp/8",
  ppp: "text-party-ppp border-party-ppp/30 bg-party-ppp/8",
  rkp: "text-party-rkp border-party-rkp/30 bg-party-rkp/8",
  prog: "text-party-prog border-party-prog/30 bg-party-prog/8",
  reform: "text-party-reform border-party-reform/30 bg-party-reform/8",
  bip: "text-party-bip border-party-bip/30 bg-party-bip/8",
  sdp: "text-party-sdp border-party-sdp/30 bg-party-sdp/8",
  ind: "text-party-ind border-party-ind/30 bg-party-ind/8",
  r: "text-party-r border-party-r/30 bg-party-r/8",
  d: "text-party-d border-party-d/30 bg-party-d/8",
  lib: "text-party-lib border-party-lib/30 bg-party-lib/8",
  cpc: "text-party-cpc border-party-cpc/30 bg-party-cpc/8",
  ndp: "text-party-ndp border-party-ndp/30 bg-party-ndp/8",
  bq: "text-party-bq border-party-bq/30 bg-party-bq/8",
  grn: "text-party-grn border-party-grn/30 bg-party-grn/8",
};

const FAMILY_CLASS: Record<"left" | "center" | "right" | "other", string> = {
  left: "text-party-d border-party-d/30 bg-party-d/8",
  center: "text-party-rkp border-party-rkp/30 bg-party-rkp/8",
  right: "text-party-r border-party-r/30 bg-party-r/8",
  other: "text-party-ind border-party-ind/30 bg-party-ind/8",
};

const TOKEN_FAMILY: Record<string, keyof typeof FAMILY_CLASS> = {
  lla: "right",
  uxp: "left",
  pro: "right",
  ucr: "center",
  alp: "left",
  liberal: "right",
  nat: "right",
  pt: "left",
  pl: "right",
  mdb: "center",
  uniao: "right",
  rep: "right",
  psb: "left",
  ccp: "other",
  ens: "center",
  rn: "right",
  lfi: "left",
  lr: "right",
  ps: "left",
  union: "right",
  spd: "left",
  gruene: "left",
  afd: "right",
  linke: "left",
  bjp: "right",
  inc: "center",
  aap: "center",
  tmc: "center",
  aimim: "other",
  likud: "right",
  yesh: "center",
  nu: "center",
  shas: "right",
  ldp: "right",
  cdp: "left",
  ishin: "right",
  komei: "center",
  morena: "left",
  pan: "right",
  pri: "center",
  mc: "center",
  apc: "right",
  pdp: "center",
  lp: "left",
  er: "right",
  cprf: "left",
  ldpr: "right",
  sr: "left",
  anc: "left",
  da: "center",
  mk: "left",
  eff: "left",
  dpp: "left",
  kmt: "right",
  tpp: "center",
  akp: "right",
  chp: "left",
  mhp: "right",
  dem: "left",
  iyi: "center",
  lab: "left",
  con: "right",
  ld: "center",
  snp: "other",
  ref: "right",
};

export function partyClass(token: string): string {
  return TOKEN_CLASS[token] ?? FAMILY_CLASS[TOKEN_FAMILY[token]] ?? "text-fg-muted border-border bg-bg-elevated";
}

export const SYSTEM_COPY: Record<string, { native: string; en: string }> = {
  presidential: { native: "대통령제", en: "Presidential" },
  "semi-presidential": { native: "이원집정부제", en: "Semi-presidential" },
  parliamentary: { native: "의원내각제", en: "Parliamentary" },
  "constitutional-monarchy": { native: "입헌군주제", en: "Constitutional monarchy" },
  "absolute-monarchy": { native: "전제군주제", en: "Absolute monarchy" },
  "one-party": { native: "일당제", en: "One-party" },
  transitional: { native: "과도", en: "Transitional" },
  military: { native: "군정", en: "Military" },
};

export const PLURAL_COPY: Record<string, { native: string; en: string }> = {
  competitive: { native: "경쟁 선거", en: "Competitive" },
  "dominant-party": { native: "우세 정당", en: "Dominant party" },
  "one-party": { native: "일당", en: "One-party" },
  none: { native: "선출 없음", en: "No election" },
  transitional: { native: "과도", en: "Transitional" },
};

export const CHAMBER_COPY: Record<string, { native: string; en: string }> = {
  unicameral: { native: "단원제", en: "Unicameral" },
  bicameral: { native: "양원제", en: "Bicameral" },
  none: { native: "입법부 없음", en: "No legislature" },
};

export const ELECTORAL_COPY: Record<string, { native: string; en: string }> = {
  fptp: { native: "단순다수", en: "First past the post" },
  pr: { native: "비례대표", en: "Proportional" },
  mixed: { native: "혼합", en: "Mixed" },
  appointed: { native: "임명", en: "Appointed" },
  other: { native: "기타", en: "Other" },
};

export const KIT_COPY: Record<string, { native: string; en: "Full kit" | "Identity" | "Atlas" }> = {
  full: { native: "채점 키트", en: "Full kit" },
  identity: { native: "제도 키트", en: "Identity" },
  atlas: { native: "지도", en: "Atlas" },
};

export const CHECKLIST = [
  { native: "입법부 이름과 원 구성", en: "Legislature name and chamber model" },
  { native: "회기 단위 (국회 / 의회 / 국회)", en: "Session unit (Assembly / Congress / Parliament)" },
  { native: "총선 연도", en: "Election years" },
  { native: "정당 등록부와 역사적 별칭", en: "Party registry and historical aliases" },
  { native: "쟁점 목록", en: "Issue catalog" },
  { native: "지역구 명명", en: "District naming" },
  { native: "1언어 (원문 기본, 영어 보조)", en: "Primary locale (native first, English second)" },
  { native: "출처 있는 공약 코퍼스", en: "Sourced pledge corpus" },
  { native: "표결 코퍼스 — 지어내지 말 것", en: "Vote corpus — do not invent" },
  { native: "선택: 위원회, 정치자금", en: "Optional: committees, money" },
  { native: "후원·로비·공공자금을 파이프로 분리 — 원부 이름만, 주소 없음", en: "Split financial, lobbying, and public money — filed names only, no addresses" },
  { native: "규제 위원회와 후원 기반을 따로 보기", en: "Read regulatory committees and fundraising base as separate lenses" },
  { native: "교부금 다음 990·관련 LLC·PACER — 990이 붙인 법인 포함", en: "After the award: 990, related LLCs, PACER — corporations the 990 already named" },
  { native: "방위 계약·입찰은 수주 실명만. SAM 전원은 구멍", en: "Defense contractors: awarded names only. SAM’s full bidder list stays a hole" },
] as const;
