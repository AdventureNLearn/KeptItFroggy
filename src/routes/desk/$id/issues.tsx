import { createFileRoute, Link } from "@tanstack/react-router";
import { t } from "@/kept/format";
import { useLocale } from "@/kept/locale";
import { useDesk } from "@/kept/desk-context";

export const Route = createFileRoute("/desk/$id/issues")({ component: IssuesPage });

function IssuesPage() {
  const { kit } = useDesk();
  const { loc } = useLocale();
  if (!kit.issues.length) {
    return (
      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <h1 className="font-display text-3xl font-semibold">{loc === "en" ? "No issue catalog" : "쟁점 목록 없음"}</h1>
        <p className="mt-3 max-w-xl text-fg-muted">
          {loc === "en"
            ? "Issues are declared when the kit is filled. We do not invent a catalogue."
            : "쟁점은 키트를 채울 때 올립니다. 목록을 지어내지 않습니다."}
        </p>
      </main>
    );
  }
  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-3xl font-semibold">{loc === "en" ? "Issues" : "쟁점"}</h1>
      <p className="mt-2 max-w-2xl text-sm text-fg-muted">
        {loc === "en"
          ? "Each vote is tagged to one issue. Latest-pledge scoring is per issue, not the national ticket."
          : "표결은 쟁점 하나에 붙습니다. 채점은 쟁점별 최신 공약이지, 정당 지도부가 아닙니다."}
      </p>
      <ul className="mt-8">
        {kit.issues.map((issue) => {
          const votes = kit.votes.filter((v) => v.issueId === issue.id);
          return (
            <li key={issue.id} className="border-b border-border py-5">
              <h2 className="font-display text-xl font-semibold">{t(issue.name, loc)}</h2>
              <p className="mt-1 font-mono text-[11px] tracking-wide text-fg-subtle">
                {votes.length} {loc === "en" ? "votes" : "표결"}
              </p>
              <ul className="mt-3 space-y-2">
                {votes.map((v) => (
                  <li key={v.id}>
                    <Link
                      to="/desk/$id/votes/$voteId"
                      params={{ id: kit.id, voteId: v.id }}
                      className="text-sm hover:underline"
                    >
                      {t(v.dateLabel, loc)} · {t(v.title, loc)}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ul>
    </main>
  );
}