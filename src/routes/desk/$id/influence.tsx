import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { PartyBadge } from "@/components/party-badge";
import { awardAmount } from "@/kept/awards";
import { memberName, moneyUnit, t } from "@/kept/format";
import {
  channelStatusLabel,
  fundraisingMix,
  hasMoneyDesk,
  kitCommittees,
  moneyMethod,
  regulatoryCommittees,
  regulatoryTies,
  tiesForCommittee,
  topFundraisingLabel,
} from "@/kept/influence";
import { useLocale } from "@/kept/locale";
import { membersOnCommittee, sittingMembers } from "@/kept/score";
import { useDesk } from "@/kept/desk-context";

export const Route = createFileRoute("/desk/$id/influence")({ component: InfluencePage });

function InfluencePage() {
  const { kit } = useDesk();
  const { loc } = useLocale();
  const [lens, setLens] = useState<"ties" | "committee" | "base">("ties");
  const [onlyReg, setOnlyReg] = useState(true);
  const committees = kitCommittees(kit);
  const regulatory = regulatoryCommittees(kit);
  const shown = onlyReg ? regulatory : committees;
  const sitting = sittingMembers(kit);
  const withMoney = sitting.filter((m) => m.money);
  const assigned = sitting.filter((m) => m.committees?.length);
  const ties = useMemo(() => regulatoryTies(kit), [kit]);
  const baseRollup = useMemo(() => {
    const acc = new Map<string, { label: { native: string; en: string }; amount: number; n: number }>();
    for (const m of withMoney) {
      for (const row of fundraisingMix(m)) {
        const key = row.label.en;
        const cur = acc.get(key) ?? { label: row.label, amount: 0, n: 0 };
        cur.amount += row.amount;
        cur.n += 1;
        acc.set(key, cur);
      }
    }
    return [...acc.values()].sort((a, b) => b.amount - a.amount);
  }, [withMoney]);

  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <p className="font-mono text-[11px] tracking-wide text-fg-subtle">
        {loc === "en" ? "Seat and base, not a score" : "자리와 기반, 점수가 아님"}
      </p>
      <h1 className="mt-1 font-display text-3xl font-semibold">
        {loc === "en" ? "Influence" : "영향력"}
      </h1>
      <p className="mt-2 max-w-2xl text-sm text-fg-muted">
        {loc === "en"
          ? "The committee writes the rule. The FEC names the PAC. USASpending names the awardee. When the same name sits on an overseeing seat, we print that co-occurrence. We do not multiply it into a score. A missing name stays missing."
          : "위원회가 규칙을 씁니다. FEC가 PAC을 붙입니다. USASpending이 수주자를 붙입니다. 같은 이름이 소관 자리에 있으면 그 공생을 올립니다. 곱해 점수를 만들지 않습니다. 없는 이름은 없습니다."}
      </p>

      <dl className="mt-8 grid grid-cols-2 gap-3 border-y border-border py-5 sm:grid-cols-4">
        <Stat label={loc === "en" ? "Committees" : "위원회"} value={committees.length} />
        <Stat label={loc === "en" ? "Regulatory" : "규제"} value={regulatory.length} />
        <Stat label={loc === "en" ? "Marked seats" : "표기 배석"} value={assigned.length} />
        <Stat label={loc === "en" ? "Regulatory ties" : "규제 연결"} value={ties.length} />
      </dl>

      <div className="mt-6 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setLens("ties")}
          className={`h-11 rounded-md px-3 text-sm ${lens === "ties" ? "bg-bg-ink text-fg-invert" : "border border-border text-fg-muted hover:text-fg"}`}
        >
          {loc === "en" ? "By entity × seat" : "단체 × 자리"}
        </button>
        <button
          type="button"
          onClick={() => setLens("committee")}
          className={`h-11 rounded-md px-3 text-sm ${lens === "committee" ? "bg-bg-ink text-fg-invert" : "border border-border text-fg-muted hover:text-fg"}`}
        >
          {loc === "en" ? "By committee" : "위원회별"}
        </button>
        <button
          type="button"
          onClick={() => setLens("base")}
          className={`h-11 rounded-md px-3 text-sm ${lens === "base" ? "bg-bg-ink text-fg-invert" : "border border-border text-fg-muted hover:text-fg"}`}
        >
          {loc === "en" ? "By fundraising base" : "후원 기반별"}
        </button>
      </div>

      {lens === "ties" ? (
        <section className="mt-10">
          <h2 className="font-display text-2xl font-semibold">
            {loc === "en" ? "Entity × overseeing seat" : "단체 × 소관 자리"}
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-fg-muted">
            {loc === "en"
              ? "Same name on public desks: the award, the PAC, and the Clerk seat that oversees the awarding agency. Organized-retail-crime grants and infrastructure lobbyist-awardees (LDA client + DOT money) are listed first — not only the defense primes. Retail lobbyists without an ORC award sit on Money. We do not invent a commercial–police partnership. Co-occurrence is not a quid."
              : "같은 이름이 공개 책상에 있습니다. 수주, PAC, 소관 배석. 조직 유통절도 교부금과 기반시설 로비·수주자(LDA 고객 + DOT 돈)를 방위 대기업보다 앞에 올립니다. ORC 수주가 없는 유통 로비는 후원 책상. 민관 파트너십을 지어내지 않습니다. 공생은 대가가 아닙니다."}
          </p>
          {ties.length ? (
            <ul className="mt-6">
              {[
                ...ties.filter((t) => t.theme === "retail-crime"),
                ...ties.filter((t) => t.theme === "infrastructure" && t.ldaAmount > 0),
                ...ties.filter((t) => t.theme === "infrastructure" && !(t.ldaAmount > 0)),
                ...ties.filter((t) => t.theme !== "retail-crime" && t.theme !== "infrastructure"),
              ]
                .slice(0, 36)
                .map((tie) => (
                <li key={tie.key} className="border-b border-border py-6">
                  <p className="font-mono text-[11px] tracking-wide text-fg-subtle">
                    {tie.role === "authorizes"
                      ? loc === "en"
                        ? "authorizes the agency"
                        : "기관 소관"
                      : loc === "en"
                        ? "funds the award"
                        : "세출"}
                    {tie.agency ? ` · ${tie.agency}` : ""}
                    {tie.theme ? ` · ${tie.theme}` : ""}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-semibold break-words">{tie.entity}</h3>
                  <p className="mt-1 text-sm text-fg-muted">
                    {tie.awardAmount
                      ? loc === "en"
                        ? `Award ${awardAmount(tie.awardAmount)}`
                        : `수주 ${awardAmount(tie.awardAmount)}`
                      : loc === "en"
                        ? "No award match"
                        : "수주 없음"}
                    {tie.ldaAmount
                      ? ` · LDA ${awardAmount(tie.ldaAmount)} / ${tie.ldaFilings}`
                      : loc === "en"
                        ? " · LDA hole"
                        : " · LDA 구멍"}
                  </p>
                  {tie.description ? (
                    <p className="mt-2 max-w-2xl text-sm text-fg-muted break-words">{tie.description}</p>
                  ) : null}
                  {tie.theme === "retail-crime" ? (
                    <p className="mt-2 text-xs text-fg-subtle">
                      {loc === "en"
                        ? "Recipient is law enforcement as filed. We do not attach a retailer. Retail LDA sits on Money as a separate pipe."
                        : "수령자는 원부의 수사기관입니다. 유통사를 붙이지 않습니다. 유통 LDA는 후원 책상에 별도 파이프입니다."}
                    </p>
                  ) : null}
                  {tie.theme === "infrastructure" && tie.ldaAmount > 0 ? (
                    <p className="mt-2 text-xs text-fg-subtle">
                      {loc === "en"
                        ? "Lobbyist-awardee: LDA client and DOT money under names as filed. Not a state DOT. We do not multiply this into a score."
                        : "로비·수주자: 원부의 LDA 고객과 DOT 돈입니다. 주 교통국이 아닙니다. 점수로 곱하지 않습니다."}
                    </p>
                  ) : null}
                  <p className="mt-2 text-sm text-fg-muted">
                    {tie.committees.map((c) => t(c.name, loc)).join(" · ")}
                  </p>
                  <ul className="mt-4 divide-y divide-border border-y border-border">
                    {tie.members.slice(0, 8).map((row) => (
                      <li key={row.slug} className="flex flex-wrap items-baseline justify-between gap-2 py-3 text-sm">
                        <span>
                          <Link
                            to="/desk/$id/members/$slug"
                            params={{ id: kit.id, slug: row.slug }}
                            className="hover:underline"
                          >
                            {row.nameEn}
                          </Link>
                          {row.chair ? (
                            <span className="ml-2 text-fg-subtle">{loc === "en" ? "chair" : "위원장"}</span>
                          ) : null}
                          <span className="ml-2 text-fg-muted break-words">{row.pacName}</span>
                        </span>
                        <span className="font-mono tabular-nums text-fg-muted">{moneyUnit(kit, row.pacAmount, loc)}</span>
                      </li>
                    ))}
                  </ul>
                  {tie.members.length === 0 ? (
                    <p className="mt-3 text-sm text-fg-muted">
                      {loc === "en"
                        ? "No PAC on an overseeing seat under this name. We do not invent a member link."
                        : "이 이름으로 소관 자리 PAC이 없습니다. 의원 연결을 지어내지 않습니다."}
                    </p>
                  ) : null}
                  {tie.members.length > 8 ? (
                    <p className="mt-2 font-mono text-xs text-fg-subtle">
                      {loc === "en" ? `${tie.members.length} seated with this PAC` : `${tie.members.length}명 이 PAC`}
                    </p>
                  ) : null}
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-6 text-sm text-fg-muted">
              {loc === "en"
                ? "No same-name PAC on an overseeing seat yet. We do not invent a tie."
                : "소관 자리에 같은 이름 PAC이 없습니다. 연결을 지어내지 않습니다."}
            </p>
          )}
        </section>
      ) : lens === "committee" ? (
        <section className="mt-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-2xl font-semibold">
              {onlyReg
                ? loc === "en"
                  ? "Regulatory committees"
                  : "규제 위원회"
                : loc === "en"
                  ? "All committees"
                  : "모든 위원회"}
            </h2>
            <button
              type="button"
              onClick={() => setOnlyReg((v) => !v)}
              className="h-11 rounded-md border border-border px-3 text-sm text-fg-muted hover:text-fg"
            >
              {onlyReg
                ? loc === "en"
                  ? "Show all"
                  : "전체"
                : loc === "en"
                  ? "Regulatory only"
                  : "규제만"}
            </button>
          </div>
          <p className="mt-2 max-w-2xl text-sm text-fg-muted">
            {t(kit.committeeDisclaimer, loc)}
          </p>
          {shown.length ? (
            <ul className="mt-6">
              {shown.map((c) => {
                const seated = membersOnCommittee(kit, c.id).slice().sort((a, b) => {
                  const ar = a.committeeRole?.[c.id] === "chair" ? 0 : 1;
                  const br = b.committeeRole?.[c.id] === "chair" ? 0 : 1;
                  return ar - br;
                });
                const issues = (c.issueIds ?? [])
                  .map((id) => kit.issues.find((i) => i.id === id))
                  .filter(Boolean);
                return (
                  <li key={c.id} className="border-b border-border py-6">
                    <p className="font-mono text-[11px] tracking-wide text-fg-subtle">
                      {c.regulatory ? (loc === "en" ? "regulatory" : "규제") : loc === "en" ? "house" : "원내"}
                      {` · ${c.kind === "standing" ? (loc === "en" ? "standing" : "상임") : loc === "en" ? "special" : "특별"}`}
                      {` · ${c.seats}`}
                      {tiesForCommittee(ties, c.id).length
                        ? loc === "en"
                          ? ` · ${tiesForCommittee(ties, c.id).length} tied entities`
                          : ` · 연결 ${tiesForCommittee(ties, c.id).length}`
                        : ""}
                    </p>
                    <h3 className="mt-1 font-display text-xl font-semibold">{t(c.name, loc)}</h3>
                    <p className="mt-1 text-sm text-fg-muted">{t(c.blurb, loc)}</p>
                    {issues.length ? (
                      <p className="mt-2 text-sm text-fg-muted">
                        {loc === "en" ? "Writes" : "소관"}{" "}
                        {issues.map((i) => t(i!.name, loc)).join(" · ")}
                      </p>
                    ) : null}
                    {seated.length ? (
                      <ul className="mt-4 divide-y divide-border border-y border-border">
                        {seated.slice(0, 8).map((m) => {
                          const top = topFundraisingLabel(m);
                          const mix = fundraisingMix(m);
                          return (
                            <li key={m.slug} className="flex flex-wrap items-baseline justify-between gap-2 py-3 text-sm">
                              <span>
                                <Link
                                  to="/desk/$id/members/$slug"
                                  params={{ id: kit.id, slug: m.slug }}
                                  className="hover:underline"
                                >
                                  {memberName(m, loc)}
                                </Link>
                                <span className="ml-2">
                                  <PartyBadge token={m.partyToken} label={m.partyAbbr} />
                                </span>
                                {m.committeeRole?.[c.id] === "chair" ? (
                                  <span className="ml-2 text-fg-subtle">{loc === "en" ? "chair" : "위원장"}</span>
                                ) : null}
                              </span>
                              <span className="text-fg-muted">
                                {m.money
                                  ? `${moneyUnit(kit, m.money.intake, loc)}${top ? ` · ${t(top, loc)}` : ""}`
                                  : loc === "en"
                                    ? "money hole"
                                    : "후원 구멍"}
                                {mix[0] ? (
                                  <span className="ml-2 font-mono text-xs text-fg-subtle">
                                    {Math.round(mix[0].share * 100)}%
                                  </span>
                                ) : null}
                              </span>
                            </li>
                          );
                        })}
                      </ul>
                    ) : (
                      <p className="mt-3 text-sm text-fg-muted">
                        {loc === "en"
                          ? "No marked seating. We do not invent assignments."
                          : "표기된 배석이 없습니다. 배정을 지어내지 않습니다."}
                      </p>
                    )}
                    {seated.length > 8 ? (
                      <p className="mt-2 font-mono text-xs text-fg-subtle">
                        {loc === "en" ? `${seated.length} seated` : `${seated.length}명 배석`}
                      </p>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="mt-6 text-sm text-fg-muted">
              {loc === "en"
                ? "No committees on this kit. The lens is ready; the seating is a later gate."
                : "이 키트에 위원회가 없습니다. 시선은 준비됐고, 배석은 다음 게이트입니다."}
            </p>
          )}
        </section>
      ) : (
        <section className="mt-10">
          <h2 className="font-display text-2xl font-semibold">
            {loc === "en" ? "Fundraising base" : "후원 기반"}
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-fg-muted">
            {loc === "en"
              ? "Categories summed across sitting members who have a money row. PAC names sit on Money, as filed. Lobbying is not in this stack."
              : "후원 행이 있는 재임 의원의 항목 합입니다. PAC 이름은 후원 책상에 원부대로. 로비는 이 더미에 넣지 않습니다."}
          </p>
          {hasMoneyDesk(kit) && baseRollup.length ? (
            <>
              <ul className="mt-6 divide-y divide-border border-y border-border">
                {baseRollup.map((row) => {
                  const max = baseRollup[0]?.amount || 1;
                  const pct = Math.max(4, Math.round((row.amount / max) * 100));
                  return (
                    <li key={row.label.en} className="py-4">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="font-medium">{t(row.label, loc)}</p>
                        <p className="font-mono text-sm tabular-nums">{moneyUnit(kit, row.amount, loc)}</p>
                      </div>
                      <p className="mt-1 font-mono text-[11px] tracking-wide text-fg-subtle">
                        {loc === "en" ? `${row.n} members` : `${row.n}명`}
                      </p>
                      <div className="mt-2 h-1.5 bg-border">
                        <div className="h-1.5 bg-bg-ink" style={{ width: `${pct}%` }} />
                      </div>
                    </li>
                  );
                })}
              </ul>
              <h3 className="mt-10 font-display text-xl font-semibold">
                {loc === "en" ? "Members on a regulatory seat" : "규제 위원회 자리"}
              </h3>
              <p className="mt-1 text-sm text-fg-muted">
                {loc === "en"
                  ? "Only members we have marked on a regulatory committee. Ordinary unmarked seats stay empty."
                  : "규제 위원회에 표기된 의원만. 표기 없는 자리는 비웁니다."}
              </p>
              <ul className="mt-4 divide-y divide-border border-y border-border">
                {sitting
                  .filter((m) => (m.committees ?? []).some((id) => regulatory.some((c) => c.id === id)))
                  .slice(0, 24)
                  .map((m) => {
                    const seats = (m.committees ?? [])
                      .map((id) => committees.find((c) => c.id === id))
                      .filter((c) => c?.regulatory);
                    const top = topFundraisingLabel(m);
                    return (
                      <li key={m.slug} className="flex flex-wrap items-baseline justify-between gap-2 py-3 text-sm">
                        <span>
                          <Link
                            to="/desk/$id/members/$slug"
                            params={{ id: kit.id, slug: m.slug }}
                            className="hover:underline"
                          >
                            {memberName(m, loc)}
                          </Link>
                          <span className="ml-2 text-fg-muted">
                            {seats.map((c) => t(c!.name, loc)).join(" · ")}
                          </span>
                        </span>
                        <span className="font-mono text-xs tracking-wide text-fg-subtle">
                          {m.money
                            ? `${channelStatusLabel(moneyMethod(m), loc)}${top ? ` · ${t(top, loc)}` : ""}`
                            : loc === "en"
                              ? "hole"
                              : "구멍"}
                        </span>
                      </li>
                    );
                  })}
              </ul>
            </>
          ) : (
            <p className="mt-6 text-sm text-fg-muted">
              {loc === "en"
                ? "No fundraising mix on this kit. Open Money for the method and the primary filings. We do not invent a base."
                : "이 키트에 후원 구성이 없습니다. 방법과 1차 신고는 후원 책상에 있습니다. 기반을 지어내지 않습니다."}
            </p>
          )}
        </section>
      )}
    </main>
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
