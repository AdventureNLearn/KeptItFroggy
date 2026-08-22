import { createFileRoute } from "@tanstack/react-router";
import { VoteRow } from "@/components/vote-row";
import { t } from "@/kept/format";
import { useLocale } from "@/kept/locale";
import { useDesk } from "@/kept/desk-context";

export const Route = createFileRoute("/desk/$id/votes/")({ component: VotesPage });

function VotesPage() {
  const { kit } = useDesk();
  const { loc } = useLocale();
  if (!kit.votes.length) {
    return (
      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <h1 className="font-display text-3xl font-semibold">{loc === "en" ? "No vote corpus" : "표결 코퍼스 없음"}</h1>
        <p className="mt-3 max-w-xl text-fg-muted">{t(kit.voteDisclaimer, loc)}</p>
      </main>
    );
  }
  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <p className="font-mono text-[11px] tracking-wide text-fg-subtle">{t(kit.session, loc)}</p>
      <h1 className="mt-1 font-display text-3xl font-semibold">{loc === "en" ? "Votes" : "표결"}</h1>
      <p className="mt-2 max-w-2xl text-sm text-fg-muted">{t(kit.voteDisclaimer, loc)}</p>
      {kit.secretDisclaimer.en ? <p className="mt-2 max-w-2xl text-sm text-fg-muted">{t(kit.secretDisclaimer, loc)}</p> : null}
      {kit.votes.some((v) => !v.reconstructed) ? (
        <p className="mt-2 max-w-2xl text-sm text-fg-muted">
          {loc === "en"
            ? "Clerk totals on this list. Member-level marks wait for a clerk file. A hole stays a hole."
            : "이 목록의 숫자는 서기 집계입니다. 개인 표는 원부가 오기 전입니다. 구멍은 구멍입니다."}
        </p>
      ) : null}
      <div className="mt-6">
        {kit.votes.map((v) => (
          <VoteRow key={v.id} kit={kit} vote={v} loc={loc} />
        ))}
      </div>
    </main>
  );
}