import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { awardAmount, searchContractors, type AwardLens, type ContractorSearch } from "@/kept/awards";
import { channelStatusLabel, moneyChannelsFor } from "@/kept/influence";
import { t } from "@/kept/format";
import { useLocale } from "@/kept/locale";
import { useDesk } from "@/kept/desk-context";

export const Route = createFileRoute("/desk/$id/contractors")({ component: ContractorsPage });

function ContractorsPage() {
  const { kit } = useDesk();
  const { loc } = useLocale();
  const pipe = moneyChannelsFor(kit).find((c) => c.id === "contractors");
  const live = kit.id === "us";
  const snap = kit.awardsRegister;
  const [q, setQ] = useState("");
  const [lens, setLens] = useState<AwardLens>("defense");
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<ContractorSearch | null>(null);

  async function run(next?: { q?: string; lens?: AwardLens }) {
    if (!live) return;
    setBusy(true);
    try {
      const data = await searchContractors({
        q: next?.q ?? q,
        lens: next?.lens ?? lens,
      });
      setResult(data);
    } finally {
      setBusy(false);
    }
  }

  useEffect(() => {
    if (live) void run();
    // initial FY list
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [live]);

  return (
    <main className="mx-auto max-w-5xl min-w-0 px-4 py-10 sm:px-6">
      <p className="font-mono text-[11px] tracking-wide text-fg-subtle">
        {pipe ? channelStatusLabel(pipe.status, loc) : loc === "en" ? "hole" : "구멍"}
        {" · "}
        {snap
          ? snap.fy
          : loc === "en"
            ? "USASpending · SAM"
            : "USASpending · SAM"}
      </p>
      <h1 className="mt-1 font-display text-3xl font-semibold">
        {loc === "en" ? "Bidders & contractors" : "입찰·계약"}
      </h1>
      <p className="mt-2 max-w-2xl text-sm text-fg-muted">
        {loc === "en"
          ? "Awarded names only, as the register filed them. Separate UEIs stay separate. Eligible-but-unawarded SAM (or the local bidder universe) stays a hole. We do not attach a recipient to a member."
          : "낙찰 실명만, 원부 그대로. UEI는 따로 둡니다. 미낙찰 SAM(또는 현지 입찰 전원)은 구멍입니다. 의원에게 붙이지 않습니다."}
      </p>
      <p className="mt-3 text-sm">
        <Link to="/desk/$id/money" params={{ id: kit.id }} className="underline underline-offset-4">
          {loc === "en" ? "Money pipes" : "후원 파이프"}
        </Link>
        <span className="text-fg-subtle"> · </span>
        <Link to="/desk/$id/influence" params={{ id: kit.id }} className="underline underline-offset-4">
          {loc === "en" ? "Influence" : "영향력"}
        </Link>
      </p>

      {snap?.contractors.length ? (
        <section className="mt-8">
          <p className="font-mono text-[11px] tracking-wide text-fg-subtle">
            {snap.fy}
            {snap.incomplete ? (loc === "en" ? " · partial" : " · 일부") : ""}
            {" · "}
            {loc === "en" ? "awarded snapshot" : "낙찰 스냅샷"}
          </p>
          <p className="mt-2 max-w-2xl text-sm text-fg-muted">{t(snap.note, loc)}</p>
          <div className="mt-4 w-full min-w-0 max-w-full overflow-x-auto">
            <table className="w-full min-w-[28rem] text-left text-sm">
              <thead>
                <tr className="border-y border-border font-mono text-[11px] tracking-wide text-fg-subtle">
                  <th className="py-2 pr-3 font-medium">{loc === "en" ? "Recipient" : "수주자"}</th>
                  <th className="py-2 pr-3 font-medium">{loc === "en" ? "Agency" : "기관"}</th>
                  <th className="py-2 font-medium tabular-nums">{loc === "en" ? "Amount" : "금액"}</th>
                </tr>
              </thead>
              <tbody>
                {snap.contractors.slice(0, 40).map((r, i) => (
                  <tr key={`${r.name}-${r.uei ?? i}`} className="border-b border-border">
                    <td className="py-3 pr-3">
                      <p className="break-words font-medium">{r.name}</p>
                      {r.uei ? <p className="font-mono text-[11px] text-fg-subtle">UEI {r.uei}</p> : null}
                    </td>
                    <td className="py-3 pr-3 text-fg-muted">{r.agency ?? (r.filings ? `${r.filings}` : "—")}</td>
                    <td className="py-3 tabular-nums">{awardAmount(r.amount, kit.currency.en)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm">
            <a href={snap.sourceUrl} className="underline underline-offset-4" target="_blank" rel="noreferrer">
              {snap.sourceUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")}
            </a>
          </p>
        </section>
      ) : null}

      {live ? (
        <form
          className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-end"
          onSubmit={(e) => {
            e.preventDefault();
            void run();
          }}
        >
          <label className="min-w-0 flex-1 text-sm">
            <span className="font-mono text-[11px] tracking-wide text-fg-subtle">
              {loc === "en" ? "Recipient / bidder" : "수주자·입찰"}
            </span>
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={loc === "en" ? "Lockheed, Raytheon, Palantir…" : "Lockheed, Raytheon, Palantir…"}
              className="mt-1 h-10 w-full border border-border bg-bg-elevated px-3 text-sm text-fg outline-none focus:border-fg"
            />
          </label>
          <label className="text-sm">
            <span className="font-mono text-[11px] tracking-wide text-fg-subtle">
              {loc === "en" ? "Lens" : "렌즈"}
            </span>
            <select
              value={lens}
              onChange={(e) => {
                const next = e.target.value === "all" ? "all" : "defense";
                setLens(next);
                void run({ lens: next });
              }}
              className="mt-1 h-10 w-full border border-border bg-bg-elevated px-3 text-sm text-fg sm:w-48"
            >
              <option value="defense">{loc === "en" ? "Defense (DoD)" : "국방 (DoD)"}</option>
              <option value="all">{loc === "en" ? "All federal awards" : "연방 전체"}</option>
            </select>
          </label>
          <button
            type="submit"
            className="h-10 border border-border px-4 text-sm text-fg hover:bg-bg-elevated"
            disabled={busy}
          >
            {busy ? (loc === "en" ? "Loading…" : "불러오는 중…") : loc === "en" ? "Search" : "검색"}
          </button>
        </form>
      ) : snap?.contractors.length ? null : (
        <p className="mt-8 max-w-2xl border-y border-border py-4 text-sm text-fg-muted">
          {pipe ? t(pipe.note, loc) : loc === "en" ? "This desk has no contractor pipe." : "이 책상에 계약 파이프가 없습니다."}
        </p>
      )}

      {result?.hole ? (
        <p className="mt-6 text-sm text-fg-muted">
          {loc === "en" ? "Hole:" : "구멍:"} {result.hole}
        </p>
      ) : null}

      {result?.ok ? (
        <section className="mt-8">
          <p className="font-mono text-[11px] tracking-wide text-fg-subtle">
            {result.fy}
            {result.q ? ` · “${result.q}”` : ""}
            {result.lens === "defense" ? " · Department of Defense" : " · all agencies"}
            {" · "}
            {loc === "en" ? "sourced USASpending" : "USASpending 출처"}
          </p>
          <p className="mt-2 max-w-2xl text-sm text-fg-muted">
            {loc === "en"
              ? "Separate UEIs stay separate. Amounts are USASpending’s. Follow the award to the agency, then LDA / 990 / PACER — empty until harvested. The employee is not the principal."
              : "UEI는 따로 둡니다. 금액은 USASpending. 교부금을 기관까지, 그다음 LDA·990·PACER — 수확 전까지 비움. 직원이 본인이 아닙니다."}
          </p>
          {result.rows.length ? (
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[32rem] text-left text-sm">
                <thead>
                  <tr className="border-y border-border font-mono text-[11px] tracking-wide text-fg-subtle">
                    <th className="py-2 pr-3 font-medium">{loc === "en" ? "Recipient" : "수주자"}</th>
                    <th className="py-2 pr-3 font-medium">{loc === "en" ? "Agency" : "기관"}</th>
                    <th className="py-2 pr-3 font-medium tabular-nums">{loc === "en" ? "Amount" : "금액"}</th>
                    <th className="py-2 font-medium">{loc === "en" ? "Filings" : "신고"}</th>
                  </tr>
                </thead>
                <tbody>
                  {result.rows.map((r, i) => (
                    <tr key={`${r.name}-${r.uei ?? r.awardId ?? i}`} className="border-b border-border">
                      <td className="py-3 pr-3">
                        <p className="break-words font-medium">{r.name}</p>
                        {r.uei ? <p className="break-all font-mono text-[11px] text-fg-subtle">UEI {r.uei}</p> : null}
                        {r.awardId ? <p className="font-mono text-[11px] text-fg-subtle">{r.awardId}</p> : null}
                      </td>
                      <td className="py-3 pr-3 text-fg-muted">{r.agency ?? "—"}</td>
                      <td className="py-3 pr-3 tabular-nums">{awardAmount(r.amount)}</td>
                      <td className="py-3">
                        <p className="flex flex-wrap gap-x-3 gap-y-1">
                          {r.recipientId ? (
                            <a
                              href={`https://www.usaspending.gov/recipient/${r.recipientId}/latest`}
                              className="underline underline-offset-4"
                              target="_blank"
                              rel="noreferrer"
                            >
                              USASpending
                            </a>
                          ) : (
                            <a
                              href="https://www.usaspending.gov/"
                              className="underline underline-offset-4"
                              target="_blank"
                              rel="noreferrer"
                            >
                              USASpending
                            </a>
                          )}
                          <a
                            href="https://sam.gov/"
                            className="underline underline-offset-4"
                            target="_blank"
                            rel="noreferrer"
                          >
                            SAM
                          </a>
                          <a
                            href="https://lda.senate.gov/system/public/"
                            className="underline underline-offset-4"
                            target="_blank"
                            rel="noreferrer"
                          >
                            LDA
                          </a>
                        </p>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="mt-4 border-y border-border py-4 text-sm text-fg-muted">
              {loc === "en" ? "No awards in this window. A hole stays a hole." : "이 구간에 수주가 없습니다. 구멍은 구멍입니다."}
            </p>
          )}
        </section>
      ) : null}

      <section className="mt-10">
        <h2 className="font-display text-2xl font-semibold">{loc === "en" ? "What this does not cover" : "여기 없는 것"}</h2>
        <ul className="mt-3 max-w-2xl list-disc space-y-2 pl-5 text-sm text-fg-muted">
          <li>
            {loc === "en"
              ? "SAM.gov’s full registrant list (anyone eligible to bid, including losers). Needs an API key we do not hold."
              : "SAM.gov 등록 전원(낙찰 실패 포함). API 키가 없습니다."}
          </li>
          <li>
            {loc === "en"
              ? "LDA lobbyists and FARA foreign principals for these contractors — linked, not loaded."
              : "이들 계약자의 LDA 로비스트와 FARA 외국 본인 — 링크만, 미적재."}
          </li>
          <li>
            {loc === "en"
              ? "Which sitting member took money from which contractor. We do not invent that overlay."
              : "어느 재임 의원이 어느 계약자에게서 돈을 받았는지. 그 겹침을 지어내지 않습니다."}
          </li>
        </ul>
      </section>
    </main>
  );
}