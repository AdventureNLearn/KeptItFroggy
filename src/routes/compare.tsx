import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { Footer } from "@/components/footer";
import { Masthead } from "@/components/masthead";
import { PartyBadge } from "@/components/party-badge";
import { awardAmount } from "@/kept/awards";
import { alignment, blocLabel, getDesk, searchDesks } from "@/kept/atlas";
import { t } from "@/kept/format";
import { intelCommittees, moneyMethodsFor } from "@/kept/influence";
import { corpusSummary, kitFor } from "@/kept/kits";
import { useLocale } from "@/kept/locale";
import { MAX_PINS, usePins } from "@/kept/pins";
import {
  COMPARE_PRESETS,
  MAJOR_BLOCS,
  allOpposedPairs,
  governanceCard,
  parseBlocList,
  parseIdList,
  parseModuleList,
  sharedAcross,
} from "@/kept/relations";
import {
  PIPE_COLUMNS,
  associationIndex,
  methodCoverage,
  namesOnPipe,
  pipeLabel,
  pipeMatrix,
  pipeStatusLabel,
  sharedNames,
  sharedTies,
  themeRows,
  type AssocPair,
  type SharedName,
} from "@/kept/streams";
import {
  GOVERNANCE_MODULES,
  STREAM_MODULES,
  type AtlasDesk,
  type CompareModule,
  type CountryKit,
  type Locale,
} from "@/kept/types";
import { CHAMBER_COPY, ELECTORAL_COPY, KIT_COPY, PLURAL_COPY, SYSTEM_COPY } from "@/kept/ui";

export const Route = createFileRoute("/compare")({
  validateSearch: (s: Record<string, unknown>): { ids?: string; m?: string; blocs?: string } => {
    const ids = typeof s.ids === "string" ? s.ids : undefined;
    const m = typeof s.m === "string" ? s.m : undefined;
    const blocs = typeof s.blocs === "string" ? s.blocs : undefined;
    return {
      ...(ids !== undefined ? { ids } : {}),
      ...(m !== undefined ? { m } : {}),
      ...(blocs !== undefined ? { blocs } : {}),
    };
  },
  component: ComparePage,
});

