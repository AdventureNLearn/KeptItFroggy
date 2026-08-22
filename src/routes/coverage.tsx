import { createFileRoute, Link } from "@tanstack/react-router";
import { Footer } from "@/components/footer";
import { Masthead } from "@/components/masthead";
import { ATLAS } from "@/kept/atlas";
import { t } from "@/kept/format";
import { corpusSummary, hasFullCorpus, isNamedScoring, isRosterOnly, kitFor } from "@/kept/kits";
import { THRESHOLDS } from "@/kept/kernel";
import { channelStatusLabel, METHOD_CREDIT, moneyCoverage } from "@/kept/influence";
import { useLocale } from "@/kept/locale";

export const Route = createFileRoute("/coverage")({ component: CoveragePage });

function CoveragePage() {
  const { loc } = useLocale();
  const fullDesks = ATLAS.filter((d) => d.kit === "full");
  const identity = ATLAS.filter((d) => d.kit === "identity").length;
  const rows = fullDesks.map((d) => {
    const kit = kitFor(d.id);
    const sum = kit ? corpusSummary(kit) : null;
    return { desk: d, kit, sum, named: isNamedScoring(d.id), rosterOnly: isRosterOnly(d.id), loaded: hasFullCorpus(d.id) };
  });
  const https = rows.reduce((n, r) => n + (r.sum?.httpsPledges ?? 0), 0);
  const personal = rows.reduce((n, r) => n + (r.sum?.personalPledges ?? 0), 0);
  const reconstructed = rows.reduce((n, r) => n + (r.sum?.reconstructed ?? 0), 0);
  const sitting = rows.reduce((n, r) => n + (r.sum?.sitting ?? 0), 0);
  const scoring = rows.filter((r) => !r.rosterOnly).length;
  const rosterDesks = rows.filter((r) => r.rosterOnly).length;

  return (
    <>
      <Masthead />
      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <p className="font-mono text-[11px] tracking-wide text-fg-subtle">
          {loc === "en" ? "Honest inventory" : "정직한 목록"}
        </p>
        <h1 className="mt-1 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          {loc === "en" ? "Coverage" : "커버리지"}
        </h1>
        <p className="mt-3 max-w-2xl text-base text-fg-muted">
          {loc === "en"
            ? "Incomplete is a state. A keep rate prints only at threshold, and only against a personal pledge with an http(s) URL. Citations without a URL stay on the dossier. They do not move the rate. The party ticket never scores. Sitting names are primary-source rosters — we do not invent a member."
            : "비어 있는 것이 상태입니다. 지킴률은 기준 표결 수에 도달하고, 개인 공약에 http(s) 주소가 있을 때만 찍습니다. URL 없는 인용은 이력에 남고 비율을 움직이지 않습니다. 정당 강령은 채점하지 않습니다. 재임 이름은 1차 출처 명부입니다. 의원을 지어내지 않습니다."}
        </p>

        <dl className="mt-8 grid grid-cols-2 gap-3 border-y border-border py-5 sm:grid-cols-4">
          <Stat label={loc === "en" ? "Desks" : "책상"} value={ATLAS.length} />
          <Stat label={loc === "en" ? "Named kits" : "명명 키트"} value={13} />
          <Stat label={loc === "en" ? "Scoring kits" : "채점 키트"} value={scoring} />
          <Stat label={loc === "en" ? "Identity" : "제도"} value={identity} />
        </dl>
        <dl className="grid grid-cols-2 gap-3 border-b border-border py-5 sm:grid-cols-4">
          <Stat label={loc === "en" ? "Sitting names" : "재임 이름"} value={sitting} />
          <Stat label={loc === "en" ? "Roster desks" : "명부 책상"} value={rosterDesks} />
          <Stat label={loc === "en" ? "https pledges" : "https 공약"} value={https} />
          <Stat label={loc === "en" ? "Reconstructed votes" : "재구성 표결"} value={reconstructed} />
        </dl>
        <p className="mt-3 max-w-2xl text-sm text-fg-muted">
          {loc === "en"
            ? `Homepage claims 19 scoring kits. Gold catalog named 13. Six more are sample corpora with reconstructed votes labelled reconstructed. Ten desks (IT ES PL UA NZ ID PH EG KE GH) carry sitting names only — votes and pledges are a later gate. Korea is the canonical scored roster. Holes (CN 2849/2977, MX 496/500, UA 392/450, DE/IT party mostly unknown) are not padded. Thresholds: US ${THRESHOLDS.us} · Canada/Korea ${THRESHOLDS.ca} · else ${THRESHOLDS.default}.`
            : `홈은 채점 키트 19를 주장합니다. 골드 목록이 명명한 것은 13. 나머지 여섯은 표본입니다. 실명 재임, 재구성이라고 밝힌 표결. 열 책상(IT ES PL UA NZ ID PH EG KE GH)은 재임 이름만. 표결과 공약은 다음 게이트. 한국이 기준 채점 명부입니다. 구멍(중국 2849/2977, 멕시코 496/500, 우크라이나 392/450, 독일·이탈리아 정당 미상)을 채우지 않습니다. 기준: 미국 ${THRESHOLDS.us} · 캐나다/한국 ${THRESHOLDS.ca} · 그 외 ${THRESHOLDS.default}.`}
        </p>

        <section className="mt-12">
          <h2 className="font-display text-2xl font-semibold">{loc === "en" ? "Scoring and roster desks" : "채점·명부 책상"}</h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[36rem] text-left text-sm">
              <thead>
                <tr className="border-y border-border font-mono text-[11px] tracking-wide text-fg-subtle">
                  <th className="py-2 pr-3 font-medium">{loc === "en" ? "Desk" : "책상"}</th>
                  <th className="py-2 pr-3 font-medium">{loc === "en" ? "Kind" : "종류"}</th>
                  <th className="py-2 pr-3 font-medium tabular-nums">{loc === "en" ? "Sit" : "재임"}</th>
                  <th className="py-2 pr-3 font-medium tabular-nums">{loc === "en" ? "Votes" : "표결"}</th>
                  <th className="py-2 pr-3 font-medium tabular-nums">https</th>
                  <th className="py-2 font-medium tabular-nums">{loc === "en" ? "Cited" : "인용"}</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(({ desk, sum, named, rosterOnly }) => (
                  <tr key={desk.id} className="border-b border-border">
                    <td className="py-3 pr-3">
                      <Link to="/desk/$id" params={{ id: desk.id }} className="underline-offset-4 hover:underline">
                        <span className="font-mono uppercase">{desk.id}</span>
                        <span className="ml-2 text-fg-muted">{t(desk.name, loc)}</span>
                      </Link>
                    </td>
                    <td className="py-3 pr-3 text-fg-muted">
                      {named
                        ? loc === "en"
                          ? "named"
                          : "명명"
                        : rosterOnly
                          ? loc === "en"
                            ? "roster"
                            : "명부"
                          : loc === "en"
                            ? "sample"
                            : "표본"}
                    </td>
                    <td className="py-3 pr-3 font-mono tabular-nums">{sum?.sitting ?? "—"}</td>
                    <td className="py-3 pr-3 font-mono tabular-nums">
                      {sum?.votes ?? "—"}
                      {sum && sum.reconstructed ? (
                        <span className="ml-1 text-fg-subtle">r{sum.reconstructed}</span>
                      ) : null}
                    </td>
                    <td className="py-3 pr-3 font-mono tabular-nums">{sum?.httpsPledges ?? 0}</td>
                    <td className="py-3 font-mono tabular-nums">{sum?.personalPledges ?? 0}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mt-12">
          <h2 className="font-display text-2xl font-semibold">
            {loc === "en" ? "Money methods — US desk" : "돈의 방법 — 미국 책상"}
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-fg-muted">{t(METHOD_CREDIT, loc)}</p>
          <p className="mt-2 max-w-2xl text-sm text-fg-muted">
            {loc === "en"
              ? "Live sourced: USASpending awarded contractors. Holes stay holes — LDA clients, FARA, 990s, PACER, Super PACs, SAM’s full bidder list, member-to-contractor overlays."
              : "실시간 출처: USASpending 수주 계약자. 구멍은 구멍 — LDA 고객, FARA, 990, PACER, Super PAC, SAM 입찰 전원, 의원–계약자 겹침."}
          </p>
          {(() => {
            const us = kitFor("us");
            const rows = us ? moneyCoverage(us) : [];
            const pipes = rows.filter((r) => r.id.startsWith("ch-"));
            const methods = rows.filter((r) => r.id.startsWith("m-"));
            const sourced = pipes.filter((r) => r.status === "sourced").length;
            const holes = pipes.filter((r) => r.status === "hole" || r.status === "banned").length;
            return (
              <>
                <dl className="mt-4 grid grid-cols-2 gap-3 border-y border-border py-5 sm:grid-cols-4">
                  <Stat label={loc === "en" ? "Pipes" : "파이프"} value={pipes.length} />
                  <Stat label={loc === "en" ? "Sourced pipes" : "출처 파이프"} value={sourced} />
                  <Stat label={loc === "en" ? "Holes" : "구멍"} value={holes} />
                  <Stat label={loc === "en" ? "Cited methods" : "인용 방법"} value={methods.length} />
                </dl>
                <div className="mt-4 overflow-x-auto">
                  <table className="w-full min-w-[32rem] text-left text-sm">
                    <thead>
                      <tr className="border-y border-border font-mono text-[11px] tracking-wide text-fg-subtle">
                        <th className="py-2 pr-3 font-medium">{loc === "en" ? "Layer" : "층"}</th>
                        <th className="py-2 pr-3 font-medium">{loc === "en" ? "Status" : "상태"}</th>
                        <th className="py-2 font-medium">{loc === "en" ? "Note" : "메모"}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {pipes.map((r) => (
                        <tr key={r.id} className="border-b border-border align-top">
                          <td className="py-3 pr-3 font-medium">{t(r.name, loc)}</td>
                          <td className="py-3 pr-3 font-mono text-[11px] tracking-wide text-fg-subtle">
                            {r.status === "method" ? "method" : channelStatusLabel(r.status, loc)}
                          </td>
                          <td className="py-3 text-fg-muted">{t(r.note, loc)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="mt-4 text-sm">
                  <Link to="/desk/$id/contractors" params={{ id: "us" }} className="underline underline-offset-4">
                    {loc === "en" ? "Open bidders & defense contractors" : "입찰·방위 계약 열기"}
                  </Link>
                </p>
              </>
            );
          })()}
        </section>

        <section className="mt-12">
          <h2 className="font-display text-2xl font-semibold">{loc === "en" ? "Holes we will not invent" : "지어내지 않는 구멍"}</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-fg-muted">
            <li>
              {loc === "en"
                ? `${personal - https} personal pledges have a citation and no http(s) URL. Shown. Not scored.`
                : `개인 공약 ${personal - https}건은 인용이 있고 URL이 없습니다. 올립니다. 채점하지 않습니다.`}
            </li>
            <li>
              {loc === "en"
                ? "Reconstructed yeas stay labelled reconstructed. Chamber totals are the published numbers."
                : "재구성 찬성은 재구성이라고 밝힙니다. 본회의 집계는 공개된 숫자입니다."}
            </li>
            <li>
              {loc === "en"
                ? "PAC names as FEC filed them. Ethics is public categories only. No home addresses."
                : "FEC가 붙인 PAC 이름. 윤리는 공개 범주만. 집 주소는 안 실음."}
            </li>
            <li>
              {loc === "en"
                ? "Committee seating is chairs and marked assignments. We do not fill empty seats from a hash."
                : "위원회 배석은 위원장과 표기된 배정만. 빈 자리를 해시로 채우지 않습니다."}
            </li>
            <li>
              {loc === "en"
                ? "Germany and Italy have sitting names from Wikidata; most party and district fields are blank. China is 2849 of 2977 claimed. We do not pad."
                : "독일·이탈리아는 위키데이터 재임 이름입니다. 정당·지역구 대부분이 비어 있습니다. 중국은 주장 2977 중 2849. 채우지 않습니다."}
            </li>
          </ul>
          <p className="mt-6 text-sm">
            <Link to="/method" className="underline underline-offset-4">
              {loc === "en" ? "Method" : "산정 방식"}
            </Link>
            <span className="text-fg-subtle"> · </span>
            <Link to="/map" className="underline underline-offset-4">
              {loc === "en" ? "Map" : "지도"}
            </Link>
          </p>
        </section>
      </main>
      <Footer loc={loc} />
    </>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <dt className="font-mono text-[11px] tracking-wide text-fg-subtle">{label}</dt>
      <dd className="font-display text-2xl tabular-nums">{value}</dd>
    </div>
  );
}
