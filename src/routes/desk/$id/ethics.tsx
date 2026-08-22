import { createFileRoute, Link } from "@tanstack/react-router";
import { t } from "@/kept/format";
import { useLocale } from "@/kept/locale";
import { useDesk } from "@/kept/desk-context";

export const Route = createFileRoute("/desk/$id/ethics")({ component: EthicsPage });

function EthicsPage() {
  const { desk, kit } = useDesk();
  const { loc } = useLocale();
  const ethics = kit.ethics;
  if (!ethics) {
    return (
      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <p className="font-mono text-[11px] tracking-wide text-fg-subtle">{desk.id.toUpperCase()}</p>
        <h1 className="mt-1 font-display text-3xl font-semibold">{loc === "en" ? "Ethics" : "윤리"}</h1>
        <p className="mt-3 max-w-xl text-fg-muted">
          {loc === "en"
            ? "No public ethics categories on this desk yet. We do not invent dollars or a confidential annex."
            : "이 책상에 공개 윤리 범주가 아직 없습니다. 금액과 비공개 부록을 지어내지 않습니다."}
        </p>
        <p className="mt-6 text-sm">
          <Link to="/desk/$id" params={{ id: desk.id }} className="underline underline-offset-4">
            {loc === "en" ? "Back to desk" : "책상으로"}
          </Link>
        </p>
      </main>
    );
  }
  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <p className="font-mono text-[11px] tracking-wide text-fg-subtle">
        {desk.id.toUpperCase()} · {loc === "en" ? "public categories" : "공개 범주"}
      </p>
      <h1 className="mt-1 font-display text-3xl font-semibold">{loc === "en" ? "Ethics" : "윤리"}</h1>
      <p className="mt-3 max-w-2xl text-base text-fg-muted">{t(ethics.disclaimer, loc)}</p>
      <ol className="mt-8 divide-y divide-border border-y border-border">
        {ethics.categories.map((c, i) => (
          <li key={c.id} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3 py-4">
            <span className="font-mono text-sm text-fg-subtle tabular-nums">{String(i + 1).padStart(2, "0")}</span>
            <div>
              <p className="font-medium">{t(c.name, loc)}</p>
              <p className="mt-1 text-sm text-fg-muted">{t(c.note, loc)}</p>
            </div>
          </li>
        ))}
      </ol>
    </main>
  );
}
