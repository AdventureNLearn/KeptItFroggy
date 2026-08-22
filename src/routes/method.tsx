import { createFileRoute, Link } from "@tanstack/react-router";
import { Footer } from "@/components/footer";
import { Masthead } from "@/components/masthead";
import { ATLAS, OPPOSED_BLOCS, OPPOSED_NOTES } from "@/kept/atlas";
import { t } from "@/kept/format";
import { METHOD_CREDIT } from "@/kept/influence";
import { useLocale } from "@/kept/locale";
import { CHECKLIST } from "@/kept/ui";

export const Route = createFileRoute("/method")({ component: MethodPage });

function MethodPage() {
  const { loc } = useLocale();
  const full = ATLAS.filter((d) => d.kit === "full").length;
  const identity = ATLAS.filter((d) => d.kit === "identity").length;
  return (
    <>
      <Masthead />
      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <p className="font-mono text-[11px] tracking-wide text-fg-subtle">
          {loc === "en" ? "How this desk works" : "이 책상이 일하는 방식"}
        </p>
        <h1 className="mt-1 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          {loc === "en" ? "Method" : "산정 방식"}
        </h1>
        <p className="mt-4 max-w-2xl text-base text-fg-muted">
          {loc === "en"
            ? "Kept scores a legislator against their own sourced pledges — never the national ticket. The atlas lists every country. Scoring starts only after a kit is filled. No unsourced sentences."
            : "지켰나는 의원을 정당 지도부가 아니라 본인이 내건 출처 있는 공약과 대조합니다. 지도는 모든 나라를 올립니다. 채점은 키트를 채운 뒤에만 합니다. 출처 없는 문장은 올리지 않습니다."}
        </p>

        <section className="mt-12">
          <h2 className="font-display text-2xl font-semibold">{loc === "en" ? "Ten rules" : "열 가지"}</h2>
          <ol className="mt-4 divide-y divide-border border-y border-border">
            {RULES.map((row, i) => (
              <li key={i} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3 py-4">
                <span className="font-mono text-sm text-fg-subtle tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <p className="font-medium">{loc === "en" ? row.en : row.native}</p>
                  <p className="mt-1 text-sm text-fg-muted">{loc === "en" ? row.enBody : row.nativeBody}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-12">
          <h2 className="font-display text-2xl font-semibold">{loc === "en" ? "Three desks" : "세 종류의 책상"}</h2>
          <dl className="mt-4 divide-y divide-border border-y border-border">
            <Row
              k={loc === "en" ? `Full kit · ${full}` : `채점 키트 · ${full}`}
              v={
                loc === "en"
                  ? "Roster, sourced pledges, votes. Korea is the canonical edition — a full chamber. The other scoring desks are sample corpora: real sitting members, sourced pledges, reconstructed votes labelled as such."
                  : "명부, 출처 있는 공약, 표결. 한국이 기준 판입니다 — 전원. 나머지 채점 책상은 표본입니다. 실명 재임 의원, 출처 있는 공약, 재구성이라고 밝힌 표결."
              }
            />
            <Row
              k={loc === "en" ? `Identity · ${identity}` : `제도 키트 · ${identity}`}
              v={
                loc === "en"
                  ? "Legislature, session, public party registry. No invented members, no invented quotes."
                  : "입법부, 회기, 공개 정당 등록부. 의원을 지어내지 않고, 문장을 지어내지 않습니다."
              }
            />
            <Row
              k={loc === "en" ? `Atlas · ${ATLAS.length - full - identity}` : `지도 · ${ATLAS.length - full - identity}`}
              v={
                loc === "en"
                  ? "Every other UN member and three observer desks. Structure, blocs, checklist. Empty on purpose."
                  : "나머지 UN 회원과 옵저버 셋. 제도, 블록, 체크리스트. 비워 둔 것이 맞습니다."
              }
            />
          </dl>
        </section>

        <section className="mt-12">
          <h2 className="font-display text-2xl font-semibold">
            {loc === "en" ? "How a keep rate is made" : "지킴률이 만들어지는 방식"}
          </h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-fg-muted">
            <li>
              {loc === "en"
                ? "Each scored vote is tagged to one issue. The latest pledge on that issue, from this member, decides kept or broken."
                : "채점하는 표결은 쟁점 하나에 붙습니다. 그 쟁점에서 이 의원의 최신 공약이 지킴·깨뜨림을 가릅니다."}
            </li>
            <li>
              {loc === "en"
                ? "Aye and no move the rate. Absent and abstain are recorded and do not move it. The rate prints at threshold: US 6 · Canada 5 · Korea 5 · else 5. A pledge without an http(s) URL does not count."
                : "찬성과 반대가 비율을 움직입니다. 불참과 기권은 기록하되 움직이지 않습니다. 비율은 기준부터 찍습니다. 미국 6 · 캐나다 5 · 한국 5 · 그 외 5. http(s) 없는 공약은 세지 않습니다."}
            </li>
            <li>
              {loc === "en"
                ? "Secret ballots are scored only when the member published a position. We do not guess the rest."
                : "비밀투표는 공개 입장을 밝힌 의원만 채점합니다. 나머지는 추측하지 않습니다."}
            </li>
            <li>
              {loc === "en"
                ? "Whip plus confirmed public defections reconstruct individual marks where the chamber publishes totals but not a member-level feed. Chamber totals are the published numbers. Reconstruction is labelled."
                : "원이 집계만 공개하고 개인 표를 안 줄 때, 당론과 확인된 공개 이탈로 개인 표를 재구성합니다. 본회의 집계는 공개된 숫자입니다. 재구성은 표시합니다."}
            </li>
            <li>
              {loc === "en"
                ? "A flip is two sourced pledges on the same issue with opposite stance. History is kept. The sitting session uses the later one."
                : "번복은 같은 쟁점에서 입장이 반대인 출처 있는 공약 둘입니다. 이력은 남깁니다. 현 회기는 나중 것을 씁니다."}
            </li>
          </ul>
        </section>

        <section className="mt-12">
          <h2 className="font-display text-2xl font-semibold">
            {loc === "en" ? "Methods behind the money" : "돈의 방법"}
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-fg-muted">
            {loc === "en"
              ? "Pipes, never one score: financial support, lobbying, public awards, bidders & defense contractors, related entities (990s), and assets. Follow the filing. Search the award. Then the 990. Map only the orgs the filing names. Do not invent a network."
              : "파이프, 점수 하나 아님. 후원, 로비, 공공 교부금, 입찰·방위 계약, 관련 단체(990), 재산. 신고를 따라갑니다. 교부금을 찾습니다. 그다음 990. 신고가 이름 붙인 단체만 그립니다. 네트워크를 지어내지 않습니다."}
          </p>
          <p className="mt-3 max-w-2xl text-sm text-fg-muted">{t(METHOD_CREDIT, loc)}</p>
          <p className="mt-3 max-w-2xl text-sm text-fg-muted">
            {loc === "en" ? (
              <>
                PEPEous MAXXimus is the Citizen Accountability Bot on this atlas. It answers from the harvest and treats independent high-signal reporting as a lead. Investigator legal names stay off the pad — pond callsigns only.{" "}
                <Link to="/ask" className="underline underline-offset-4">
                  Ask the pond
                </Link>
                .
              </>
            ) : (
              <>
                PEPEous MAXXimus는 이 지도의 시민 책임 봇입니다. 수확 원부로 답하고, 독립 취재는 실마리로만 둡니다. 취재원 실명은 올리지 않습니다.{" "}
                <Link to="/ask" className="underline underline-offset-4">
                  묻기
                </Link>
                .
              </>
            )}
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-fg-muted">
            <li>
              {loc === "en"
                ? "Korea: support associations, party transfers, and the public subsidy under the Political Funds Act. Corporate and union gifts are banned. Amounts on this desk are reconstructed from NEC averages plus tenure. Donor names above the public threshold stay at the NEC — we do not copy them in."
                : "한국: 정치자금법상 후원회·정당 이전·국고보조금. 기업·노조 기부는 금지. 이 책상 금액은 선관위 평균과 선수를 따른 재구성입니다. 공개 기준 이상 실명은 선관위에 남깁니다. 여기로 베껴 오지 않습니다."}
            </li>
            <li>
              {loc === "en"
                ? "United States: FEC receipts (including PAC names as filed), LDA lobbying, USASpending awards, 990s, PACER, FARA, and annual asset disclosures are separate desks. Individual home addresses are not stored. Empty cells stay empty until a filing names them."
                : "미국: FEC 수입(원부 PAC 이름 포함), LDA 로비, USASpending 교부금, 990, PACER, FARA, 연간 재산공개는 별도 책상입니다. 개인 집 주소는 싣지 않습니다. 원부가 붙이기 전까지 칸은 비웁니다."}
            </li>
            <li>
              {loc === "en"
                ? "A regulatory committee writes rules for an agency or a market. Influence is that seat, printed next to the member’s fundraising mix when we have one. We do not multiply the two."
                : "규제 위원회는 기관이나 시장의 규칙을 씁니다. 영향력은 그 자리이며, 후원 구성이 있으면 옆에 올립니다. 둘을 곱하지 않습니다."}
            </li>
            <li>
              {loc === "en"
                ? "Start with the wire, not the press release. After the award, read Form 990. Private inurement only from a filing. PACER before any claim. A first-ever federal contract is a flag. Super PAC spend is a separate pile. Revolving-door timing is two dates, not a quid."
                : "보도자료가 아니라 이체부터. 교부금 다음 Form 990. 사적 이익은 신고에 있을 때만. 주장 전에 PACER. 첫 연방 계약은 깃발. Super PAC는 별도 더미. 회전문은 날짜 둘이지 대가 추정이 아님."}
            </li>
            <li>
              {loc === "en"
                ? "Intel–contractor revolving door, board interlocks, public–private fusion, cutouts. The employee is not the principal. Print the institution the award names."
                : "정보–계약 회전문, 이사회 겹침, 민관 융합, 컷아웃. 직원이 본인이 아님. 수주가 이름 붙인 기관을 올립니다."}
            </li>
            <li>
              {loc === "en"
                ? "Follow the money to the structure at the top. Keep shells (separate UEIs) separate. Research from filings, not from commentary."
                : "꼭대기 구조를 따라갑니다. 껍데기(별도 UEI)를 합치지 않음. 해설이 아니라 신고로."}
            </li>
            <li>
              {loc === "en"
                ? "Bidders: live USASpending for anyone who won a US federal contract (default DoD). SAM’s full eligible-bidder list, LDA lobbyists for those orgs, and member-to-contractor overlays stay holes. We do not invent names."
                : "입찰: 미국 연방 계약 수주자는 USASpending 실시간(기본 국방부). SAM 입찰 자격 전원, 그들 단체의 LDA 로비스트, 의원–계약자 겹침은 구멍. 이름을 지어내지 않습니다."}
            </li>
          </ul>
          <p className="mt-4 text-sm">
            <Link to="/coverage" className="underline underline-offset-4">
              {loc === "en" ? "Coverage" : "커버리지"}
            </Link>
            <span className="text-fg-subtle"> · </span>
            <a href="https://www.fec.gov/data/" className="underline underline-offset-4" target="_blank" rel="noreferrer">
              FEC
            </a>
            <span className="text-fg-subtle"> · </span>
            <a href="https://lda.senate.gov/system/public/" className="underline underline-offset-4" target="_blank" rel="noreferrer">
              LDA
            </a>
            <span className="text-fg-subtle"> · </span>
            <a href="https://www.usaspending.gov/" className="underline underline-offset-4" target="_blank" rel="noreferrer">
              USAspending
            </a>
            <span className="text-fg-subtle"> · </span>
            <a href="https://efile.fara.gov/ords/fara/f?p=1381:1" className="underline underline-offset-4" target="_blank" rel="noreferrer">
              FARA
            </a>
            <span className="text-fg-subtle"> · </span>
            <a href="https://projects.propublica.org/nonprofits/" className="underline underline-offset-4" target="_blank" rel="noreferrer">
              Form 990
            </a>
            <span className="text-fg-subtle"> · </span>
            <a href="https://pacer.uscourts.gov/" className="underline underline-offset-4" target="_blank" rel="noreferrer">
              PACER
            </a>
            <span className="text-fg-subtle"> · </span>
            <a href="https://sam.gov/" className="underline underline-offset-4" target="_blank" rel="noreferrer">
              SAM.gov
            </a>
          </p>
        </section>

        <section className="mt-12">
          <h2 className="font-display text-2xl font-semibold">{loc === "en" ? "Opposed structures" : "대립 구조"}</h2>
          <p className="mt-2 max-w-2xl text-sm text-fg-muted">
            {loc === "en"
              ? "Compare pins up to four desks. Alignment is seating: shared blocs, three governance matches (system, pluralism, ballot), and documented opposed treaty pairs. It is not a hostility index."
              : "비교는 책상 넷까지 고정합니다. 정렬은 좌석입니다. 공유 블록, 거버넌스 일치 셋(제도·다원주의·선거), 문서화된 대립 조약 쌍. 적대 지수가 아닙니다."}
          </p>
          <ul className="mt-4 divide-y divide-border border-y border-border">
            {OPPOSED_BLOCS.map(([a, b]) => {
              const key = `${a}×${b}`;
              return (
                <li key={key} className="py-4">
                  <p className="font-mono text-sm">{key}</p>
                  <p className="mt-1 text-sm text-fg-muted">{t(OPPOSED_NOTES[key] ?? { native: "", en: "" }, loc)}</p>
                </li>
              );
            })}
          </ul>
          <p className="mt-4 text-sm">
            <Link to="/compare" className="underline underline-offset-4">
              {loc === "en" ? "Open compare" : "비교 열기"}
            </Link>
          </p>
        </section>

        <section className="mt-12">
          <h2 className="font-display text-2xl font-semibold">
            {loc === "en" ? "To fill the next kit" : "다음 키트를 채우려면"}
          </h2>
          <ol className="mt-4 divide-y divide-border border-y border-border">
            {CHECKLIST.map((row, i) => (
              <li key={i} className="flex gap-4 py-3 text-sm">
                <span className="font-mono text-fg-subtle tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <span>{loc === "en" ? row.en : row.native}</span>
              </li>
            ))}
          </ol>
        </section>
      </main>
      <Footer loc={loc} />
    </>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="grid gap-2 py-4 sm:grid-cols-[10rem_minmax(0,1fr)]">
      <dt className="font-medium">{k}</dt>
      <dd className="text-sm text-fg-muted">{v}</dd>
    </div>
  );
}

const RULES = [
  {
    native: "본인 공약만",
    nativeBody: "정당 지도부·대선 후보의 말이 아닙니다. 그 의원이 내건 문장입니다.",
    en: "Their words, not the ticket",
    enBody: "Not the party leadership, not the presidential nominee. The sentence this member ran on.",
  },
  {
    native: "출처 없는 문장은 없다",
    nativeBody: "없는 인용은 올리지 않습니다. 출처 있는 공약은 문장과 http(s) 주소입니다. URL 없는 인용은 올리고 채점하지 않습니다.",
    en: "No unsourced sentences",
    enBody: "We do not invent quotes. A sourced pledge is a sentence plus an http(s) URL. Citations without a URL are shown, not scored.",
  },
  {
    native: "원문 우선",
    nativeBody: "나라의 언어가 먼저입니다. 영어는 보조입니다.",
    en: "Local language first",
    enBody: "The country's language leads. English is the second column.",
  },
  {
    native: "경력 전체의 공약",
    nativeBody: "초선만 보지 않습니다. 다시 출마한 해의 공약을 대수별로 남깁니다.",
    en: "Career-tenure pledges",
    enBody: "Not just the freshman race. Re-elected members keep manifesto language by session.",
  },
  {
    native: "최신 공약으로 채점",
    nativeBody: "현 회기는 쟁점마다 가장 최근 공약입니다. 이전 문장은 이력입니다.",
    en: "Latest-pledge scoring",
    enBody: "The sitting session uses the latest pledge per issue. Earlier language stays as history.",
  },
  {
    native: "번복을 숨기지 않는다",
    nativeBody: "같은 쟁점에서 입장이 바뀌면 번복으로 올립니다.",
    en: "Flips are printed",
    enBody: "Opposite stances on the same issue are a flip, and we say so.",
  },
  {
    native: "출마 당시의 정당",
    nativeBody: "역사적 별칭을 남깁니다. 당론 채점은 지금 앉은 교섭단체입니다.",
    en: "Ran-as identity",
    enBody: "Historical party names stay. The whip uses the sitting caucus.",
  },
  {
    native: "신문 책상이지 대시보드가 아니다",
    nativeBody: "편집된 지면입니다. 위젯 무더기가 아닙니다.",
    en: "A newspaper desk, not dashboard chrome",
    enBody: "An edited page. Not a pile of widgets.",
  },
  {
    native: "산정 방식을 숨기지 않는다",
    nativeBody: "이 면이 그 계약입니다.",
    en: "The method is public",
    enBody: "This page is the contract.",
  },
  {
    native: "불참은 기록하되 비율을 움직이지 않는다",
    nativeBody: "자리에 없는 것은 지킴도 깨뜨림도 아닙니다.",
    en: "Missed votes do not move the rate",
    enBody: "Absence is recorded. It is neither kept nor broken.",
  },
] as const;