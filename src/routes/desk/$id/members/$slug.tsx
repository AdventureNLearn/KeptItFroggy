import { createFileRoute, Link } from "@tanstack/react-router";
import { DeskNotFound } from "@/components/not-found";
import { PartyBadge } from "@/components/party-badge";
import { awardAmount } from "@/kept/awards";
import { t, memberName, memberOtherName, markLabel, choiceLabel, moneyUnit } from "@/kept/format";
import { regulatoryTies, tiesForMember } from "@/kept/influence";
import { useLocale } from "@/kept/locale";
import { detectFlips, displayRate, findMember, latestPledge, memberPledges, pledgeHasHttps, scoredVotes, ticketPledges } from "@/kept/score";
import { useDesk } from "@/kept/desk-context";

export const Route = createFileRoute("/desk/$id/members/$slug")({ component: Dossier });

function Dossier() {
  const { kit } = useDesk();
  const { slug } = Route.useParams();
  const { loc } = useLocale();
  const m = findMember(kit, slug);
  if (!m) return <DeskNotFound id={slug} />;
  const s = displayRate(kit, m);
  const rows = scoredVotes(kit, m);
  const flips = detectFlips(m);
  const pledges = memberPledges(kit, m);
  const ticket = ticketPledges(kit, m);
  const myTies = tiesForMember(regulatoryTies(kit), m.slug);

  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <p className="font-mono text-[11px] tracking-wide text-fg-subtle">
        {m.former ? (loc === "en" ? "Former" : "전직") : loc === "en" ? "Sitting" : "재임"} · {m.termLabel}
        {m.firstYear ? ` · ${m.firstYear}–` : ""}
      </p>
      <h1 className="mt-1 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
        {memberName(m, loc)}
      </h1>
      <p className="mt-1 text-fg-muted">{memberOtherName(m, loc)}</p>
      <div className="mt-3 flex flex-wrap items-center gap-2 text-sm text-fg-muted">
        <PartyBadge token={m.partyToken} label={m.partyAbbr} />
        <span>{loc === "en" ? (m.districtEn ?? m.districtNative) : m.districtNative}</span>
      </div>
      {m.note ? <p className="mt-4 max-w-2xl text-sm text-fg-muted">{t(m.note, loc)}</p> : null}

      <dl className="mt-8 grid grid-cols-2 gap-3 border-y border-border py-5 sm:grid-cols-5">
        <Stat label={loc === "en" ? "Keep" : "지킴"} value={s.rate == null ? (loc === "en" ? "unscored" : "미채점") : `${s.rate}%`} warn={s.rate != null && s.rate < 60} />
        <Stat label={loc === "en" ? "Aye" : "찬성"} value={String(s.yes)} />
        <Stat label={loc === "en" ? "No" : "반대"} value={String(s.no)} />
        <Stat label={loc === "en" ? "Absent" : "불참"} value={String(s.absent)} />
        <Stat label={loc === "en" ? "Party line" : "당론"} value={s.partyLine == null ? "—" : `${s.partyLine}%`} />
      </dl>
      <p className="mt-3 text-xs text-fg-subtle">
        {loc === "en"
          ? `Keep rate = kept ÷ (kept + broke) at ${s.threshold} sourced votes. Missed votes are recorded and do not move it. A pledge without an http(s) URL is shown, not scored. The party ticket is below — it is not the test. Secret ballots are scored only when the member published a position.`
          : `지킴률 = 지킴 ÷ (지킴 + 깨뜨림), 출처 있는 표결 ${s.threshold}건부터. 불참은 기록하고 비율을 움직이지 않습니다. http(s) 없는 공약은 올리고 채점하지 않습니다. 정당 강령은 아래 — 시험이 아닙니다. 비밀투표는 공개 입장이 있는 의원만 채점합니다.`}
      </p>

      {m.tickets?.length ? (
        <section className="mt-12">
          <h2 className="font-display text-2xl font-semibold">{loc === "en" ? "Ran as" : "출마 당시"}</h2>
          <p className="mt-1 text-sm text-fg-muted">
            {loc === "en"
              ? "Historical party identity, ticket by ticket. Scoring uses the sitting caucus only for the whip."
              : "티켓별로 역사적 정당 정체성. 당론 채점은 현 교섭단체만 씁니다."}
          </p>
          <ol className="mt-4 divide-y divide-border border-y border-border">
            {m.tickets.map((tk) => (
              <li key={`${tk.session}-${tk.year}`} className="flex flex-wrap items-baseline justify-between gap-2 py-3 text-sm">
                <span>
                  {tk.year} · {tk.session}
                </span>
                <span className="text-fg-muted">{t(tk.partyLabel, loc)}</span>
              </li>
            ))}
          </ol>
        </section>
      ) : null}

      <section className="mt-12">
        <h2 className="font-display text-2xl font-semibold">{loc === "en" ? "Pledges" : "공약"}</h2>
        <p className="mt-1 text-sm text-fg-muted">
          {loc === "en"
            ? "Latest sourced personal pledge on each issue scores the sitting session. A citation without an http(s) URL stays as history."
            : "쟁점마다 출처 있는 최신 개인 공약이 현 회기를 채점합니다. URL 없는 인용은 이력으로 남깁니다."}
        </p>
        {pledges.length ? (
          <ul className="mt-4 divide-y divide-border border-y border-border">
            {pledges
              .slice()
              .sort((a, b) => b.year - a.year)
              .map((p, i) => {
                const issue = kit.issues.find((x) => x.id === p.issueId);
                const latest = latestPledge(kit, m, p.issueId);
                const isLatest = latest?.year === p.year && latest?.text.en === p.text.en;
                const https = pledgeHasHttps(p);
                return (
                  <li key={`${p.issueId}-${p.year}-${i}`} className="py-4">
                    <p className="font-mono text-[11px] tracking-wide text-fg-subtle">
                      {p.year} · {loc === "en" ? "personal" : "개인"}
                      {issue ? ` · ${t(issue.name, loc)}` : ""}
                      {https ? (loc === "en" ? " · https" : " · https") : loc === "en" ? " · citation" : " · 인용"}
                      {p.scoring && isLatest && https ? (loc === "en" ? " · scoring" : " · 채점") : ""}
                    </p>
                    <p className="mt-1 text-fg">“{t(p.text, loc)}”</p>
                    {p.sourceUrl ? (
                      <p className="mt-1 text-sm">
                        <a href={p.sourceUrl} className="underline underline-offset-4" target="_blank" rel="noreferrer">
                          {p.sourceUrl}
                        </a>
                      </p>
                    ) : (
                      <p className="mt-1 text-sm text-fg-muted">{t(p.source, loc)}</p>
                    )}
                  </li>
                );
              })}
          </ul>
        ) : (
          <p className="mt-3 text-sm text-fg-muted">
            {loc === "en" ? "No personal pledge on this desk for this member. Unscored — not clean." : "이 의원의 개인 공약이 아직 없습니다. 미채점입니다. 깨끗한 기록이 아닙니다."}
          </p>
        )}
      </section>

      {ticket.length ? (
        <section className="mt-12">
          <h2 className="font-display text-2xl font-semibold">{loc === "en" ? "Party ticket" : "정당 강령"}</h2>
          <p className="mt-1 text-sm text-fg-muted">
            {loc === "en"
              ? "On the profile. Not the test. These sentences never move a keep rate."
              : "프로필에 올립니다. 시험이 아닙니다. 이 문장은 지킴률을 움직이지 않습니다."}
          </p>
          <ul className="mt-4 divide-y divide-border border-y border-border">
            {ticket.map((p, i) => (
              <li key={`${p.issueId}-${i}`} className="py-4">
                <p className="font-mono text-[11px] tracking-wide text-fg-subtle">
                  {p.year} · {loc === "en" ? "platform" : "강령"}
                </p>
                <p className="mt-1 text-fg">“{t(p.text, loc)}”</p>
                <p className="mt-1 text-sm text-fg-muted">{t(p.source, loc)}</p>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {flips.length ? (
        <section className="mt-12">
          <h2 className="font-display text-2xl font-semibold">{loc === "en" ? "Flips" : "번복"}</h2>
          <ul className="mt-4 divide-y divide-border border-y border-border">
            {flips.map((f) => {
              const issue = kit.issues.find((x) => x.id === f.issueId);
              return (
                <li key={`${f.issueId}-${f.fromYear}`} className="py-4">
                  <p className="font-mono text-[11px] tracking-wide text-fg-subtle">
                    {issue ? t(issue.name, loc) : f.issueId} · {f.fromYear} → {f.toYear}
                  </p>
                  <p className="mt-1 text-sm text-fg-muted">
                    {f.fromYear}: “{t(f.from, loc)}”
                  </p>
                  <p className="mt-1 text-sm text-fg">
                    {f.toYear}: “{t(f.to, loc)}”
                  </p>
                </li>
              );
            })}
          </ul>
        </section>
      ) : null}

      <section className="mt-12">
        <h2 className="font-display text-2xl font-semibold">{loc === "en" ? "Votes" : "표결"}</h2>
        <ul className="mt-4 divide-y divide-border border-y border-border">
          {rows.map((row) => (
            <li key={row.vote.id}>
              <Link
                to="/desk/$id/votes/$voteId"
                params={{ id: kit.id, voteId: row.vote.id }}
                className="block py-3 hover:bg-bg-elevated"
              >
                <p className="font-mono text-[11px] tracking-wide text-fg-subtle">
                  {t(row.vote.dateLabel, loc)}
                  {row.vote.secret ? (loc === "en" ? " · secret" : " · 비밀") : ""}
                  {row.vote.reconstructed ? (loc === "en" ? " · reconstructed" : " · 재구성") : ""}
                </p>
                <p className="mt-0.5 text-fg">{t(row.vote.title, loc)}</p>
                <p className="mt-1 font-mono text-sm">
                  <span className={row.mark === "broken" ? "text-broke" : row.mark === "kept" ? "text-kept" : "text-fg-muted"}>
                    {markLabel(row.mark, loc)}
                  </span>
                  <span className="text-fg-subtle"> · {choiceLabel(row.choice, loc)}</span>
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {m.money ? (
        <section className="mt-12">
          <h2 className="font-display text-2xl font-semibold">{loc === "en" ? "Money" : "후원"}</h2>
          <p className="mt-1 text-sm text-fg-muted">{t(kit.moneyDisclaimer, loc)}</p>
          <dl className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
            <Stat label={loc === "en" ? "Intake" : "수입"} value={moneyUnit(kit, m.money.intake, loc)} />
            <Stat label={loc === "en" ? "Spend" : "지출"} value={moneyUnit(kit, m.money.spend, loc)} />
            {m.money.assets != null ? (
              <Stat
                label={loc === "en" ? "Assets" : "재산"}
                value={moneyUnit(kit, m.money.assets, loc)}
              />
            ) : null}
          </dl>
          {m.money.intakeBreak.length ? (
            <div className="mt-6">
              <p className="font-mono text-[11px] tracking-wide text-fg-subtle">
                {loc === "en" ? "Fundraising base — categories, plus names the FEC printed" : "후원 기반 — 항목 + FEC가 붙인 이름"}
              </p>
              <ul className="mt-2 divide-y divide-border border-y border-border">
                {m.money.intakeBreak.map((row) => (
                  <li key={row.label.en} className="flex items-baseline justify-between gap-3 py-2 text-sm">
                    <span>{t(row.label, loc)}</span>
                    <span className="font-mono tabular-nums">{moneyUnit(kit, row.amount, loc)}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
          {m.money.namedDonors?.length ? (
            <div className="mt-6">
              <p className="font-mono text-[11px] tracking-wide text-fg-subtle">
                {loc === "en" ? "PAC / connected org as filed" : "PAC·연결 단체 (원부)"}
              </p>
              <ul className="mt-2 divide-y divide-border border-y border-border">
                {m.money.namedDonors.slice(0, 8).map((row) => (
                  <li key={row.name} className="py-2 text-sm">
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="min-w-0 break-words">{row.name}</span>
                      <span className="font-mono tabular-nums">{moneyUnit(kit, row.amount, loc)}</span>
                    </div>
                    {row.connected ? (
                      <p className="mt-1 font-mono text-[11px] text-fg-subtle">{row.connected}</p>
                    ) : null}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
          {myTies.length ? (
            <div className="mt-6">
              <p className="font-mono text-[11px] tracking-wide text-fg-subtle">
                {loc === "en" ? "Same name on an overseeing seat" : "소관 자리의 같은 이름"}
              </p>
              <ul className="mt-2 divide-y divide-border border-y border-border">
                {myTies.slice(0, 8).map((tie) => (
                  <li key={tie.key} className="py-2 text-sm">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="min-w-0 break-words">{tie.entity}</span>
                      <span className="font-mono tabular-nums text-fg-muted">
                        {tie.awardAmount ? awardAmount(tie.awardAmount) : "—"}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-fg-muted">
                      {tie.committees.map((c) => t(c.name, loc)).join(" · ")}
                      {tie.agency ? ` · ${tie.agency}` : ""}
                    </p>
                  </li>
                ))}
              </ul>
              <p className="mt-2 text-xs text-fg-subtle">
                {loc === "en"
                  ? "Co-occurrence, not a quid. The PAC is the FEC name. The award is USASpending."
                  : "공생이지 대가가 아닙니다. PAC은 FEC, 수주는 USASpending."}
              </p>
            </div>
          ) : null}
          <p className="mt-4 text-sm text-fg-muted">
            {loc === "en" ? "Lobbying support" : "로비 지원"}
            {" · "}
            {m.money.lobbyingBreak?.length
              ? m.money.lobbyingBreak.map((row) => `${t(row.label, loc)} ${moneyUnit(kit, row.amount, loc)}`).join(" · ")
              : loc === "en"
                ? "hole. No invented clients."
                : "구멍. 고객을 지어내지 않습니다."}
          </p>
          {m.money.lobbyingBreak?.length ? (
            <p className="mt-2 text-xs text-fg-subtle">
              {loc === "en"
                ? "LD-203 contribution honoree as filed. Not proof the registrant lobbied this office. LDA clients stay on the desk register."
                : "LD-203 명예 신고입니다. 그 등록자가 이 사무실을 로비했다는 증거가 아닙니다. LDA 고객은 책상 원부에 있습니다."}
            </p>
          ) : null}
          <p className="mt-3 text-sm">
            <Link to="/desk/$id/influence" params={{ id: kit.id }} className="underline underline-offset-4">
              {loc === "en" ? "Entity × overseeing seat" : "단체 × 소관 자리"}
            </Link>
          </p>
        </section>
      ) : null}
    </main>
  );
}

function Stat({ label, value, warn }: { label: string; value: string; warn?: boolean }) {
  return (
    <div>
      <dt className="font-mono text-[11px] tracking-wide text-fg-subtle">{label}</dt>
      <dd className={`font-display text-2xl tabular-nums ${warn ? "text-broke" : ""}`}>{value}</dd>
    </div>
  );
}