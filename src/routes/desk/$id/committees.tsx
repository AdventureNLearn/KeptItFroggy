import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { PartyBadge } from "@/components/party-badge";
import { memberName, moneyUnit, t } from "@/kept/format";
import { kitCommittees, regulatoryCommittees, topFundraisingLabel } from "@/kept/influence";
import { useLocale } from "@/kept/locale";
import { findMember, membersOnCommittee } from "@/kept/score";
import { useDesk } from "@/kept/desk-context";

export const Route = createFileRoute("/desk/$id/committees")({ component: CommitteesPage });

function CommitteesPage() {
  const { kit } = useDesk();
  const { loc } = useLocale();
  const [onlyReg, setOnlyReg] = useState(false);
  const all = kitCommittees(kit);
  const regulatory = regulatoryCommittees(kit);
  const list = onlyReg ? regulatory : all;

  if (!kit.committees.length) {
    return (
      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <h1 className="font-display text-3xl font-semibold">{loc === "en" ? "No committees" : "위원회 없음"}</h1>
        <p className="mt-3 max-w-xl text-fg-muted">{t(kit.committeeDisclaimer, loc)}</p>
        <p className="mt-3 max-w-xl text-sm text-fg-muted">
          {loc === "en"
            ? "Regulatory committees are the ones that write rules for agencies and markets. This kit has not seated them yet."
            : "규제 위원회는 기관과 시장의 규칙을 씁니다. 이 키트는 아직 배석하지 않았습니다."}
        </p>
      </main>
    );
  }
  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-3xl font-semibold">{loc === "en" ? "Committees" : "위원회"}</h1>
      <p className="mt-2 max-w-2xl text-sm text-fg-muted">{t(kit.committeeDisclaimer, loc)}</p>
      <p className="mt-2 max-w-2xl text-sm text-fg-muted">
        {loc === "en"
          ? `${regulatory.length} regulatory. Those write the rule for an agency or a market. Fundraising mix on a marked seat is shown when a money row exists — not as a score.`
          : `규제 ${regulatory.length}. 기관이나 시장의 규칙을 씁니다. 표기된 자리의 후원 구성은 후원 행이 있을 때만 — 점수가 아닙니다.`}
      </p>
      <div className="mt-6 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setOnlyReg(false)}
          className={`h-11 rounded-md px-3 text-sm ${!onlyReg ? "bg-bg-ink text-fg-invert" : "border border-border text-fg-muted hover:text-fg"}`}
        >
          {loc === "en" ? `All · ${all.length}` : `전체 · ${all.length}`}
        </button>
        <button
          type="button"
          onClick={() => setOnlyReg(true)}
          className={`h-11 rounded-md px-3 text-sm ${onlyReg ? "bg-bg-ink text-fg-invert" : "border border-border text-fg-muted hover:text-fg"}`}
        >
          {loc === "en" ? `Regulatory · ${regulatory.length}` : `규제 · ${regulatory.length}`}
        </button>
        <Link
          to="/desk/$id/influence"
          params={{ id: kit.id }}
          className="inline-flex h-11 items-center rounded-md border border-border px-3 text-sm text-fg-muted hover:text-fg"
        >
          {loc === "en" ? "Influence lens" : "영향력 시선"}
        </Link>
      </div>
      <ul className="mt-8">
        {list.map((c) => {
          const chair = findMember(kit, c.chairSlug);
          const seated = membersOnCommittee(kit, c.id);
          const issues = (c.issueIds ?? [])
            .map((id) => kit.issues.find((i) => i.id === id))
            .filter(Boolean);
          return (
            <li key={c.id} className="border-b border-border py-6">
              <p className="font-mono text-[11px] tracking-wide text-fg-subtle">
                {c.regulatory ? (loc === "en" ? "regulatory" : "규제") : loc === "en" ? "house" : "원내"}
                {" · "}
                {c.kind === "standing" ? (loc === "en" ? "standing" : "상임") : loc === "en" ? "special" : "특별"} · {c.seats}
              </p>
              <h2 className="mt-1 font-display text-xl font-semibold">{t(c.name, loc)}</h2>
              <p className="mt-1 text-sm text-fg-muted">{t(c.blurb, loc)}</p>
              {issues.length ? (
                <p className="mt-2 text-sm text-fg-muted">
                  {loc === "en" ? "Writes" : "소관"} {issues.map((i) => t(i!.name, loc)).join(" · ")}
                </p>
              ) : null}
              {chair ? (
                <p className="mt-3 text-sm">
                  {loc === "en" ? "Chair" : "위원장"}{" "}
                  <Link
                    to="/desk/$id/members/$slug"
                    params={{ id: kit.id, slug: chair.slug }}
                    className="underline underline-offset-4"
                  >
                    {memberName(chair, loc)}
                  </Link>{" "}
                  <PartyBadge token={chair.partyToken} label={chair.partyAbbr} />
                </p>
              ) : (
                <p className="mt-3 text-sm text-fg-muted">
                  {loc === "en" ? "Chair" : "위원장"} · {c.chairSlug}
                </p>
              )}
              <p className="mt-3 font-mono text-[11px] tracking-wide text-fg-subtle">
                {seated.length
                  ? loc === "en"
                    ? `${seated.length} marked assignments. Empty seats stay empty.`
                    : `${seated.length}명 표기. 빈 자리는 비워 둡니다.`
                  : loc === "en"
                    ? "No marked seating. We do not invent assignments."
                    : "표기된 배석이 없습니다. 배정을 지어내지 않습니다."}
              </p>
              <ul className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-sm text-fg-muted">
                {seated.slice(0, 24).map((m) => {
                  const top = topFundraisingLabel(m);
                  return (
                    <li key={m.slug}>
                      <Link to="/desk/$id/members/$slug" params={{ id: kit.id, slug: m.slug }} className="hover:underline">
                        {memberName(m, loc)}
                      </Link>
                      {m.money && top ? (
                        <span className="ml-1 font-mono text-[11px] text-fg-subtle">
                          {moneyUnit(kit, m.money.intake, loc)} · {t(top, loc)}
                        </span>
                      ) : null}
                    </li>
                  );
                })}
              </ul>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