function ComparePage() {
  const { loc } = useLocale();
  const nav = useNavigate({ from: Route.fullPath });
  const search = Route.useSearch();
  const storeIds = usePins((s) => s.ids);
  const setPins = usePins((s) => s.set);
  const toggle = usePins((s) => s.toggle);
  const clear = usePins((s) => s.clear);
  const urlIds = parseIdList(search.ids);
  const pinIds = urlIds.length ? urlIds : storeIds;

  useEffect(() => {
    if (urlIds.length && urlIds.join(",") !== storeIds.join(",")) setPins(urlIds);
  }, [search.ids, storeIds, setPins]);

  const desks = useMemo(
    () => pinIds.map((id) => getDesk(id)).filter((d): d is AtlasDesk => Boolean(d)),
    [pinIds],
  );
  const kits = useMemo(
    () => desks.map((d) => kitFor(d.id)).filter((k): k is NonNullable<typeof k> => Boolean(k)),
    [desks],
  );
  const modules = parseModuleList(search.m);
  const blocCols = parseBlocList(search.blocs, desks);
  const index = useMemo(() => (kits.length >= 2 ? associationIndex(kits) : null), [kits]);

  function write(next: { ids?: string[]; m?: CompareModule[]; blocs?: string[] }) {
    const ids = next.ids ?? pinIds;
    const m = next.m ?? modules;
    const blocs = next.blocs ?? (search.blocs ? search.blocs.split(",") : []);
    void nav({
      search: {
        ids: ids.join(","),
        m: m.join(","),
        blocs: blocs.join(","),
      },
      replace: true,
    });
    if (next.ids) setPins(next.ids);
  }

  function toggleModule(id: CompareModule) {
    const next = modules.includes(id) ? modules.filter((x) => x !== id) : [...modules, id];
    write({ m: next.length ? next : ["pipes"] });
  }

  function applyPreset(id: string) {
    const p = COMPARE_PRESETS.find((x) => x.id === id);
    if (!p) return;
    setPins(p.ids);
    void nav({
      search: { ids: p.ids.join(","), m: p.modules.join(","), blocs: (p.blocs ?? []).join(",") },
      replace: true,
    });
  }

  function toggleBlocCol(id: string) {
    const cur = new Set(blocCols);
    if (cur.has(id)) cur.delete(id);
    else cur.add(id);
    const major = MAJOR_BLOCS.filter((b) => cur.has(b));
    const rest = [...cur].filter((b) => !major.includes(b as (typeof major)[number]));
    write({ blocs: [...major, ...rest] });
  }

  return (
    <>
      <Masthead />
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <p className="font-mono text-[11px] tracking-wide text-fg-subtle">
          {loc === "en" ? "Up to eight desks · shared streams" : "책상 여덟까지 · 공유 흐름"}
        </p>
        <h1 className="mt-1 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          {loc === "en" ? "Streams" : "공유 흐름"}
        </h1>
        <p className="mt-3 max-w-2xl text-base text-fg-muted">
          {loc === "en"
            ? "Other tabs stay on one country. Here you pick the desks, then the tracking themes. Shared names are folded-stem co-occurrence — not the same legal entity, not a score. A hole stays a hole."
            : "다른 면은 나라 하나입니다. 여기서는 책상을 고르고, 추적 주제를 고릅니다. 공유 이름은 접힌 어간의 공생입니다. 같은 법인이 아니고, 점수도 아닙니다. 구멍은 구멍입니다."}
        </p>

        <section className="mt-10">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="font-mono text-[11px] tracking-wide text-fg-subtle">
                {loc === "en" ? "1 · Countries" : "1 · 나라"}
              </p>
              <h2 className="mt-1 font-display text-2xl font-semibold">
                {loc === "en" ? "Select up to eight desks" : "책상 여덟까지 고르기"}
              </h2>
            </div>
            {pinIds.length ? (
              <button
                type="button"
                onClick={() => {
                  clear();
                  write({ ids: [] });
                }}
                className="text-sm underline underline-offset-4"
              >
                {loc === "en" ? "Clear" : "해제"}
              </button>
            ) : null}
          </div>
          <DeskPicker
            loc={loc}
            desks={desks}
            toggle={(id) => {
              const next = pinIds.includes(id)
                ? pinIds.filter((x) => x !== id)
                : pinIds.length < MAX_PINS
                  ? [...pinIds, id]
                  : pinIds;
              toggle(id);
              write({ ids: next });
            }}
          />
          <p className="mt-6 font-mono text-[11px] tracking-wide text-fg-subtle">
            {loc === "en" ? "Starting ledgers" : "시작 장부"}
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {COMPARE_PRESETS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => applyPreset(p.id)}
                title={t(p.dek, loc)}
                className="h-11 rounded-md border border-border px-3 text-sm text-fg-muted hover:border-border-strong hover:text-fg"
              >
                {t(p.label, loc)}
                <span className="ml-2 font-mono text-[11px] uppercase text-fg-subtle">{p.ids.length}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="mt-10">
          <p className="font-mono text-[11px] tracking-wide text-fg-subtle">
            {loc === "en" ? "2 · Tracking themes" : "2 · 추적 주제"}
          </p>
          <h2 className="mt-1 font-display text-2xl font-semibold">
            {loc === "en" ? "Pipes we actually track" : "실제로 추적하는 파이프"}
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-fg-muted">
            {loc === "en"
              ? "Themes are the harvest pipes: contractors, grants, lobby clients, PAC names, after-award 990/LDA, infrastructure primes, retail-crime awards, intel/FOIA oversight. Chamber facts sit underneath if you need them."
              : "주제는 수확 파이프입니다. 계약, 교부금, 로비 고객, PAC 이름, 수주 다음 990/LDA, 기반시설, 유통절도. 제도·블록은 필요할 때만 아래에 둡니다."}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {STREAM_MODULES.map((mod) => {
              const on = modules.includes(mod.id);
              return (
                <button
                  key={mod.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggleModule(mod.id)}
                  className={`h-11 rounded-md px-3 text-sm ${on ? "bg-bg-ink text-fg-invert" : "border border-border text-fg-muted"}`}
                >
                  {t(mod.label, loc)}
                </button>
              );
            })}
          </div>
          <p className="mt-6 font-mono text-[11px] tracking-wide text-fg-subtle">
            {loc === "en" ? "Chamber facts (optional)" : "원 사실 (선택)"}
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {GOVERNANCE_MODULES.map((mod) => {
              const on = modules.includes(mod.id);
              return (
                <button
                  key={mod.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggleModule(mod.id)}
                  className={`h-11 rounded-md px-3 text-sm ${on ? "bg-bg-ink text-fg-invert" : "border border-border text-fg-muted"}`}
                >
                  {t(mod.label, loc)}
                </button>
              );
            })}
          </div>
        </section>

        {desks.length < 2 ? (
          <p className="mt-12 max-w-xl text-fg-muted">
            {loc === "en"
              ? "Pin two to eight desks — from a ledger, the atlas, or the search — then the association metrics open. One country is a desk; this tab is the cross-cut."
              : "장부·지도·검색에서 책상 둘에서 여덟을 고정하면 공생 지표가 열립니다. 나라 하나는 책상입니다. 이 면이 가로지름입니다."}
          </p>
        ) : (
          <div className="mt-12 space-y-16">
            {index ? <AssociationModule desks={desks} loc={loc} index={index} /> : null}
            {modules.includes("pipes") ? <PipesModule kits={kits} desks={desks} loc={loc} /> : null}
            {modules.includes("names") ? <NamesModule kits={kits} desks={desks} loc={loc} /> : null}
            {modules.includes("influence") ? <TiesModule kits={kits} desks={desks} loc={loc} /> : null}
            {modules.includes("infrastructure") ? (
              <ThemePipeModule
                kits={kits}
                desks={desks}
                loc={loc}
                pipe="infra"
                kicker={loc === "en" ? "Infrastructure" : "기반시설"}
                title={loc === "en" ? "Non-government primes" : "정부가 아닌 낙찰"}
                dek={
                  loc === "en"
                    ? "DOT / transport awards to a state DOT stay on that desk. Government recipients are dropped from the share. A folded stem is co-occurrence."
                    : "교통부·주 DOT 수주는 그 책상에 남습니다. 정부 수령은 공유에서 뺍니다. 접힌 어간은 공생입니다."
                }
              />
            ) : null}
            {modules.includes("retail") ? (
              <ThemePipeModule
                kits={kits}
                desks={desks}
                loc={loc}
                pipe="orc"
                kicker={loc === "en" ? "Retail crime" : "유통절도"}
                title={loc === "en" ? "LE grants, not the retailer" : "수사 교부금, 유통 아님"}
                dek={
                  loc === "en"
                    ? "Organized-retail-crime awards print under the law-enforcement recipient. Retail LDA stays on Money. We do not invent a partnership."
                    : "유통절도 교부금은 수사기관 수령자 이름으로. 유통 LDA는 후원 면. 파트너십을 지어내지 않습니다."
                }
              />
            ) : null}
            {modules.includes("oversight") ? <OversightModule kits={kits} desks={desks} loc={loc} /> : null}
            {modules.includes("structure") ? <StructureModule desks={desks} loc={loc} /> : null}
            {modules.includes("pluralism") ? <PluralismModule desks={desks} loc={loc} /> : null}
            {modules.includes("blocs") ? (
              <BlocsModule desks={desks} loc={loc} cols={blocCols} toggleCol={toggleBlocCol} />
            ) : null}
            {modules.includes("alignment") ? <AlignmentModule desks={desks} loc={loc} /> : null}
            {modules.includes("corpus") ? <CorpusModule desks={desks} loc={loc} /> : null}
            {modules.includes("issues") ? <IssuesModule desks={desks} loc={loc} /> : null}
          </div>
        )}
      </main>
      <Footer loc={loc} />
    </>
  );
}

