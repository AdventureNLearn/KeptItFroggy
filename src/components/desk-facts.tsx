import { Link } from "@tanstack/react-router";
import type { AtlasDesk, Locale } from "@/kept/types";
import { blocLabel } from "@/kept/atlas";
import { t } from "@/kept/format";
import { MAX_PINS, usePins } from "@/kept/pins";
import { CHAMBER_COPY, ELECTORAL_COPY, KIT_COPY, PLURAL_COPY, SYSTEM_COPY } from "@/kept/ui";

export function DeskFacts({ desk, loc }: { desk: AtlasDesk; loc: Locale }) {
  const pins = usePins((s) => s.ids);
  const toggle = usePins((s) => s.toggle);
  const pinned = pins.includes(desk.id);
  const pinFull = !pinned && pins.length >= MAX_PINS;
  return (
    <section className="border-y border-border py-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <dl className="grid flex-1 grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4">
          <Fact label={loc === "en" ? "System" : "제도"} value={t(SYSTEM_COPY[desk.system], loc)} />
          <Fact
            label={loc === "en" ? "Chamber" : "원"}
            value={`${t(CHAMBER_COPY[desk.chambers], loc)}${desk.seats ? ` · ${desk.seats}` : ""}`}
          />
          <Fact label={loc === "en" ? "Ballot" : "선거"} value={t(ELECTORAL_COPY[desk.electoral], loc)} />
          <Fact label={loc === "en" ? "Pluralism" : "다원주의"} value={t(PLURAL_COPY[desk.pluralism], loc)} />
        </dl>
        <button
          type="button"
          aria-pressed={pinned}
          disabled={pinFull}
          onClick={() => toggle(desk.id)}
          className={`h-11 shrink-0 rounded-md border px-4 text-sm ${pinned ? "border-bg-ink bg-bg-ink text-fg-invert" : "border-border text-fg-muted hover:text-fg"} disabled:opacity-40`}
        >
          {pinned
            ? loc === "en"
              ? "Pinned"
              : "고정됨"
            : loc === "en"
              ? "Pin to compare"
              : "비교에 고정"}
        </button>
      </div>
      <p className="mt-4 font-mono text-[11px] tracking-wide text-fg-subtle">
        {t(KIT_COPY[desk.kit], loc)}
        {desk.unMember ? "" : loc === "en" ? " · not a UN member" : " · UN 회원 아님"}
      </p>
      {desk.blocs.length ? (
        <ul className="mt-3 flex flex-wrap gap-1.5">
          {desk.blocs.map((b) => (
            <li key={b}>
              <Link
                to="/compare"
                search={{ ids: desk.id, m: "blocs,alignment", blocs: b }}
                className="inline-flex h-8 items-center rounded-sm border border-border px-2 font-mono text-[11px] tracking-wide text-fg-muted hover:border-border-strong hover:text-fg"
              >
                {blocLabel(b, loc)}
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="font-mono text-[11px] tracking-wide text-fg-subtle">{label}</dt>
      <dd className="mt-0.5 text-sm text-fg">{value}</dd>
    </div>
  );
}