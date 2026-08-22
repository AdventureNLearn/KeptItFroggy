import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { MemberRow } from "@/components/member-row";
import { t } from "@/kept/format";
import { useLocale } from "@/kept/locale";
import { displayRate, searchMembers } from "@/kept/score";
import { useDesk } from "@/kept/desk-context";

type Sort = "rate" | "name" | "party";
type Sit = "sitting" | "former" | "all";
const PAGE = 150;

export const Route = createFileRoute("/desk/$id/members/")({
  validateSearch: (s: Record<string, unknown>): { q?: string } =>
    typeof s.q === "string" && s.q ? { q: s.q } : {},
  component: MembersPage,
});

function MembersPage() {
  const { kit } = useDesk();
  const { loc } = useLocale();
  const { q = "" } = Route.useSearch();
  const [query, setQuery] = useState(q);
  const [party, setParty] = useState<string>("all");
  const [sit, setSit] = useState<Sit>("sitting");
  const [sort, setSort] = useState<Sort>("rate");
  const [page, setPage] = useState(0);

  const list = useMemo(() => {
    let rows = searchMembers(kit, query);
    if (sit === "sitting") rows = rows.filter((m) => !m.former);
    if (sit === "former") rows = rows.filter((m) => m.former);
    if (party !== "all") rows = rows.filter((m) => m.partyToken === party);
    const scored = rows.map((m) => ({ m, s: displayRate(kit, m) }));
    scored.sort((a, b) => {
      if (sort === "name") {
        const an = loc === "en" ? a.m.nameEn : a.m.nameNative;
        const bn = loc === "en" ? b.m.nameEn : b.m.nameNative;
        return an.localeCompare(bn, loc === "en" ? "en" : "ko");
      }
      if (sort === "party") return a.m.partyToken.localeCompare(b.m.partyToken) || (b.s.rate ?? -1) - (a.s.rate ?? -1);
      return (a.s.rate ?? 999) - (b.s.rate ?? 999);
    });
    return scored.map((x) => x.m);
  }, [kit, query, party, sit, sort, loc]);

  const pages = Math.max(1, Math.ceil(list.length / PAGE));
  const safePage = Math.min(page, pages - 1);
  const slice = list.slice(safePage * PAGE, safePage * PAGE + PAGE);

  if (!kit.members.length) {
    return (
      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <h1 className="font-display text-3xl font-semibold">{loc === "en" ? "No roster yet" : "명부가 없습니다"}</h1>
        <p className="mt-3 max-w-xl text-fg-muted">
          {loc === "en"
            ? "We do not invent members. The roster lands when the country kit is filled."
            : "의원을 지어내지 않습니다. 명부는 나라 키트를 채운 뒤에 올립니다."}
        </p>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <p className="font-mono text-[11px] tracking-wide text-fg-subtle">
        {t(kit.legislature, loc)} · {t(kit.session, loc)}
      </p>
      <h1 className="mt-1 font-display text-3xl font-semibold">{t(kit.memberNoun, loc)}</h1>
      <p className="mt-2 text-sm text-fg-muted">
        {loc === "en"
          ? `${list.length} sitting in this filter. Keep rate prints at threshold against a personal http(s) pledge. Unscored is not clean. The party ticket never scores.`
          : `${list.length}명. 지킴률은 개인 http(s) 공약과 기준 표결부터 찍습니다. 미채점은 깨끗한 기록이 아닙니다. 정당 강령은 채점하지 않습니다.`}
      </p>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        <input
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setPage(0);
          }}
          placeholder={loc === "en" ? "Name, district, party" : "이름, 지역구, 정당"}
          className="h-11 flex-1 rounded-md border border-border bg-bg-elevated px-3 text-sm outline-none placeholder:text-fg-subtle focus:border-border-strong sm:min-w-56"
        />
        <select
          value={party}
          onChange={(e) => {
            setParty(e.target.value);
            setPage(0);
          }}
          className="h-11 rounded-md border border-border bg-bg-elevated px-3 text-sm"
        >
          <option value="all">{loc === "en" ? "All parties" : "모든 정당"}</option>
          {kit.parties.map((p) => (
            <option key={p.id} value={p.token}>
              {t(p.abbr, loc)}
            </option>
          ))}
        </select>
        <div className="flex gap-1">
          {(["sitting", "former", "all"] as const).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => {
                setSit(k);
                setPage(0);
              }}
              className={`h-11 rounded-md px-3 text-sm ${sit === k ? "bg-bg-ink text-fg-invert" : "border border-border text-fg-muted"}`}
            >
              {k === "sitting" ? (loc === "en" ? "Sitting" : "재임") : k === "former" ? (loc === "en" ? "Former" : "전직") : loc === "en" ? "All" : "전체"}
            </button>
          ))}
        </div>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value as Sort)}
          className="h-11 rounded-md border border-border bg-bg-elevated px-3 text-sm"
        >
          <option value="rate">{loc === "en" ? "Keep rate" : "지킴률"}</option>
          <option value="name">{loc === "en" ? "Name" : "이름"}</option>
          <option value="party">{loc === "en" ? "Party" : "정당"}</option>
        </select>
      </div>

      <div className="mt-4">
        {slice.map((m) => (
          <MemberRow key={m.slug} kit={kit} member={m} loc={loc} />
        ))}
      </div>
      {list.length > PAGE ? (
        <div className="mt-6 flex items-center justify-between gap-3 text-sm">
          <button
            type="button"
            disabled={safePage === 0}
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            className="h-11 rounded-md border border-border px-3 disabled:opacity-40"
          >
            {loc === "en" ? "Previous" : "이전"}
          </button>
          <p className="font-mono text-[11px] text-fg-subtle">
            {safePage * PAGE + 1}–{Math.min(list.length, safePage * PAGE + PAGE)} / {list.length}
          </p>
          <button
            type="button"
            disabled={safePage >= pages - 1}
            onClick={() => setPage((p) => Math.min(pages - 1, p + 1))}
            className="h-11 rounded-md border border-border px-3 disabled:opacity-40"
          >
            {loc === "en" ? "Next" : "다음"}
          </button>
        </div>
      ) : null}
    </main>
  );
}
