import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Masthead } from "@/components/masthead";
import { ATLAS, REGIONS, searchDesks } from "@/kept/atlas";
import { Footer } from "@/components/footer";
import { t } from "@/kept/format";
import { useLocale } from "@/kept/locale";
import { usePins, MAX_PINS } from "@/kept/pins";
import { CHAMBER_COPY, KIT_COPY, PLURAL_COPY, SYSTEM_COPY } from "@/kept/ui";
import type { AtlasDesk, KitStatus } from "@/kept/types";
import { isRosterOnly } from "@/kept/roster-ids";

export const Route = createFileRoute("/")({ component: AtlasCover });

function AtlasCover() {
  const { loc } = useLocale();
  const [q, setQ] = useState("");
  const [kitFilter, setKitFilter] = useState<"all" | KitStatus>("all");
  const pins = usePins((s) => s.ids);
  const toggle = usePins((s) => s.toggle);
  const desks = useMemo(() => {
    let list = q.trim() ? searchDesks(q) : ATLAS;
    if (kitFilter !== "all") list = list.filter((d) => d.kit === kitFilter);
    return list;
  }, [q, kitFilter]);

  const full = ATLAS.filter((d) => d.kit === "full" && !isRosterOnly(d.id)).length;
  const roster = ATLAS.filter((d) => isRosterOnly(d.id)).length;

  return (
    <>
      <Masthead />
      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <p className="font-display text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
          {loc === "en" ? "Every legislature on earth." : "지구상의 모든 입법부."}
        </p>
        <p className="mt-3 max-w-2xl text-base text-fg-muted">
          {loc === "en"
            ? "Open a desk. Score a member against their own sourced pledges — never the national ticket. Each desk is one country. Pin up to eight and open Streams for shared-association metrics across contractors, lobby clients, and PAC names. Full scoring corpora load only where the kit is filled."
            : "책상을 엽니다. 의원을 정당 지도부가 아니라 본인 공약과 대조합니다. 책상은 나라 하나입니다. 여덟까지 고정해 공유 흐름에서 계약·로비·PAC 공생 지표를 봅니다. 채점은 키트를 채운 나라만 합니다."}
        </p>
        <dl className="mt-8 grid grid-cols-2 gap-3 border-y border-border py-5 sm:max-w-2xl sm:grid-cols-4">
          <Stat label={loc === "en" ? "Desks" : "책상"} value={ATLAS.length} />
          <Stat label={loc === "en" ? "UN members" : "UN 회원"} value={ATLAS.filter((d) => d.unMember).length} />
          <Stat label={loc === "en" ? "Scoring kits" : "채점 키트"} value={full} />
          <Stat label={loc === "en" ? "Roster desks" : "명부 책상"} value={roster} />
        </dl>

        <section className="mt-10">
          <p className="font-mono text-[11px] tracking-wide text-fg-subtle">
            {loc === "en" ? "Scoring desks" : "채점 책상"}
          </p>
          <h2 className="mt-1 font-display text-2xl font-semibold">
            {loc === "en" ? "Scoring desks, A–Z" : "채점 책상, 가나다"}
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-fg-muted">
            {loc === "en"
              ? "Korea is the canonical scored roster. 28 desks now carry sitting names from primary sources. 19 scoring kits (13 named + 6 sample). Ten roster desks list names only — no invented votes. Pin eight and open Streams."
              : "한국이 기준 채점 명부입니다. 28개 책상에 1차 출처 재임 이름이 있습니다. 채점 키트 19(명명 13 + 표본 6). 열 명부 책상은 이름만 — 표결을 지어내지 않습니다. 여덟을 고정하고 공유 흐름을 여세요."}
          </p>
          <ul className="mt-4 divide-y divide-border border-y border-border">
            {ATLAS.filter((d) => d.kit === "full").map((d) => {
              const pinned = pins.includes(d.id);
              const pinFull = !pinned && pins.length >= MAX_PINS;
              return (
                <li key={d.id} className="flex flex-wrap items-baseline justify-between gap-3 py-3">
                  <Link to="/desk/$id" params={{ id: d.id }} className="hover:underline">
                    <span className="font-medium">{t(d.name, loc)}</span>
                    <span className="ml-2 text-sm text-fg-muted">{t(d.legislature, loc)}</span>
                  </Link>
                  <span className="flex items-center gap-3">
                    <button
                      type="button"
                      disabled={pinFull}
                      onClick={() => toggle(d.id)}
                      className={`h-11 rounded-md border px-3 text-sm ${pinned ? "border-bg-ink bg-bg-ink text-fg-invert" : "border-border text-fg-muted"}`}
                    >
                      {d.id.toUpperCase()}
                    </button>
                    <Link to="/compare" search={{ ids: d.id, m: "", blocs: "" }} className="text-sm underline underline-offset-4">
                      {loc === "en" ? "Compare" : "비교"}
                    </Link>
                  </span>
                </li>
              );
            })}
          </ul>
          <p className="mt-3 text-sm">
            <Link to="/compare" search={{ ids: "ar,au,br,ca", m: "structure,pluralism,blocs,alignment,corpus,issues", blocs: "" }} className="underline underline-offset-4">
              {loc === "en" ? "Compare the first four, A–Z" : "가나다 앞 넷 비교"}
            </Link>
            <span className="text-fg-subtle"> · </span>
            <Link to="/map" className="underline underline-offset-4">
              {loc === "en" ? "Open the map" : "지도 열기"}
            </Link>
            <span className="text-fg-subtle"> · </span>
            <Link to="/coverage" className="underline underline-offset-4">
              {loc === "en" ? "Coverage" : "커버리지"}
            </Link>
          </p>
        </section>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={loc === "en" ? "Country, legislature, bloc, ISO" : "나라, 입법부, 블록, ISO"}
            className="h-11 flex-1 rounded-md border border-border bg-bg-elevated px-3 text-sm text-fg outline-none placeholder:text-fg-subtle focus:border-border-strong"
          />
          <div className="flex gap-1">
            {(["all", "full", "identity", "atlas"] as const).map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => setKitFilter(k)}
                className={`h-11 rounded-md px-3 text-sm ${kitFilter === k ? "bg-bg-ink text-fg-invert" : "border border-border text-fg-muted hover:text-fg"}`}
              >
                {k === "all" ? (loc === "en" ? "All" : "전체") : loc === "en" ? KIT_COPY[k].en : KIT_COPY[k].native}
              </button>
            ))}
          </div>
        </div>
        <p className="mt-2 text-xs text-fg-subtle">
          {loc === "en"
            ? `${desks.length} shown. Pin ${MAX_PINS} for Streams.`
            : `${desks.length}곳. 공유 흐름은 ${MAX_PINS}곳까지.`}
        </p>

        {q.trim() ? (
          <section className="mt-8">
            <DeskTable desks={desks} loc={loc} pins={pins} toggle={toggle} />
          </section>
        ) : (
          REGIONS.map((r) => {
            const list = desks.filter((d) => d.region === r.id);
            if (!list.length) return null;
            return (
              <section key={r.id} className="mt-12">
                <div className="flex items-end justify-between gap-4 border-b border-border pb-2">
                  <div>
                    <p className="font-mono text-[11px] tracking-wide text-fg-subtle">{r.id}</p>
                    <h2 className="mt-1 font-display text-2xl font-semibold">{loc === "en" ? r.en : r.native}</h2>
                  </div>
                  <p className="font-mono text-sm tabular-nums text-fg-muted">{list.length}</p>
                </div>
                <DeskTable desks={list} loc={loc} pins={pins} toggle={toggle} />
              </section>
            );
          })
        )}
      </main>
      <Footer loc={loc} />
    </>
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

