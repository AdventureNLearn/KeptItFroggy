import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { DeskNotFound } from "@/components/not-found";
import { PartyBadge } from "@/components/party-badge";
import { choiceLabel, markLabel, memberName, resultLabel, t } from "@/kept/format";
import { useLocale } from "@/kept/locale";
import { markFor, reconstructChoice, sittingMembers } from "@/kept/score";
import { useDesk } from "@/kept/desk-context";

export const Route = createFileRoute("/desk/$id/votes/$voteId")({ component: VotePage });

function VotePage() {
  const { kit } = useDesk();
  const { voteId } = Route.useParams();
  const { loc } = useLocale();
  const vote = kit.votes.find((v) => v.id === voteId);
  const [party, setParty] = useState("all");
  const rows = useMemo(() => {
    if (!vote) return [];
    if (!vote.reconstructed && Object.values(vote.whip).every((w) => !w)) return [];
    let list = sittingMembers(kit);
    if (party !== "all") list = list.filter((m) => m.partyToken === party);
    return list.map((m) => {
      const choice = reconstructChoice(kit, m, vote);
      return { m, choice, mark: markFor(kit, m, vote, choice) };
    });
  }, [kit, vote, party]);
  if (!vote) return <DeskNotFound id={voteId} />;
  const issue = kit.issues.find((i) => i.id === vote.issueId);
  const clerkHole = !vote.reconstructed && Object.values(vote.whip).every((w) => !w);

  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <p className="font-mono text-[11px] tracking-wide text-fg-subtle">
        {t(vote.dateLabel, loc)} · {t(vote.instrument, loc)}
        {vote.secret ? (loc === "en" ? " · secret ballot" : " · 비밀투표") : ""}
        {vote.reconstructed ? (loc === "en" ? " · reconstructed" : " · 재구성") : ""}
      </p>
      <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight">{t(vote.title, loc)}</h1>
      {vote.title.native !== vote.title.en ? (
        <p className="mt-1 text-fg-muted">{loc === "en" ? vote.title.native : vote.title.en}</p>
      ) : null}
      <p className="mt-4 font-mono text-lg tabular-nums">
        {resultLabel(vote.result, loc)} · {vote.yea} – {vote.nay}
        <span className="text-fg-muted"> · {loc === "en" ? "NV" : "미투표"} {vote.notVoting}</span>
      </p>
      {issue ? (
        <p className="mt-2 text-sm text-fg-muted">
          {loc === "en" ? "Issue" : "쟁점"} · {t(issue.name, loc)}
        </p>
      ) : null}
      <p className="mt-4 max-w-2xl text-sm text-fg-muted">{t(vote.blurb, loc)}</p>
      {vote.reconstructed ? <p className="mt-3 max-w-2xl text-sm text-fg-muted">{t(kit.voteDisclaimer, loc)}</p> : null}
      {vote.secret ? <p className="mt-2 max-w-2xl text-sm text-fg-muted">{t(kit.secretDisclaimer, loc)}</p> : null}

      {clerkHole ? (
        <section className="mt-10 border-y border-border py-6">
          <h2 className="font-display text-2xl font-semibold">{loc === "en" ? "Member marks" : "개인 표"}</h2>
          <p className="mt-3 max-w-2xl text-sm text-fg-muted">
            {loc === "en"
              ? "Chamber totals only. Member-level marks are not loaded. We do not invent a whip from the total. Unscored is not absent."
              : "본회의 집계만. 개인 표는 싣지 않습니다. 총수로 당론을 지어내지 않습니다. 미채점은 불참이 아닙니다."}
          </p>
        </section>
      ) : (
        <>
      <section className="mt-10">
        <h2 className="font-display text-2xl font-semibold">{loc === "en" ? "Whip" : "당론"}</h2>
        <ul className="mt-3 flex flex-wrap gap-2">
          {kit.parties.map((p) => {
            const w = vote.whip[p.token];
            return (
              <li key={p.id} className="flex items-center gap-2 rounded-sm border border-border px-2 py-1">
                <PartyBadge token={p.token} label={t(p.abbr, loc)} />
                <span className="font-mono text-xs text-fg-muted">{w ? choiceLabel(w, loc) : "—"}</span>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="mt-10">
        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-border pb-2">
          <h2 className="font-display text-2xl font-semibold">{loc === "en" ? "Members" : "의원"}</h2>
          <select
            value={party}
            onChange={(e) => setParty(e.target.value)}
            className="h-11 rounded-md border border-border bg-bg-elevated px-3 text-sm"
          >
            <option value="all">{loc === "en" ? "All parties" : "모든 정당"}</option>
            {kit.parties.map((p) => (
              <option key={p.id} value={p.token}>
                {t(p.abbr, loc)}
              </option>
            ))}
          </select>
        </div>
        <ul>
          {rows.map(({ m, choice, mark }) => (
            <li key={m.slug} className="border-b border-border">
              <Link
                to="/desk/$id/members/$slug"
                params={{ id: kit.id, slug: m.slug }}
                className="grid grid-cols-1 items-baseline gap-1 py-3 hover:bg-bg-elevated sm:grid-cols-[minmax(0,1fr)_auto_auto] sm:gap-4"
              >
                <span>
                  <span className="font-medium">{memberName(m, loc)}</span>
                  <span className="ml-2 text-sm text-fg-muted">{m.partyAbbr}</span>
                </span>
                <span className="font-mono text-sm text-fg-muted">{choiceLabel(choice, loc)}</span>
                <span
                  className={`font-mono text-sm ${mark === "broken" ? "text-broke" : mark === "kept" ? "text-kept" : "text-fg-subtle"}`}
                >
                  {markLabel(mark, loc)}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
        </>
      )}
    </main>
  );
}