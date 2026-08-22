import { createFileRoute, Link } from "@tanstack/react-router";
import { AskGrok } from "@/components/ask-grok";
import { DeskFacts } from "@/components/desk-facts";
import { MemberRow } from "@/components/member-row";
import { PartyBadge } from "@/components/party-badge";
import { VoteRow } from "@/components/vote-row";
import { t } from "@/kept/format";
import { useLocale } from "@/kept/locale";
import { gapMembers, sittingMembers, whipMembers } from "@/kept/score";
import { CHECKLIST } from "@/kept/ui";
import { useDesk } from "@/kept/desk-context";

export const Route = createFileRoute("/desk/$id/")({ component: DeskHome });

function DeskHome() {
  const { desk, kit } = useDesk();
  const { loc } = useLocale();
  const loaded = kit.members.length > 0 && kit.votes.length > 0;
  const sitting = sittingMembers(kit);
  const hasRoster = kit.members.length > 0;
  const gaps = loaded ? gapMembers(kit) : [];
  const whips = loaded ? whipMembers(kit) : [];
  const recent = kit.votes.slice(0, 6);
  const preview = sitting.slice(0, 8);

  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <p className="font-mono text-[11px] tracking-wide text-fg-subtle">
        {desk.id.toUpperCase()} · {desk.iso3}
        {desk.unMember ? "" : loc === "en" ? " · observer" : " · 옵저버"}
      </p>
      <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
        {t(desk.name, loc)}
      </h1>
      <p className="mt-1 text-fg-muted">
        {t(kit.legislature, loc)}
        {kit.sessionOrdinal ? ` · ${t(kit.session, loc)}` : kit.session.en !== "Kit not loaded" ? ` · ${t(kit.session, loc)}` : ""}
      </p>
      <p className="mt-4 max-w-2xl text-base text-fg-muted">{t(kit.dek, loc)}</p>

      <DeskFacts desk={desk} loc={loc} />

      {hasRoster && !loaded ? (
        <>
          <dl className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <Stat label={loc === "en" ? "Sitting" : "재임"} value={sitting.length} />
            <Stat label={loc === "en" ? "Votes" : "표결"} value={kit.votes.length} />
            <Stat label={loc === "en" ? "Issues" : "쟁점"} value={kit.issues.length} />
            <Stat label={loc === "en" ? "Parties" : "정당"} value={kit.parties.length} />
          </dl>
          <section className="mt-12">
            <SectionHead
              kicker={loc === "en" ? "Roster" : "명부"}
              title={loc === "en" ? "Sitting members" : "재임 의원"}
              to="/desk/$id/members"
              params={{ id: desk.id }}
              more={loc === "en" ? "All members" : "전원"}
            />
            <p className="mt-3 max-w-2xl text-sm text-fg-muted">
              {loc === "en"
                ? `${sitting.length} sitting names from the primary source. Votes and personal pledges are a later gate. We do not invent them.`
                : `재임 ${sitting.length}명. 1차 출처 이름입니다. 표결과 개인 공약은 다음 게이트입니다. 지어내지 않습니다.`}
            </p>
            <div className="mt-2">
              {preview.map((m) => (
                <MemberRow key={m.slug} kit={kit} member={m} loc={loc} />
              ))}
            </div>
          </section>
        </>
      ) : loaded ? (
        <>
          <dl className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <Stat label={loc === "en" ? "Sitting" : "재임"} value={sitting.length} />
            <Stat label={loc === "en" ? "Votes" : "표결"} value={kit.votes.length} />
            <Stat label={loc === "en" ? "Issues" : "쟁점"} value={kit.issues.length} />
            <Stat label={loc === "en" ? "Parties" : "정당"} value={kit.parties.length} />
          </dl>

          <section className="mt-12">
            <SectionHead
              kicker={loc === "en" ? "The gap" : "갭"}
              title={loc === "en" ? "Lowest keep rates" : "지킴률이 낮은 의원"}
              to="/desk/$id/members"
              params={{ id: desk.id }}
              more={loc === "en" ? "All members" : "전원"}
            />
            {gaps.length ? (
              <div className="mt-2">
                {gaps.map((m) => (
                  <MemberRow key={m.slug} kit={kit} member={m} loc={loc} />
                ))}
              </div>
            ) : (
              <p className="mt-3 max-w-2xl text-sm text-fg-muted">
                {loc === "en"
                  ? "No keep rate yet. Unscored is not a clean record — it means no personal https pledge mapped to enough floor votes. Gap 0 is not 100% kept."
                  : "지킴률이 아직 없습니다. 미채점은 깨끗한 기록이 아닙니다. 개인 https 공약이 충분한 본회의 표결에 붙지 않았다는 뜻입니다. 갭 0은 100% 지킴이 아닙니다."}
              </p>
            )}
          </section>

          <section className="mt-12">
            <SectionHead
              kicker={loc === "en" ? "The whip" : "당론"}
              title={loc === "en" ? "Highest party-line" : "당론 일치가 높은 의원"}
              to="/desk/$id/members"
              params={{ id: desk.id }}
              more={loc === "en" ? "Roster" : "명부"}
            />
            {whips.length ? (
              <div className="mt-2">
                {whips.map((m) => (
                  <MemberRow key={m.slug} kit={kit} member={m} loc={loc} />
                ))}
              </div>
            ) : (
              <p className="mt-3 max-w-2xl text-sm text-fg-muted">
                {loc === "en"
                  ? "Party-line is a labeled block, not the score. It prints at the same threshold as the keep rate."
                  : "당론 일치는 표시 블록이지 점수가 아닙니다. 지킴률과 같은 기준에서 찍습니다."}
              </p>
            )}
          </section>

          <section className="mt-12">
            <SectionHead
              kicker={loc === "en" ? "The floor" : "본회의"}
              title={loc === "en" ? "Recent votes" : "최근 표결"}
              to="/desk/$id/votes"
              params={{ id: desk.id }}
              more={loc === "en" ? "All votes" : "표결 전체"}
            />
            <div className="mt-2">
              {recent.map((v) => (
                <VoteRow key={v.id} kit={kit} vote={v} loc={loc} />
              ))}
            </div>
            {kit.votes.some((v) => v.reconstructed) ? (
              <p className="mt-4 text-sm text-fg-muted">{t(kit.voteDisclaimer, loc)}</p>
            ) : null}
          </section>
        </>
      ) : (
        <EmptyDesk loc={loc} kitId={desk.id} />
      )}

      {kit.parties.length ? (
        <section className="mt-12">
          <p className="font-mono text-[11px] tracking-wide text-fg-subtle">
            {loc === "en" ? "Party registry" : "정당 등록부"}
          </p>
          <h2 className="mt-1 font-display text-2xl font-semibold">
            {loc === "en" ? "Who sits in the chamber" : "원내 정당"}
          </h2>
          <ul className="mt-4 divide-y divide-border border-y border-border">
            {kit.parties.map((p) => (
              <li key={p.id} className="flex flex-wrap items-baseline justify-between gap-2 py-3">
                <span className="flex items-center gap-2">
                  <PartyBadge token={p.token} label={t(p.abbr, loc)} />
                  <span>{t(p.name, loc)}</span>
                </span>
                {p.aliases.length ? (
                  <span className="font-mono text-[11px] text-fg-subtle">{p.aliases.join(" · ")}</span>
                ) : null}
              </li>
            ))}
          </ul>
          {!loaded ? (
            <p className="mt-3 text-sm text-fg-muted">
              {loc === "en"
                ? "Names from the public registry. No invented quotes, no invented members."
                : "공개 등록부의 이름입니다. 공약을 지어내지 않고, 의원을 지어내지 않습니다."}
            </p>
          ) : null}
        </section>
      ) : null}

      <section className="mt-12">
        <AskGrok id={desk.id} />
      </section>
    </main>
  );
}

