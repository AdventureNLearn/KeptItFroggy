import { Link } from "@tanstack/react-router";
import type { CountryKit, Locale, VoteDef } from "@/kept/types";
import { resultLabel, t } from "@/kept/format";

export function VoteRow({ kit, vote, loc }: { kit: CountryKit; vote: VoteDef; loc: Locale }) {
  const issue = kit.issues.find((i) => i.id === vote.issueId);
  return (
    <Link
      to="/desk/$id/votes/$voteId"
      params={{ id: kit.id, voteId: vote.id }}
      className="block border-b border-border py-4 transition-colors hover:bg-bg-elevated"
    >
      <p className="font-mono text-[11px] tracking-wide text-fg-subtle break-words">
        {t(vote.dateLabel, loc)} · {t(vote.instrument, loc)}
        {vote.secret ? (loc === "en" ? " · secret" : " · 비밀") : ""}
        {vote.reconstructed ? (loc === "en" ? " · reconstructed" : " · 재구성") : ""}
      </p>
      <p className="mt-1 font-medium text-fg break-words">{t(vote.title, loc)}</p>
      {vote.title.native !== vote.title.en ? (
        <p className="mt-0.5 text-sm text-fg-muted break-words">{loc === "en" ? vote.title.native : vote.title.en}</p>
      ) : null}
      <p className="mt-2 font-mono text-sm tabular-nums text-fg">
        {resultLabel(vote.result, loc)} · {vote.yea} – {vote.nay}
        <span className="text-fg-muted"> · {loc === "en" ? "NV" : "미투표"} {vote.notVoting}</span>
      </p>
      {issue ? <p className="mt-1 font-mono text-[11px] tracking-wide text-fg-subtle">{t(issue.name, loc)}</p> : null}
    </Link>
  );
}