function DeskPicker({
  loc,
  desks,
  toggle,
}: {
  loc: Locale;
  desks: AtlasDesk[];
  toggle: (id: string) => void;
}) {
  const [q, setQ] = useState("");
  const hits = q.trim() ? searchDesks(q).slice(0, 8) : [];
  const full = desks.length >= MAX_PINS;
  const slots = Math.min(MAX_PINS, Math.max(desks.length + 1, 2));
  return (
    <div className="mt-4">
      <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: slots }).map((_, i) => {
          const d = desks[i];
          if (!d) {
            return (
              <li key={`empty-${i}`} className="rounded-md border border-dashed border-border px-3 py-4 text-sm text-fg-subtle">
                {loc === "en" ? `Seat ${i + 1}` : `${i + 1}석`}
              </li>
            );
          }
          return (
            <li key={d.id} className="rounded-md border border-border bg-bg-elevated p-3">
              <p className="font-mono text-[11px] tracking-wide text-fg-subtle">{d.id.toUpperCase()}</p>
              <Link to="/desk/$id" params={{ id: d.id }} className="mt-1 block font-medium hover:underline">
                {t(d.name, loc)}
              </Link>
              <p className="mt-1 text-xs text-fg-muted">{t(d.legislature, loc)}</p>
              <button type="button" onClick={() => toggle(d.id)} className="mt-3 text-xs underline underline-offset-4">
                {loc === "en" ? "Unpin" : "해제"}
              </button>
            </li>
          );
        })}
      </ol>
      <input
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder={full ? (loc === "en" ? "Eight desks pinned" : "여덟이 고정됨") : loc === "en" ? "Add a desk" : "책상 추가"}
        disabled={full}
        className="mt-4 h-11 w-full rounded-md border border-border bg-bg-elevated px-3 text-sm outline-none placeholder:text-fg-subtle focus:border-border-strong disabled:opacity-50"
      />
      {hits.length ? (
        <ul className="mt-2 divide-y divide-border border-y border-border">
          {hits.map((d) => {
            const on = desks.some((x) => x.id === d.id);
            return (
              <li key={d.id}>
                <button
                  type="button"
                  disabled={!on && full}
                  onClick={() => toggle(d.id)}
                  className="flex min-h-11 w-full items-baseline justify-between gap-3 py-2 text-left text-sm disabled:opacity-40"
                >
                  <span>
                    <span className="font-mono text-[11px] text-fg-subtle">{d.id.toUpperCase()}</span> {t(d.name, loc)}
                  </span>
                  <span className="text-fg-muted">{on ? (loc === "en" ? "Unpin" : "해제") : loc === "en" ? "Pin" : "고정"}</span>
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}

function AssociationModule({
  desks,
  loc,
  index,
}: {
  desks: AtlasDesk[];
  loc: Locale;
  index: NonNullable<ReturnType<typeof associationIndex>>;
}) {
  const strongest = index.pairs[0];
  const nameOf = (id: string) => {
    const d = desks.find((x) => x.id === id);
    return d ? t(d.name, loc) : id.toUpperCase();
  };
  return (
    <section>
      <ModuleHead
        kicker={loc === "en" ? "Association index" : "공생 지표"}
        title={loc === "en" ? "Shared streams, not a score" : "공유 흐름, 점수가 아님"}
      />
      <p className="mt-2 max-w-2xl text-sm text-fg-muted">
        {loc === "en"
          ? "Jaccard is exact folded-name overlap ÷ union. Stem matches (L3Harris MAS × L3Harris Technologies) count as association, not as one UEI. Empty pipes are holes, not zeroes."
          : "자카드는 접힌 이름 교집합÷합집합입니다. 어간 일치(L3Harris MAS × L3Harris Technologies)는 공생이지, 하나의 UEI가 아닙니다. 빈 파이프는 구멍이지 0이 아닙니다."}
      </p>
      <dl className="mt-6 grid grid-cols-2 gap-3 border-y border-border py-5 sm:grid-cols-4">
        <Stat label={loc === "en" ? "Shared stems" : "공유 어간"} value={index.shared} />
        <Stat label={loc === "en" ? "Exact overlap" : "정확 겹침"} value={index.exactShared} />
        <Stat label={loc === "en" ? "Widest name" : "가장 넓은 이름"} value={index.maxSpread} />
        <Stat label={loc === "en" ? "Shared ties" : "공유 규제"} value={index.ties} />
      </dl>
      {strongest && strongest.shared ? (
        <p className="mt-4 text-sm">
          <span className="font-mono text-[11px] tracking-wide text-fg-subtle">
            {loc === "en" ? "Strongest pair" : "가장 강한 쌍"}{" "}
          </span>
          {nameOf(strongest.a)} · {nameOf(strongest.b)}
          <span className="text-fg-muted">
            {" — "}
            {strongest.shared} {loc === "en" ? "stems" : "어간"}
            {strongest.exactShared ? ` · ${strongest.exactShared} ${loc === "en" ? "exact" : "정확"}` : ""}
            {strongest.amount ? ` · ${awardAmount(strongest.amount)}` : ""}
          </span>
        </p>
      ) : (
        <p className="mt-4 text-sm text-fg-muted">
          {loc === "en"
            ? "No folded stem sits on two of these desks yet. USASpending and Open Canada are loaded; most other contractor registers are still a hole."
            : "이 책상 둘에 앉는 접힌 어간이 아직 없습니다. USASpending과 캐나다 공개는 실려 있고, 다른 계약 원부는 아직 구멍입니다."}
        </p>
      )}

      <h3 className="mt-8 font-display text-xl font-semibold">
        {loc === "en" ? "Coverage per desk" : "책상별 커버리지"}
      </h3>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[36rem] text-left text-sm">
          <thead>
            <tr className="border-b border-border font-mono text-[11px] tracking-wide text-fg-subtle">
              <th className="py-2 pr-3 font-normal">{loc === "en" ? "Desk" : "책상"}</th>
              <th className="py-2 pr-3 font-normal tabular-nums">{loc === "en" ? "Hits" : "적중"}</th>
              <th className="py-2 pr-3 font-normal tabular-nums">{loc === "en" ? "Names" : "이름"}</th>
              <th className="py-2 pr-3 font-normal tabular-nums">{loc === "en" ? "Sourced pipes" : "출처 파이프"}</th>
              <th className="py-2 pr-3 font-normal tabular-nums">{loc === "en" ? "Holes" : "구멍"}</th>
              <th className="py-2 font-normal tabular-nums">{loc === "en" ? "Amount" : "금액"}</th>
            </tr>
          </thead>
          <tbody>
            {index.coverage.map((row) => {
              const d = desks.find((x) => x.id === row.id);
              return (
                <tr key={row.id} className="border-b border-border">
                  <td className="py-3 pr-3">
                    <Link to="/desk/$id" params={{ id: row.id }} className="hover:underline">
                      <span className="font-mono text-[11px] text-fg-subtle">{row.id.toUpperCase()}</span>{" "}
                      {d ? t(d.name, loc) : row.id}
                    </Link>
                  </td>
                  <td className="py-3 pr-3 font-mono tabular-nums">{row.hits || "—"}</td>
                  <td className="py-3 pr-3 font-mono tabular-nums">{row.exactKeys || "—"}</td>
                  <td className="py-3 pr-3 font-mono tabular-nums">{row.sourcedPipes}</td>
                  <td className="py-3 pr-3 font-mono tabular-nums text-fg-muted">{row.holePipes}</td>
                  <td className="py-3 font-mono tabular-nums">{row.amount ? awardAmount(row.amount) : "—"}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <h3 className="mt-8 font-display text-xl font-semibold">
        {loc === "en" ? "Pairwise association" : "쌍별 공생"}
      </h3>
      <PairHeat desks={desks} loc={loc} pairs={index.pairs} />
    </section>
  );
}

function PairHeat({ desks, loc, pairs }: { desks: AtlasDesk[]; loc: Locale; pairs: AssocPair[] }) {
  const byKey = new Map(pairs.map((p) => [`${p.a}×${p.b}`, p]));
  function cell(a: string, b: string) {
    if (a === b) return null;
    return byKey.get(`${a}×${b}`) ?? byKey.get(`${b}×${a}`);
  }
  return (
    <div className="mt-3 overflow-x-auto">
      <table className="w-full min-w-[32rem] text-left text-sm">
        <thead>
          <tr className="border-b border-border font-mono text-[11px] tracking-wide text-fg-subtle">
            <th className="py-2 pr-3 font-normal" />
            {desks.map((d) => (
              <th key={d.id} className="py-2 px-1 text-center font-normal">
                {d.id.toUpperCase()}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {desks.map((row) => (
            <tr key={row.id} className="border-b border-border">
              <th className="py-2 pr-3 text-left font-normal">
                <span className="font-mono text-[11px] text-fg-subtle">{row.id.toUpperCase()}</span>
              </th>
              {desks.map((col) => {
                if (row.id === col.id) {
                  return (
                    <td key={col.id} className="py-2 px-1 text-center text-fg-subtle">
                      ·
                    </td>
                  );
                }
                const p = cell(row.id, col.id);
                const n = p?.shared ?? 0;
                return (
                  <td
                    key={col.id}
                    className={`py-2 px-1 text-center font-mono tabular-nums ${n ? "text-kept" : "text-fg-subtle"}`}
                    title={
                      p
                        ? loc === "en"
                          ? `${n} stems · ${p.exactShared} exact · J ${p.jaccard.toFixed(2)}`
                          : `${n} 어간 · ${p.exactShared} 정확 · J ${p.jaccard.toFixed(2)}`
                        : undefined
                    }
                  >
                    {n || "·"}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      {pairs.length ? (
        <ul className="mt-4 divide-y divide-border border-y border-border">
          {pairs.slice(0, 8).map((p) => (
            <li key={`${p.a}-${p.b}`} className="flex flex-wrap items-baseline justify-between gap-2 py-2 text-sm">
              <span>
                <span className="font-mono text-[11px] text-fg-subtle">
                  {p.a.toUpperCase()} · {p.b.toUpperCase()}
                </span>
                <span className="ml-2 text-fg-muted">
                  {p.pipes.length ? p.pipes.map((x) => pipeLabel(x, loc)).join(" · ") : loc === "en" ? "no pipe share" : "공유 파이프 없음"}
                </span>
              </span>
              <span className="font-mono text-xs tabular-nums text-fg-muted">
                {p.shared} {loc === "en" ? "stems" : "어간"}
                {p.exactShared ? ` · J ${p.jaccard.toFixed(2)}` : ""}
              </span>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

function PipesModule({
  kits,
  desks,
  loc,
}: {
  kits: CountryKit[];
  desks: AtlasDesk[];
  loc: Locale;
}) {
  const rows = pipeMatrix(kits);
  return (
    <section>
      <ModuleHead
        kicker={loc === "en" ? "Pipes" : "파이프"}
        title={loc === "en" ? "Which registers are actually loaded" : "어떤 원부가 실려 있는가"}
      />
      <p className="mt-2 max-w-2xl text-sm text-fg-muted">
        {loc === "en"
          ? "A sourced cell has names as filed. Reconstructed is a labelled estimate. Hole and banned are not zero — we do not invent a contractor list to fill the grid."
          : "출처 칸은 원부 이름입니다. 재구성은 그렇게 밝힌 추정입니다. 구멍과 금지는 0이 아닙니다. 칸을 채우려고 계약자 명단을 지어내지 않습니다."}
      </p>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full min-w-[40rem] text-left text-sm">
          <thead>
            <tr className="border-b border-border font-mono text-[11px] tracking-wide text-fg-subtle">
              <th className="py-2 pr-3 font-normal">{loc === "en" ? "Desk" : "책상"}</th>
              {PIPE_COLUMNS.map((c) => (
                <th key={c.id} className="py-2 px-2 text-center font-normal">
                  {t(c.label, loc)}
                </th>
              ))}
              <th className="py-2 pl-2 text-right font-normal">{loc === "en" ? "Methods" : "방법"}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => {
              const d = desks.find((x) => x.id === row.id);
              const kit = kits.find((k) => k.id === row.id);
              const methods = kit ? methodCoverage(kit) : { sourced: 0, total: 0 };
              return (
                <tr key={row.id} className="border-b border-border align-top">
                  <td className="py-3 pr-3">
                    <span className="font-mono text-[11px] text-fg-subtle">{row.id.toUpperCase()}</span>
                    <span className="mt-0.5 block text-xs">{d ? t(d.name, loc) : row.id}</span>
                  </td>
                  {row.cells.map((cell) => {
                    const live = cell.status === "sourced" && cell.count > 0;
                    return (
                      <td key={cell.id} className="py-3 px-2 text-center">
                        <span className={`font-mono text-xs tabular-nums ${live ? "text-kept" : "text-fg-muted"}`}>
                          {cell.count || "—"}
                        </span>
                        <span className="mt-0.5 block font-mono text-[11px] text-fg-subtle">
                          {pipeStatusLabel(cell.status, loc)}
                        </span>
                      </td>
                    );
                  })}
                  <td className="py-3 pl-2 text-right font-mono text-xs tabular-nums text-fg-muted">
                    {methods.sourced}/{methods.total}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function NamesModule({
  kits,
  desks,
  loc,
}: {
  kits: CountryKit[];
  desks: AtlasDesk[];
  loc: Locale;
}) {
  const names = sharedNames(kits);
  return (
    <section>
      <ModuleHead
        kicker={loc === "en" ? "Shared names" : "공유 이름"}
        title={loc === "en" ? "Folded stems across desks" : "책상을 가로지르는 접힌 어간"}
      />
      <p className="mt-2 max-w-2xl text-sm text-fg-muted">
        {loc === "en"
          ? "L3Harris MAS Inc. and L3HARRIS TECHNOLOGIES, INC. share a stem. They are not merged. Separate UEIs stay separate. PAC and donor names ride the same fold — a stem on two desks is a cross-border association, not one legal entity. Finance harvests outside US/Canada are still holes."
          : "L3Harris MAS Inc.와 L3HARRIS TECHNOLOGIES, INC.는 어간을 공유합니다. 합치지 않습니다. UEI는 따로 둡니다. 일반 첫 단어(general, federal, national)만으로는 부족합니다."}
      </p>
      {names.length ? (
        <SharedNameList names={names} desks={desks} loc={loc} />
      ) : (
        <p className="mt-4 text-sm text-fg-muted">
          {loc === "en"
            ? "No stem sits on two pinned desks. Most contractor registers outside US/Canada are still a hole."
            : "고정한 책상 둘에 앉는 어간이 없습니다. 미국·캐나다 밖 계약 원부는 아직 구멍입니다."}
        </p>
      )}
    </section>
  );
}

function OversightModule({
  kits,
  desks,
  loc,
}: {
  kits: CountryKit[];
  desks: AtlasDesk[];
  loc: Locale;
}) {
  const OVERSIGHT_IDS = ["intel-oversight", "foia-clock", "declass-calendar", "hearing-record", "pledge-consistency", "sponsorship-tied"];
  return (
    <section>
      <ModuleHead
        kicker={loc === "en" ? "Intel / FOIA" : "정보·FOIA"}
        title={loc === "en" ? "Public oversight gates" : "공개 감독 게이트"}
      />
      <p className="mt-2 max-w-2xl text-sm text-fg-muted">
        {loc === "en"
          ? "Committee of jurisdiction, FOIA clock, declass calendar, hearing archive. Public signals only. We do not mint a clearance or a compliance score. Attendance is a clerk mark."
          : "소관 위원회, FOIA 시계, 공개해제 달력, 청문 아카이브. 공개 신호만. 인가·준수 점수를 만들지 않습니다. 출석은 서기 표입니다."}
      </p>
      <div className="mt-6 divide-y divide-border border-y border-border">
        {kits.map((kit) => {
          const desk = desks.find((d) => d.id === kit.id);
          const intel = intelCommittees(kit);
          const methods = moneyMethodsFor(kit).filter((m) => OVERSIGHT_IDS.includes(m.id));
          return (
            <div key={kit.id} className="grid gap-2 py-4 sm:grid-cols-[6rem_minmax(0,1fr)]">
              <p className="font-mono text-sm uppercase text-fg-subtle">{kit.id}</p>
              <div className="min-w-0">
                <p className="text-sm">
                  {desk ? t(desk.name, loc) : kit.id}
                  {intel.length
                    ? loc === "en"
                      ? ` · intel seats: ${intel.map((c) => c.name.en).join("; ")}`
                      : ` · 정보위: ${intel.map((c) => t(c.name, loc)).join("; ")}`
                    : loc === "en"
                      ? " · intel committee: hole"
                      : " · 정보위: 구멍"}
                </p>
                <ul className="mt-2 space-y-1 text-sm text-fg-muted">
                  {methods.map((m) => (
                    <li key={m.id}>
                      <span className="font-medium text-fg">{t(m.name, loc)}</span>
                      <span className="mx-2 font-mono text-[11px] uppercase text-fg-subtle">{m.status}</span>
                      {m.sourceUrl ? (
                        <a href={m.sourceUrl} className="break-all underline underline-offset-4" target="_blank" rel="noreferrer">
                          {m.sourceUrl.replace(/^https?:\/\//, "")}
                        </a>
                      ) : null}
                    </li>
                  ))}
                  {!methods.length ? (
                    <li>{loc === "en" ? "Oversight methods not wired on this desk." : "이 책상에 감독 방법이 없습니다."}</li>
                  ) : null}
                </ul>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function TiesModule({
  kits,
  desks,
  loc,
}: {
  kits: CountryKit[];
  desks: AtlasDesk[];
  loc: Locale;
}) {
  const ties = sharedTies(kits);
  const local = kits
    .map((k) => ({ id: k.id, n: k.relatedRegister?.items.filter((it) => it.lda).length ?? 0 }))
    .filter((r) => r.n);
  return (
    <section>
      <ModuleHead
        kicker={loc === "en" ? "Regulatory ties" : "규제 연결"}
        title={loc === "en" ? "Same folded entity, two desks" : "같은 접힌 법인, 두 책상"}
      />
      <p className="mt-2 max-w-2xl text-sm text-fg-muted">
        {loc === "en"
          ? "A tie is award name × LDA client × an overseeing seat on that desk. Shared here means the folded entity appears as a tie on two desks. We do not multiply seat × cash into an influence score."
          : "연결은 수주 이름 × LDA 고객 × 그 책상의 소관 자리입니다. 여기서 공유는 접힌 법인이 두 책상에서 연결로 나타난다는 뜻입니다. 자리×현금을 곱해 영향력 점수를 만들지 않습니다."}
      </p>
      {local.length ? (
        <p className="mt-3 text-sm text-fg-muted">
          {loc === "en" ? "Loaded after-award LDA: " : "실린 수주 다음 LDA: "}
          {local.map((r) => `${r.id.toUpperCase()} ${r.n}`).join(" · ")}
        </p>
      ) : null}
      {ties.length ? (
        <ul className="mt-4 divide-y divide-border border-y border-border">
          {ties.map((tie) => (
            <li key={tie.key} className="py-3">
              <p className="font-medium">{tie.entity}</p>
              <p className="mt-1 font-mono text-[11px] uppercase tracking-wide text-fg-subtle">
                {tie.desks.join(" · ")}
                {tie.theme ? ` · ${tie.theme}` : ""}
              </p>
              <p className="mt-1 text-sm text-fg-muted">
                {tie.awardAmount ? awardAmount(tie.awardAmount) : "—"}
                {tie.ldaAmount ? ` · LDA ${awardAmount(tie.ldaAmount)}` : ""}
              </p>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-4 text-sm text-fg-muted">
          {loc === "en"
            ? "No folded entity is a regulatory tie on two of these desks. US related-register ties stay on the US influence tab until another desk loads the same name."
            : "이 책상 둘에서 규제 연결인 접힌 법인이 없습니다. 미국 관련 원부 연결은, 다른 책상에 같은 이름이 실리기 전까지 미국 영향력 면에 남습니다."}
        </p>
      )}
      <p className="mt-3 text-sm">
        {desks.map((d, i) => (
          <span key={d.id}>
            {i ? <span className="text-fg-subtle"> · </span> : null}
            <Link to="/desk/$id/influence" params={{ id: d.id }} className="underline underline-offset-4">
              {d.id.toUpperCase()} {loc === "en" ? "influence" : "영향력"}
            </Link>
          </span>
        ))}
      </p>
    </section>
  );
}

function ThemePipeModule({
  kits,
  desks,
  loc,
  pipe,
  kicker,
  title,
  dek,
}: {
  kits: CountryKit[];
  desks: AtlasDesk[];
  loc: Locale;
  pipe: "infra" | "orc";
  kicker: string;
  title: string;
  dek: string;
}) {
  const names = namesOnPipe(sharedNames(kits), pipe);
  const theme = pipe === "infra" ? "infrastructure" : "retail";
  return (
    <section>
      <ModuleHead kicker={kicker} title={title} />
      <p className="mt-2 max-w-2xl text-sm text-fg-muted">{dek}</p>
      {names.length ? (
        <SharedNameList names={names} desks={desks} loc={loc} />
      ) : (
        <p className="mt-4 text-sm text-fg-muted">
          {loc === "en"
            ? "No shared stem on this pipe across the pinned desks."
            : "고정한 책상 사이에 이 파이프의 공유 어간이 없습니다."}
        </p>
      )}
      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        {kits.map((kit) => {
          const d = desks.find((x) => x.id === kit.id);
          const rows = themeRows(kit, theme);
          return (
            <div key={kit.id}>
              <p className="font-mono text-[11px] tracking-wide text-fg-subtle">{kit.id.toUpperCase()}</p>
              <p className="font-medium">{d ? t(d.name, loc) : kit.id}</p>
              {rows.length ? (
                <ul className="mt-2 divide-y divide-border border-y border-border">
                  {rows.slice(0, 8).map((row) => (
                    <li key={`${kit.id}-${row.name}`} className="flex items-baseline justify-between gap-2 py-2 text-sm">
                      <span className="min-w-0 truncate">{row.name}</span>
                      <span className="shrink-0 font-mono text-xs tabular-nums text-fg-muted">
                        {row.amount ? awardAmount(row.amount) : "—"}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2 text-sm text-fg-muted">{loc === "en" ? "Hole on this desk." : "이 책상은 구멍."}</p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

function SharedNameList({ names, desks, loc }: { names: SharedName[]; desks: AtlasDesk[]; loc: Locale }) {
  return (
    <ul className="mt-4 divide-y divide-border border-y border-border">
      {names.map((n) => (
        <li key={`${n.key}-${n.desks.join("-")}`} className="py-3">
          <p className="font-medium capitalize">{n.key}</p>
          <p className="mt-1 font-mono text-[11px] uppercase tracking-wide text-fg-subtle">
            {n.desks.join(" · ")}
            {" · "}
            {n.pipes.map((p) => pipeLabel(p, loc)).join(" · ")}
            {n.exact ? (loc === "en" ? " · exact fold" : " · 정확 접힘") : loc === "en" ? " · stem" : " · 어간"}
          </p>
          <p className="mt-1 text-sm text-fg-muted">
            {n.amount ? awardAmount(n.amount) : "—"}
            {" · "}
            {n.hits.length} {loc === "en" ? "filings" : "신고"}
            {" · "}
            {n.desks.length}/{desks.length} {loc === "en" ? "desks" : "책상"}
          </p>
        </li>
      ))}
    </ul>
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

function StructureModule({ desks, loc }: { desks: AtlasDesk[]; loc: Locale }) {
  const rows: { key: string; label: string; value: (d: AtlasDesk) => string }[] = [
    { key: "system", label: loc === "en" ? "System" : "제도", value: (d) => t(SYSTEM_COPY[d.system], loc) },
    { key: "chambers", label: loc === "en" ? "Chambers" : "원 구성", value: (d) => t(CHAMBER_COPY[d.chambers], loc) },
    { key: "seats", label: loc === "en" ? "Seats" : "정수", value: (d) => (d.seats == null ? "—" : String(d.seats)) },
    { key: "electoral", label: loc === "en" ? "Ballot" : "선거", value: (d) => t(ELECTORAL_COPY[d.electoral], loc) },
    { key: "focus", label: loc === "en" ? "Chamber of record" : "기록 원", value: (d) => t(d.chamberFocus, loc) },
  ];
  return (
    <section>
      <ModuleHead kicker={loc === "en" ? "Structure" : "제도"} title={loc === "en" ? "How the chamber is built" : "원이 어떻게 생겼는가"} />
      <CompareTable desks={desks} loc={loc} rows={rows} />
    </section>
  );
}

function PluralismModule({ desks, loc }: { desks: AtlasDesk[]; loc: Locale }) {
  const groups = new Map<string, AtlasDesk[]>();
  for (const d of desks) {
    const list = groups.get(d.pluralism) ?? [];
    list.push(d);
    groups.set(d.pluralism, list);
  }
  const rows = [
    { key: "plural", label: loc === "en" ? "Pluralism" : "경쟁 구조", value: (d: AtlasDesk) => t(PLURAL_COPY[d.pluralism], loc) },
    { key: "kit", label: loc === "en" ? "Kit" : "키트", value: (d: AtlasDesk) => t(KIT_COPY[d.kit], loc) },
  ];
  return (
    <section>
      <ModuleHead
        kicker={loc === "en" ? "Pluralism" : "경쟁 구조"}
        title={loc === "en" ? "Aligned and opposed governance" : "정렬·대립 거버넌스"}
      />
      <p className="mt-2 max-w-2xl text-sm text-fg-muted">
        {loc === "en"
          ? "Match means the same pluralism class — competitive, dominant-party, one-party, or no election. It is not a ranking of virtue."
          : "일치는 같은 다원주의 분류입니다. 경쟁·우세 정당·일당·선출 없음. 도덕 순위가 아닙니다."}
      </p>
      <CompareTable desks={desks} loc={loc} rows={rows} />
      <ul className="mt-6 divide-y divide-border border-y border-border">
        {[...groups.entries()].map(([k, list]) => (
          <li key={k} className="flex flex-wrap items-baseline justify-between gap-2 py-3 text-sm">
            <span>{t(PLURAL_COPY[k], loc)}</span>
            <span className="font-mono text-xs uppercase tracking-wide text-fg-subtle">
              {list.map((d) => d.id).join(" · ")}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function BlocsModule({
  desks,
  loc,
  cols,
  toggleCol,
}: {
  desks: AtlasDesk[];
  loc: Locale;
  cols: string[];
  toggleCol: (id: string) => void;
}) {
  const shared = sharedAcross(desks);
  const available = [...new Set([...MAJOR_BLOCS, ...desks.flatMap((d) => d.blocs)])];
  return (
    <section>
      <ModuleHead kicker={loc === "en" ? "Blocs" : "블록"} title={loc === "en" ? "Who sits with whom" : "누가 어디에 앉는가"} />
      <p className="mt-2 max-w-2xl text-sm text-fg-muted">
        {loc === "en"
          ? "Columns are customisable. Shared membership across every pinned desk is listed first. Treaties are facts of seating, not a friendship score."
          : "열은 고를 수 있습니다. 고정한 모든 책상이 공유하는 가입을 먼저 올립니다. 조약은 좌석의 사실이지, 우정 점수가 아닙니다."}
      </p>
      {shared.length ? (
        <p className="mt-3 text-sm">
          <span className="font-mono text-[11px] tracking-wide text-fg-subtle">{loc === "en" ? "Shared" : "공유"} </span>
          {shared.map((b) => blocLabel(b, loc)).join(" · ")}
        </p>
      ) : (
        <p className="mt-3 text-sm text-fg-muted">
          {loc === "en" ? "No bloc is shared by every pinned desk." : "고정한 모든 책상이 공유하는 블록은 없습니다."}
        </p>
      )}
      <div className="mt-4 flex flex-wrap gap-1.5">
        {available.map((b) => {
          const on = cols.includes(b);
          return (
            <button
              key={b}
              type="button"
              aria-pressed={on}
              onClick={() => toggleCol(b)}
              className={`h-8 rounded-sm border px-2 font-mono text-[11px] tracking-wide ${on ? "border-bg-ink bg-bg-ink text-fg-invert" : "border-border text-fg-muted"}`}
            >
              {blocLabel(b, loc)}
            </button>
          );
        })}
      </div>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full min-w-[32rem] text-left text-sm">
          <thead>
            <tr className="border-b border-border font-mono text-[11px] tracking-wide text-fg-subtle">
              <th className="py-2 pr-3 font-normal">{loc === "en" ? "Desk" : "책상"}</th>
              {cols.map((b) => (
                <th key={b} className="py-2 px-2 text-center font-normal">
                  {blocLabel(b, loc)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {desks.map((d) => (
              <tr key={d.id} className="border-b border-border">
                <td className="py-2 pr-3">
                  <span className="font-mono text-[11px] text-fg-subtle">{d.id.toUpperCase()}</span> {t(d.name, loc)}
                </td>
                {cols.map((b) => (
                  <td key={b} className="py-2 px-2 text-center">
                    {d.blocs.includes(b) ? <span className="text-kept">●</span> : <span className="text-fg-subtle">·</span>}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function AlignmentModule({ desks, loc }: { desks: AtlasDesk[]; loc: Locale }) {
  const pairs: { a: AtlasDesk; b: AtlasDesk }[] = [];
  for (let i = 0; i < desks.length; i++) {
    for (let j = i + 1; j < desks.length; j++) pairs.push({ a: desks[i]!, b: desks[j]! });
  }
  const opposed = allOpposedPairs(desks);
  return (
    <section>
      <ModuleHead
        kicker={loc === "en" ? "Aligned / opposed" : "정렬·대립"}
        title={loc === "en" ? "Pairwise ledger" : "쌍별 장부"}
      />
      <p className="mt-2 max-w-2xl text-sm text-fg-muted">
        {loc === "en"
          ? "Three governance matches — system, pluralism, ballot — plus documented opposed treaty structures. NATO×CSTO is a seating fact: mutual-defence treaties with no dual membership. It is not a score of hostility."
          : "거버넌스 일치 셋 — 제도, 다원주의, 선거 — 그리고 문서화된 대립 조약 구조. NATO×CSTO는 좌석의 사실입니다. 상호방위 조약, 이중 가입 없음. 적대 점수가 아닙니다."}
      </p>
      {opposed.length ? (
        <ul className="mt-4 divide-y divide-border border-y border-border">
          {opposed.map(({ a, b, pairs: ps }) => (
            <li key={`${a.id}-${b.id}`} className="py-3">
              <p className="font-medium">
                {t(a.name, loc)} · {t(b.name, loc)}
              </p>
              {ps.map((k) => (
                <p key={k} className="mt-1 text-sm text-fg-muted">
                  <span className="font-mono text-[11px]">{k}</span>
                  {" — "}
                  {t(
                    {
                      native:
                        k === "nato×csto"
                          ? "상호방위 조약. 이중 가입은 없습니다."
                          : k === "eu×eaeu"
                            ? "배타적 경제통합체. 관세동맹을 둘 다 가질 수 없습니다."
                            : k === "fiveeyes×sco"
                              ? "정보 동맹과 유라시아 안보 기구. 이중 가입은 없습니다."
                              : k === "aukus×csto"
                                ? "AUKUS는 핵추진 잠수함·방위 협정, CSTO는 집단안보 조약. 가입이 겹치지 않습니다."
                                : "가입이 겹치지 않는 문서화된 구조입니다.",
                      en:
                        k === "nato×csto"
                          ? "Mutual-defence treaties. No dual membership."
                          : k === "eu×eaeu"
                            ? "Exclusive economic unions. A state cannot sit in both customs unions."
                            : k === "fiveeyes×sco"
                              ? "Intelligence alliance versus Eurasian security organisation. No dual membership."
                              : k === "aukus×csto"
                                ? "AUKUS is a nuclear-submarine defence pact; CSTO is collective security. Membership does not overlap."
                                : "Documented structures whose membership does not overlap.",
                    },
                    loc,
                  )}
                </p>
              ))}
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-4 text-sm text-fg-muted">
          {loc === "en"
            ? "No documented opposed treaty pair among these desks."
            : "이 책상들 사이에는 문서화된 대립 조약 쌍이 없습니다."}
        </p>
      )}
      <div className="mt-6 overflow-x-auto">
        <table className="w-full min-w-[40rem] text-left text-sm">
          <thead>
            <tr className="border-b border-border font-mono text-[11px] tracking-wide text-fg-subtle">
              <th className="py-2 pr-3 font-normal">{loc === "en" ? "Pair" : "쌍"}</th>
              <th className="py-2 pr-3 font-normal">{loc === "en" ? "Shared blocs" : "공유 블록"}</th>
              <th className="py-2 pr-3 font-normal">{loc === "en" ? "Opposed" : "대립"}</th>
              <th className="py-2 pr-3 font-normal">{loc === "en" ? "System" : "제도"}</th>
              <th className="py-2 pr-3 font-normal">{loc === "en" ? "Pluralism" : "경쟁"}</th>
              <th className="py-2 font-normal">{loc === "en" ? "Ballot" : "선거"}</th>
            </tr>
          </thead>
          <tbody>
            {pairs.map(({ a, b }) => {
              const cell = alignment(a, b);
              const g = governanceCard(a, b);
              return (
                <tr key={`${a.id}-${b.id}`} className="border-b border-border align-top">
                  <td className="py-3 pr-3">
                    <span className="font-mono text-[11px] text-fg-subtle">
                      {a.id.toUpperCase()} · {b.id.toUpperCase()}
                    </span>
                    <span className="mt-0.5 block text-xs text-fg-muted">
                      {g.matches}/{g.of} {loc === "en" ? "governance match" : "거버넌스 일치"}
                    </span>
                  </td>
                  <td className="py-3 pr-3 text-fg-muted">
                    {cell.shared.length ? cell.shared.map((x) => blocLabel(x, loc)).join(", ") : "—"}
                  </td>
                  <td className="py-3 pr-3">{cell.opposed.length ? cell.opposed.join(", ") : "—"}</td>
                  <td className={`py-3 pr-3 ${cell.systemMatch ? "text-kept" : "text-fg-muted"}`}>
                    {cell.systemMatch ? (loc === "en" ? "match" : "일치") : loc === "en" ? "differ" : "불일치"}
                  </td>
                  <td className={`py-3 pr-3 ${cell.pluralismMatch ? "text-kept" : "text-fg-muted"}`}>
                    {cell.pluralismMatch ? (loc === "en" ? "match" : "일치") : loc === "en" ? "differ" : "불일치"}
                  </td>
                  <td className={cell.electoralMatch ? "text-kept" : "text-fg-muted"}>
                    {cell.electoralMatch ? (loc === "en" ? "match" : "일치") : loc === "en" ? "differ" : "불일치"}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function CorpusModule({ desks, loc }: { desks: AtlasDesk[]; loc: Locale }) {
  return (
    <section>
      <ModuleHead
        kicker={loc === "en" ? "Scoring corpus" : "채점 코퍼스"}
        title={loc === "en" ? "What is loaded" : "무엇이 실려 있는가"}
      />
      <p className="mt-2 max-w-2xl text-sm text-fg-muted">
        {loc === "en"
          ? "Full kits score members against their own sourced pledges. Identity kits carry a party registry. Atlas desks carry structure only. Empty cells are empty — not estimated."
          : "채점 키트는 의원을 본인 공약과 대조합니다. 제도 키트는 정당 등록부를 올립니다. 지도 책상은 제도만. 빈칸은 빈칸입니다. 추정하지 않습니다."}
      </p>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full min-w-[36rem] text-left text-sm">
          <thead>
            <tr className="border-b border-border font-mono text-[11px] tracking-wide text-fg-subtle">
              <th className="py-2 pr-3 font-normal">{loc === "en" ? "Desk" : "책상"}</th>
              <th className="py-2 pr-3 font-normal">{loc === "en" ? "Kit" : "키트"}</th>
              <th className="py-2 pr-3 font-normal">{loc === "en" ? "Members" : "의원"}</th>
              <th className="py-2 pr-3 font-normal">{loc === "en" ? "Votes" : "표결"}</th>
              <th className="py-2 pr-3 font-normal">{loc === "en" ? "Issues" : "쟁점"}</th>
              <th className="py-2 font-normal">{loc === "en" ? "Parties" : "정당"}</th>
            </tr>
          </thead>
          <tbody>
            {desks.map((d) => {
              const kit = kitFor(d.id);
              const sum = kit ? corpusSummary(kit) : null;
              return (
                <tr key={d.id} className="border-b border-border">
                  <td className="py-3 pr-3">
                    <Link to="/desk/$id" params={{ id: d.id }} className="hover:underline">
                      {t(d.name, loc)}
                    </Link>
                  </td>
                  <td className="py-3 pr-3">{t(KIT_COPY[d.kit], loc)}</td>
                  <td className="py-3 pr-3 font-mono tabular-nums">{sum?.members ?? 0}</td>
                  <td className="py-3 pr-3 font-mono tabular-nums">{sum?.votes ?? 0}</td>
                  <td className="py-3 pr-3 font-mono tabular-nums">{sum?.issues ?? 0}</td>
                  <td className="py-3 font-mono tabular-nums">{sum?.parties ?? 0}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function IssuesModule({ desks, loc }: { desks: AtlasDesk[]; loc: Locale }) {
  const kits = desks.map((d) => ({ d, kit: kitFor(d.id) }));
  const catalogs = kits.map(({ d, kit }) => ({
    id: d.id,
    issues: kit?.issues ?? [],
  }));
  const loaded = catalogs.filter((c) => c.issues.length);
  const idSets = loaded.map((c) => new Set(c.issues.map((i) => i.id)));
  const sharedIds = idSets.length >= 2 ? [...idSets[0]!].filter((id) => idSets.every((s) => s.has(id))) : [];
  return (
    <section>
      <ModuleHead kicker={loc === "en" ? "Issues" : "쟁점"} title={loc === "en" ? "What each kit scores" : "각 키트가 채점하는 것"} />
      <p className="mt-2 max-w-2xl text-sm text-fg-muted">
        {loc === "en"
          ? "Issue catalogues are local. A shared id (tax, housing, climate) is a comparable tag, not a merged pledge. Empty kits have no catalogue."
          : "쟁점 목록은 나라의 것입니다. 같은 아이디(조세, 주택, 기후)는 비교 가능한 태그이지, 합친 공약이 아닙니다. 빈 키트에는 목록이 없습니다."}
      </p>
      {loaded.length < 2 ? (
        <p className="mt-4 text-sm text-fg-muted">
          {loc === "en"
            ? "Need two full kits to intersect issue catalogues. Atlas desks do not invent issues."
            : "쟁점 교집합에는 채점 키트가 둘 필요합니다. 지도 책상은 쟁점을 지어내지 않습니다."}
        </p>
      ) : (
        <p className="mt-4 text-sm">
          <span className="font-mono text-[11px] tracking-wide text-fg-subtle">
            {loc === "en" ? "Shared ids" : "공유 아이디"}{" "}
          </span>
          {sharedIds.length ? sharedIds.join(" · ") : loc === "en" ? "none" : "없음"}
        </p>
      )}
      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        {kits.map(({ d, kit }) => (
          <div key={d.id}>
            <p className="font-mono text-[11px] tracking-wide text-fg-subtle">{d.id.toUpperCase()}</p>
            <p className="font-medium">{t(d.name, loc)}</p>
            {kit && kit.issues.length ? (
              <ul className="mt-2 divide-y divide-border border-y border-border">
                {kit.issues.map((issue) => (
                  <li key={issue.id} className="flex items-baseline justify-between gap-2 py-2 text-sm">
                    <span>{t(issue.name, loc)}</span>
                    <span className="font-mono text-[11px] text-fg-subtle">{issue.id}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-2 text-sm text-fg-muted">{loc === "en" ? "No catalogue." : "목록 없음."}</p>
            )}
            {kit && kit.parties.length && !kit.issues.length ? (
              <ul className="mt-2 flex flex-wrap gap-1">
                {kit.parties.map((p) => (
                  <li key={p.id}>
                    <PartyBadge token={p.token} label={t(p.abbr, loc)} />
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        ))}
      </div>
    </section>
  );
}

function CompareTable({
  desks,
  loc,
  rows,
}: {
  desks: AtlasDesk[];
  loc: Locale;
  rows: { key: string; label: string; value: (d: AtlasDesk) => string }[];
}) {
  return (
    <div className="mt-6 overflow-x-auto">
      <table className="w-full min-w-[32rem] text-left text-sm">
        <thead>
          <tr className="border-b border-border font-mono text-[11px] tracking-wide text-fg-subtle">
            <th className="py-2 pr-3 font-normal" />
            {desks.map((d) => (
              <th key={d.id} className="py-2 pr-3 font-normal">
                <Link to="/desk/$id" params={{ id: d.id }} className="hover:underline">
                  {d.id.toUpperCase()}
                </Link>
                <span className="mt-0.5 block font-sans text-xs font-normal normal-case tracking-normal text-fg">
                  {t(d.name, loc)}
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => {
            const values = desks.map((d) => row.value(d));
            const allSame = values.every((v) => v === values[0]);
            return (
              <tr key={row.key} className="border-b border-border align-top">
                <th className="py-3 pr-3 text-left font-normal text-fg-muted">{row.label}</th>
                {values.map((v, i) => (
                  <td key={desks[i]!.id} className={`py-3 pr-3 ${allSame ? "text-kept" : ""}`}>
                    {v}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function ModuleHead({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div className="border-b border-border pb-2">
      <p className="font-mono text-[11px] tracking-wide text-fg-subtle">{kicker}</p>
      <h2 className="mt-1 font-display text-2xl font-semibold">{title}</h2>
    </div>
  );
}
