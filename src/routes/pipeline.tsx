import { createFileRoute, Link } from "@tanstack/react-router";
import { Footer } from "@/components/footer";
import { Masthead } from "@/components/masthead";
import { t } from "@/kept/format";
import { channelStatusLabel } from "@/kept/influence";
import { getDesk } from "@/kept/atlas";
import {
  PIPELINE_AGENTS,
  PIPELINE_PHASES,
  awardsPhase,
  committeePhase,
  financePhase,
  influencePhase,
  lobbyPhase,
  relatedPhase,
  phaseStatusLabel,
  pipelineFilled,
  pipelineSnapshot,
  pledgePhase,
  rosterPhase,
  votePhase,
} from "@/kept/pipeline";
import { useLocale } from "@/kept/locale";
import type { MoneyStatus } from "@/kept/types";

export const Route = createFileRoute("/pipeline")({ component: PipelinePage });

function PipelinePage() {
  const { loc } = useLocale();
  const rows = pipelineSnapshot();
  const agents = PIPELINE_AGENTS.length;
  const filled = rows.reduce((n, r) => n + pipelineFilled(r), 0);
  const cells = rows.length * agents;
  const roster = rosterPhase();
  const committees = committeePhase();
  const votes = votePhase();
  const pledges = pledgePhase();
  const finance = financePhase();
  const lobby = lobbyPhase();
  const awards = awardsPhase();
  const influence = influencePhase();
  const related = relatedPhase();

  return (
    <>
      <Masthead />
      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <p className="font-mono text-[11px] tracking-wide text-fg-subtle">
          {loc === "en" ? "Multi-agent harvest" : "다중 에이전트 수확"}
        </p>
        <h1 className="mt-1 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          {loc === "en" ? "Pipeline" : "파이프라인"}
        </h1>
        <p className="mt-3 max-w-2xl text-base text-fg-muted">
          {loc === "en"
            ? "Nine phases. Phase 0 is sitting names on every harvest desk — done. Later phases fill only from filings. A hole stays a hole."
            : "단계 아홉. 0단계는 수확 책상 전원의 재임 이름 — 완료. 이후는 신고가 있을 때만. 구멍은 구멍입니다."}
        </p>
        <dl className="mt-8 grid grid-cols-2 gap-3 border-y border-border py-5 sm:grid-cols-4">
          <div>
            <dt className="font-mono text-[11px] tracking-wide text-fg-subtle">{loc === "en" ? "Roster desks" : "명부 책상"}</dt>
            <dd className="font-display text-2xl tabular-nums">{roster.desks}</dd>
          </div>
          <div>
            <dt className="font-mono text-[11px] tracking-wide text-fg-subtle">{loc === "en" ? "Sitting names" : "재임 이름"}</dt>
            <dd className="font-display text-2xl tabular-nums">{roster.sitting.toLocaleString()}</dd>
          </div>
          <div>
            <dt className="font-mono text-[11px] tracking-wide text-fg-subtle">{loc === "en" ? "Focus cells" : "집중 칸"}</dt>
            <dd className="font-display text-2xl tabular-nums">{filled}/{cells}</dd>
          </div>
          <div>
            <dt className="font-mono text-[11px] tracking-wide text-fg-subtle">{loc === "en" ? "Harvest holes" : "수확 구멍"}</dt>
            <dd className="font-display text-2xl tabular-nums">{roster.incomplete}</dd>
          </div>
        </dl>

        <section className="mt-12">
          <h2 className="font-display text-2xl font-semibold">{loc === "en" ? "Phased plan" : "단계 계획"}</h2>
          <p className="mt-2 max-w-2xl text-sm text-fg-muted">
            {loc === "en"
              ? "Done, partial, or open. Partial means the desk exists and the filing is named — not that every member cell is filled."
              : "완료, 일부, 미착수. 일부는 책상과 원부가 있다는 뜻이지, 모든 칸이 찼다는 뜻이 아닙니다."}
          </p>
          <ol className="mt-4 divide-y divide-border border-y border-border">
            {PIPELINE_PHASES.map((p) => (
              <li key={p.id} className="py-4">
                <p className="font-mono text-[11px] tracking-wide text-fg-subtle">{phaseStatusLabel(p.status, loc)}</p>
                <p className="mt-1 font-medium">{t(p.name, loc)}</p>
                <p className="mt-1 max-w-2xl text-sm text-fg-muted">{t(p.gate, loc)}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-12">
          <h2 className="font-display text-2xl font-semibold">
            {loc === "en" ? "Phase 0 — all sitting names" : "0단계 — 재임 전원"}
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-fg-muted">
            {loc === "en"
              ? `${roster.sitting.toLocaleString()} names across ${roster.desks} desks. Incomplete harvests stay incomplete. We do not pad a seat.`
              : `${roster.sitting.toLocaleString()}명, 책상 ${roster.desks}. 미완 수확은 미완. 자리를 채우지 않습니다.`}
          </p>
          <ul className="mt-4 divide-y divide-border border-y border-border">
            {roster.rows.map((r) => {
              const desk = getDesk(r.iso);
              return (
                <li key={r.iso} className="flex flex-wrap items-baseline justify-between gap-3 py-3">
                  <Link to="/desk/$id/members" params={{ id: r.iso }} className="hover:underline">
                    <span className="font-mono uppercase">{r.iso}</span>
                    {desk ? <span className="ml-2 font-medium">{t(desk.name, loc)}</span> : null}
                    <span className="ml-2 text-sm text-fg-muted">{r.chamber}</span>
                  </Link>
                  <span className="font-mono text-sm tabular-nums text-fg-muted">
                    {r.sitting.toLocaleString()}
                    {r.seats ? ` / ${r.seats}` : ""}
                    {r.incomplete ? (loc === "en" ? " · hole" : " · 구멍") : ""}
                  </span>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="mt-12">
          <h2 className="font-display text-2xl font-semibold">
            {loc === "en" ? "Phase 2 — standing committees" : "2단계 — 상임위원회"}
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-fg-muted">
            {loc === "en"
              ? `${committees.committees} committee names on ${committees.desks} desks from public lists. ${committees.holes} desks still a hole. ${committees.incomplete} partial. Chairs empty unless a register named them. Korea’s canonical list is already seated.`
              : `공개 목록 위원회 ${committees.committees} · 책상 ${committees.desks}. 구멍 ${committees.holes}. 일부 ${committees.incomplete}. 위원장은 원부가 이름 붙인 것만. 한국 기준 목록은 이미 앉아 있습니다.`}
          </p>
          <ul className="mt-4 divide-y divide-border border-y border-border">
            {committees.rows.map((r) => {
              const desk = getDesk(r.iso);
              return (
                <li key={r.iso} className="flex flex-wrap items-baseline justify-between gap-3 py-3">
                  <Link to="/desk/$id/committees" params={{ id: r.iso }} className="hover:underline">
                    <span className="font-mono uppercase">{r.iso}</span>
                    {desk ? <span className="ml-2 font-medium">{t(desk.name, loc)}</span> : null}
                  </Link>
                  <span className="font-mono text-sm tabular-nums text-fg-muted">
                    {r.committees}
                    {r.committeesIncomplete ? (loc === "en" ? " · partial" : " · 일부") : ""}
                  </span>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="mt-12">
          <h2 className="font-display text-2xl font-semibold">
            {loc === "en" ? "Phase 3 — floor votes" : "3단계 — 본회의 표결"}
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-fg-muted">
            {loc === "en"
              ? `${votes.votes} recorded floor votes on ${votes.desks} desks — chamber totals from the clerk. Member-level marks not loaded. ${votes.holes} desks still a hole. We do not invent a whip.`
              : `본회의 집계 ${votes.votes} · 책상 ${votes.desks}. 서기 숫자만. 개인 표는 안 실음. 구멍 ${votes.holes}. 당론을 지어내지 않습니다.`}
          </p>
          <ul className="mt-4 divide-y divide-border border-y border-border">
            {votes.rows.map((r) => {
              const desk = getDesk(r.iso);
              return (
                <li key={r.iso} className="flex flex-wrap items-baseline justify-between gap-3 py-3">
                  <Link to="/desk/$id/votes" params={{ id: r.iso }} className="hover:underline">
                    <span className="font-mono uppercase">{r.iso}</span>
                    {desk ? <span className="ml-2 font-medium">{t(desk.name, loc)}</span> : null}
                  </Link>
                  <span className="font-mono text-sm tabular-nums text-fg-muted">{r.votes}</span>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="mt-12">
          <h2 className="font-display text-2xl font-semibold">
            {loc === "en" ? "Phase 4 — personal pledges" : "4단계 — 개인 공약"}
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-fg-muted">
            {loc === "en"
              ? `${pledges.pledges} sourced sentences on ${pledges.desks} desks — copied from an official page with an http(s) URL. The party ticket is shown, never scored. ${pledges.holes} desks still a hole. We do not invent a quote.`
              : `출처 있는 문장 ${pledges.pledges} · 책상 ${pledges.desks}. 공식 페이지 http(s)만. 정당 강령은 채점하지 않습니다. 구멍 ${pledges.holes}. 인용을 지어내지 않습니다.`}
          </p>
          <ul className="mt-4 divide-y divide-border border-y border-border">
            {pledges.rows.map((r) => {
              const desk = getDesk(r.iso);
              return (
                <li key={r.iso} className="flex flex-wrap items-baseline justify-between gap-3 py-3">
                  <Link to="/desk/$id/members" params={{ id: r.iso }} className="hover:underline">
                    <span className="font-mono uppercase">{r.iso}</span>
                    {desk ? <span className="ml-2 font-medium">{t(desk.name, loc)}</span> : null}
                  </Link>
                  <span className="font-mono text-sm tabular-nums text-fg-muted">
                    {r.pledges}
                    {r.pledgesIncomplete ? (loc === "en" ? " · partial" : " · 일부") : ""}
                  </span>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="mt-12">
          <h2 className="font-display text-2xl font-semibold">
            {loc === "en" ? "Phase 5 — campaign finance" : "5단계 — 선거자금"}
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-fg-muted">
            {loc === "en"
              ? `${finance.members.toLocaleString()} member totals on ${finance.desks} desk${finance.desks === 1 ? "" : "s"} — category share, plus PAC names from FEC PAS2. No home addresses. ${finance.holes} desks still a hole. Elections Canada open data is down; INE and TSE waits.`
              : `의원 합계 ${finance.members.toLocaleString()} · 책상 ${finance.desks}. 항목 비중 + FEC PAS2 PAC 이름. 집 주소 없음. 구멍 ${finance.holes}. 캐나다 선관위 공개 데이터 중단. INE·TSE는 다음.`}
          </p>
          <ul className="mt-4 divide-y divide-border border-y border-border">
            {finance.rows.map((r) => {
              const desk = getDesk(r.iso);
              return (
                <li key={r.iso} className="flex flex-wrap items-baseline justify-between gap-3 py-3">
                  <Link to="/desk/$id/money" params={{ id: r.iso }} className="hover:underline">
                    <span className="font-mono uppercase">{r.iso}</span>
                    {desk ? <span className="ml-2 font-medium">{t(desk.name, loc)}</span> : null}
                  </Link>
                  <span className="font-mono text-sm tabular-nums text-fg-muted">
                    {r.finance.toLocaleString()}
                    {r.financeIncomplete ? (loc === "en" ? " · partial" : " · 일부") : ""}
                  </span>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="mt-12">
          <h2 className="font-display text-2xl font-semibold">
            {loc === "en" ? "Phase 6 — lobbying registers" : "6단계 — 로비 등록"}
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-fg-muted">
            {loc === "en"
              ? `${lobby.clients} LDA clients on ${lobby.desks} desk — names as filed. ${lobby.members} members uniquely matched from LD-203 honorees. A client is not attached to a Representative. ${lobby.holes} desks still a hole. Canada’s open dump was blocked.`
              : `LDA 고객 ${lobby.clients} · 책상 ${lobby.desks}. 신고 이름만. LD-203 고유 이름 ${lobby.members}명. 고객을 의원에게 붙이지 않습니다. 구멍 ${lobby.holes}. 캐나다 공개자료는 막혔습니다.`}
          </p>
          <ul className="mt-4 divide-y divide-border border-y border-border">
            {lobby.rows.map((r) => {
              const desk = getDesk(r.iso);
              return (
                <li key={r.iso} className="flex flex-wrap items-baseline justify-between gap-3 py-3">
                  <Link to="/desk/$id/money" params={{ id: r.iso }} className="hover:underline">
                    <span className="font-mono uppercase">{r.iso}</span>
                    {desk ? <span className="ml-2 font-medium">{t(desk.name, loc)}</span> : null}
                  </Link>
                  <span className="font-mono text-sm tabular-nums text-fg-muted">
                    {r.lobbying}
                    {r.lobbyingMembers ? ` · ${r.lobbyingMembers}` : ""}
                    {r.lobbyingIncomplete ? (loc === "en" ? " · partial" : " · 일부") : ""}
                  </span>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="mt-12">
          <h2 className="font-display text-2xl font-semibold">
            {loc === "en" ? "Phase 7 — public awards & contractors" : "7단계 — 공공 교부금·계약"}
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-fg-muted">
            {loc === "en"
              ? `${awards.contractors} awarded contractors and ${awards.grants} grant recipients on ${awards.desks} desks — names as filed. Separate UEIs stay separate. SAM’s eligible-but-unawarded list stays a hole. We do not attach a recipient to a member. ${awards.holes} desks still a hole.`
              : `낙찰 ${awards.contractors} · 교부금 ${awards.grants} · 책상 ${awards.desks}. 신고 이름만. UEI는 따로. SAM 미낙찰은 구멍. 의원에게 붙이지 않습니다. 구멍 ${awards.holes}.`}
          </p>
          <ul className="mt-4 divide-y divide-border border-y border-border">
            {awards.rows.map((r) => {
              const desk = getDesk(r.iso);
              return (
                <li key={r.iso} className="flex flex-wrap items-baseline justify-between gap-3 py-3">
                  <Link to="/desk/$id/contractors" params={{ id: r.iso }} className="hover:underline">
                    <span className="font-mono uppercase">{r.iso}</span>
                    {desk ? <span className="ml-2 font-medium">{t(desk.name, loc)}</span> : null}
                  </Link>
                  <span className="font-mono text-sm tabular-nums text-fg-muted">
                    {r.contractors}
                    {r.grants ? ` · ${r.grants}` : ""}
                    {r.awardsIncomplete ? (loc === "en" ? " · partial" : " · 일부") : ""}
                  </span>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="mt-12">
          <h2 className="font-display text-2xl font-semibold">
            {loc === "en" ? "Phase 8 — committee seat × fundraising base" : "8단계 — 규제위 × 후원 기반"}
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-fg-muted">
            {loc === "en"
              ? `${influence.seated.toLocaleString()} members seated from the Clerk file on ${influence.desks} desk. Printed next to fundraising mix. Not multiplied into a score. Chair only where the Clerk printed Chair. ${influence.holes} desks still a hole.`
              : `서기 배석 ${influence.seated.toLocaleString()} · 책상 ${influence.desks}. 후원 구성 옆에 올립니다. 곱해 점수를 만들지 않습니다. 위원장은 서기가 Chair로 찍은 것만. 구멍 ${influence.holes}.`}
          </p>
          <ul className="mt-4 divide-y divide-border border-y border-border">
            {influence.rows.map((r) => {
              const desk = getDesk(r.iso);
              return (
                <li key={r.iso} className="flex flex-wrap items-baseline justify-between gap-3 py-3">
                  <Link to="/desk/$id/influence" params={{ id: r.iso }} className="hover:underline">
                    <span className="font-mono uppercase">{r.iso}</span>
                    {desk ? <span className="ml-2 font-medium">{t(desk.name, loc)}</span> : null}
                  </Link>
                  <span className="font-mono text-sm tabular-nums text-fg-muted">
                    {r.assignments.toLocaleString()}
                    {r.assignmentsIncomplete ? (loc === "en" ? " · partial" : " · 일부") : ""}
                  </span>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="mt-12">
          <h2 className="font-display text-2xl font-semibold">
            {loc === "en" ? "Phase 9 — after the award" : "9단계 — 수주 다음"}
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-fg-muted">
            {loc === "en"
              ? `${related.items} awarded names with a 2026 LDA client match on ${related.desks} desk. 990 only on an exact name — none on this harvest (foundations and employee clubs are different EINs). Co-occurrence is not a quid. SAM stays a hole. ${related.holes} desks still a hole.`
              : `수주자 LDA ${related.items} · 책상 ${related.desks}. 990은 이름 정확 일치만 — 이번 수확은 없음(재단·사우회는 다른 EIN). 공생은 대가가 아닙니다. SAM은 구멍. 구멍 ${related.holes}.`}
          </p>
          <ul className="mt-4 divide-y divide-border border-y border-border">
            {related.rows.map((r) => {
              const desk = getDesk(r.iso);
              return (
                <li key={r.iso} className="flex flex-wrap items-baseline justify-between gap-3 py-3">
                  <Link to="/desk/$id/money" params={{ id: r.iso }} className="hover:underline">
                    <span className="font-mono uppercase">{r.iso}</span>
                    {desk ? <span className="ml-2 font-medium">{t(desk.name, loc)}</span> : null}
                  </Link>
                  <span className="font-mono text-sm tabular-nums text-fg-muted">
                    {r.related}
                    {r.relatedIncomplete ? (loc === "en" ? " · partial" : " · 일부") : ""}
                  </span>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="mt-12">
          <h2 className="font-display text-2xl font-semibold">
            {loc === "en" ? "Focus desks — remaining holes" : "집중 책상 — 남은 구멍"}
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-fg-muted">
            {loc === "en"
              ? "Argentina, Brazil, Mexico still wait on procurement and seating dumps. PACER, SAM’s full bidder list, and House asset ranges stay holes. We do not reconstruct a 990 from a foundation with a similar name."
              : "아르헨티나·브라질·멕시코 조달·배석은 다음. PACER·SAM 전원·재산 구간은 구멍. 비슷한 이름의 재단으로 990을 채우지 않습니다."}
          </p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[40rem] text-left text-sm">
              <thead>
                <tr className="border-y border-border font-mono text-[11px] tracking-wide text-fg-subtle">
                  <th className="py-2 pr-3 font-medium">{loc === "en" ? "Desk" : "책상"}</th>
                  {PIPELINE_AGENTS.map((a) => (
                    <th key={a.id} className="py-2 pr-2 font-medium">
                      {t(a.name, loc)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => {
                  const desk = getDesk(row.id);
                  return (
                    <tr key={row.id} className="border-b border-border align-top">
                      <td className="py-3 pr-3">
                        <Link to="/desk/$id" params={{ id: row.id }} className="underline-offset-4 hover:underline">
                          <span className="font-mono uppercase">{row.id}</span>
                          {desk ? <span className="ml-2 text-fg-muted">{t(desk.name, loc)}</span> : null}
                        </Link>
                        <p className="mt-1 font-mono text-[11px] text-fg-subtle">
                          {pipelineFilled(row)}/{agents}
                        </p>
                      </td>
                      {row.cells.map((c) => (
                        <td key={c.agent} className="py-3 pr-2">
                          <p className="font-mono text-[11px] tracking-wide text-fg-subtle">
                            {c.status === "empty" ? (loc === "en" ? "empty" : "없음") : channelStatusLabel(c.status as MoneyStatus, loc)}
                          </p>
                          <p className="tabular-nums">{c.count || "—"}</p>
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
        <p className="mt-8 text-sm">
          <Link to="/coverage" className="underline underline-offset-4">
            {loc === "en" ? "Coverage" : "커버리지"}
          </Link>
          <span className="text-fg-subtle"> · </span>
          <Link to="/method" className="underline underline-offset-4">
            {loc === "en" ? "Method" : "산정 방식"}
          </Link>
        </p>
      </main>
      <Footer loc={loc} />
    </>
  );
}
