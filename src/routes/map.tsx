import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Footer } from "@/components/footer";
import { Masthead } from "@/components/masthead";
import { ATLAS, REGIONS, searchDesks } from "@/kept/atlas";
import { t } from "@/kept/format";
import { useLocale } from "@/kept/locale";
import { MAX_PINS, usePins } from "@/kept/pins";
import { KIT_COPY } from "@/kept/ui";
import type { AtlasDesk, KitStatus, Locale } from "@/kept/types";

export const Route = createFileRoute("/map")({ component: MapPage });

function MapPage() {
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
  const full = ATLAS.filter((d) => d.kit === "full").length;
  const identity = ATLAS.filter((d) => d.kit === "identity").length;
  const atlas = ATLAS.length - full - identity;

  return (
    <>
      <Masthead />
      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <p className="font-mono text-[11px] tracking-wide text-fg-subtle">
          {loc === "en" ? "Region + kit flag" : "지역 · 키트 표시"}
        </p>
        <h1 className="mt-1 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          {loc === "en" ? "Map" : "지도"}
        </h1>
        <p className="mt-3 max-w-2xl text-base text-fg-muted">
          {loc === "en"
            ? "Every desk, by region. Color is kit status — not a municipality pin, not a hostility index. Full kits score. Identity kits list the public party registry. Atlas desks stay empty on purpose."
            : "모든 책상을 지역별로. 색은 키트 상태입니다. 시·군 핀이 아니고, 적대 지수도 아닙니다. 채점 키트만 채점합니다. 제도 키트는 공개 정당 등록부. 지도 책상은 비워 둔 것이 맞습니다."}
        </p>

        <dl className="mt-8 grid grid-cols-2 gap-3 border-y border-border py-5 sm:grid-cols-4">
          <Stat label={loc === "en" ? "Desks" : "책상"} value={ATLAS.length} />
          <Stat label={loc === "en" ? "Full" : "채점"} value={full} />
          <Stat label={loc === "en" ? "Identity" : "제도"} value={identity} />
          <Stat label={loc === "en" ? "Atlas" : "지도"} value={atlas} />
        </dl>

        <div className="mt-6 flex flex-wrap gap-3 text-sm">
          <Legend swatch="bg-bg-ink" label={loc === "en" ? KIT_COPY.full.en : KIT_COPY.full.native} />
          <Legend swatch="bg-border-strong" label={loc === "en" ? KIT_COPY.identity.en : KIT_COPY.identity.native} />
          <Legend swatch="border border-border bg-bg-elevated" label={loc === "en" ? KIT_COPY.atlas.en : KIT_COPY.atlas.native} />
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={loc === "en" ? "Country, legislature, bloc, ISO" : "나라, 입법부, 블록, ISO"}
            className="h-11 flex-1 rounded-md border border-border bg-bg-elevated px-3 text-sm text-fg outline-none placeholder:text-fg-subtle focus:border-border-strong"
          />
          <div className="flex flex-wrap gap-1">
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

        {REGIONS.map((r) => {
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
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {list.map((d) => (
                  <Chip key={d.id} desk={d} loc={loc} pinned={pins.includes(d.id)} pinFull={!pins.includes(d.id) && pins.length >= MAX_PINS} onPin={() => toggle(d.id)} />
                ))}
              </ul>
            </section>
          );
        })}
      </main>
      <Footer loc={loc} />
    </>
  );
}

function Chip({
  desk,
  loc,
  pinned,
  pinFull,
  onPin,
}: {
  desk: AtlasDesk;
  loc: Locale;
  pinned: boolean;
  pinFull: boolean;
  onPin: () => void;
}) {
  const kitClass =
    desk.kit === "full"
      ? "bg-bg-ink text-fg-invert border-bg-ink"
      : desk.kit === "identity"
        ? "border-border-strong bg-bg-elevated text-fg"
        : "border-border bg-bg text-fg-muted";
  return (
    <li className={`inline-flex overflow-hidden rounded-md border ${kitClass}`}>
      <Link
        to="/desk/$id"
        params={{ id: desk.id }}
        className="inline-flex h-11 min-w-11 items-center px-2.5 font-mono text-sm uppercase"
        title={t(desk.name, loc)}
      >
        {desk.id}
      </Link>
      <button
        type="button"
        disabled={pinFull && !pinned}
        onClick={onPin}
        aria-label={pinned ? (loc === "en" ? `Unpin ${desk.id}` : `${desk.id} 해제`) : loc === "en" ? `Pin ${desk.id}` : `${desk.id} 고정`}
        className={`h-11 min-w-11 border-l px-2 font-mono text-[10px] tracking-wide ${
          desk.kit === "full" ? "border-fg-invert/20" : "border-border"
        } ${pinned ? "underline" : "opacity-70 hover:opacity-100"}`}
      >
        {pinned ? (loc === "en" ? "pin" : "고정") : loc === "en" ? "+" : "+"}
      </button>
    </li>
  );
}

function Legend({ swatch, label }: { swatch: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-2">
      <span className={`size-3 rounded-sm ${swatch}`} />
      {label}
    </span>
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