function EmptyDesk({ loc, kitId }: { loc: "native" | "en"; kitId: string }) {
  return (
    <section className="mt-10">
      <p className="font-mono text-[11px] tracking-wide text-fg-subtle">
        {loc === "en" ? "Country-N checklist" : "나라 키트 체크리스트"}
      </p>
      <h2 className="mt-1 font-display text-2xl font-semibold">
        {loc === "en" ? "This desk is open. The kit is not." : "책상은 열렸습니다. 키트는 아직입니다."}
      </h2>
      <p className="mt-2 max-w-2xl text-sm text-fg-muted">
        {loc === "en"
          ? "Scoring starts only after the kit is filled. We do not invent a roster, a vote, or a sentence. Compare structure and blocs now; pin this desk against up to three others."
          : "채점은 키트를 채운 뒤에만 합니다. 명부·표결·문장을 지어내지 않습니다. 제도와 블록은 지금 비교할 수 있습니다. 책상 넷까지 고정하세요."}
      </p>
      <ol className="mt-6 divide-y divide-border border-y border-border">
        {CHECKLIST.map((row, i) => (
          <li key={i} className="flex gap-4 py-3 text-sm">
            <span className="font-mono text-fg-subtle tabular-nums">{String(i + 1).padStart(2, "0")}</span>
            <span>{loc === "en" ? row.en : row.native}</span>
          </li>
        ))}
      </ol>
      <p className="mt-6 text-sm">
        <Link to="/compare" search={{ ids: kitId, m: "", blocs: "" }} className="underline underline-offset-4">
          {loc === "en" ? "Compare this desk" : "이 책상 비교"}
        </Link>
        <span className="text-fg-subtle"> · </span>
        <Link to="/method" className="underline underline-offset-4">
          {loc === "en" ? "How a kit is filled" : "키트를 채우는 방법"}
        </Link>
      </p>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="border-y border-border py-3">
      <dt className="font-mono text-[11px] tracking-wide text-fg-subtle">{label}</dt>
      <dd className="font-display text-2xl tabular-nums">{value}</dd>
    </div>
  );
}

function SectionHead({
  kicker,
  title,
  to,
  params,
  more,
}: {
  kicker: string;
  title: string;
  to: "/desk/$id/members" | "/desk/$id/votes";
  params: { id: string };
  more: string;
}) {
  return (
    <div className="flex items-end justify-between gap-4 border-b border-border pb-2">
      <div>
        <p className="font-mono text-[11px] tracking-wide text-fg-subtle">{kicker}</p>
        <h2 className="mt-1 font-display text-2xl font-semibold">{title}</h2>
      </div>
      <Link to={to} params={params} className="text-sm underline underline-offset-4">
        {more}
      </Link>
    </div>
  );
}