function DeskTable({
  desks,
  loc,
  pins,
  toggle,
}: {
  desks: AtlasDesk[];
  loc: "native" | "en";
  pins: string[];
  toggle: (id: string) => void;
}) {
  return (
    <ul className="mt-2">
      {desks.map((d) => {
        const pinned = pins.includes(d.id);
        const pinFull = !pinned && pins.length >= MAX_PINS;
        return (
          <li key={d.id} className="border-b border-border">
            <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-baseline gap-3 py-3 sm:grid-cols-[auto_minmax(0,1.6fr)_auto_auto]">
              <button
                type="button"
                aria-pressed={pinned}
                disabled={pinFull}
                onClick={() => toggle(d.id)}
                className={`h-11 w-11 shrink-0 rounded-md border text-xs font-mono ${pinned ? "border-bg-ink bg-bg-ink text-fg-invert" : "border-border text-fg-muted hover:text-fg"} disabled:opacity-40`}
                title={loc === "en" ? "Pin for Streams" : "공유 흐름에 고정"}
              >
                {d.id.toUpperCase()}
              </button>
              <Link to="/desk/$id" params={{ id: d.id }} className="min-w-0 hover:underline">
                <span className="block font-medium text-fg">
                  {t(d.name, loc)}{" "}
                  <span className="font-normal text-fg-muted">{loc === "en" ? d.name.native : d.name.en}</span>
                </span>
                <span className="mt-0.5 block text-sm text-fg-muted">{t(d.legislature, loc)}</span>
              </Link>
              <span className="hidden font-mono text-[10px] tracking-wide text-fg-subtle sm:block">
                {t(SYSTEM_COPY[d.system], loc)} · {t(CHAMBER_COPY[d.chambers], loc)}
                {d.seats ? ` · ${d.seats}` : ""} · {t(PLURAL_COPY[d.pluralism], loc)}
              </span>
              <span className={`font-mono text-[10px] tracking-wide ${d.kit === "full" ? "text-kept" : "text-fg-subtle"}`}>
                {t(KIT_COPY[d.kit], loc)}
              </span>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
