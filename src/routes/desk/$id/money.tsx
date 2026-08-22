import { createFileRoute, Link } from "@tanstack/react-router";
import { awardAmount } from "@/kept/awards";
import { memberName, moneyUnit, t } from "@/kept/format";
import {
  channelStatusLabel,
  filingDesksFor,
  fundraisingMix,
  hasMoneyDesk,
  METHOD_CREDIT,
  moneyChannelsFor,
  moneyMethod,
  moneyMethodsFor,
  namedDonorsOf,
  topFundraisingLabel,
} from "@/kept/influence";
import { useLocale } from "@/kept/locale";
import { sittingMembers } from "@/kept/score";
import { useDesk } from "@/kept/desk-context";
import type { MoneyStatus } from "@/kept/types";

export const Route = createFileRoute("/desk/$id/money")({ component: MoneyPage });

function MoneyPage() {
  const { kit } = useDesk();
  const { loc } = useLocale();
  const channels = moneyChannelsFor(kit);
  const filings = filingDesksFor(kit);
  const methods = moneyMethodsFor(kit);
  const withMoney = sittingMembers(kit)
    .filter((m) => m.money)
    .sort((a, b) => (b.money?.intake ?? 0) - (a.money?.intake ?? 0));
  const loaded = hasMoneyDesk(kit);
  const namedRollup = (() => {
    const acc = new Map<string, { name: string; amount: number; n: number; connected?: string }>();
    for (const m of withMoney) {
      for (const d of namedDonorsOf(m)) {
        const key = d.connected || d.name;
        const cur = acc.get(key) ?? { name: key, amount: 0, n: 0, connected: d.connected };
        cur.amount += d.amount;
        cur.n += 1;
        acc.set(key, cur);
      }
    }
    return [...acc.values()].sort((a, b) => b.amount - a.amount).slice(0, 20);
  })();

  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <p className="font-mono text-[11px] tracking-wide text-fg-subtle">
        {loc === "en" ? "Methods behind the money" : "돈의 방법"}
      </p>
      <h1 className="mt-1 font-display text-3xl font-semibold">{loc === "en" ? "Money" : "후원"}</h1>
      <p className="mt-2 max-w-2xl text-sm text-fg-muted">{t(kit.moneyDisclaimer, loc)}</p>
      <p className="mt-2 max-w-2xl text-sm text-fg-muted">
        {loc === "en"
          ? "Financial support, lobbying, public awards, bidders & defense contractors, related entities, and assets are separate pipes. We do not mash them into an influence score. A hole stays a hole. Names print only where a filing already named them. We do not store a home address."
          : "후원, 로비, 공공 자금, 입찰·방위 계약, 관련 단체, 재산은 별도 파이프입니다. 영향력 점수로 합치지 않습니다. 구멍은 구멍입니다. 원부가 붙인 이름만 올립니다. 집 주소는 싣지 않습니다."}
      </p>
      <p className="mt-3 text-sm">
        <Link to="/desk/$id/influence" params={{ id: kit.id }} className="underline underline-offset-4">
          {loc === "en" ? "Open influence — committee seat × fundraising base" : "영향력 열기 — 위원회 자리 × 후원 기반"}
        </Link>
        {kit.id === "us" || kit.awardsRegister?.contractors.length ? (
          <>
            <span className="text-fg-subtle"> · </span>
            <Link to="/desk/$id/contractors" params={{ id: kit.id }} className="underline underline-offset-4">
              {loc === "en" ? "Bidders & defense contractors" : "입찰·방위 계약"}
            </Link>
          </>
        ) : null}
      </p>

      <section className="mt-10">
        <h2 className="font-display text-2xl font-semibold">{loc === "en" ? "Pipes" : "파이프"}</h2>
        <ul className="mt-4 divide-y divide-border border-y border-border">
          {channels.map((ch) => (
            <li key={ch.id} className="py-4">
              <p className="font-mono text-[11px] tracking-wide text-fg-subtle">
                {channelStatusLabel(ch.status, loc)}
                {ch.source ? ` · ${t(ch.source, loc)}` : ""}
              </p>
              <p className="mt-1 font-medium">{t(ch.name, loc)}</p>
              <p className="mt-1 max-w-2xl text-sm text-fg-muted">{t(ch.note, loc)}</p>
              {ch.sourceUrl ? (
                <p className="mt-2 text-sm">
                  <a href={ch.sourceUrl} className="underline underline-offset-4" target="_blank" rel="noreferrer">
                    {ch.sourceUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                  </a>
                </p>
              ) : null}
            </li>
          ))}
        </ul>
      </section>

      {filings.length ? (
        <section className="mt-10">
          <h2 className="font-display text-2xl font-semibold">{loc === "en" ? "Primary desks" : "1차 책상"}</h2>
          <p className="mt-2 max-w-2xl text-sm text-fg-muted">
            {loc === "en"
              ? "Public filings. Follow the register. Names print only where the filing already names them."
              : "공개 신고. 원부를 따라갑니다. 신고가 이름 붙인 것만 올립니다."}
          </p>
          <ul className="mt-4 divide-y divide-border border-y border-border">
            {filings.map((s) => (
              <li key={s.id} className="py-4">
                <p className="font-medium">{t(s.name, loc)}</p>
                <p className="mt-1 max-w-2xl text-sm text-fg-muted">{t(s.covers, loc)}</p>
                <p className="mt-2 text-sm">
                  <a href={s.url} className="underline underline-offset-4" target="_blank" rel="noreferrer">
                    {s.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                  </a>
                </p>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {methods.length ? (
        <section className="mt-10">
          <h2 className="font-display text-2xl font-semibold">
            {loc === "en" ? "How the pipes work" : "파이프가 일하는 방식"}
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-fg-muted">{t(METHOD_CREDIT, loc)}</p>
          <ul className="mt-4 divide-y divide-border border-y border-border">
            {methods.map((m) => (
              <li key={m.id} className="py-4">
                <p className="font-mono text-[11px] tracking-wide text-fg-subtle">
                  {channelStatusLabel(m.status, loc)}
                  {m.citedFrom ? ` · ${t(m.citedFrom, loc)}` : ""}
                </p>
                <p className="mt-1 font-medium">{t(m.name, loc)}</p>
                <p className="mt-1 max-w-2xl text-sm text-fg-muted">{t(m.note, loc)}</p>
                {m.sourceUrl ? (
                  <p className="mt-2 text-sm">
                    <a href={m.sourceUrl} className="underline underline-offset-4" target="_blank" rel="noreferrer">
                      {m.sourceUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                    </a>
                  </p>
                ) : null}
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {kit.occupationTotals?.length ? (
        <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {kit.occupationTotals.map((row) => (
            <li key={row.label.en} className="border-y border-border py-3">
              <p className="font-mono text-[11px] tracking-wide text-fg-subtle">{t(row.label, loc)}</p>
              <p className="font-display text-xl tabular-nums">{moneyUnit(kit, row.amount, loc)}</p>
            </li>
          ))}
        </ul>
      ) : null}

      {kit.lobbyingRegister?.clients.length ? (
        <section className="mt-10">
          <h2 className="font-display text-2xl font-semibold">{loc === "en" ? "Lobbying register" : "로비 등록"}</h2>
          <p className="mt-2 max-w-2xl text-sm text-fg-muted">
            {loc === "en"
              ? "Client names from LDA quarterly reports, as filed. The House is a government entity on the form — not a named member. We do not attach a client to a Representative."
              : "LDA 분기 신고의 고객 이름입니다. 하원은 양식의 기관이지 특정 의원이 아닙니다. 고객을 의원에게 붙이지 않습니다."}
          </p>
          {kit.lobbyingRegister.incomplete ? (
            <p className="mt-2 text-sm text-fg-muted">
              {loc === "en" ? "Partial crawl. Not the full register." : "일부 수확. 전체 원부가 아닙니다."}
            </p>
          ) : null}
          {kit.lobbyingRegister.issues.length ? (
            <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm text-fg-muted">
              {kit.lobbyingRegister.issues.slice(0, 8).map((iss) => (
                <li key={iss.code}>
                  {t(iss.name, loc)}
                  <span className="ml-1 font-mono text-xs tabular-nums">{iss.filings}</span>
                </li>
              ))}
            </ul>
          ) : null}
          <ul className="mt-4 divide-y divide-border border-y border-border">
            {kit.lobbyingRegister.clients.slice(0, 40).map((c) => (
              <li key={c.name} className="flex flex-wrap items-baseline justify-between gap-3 py-3 text-sm">
                <span>
                  {c.name}
                  {c.house ? (
                    <span className="ml-2 font-mono text-[11px] tracking-wide text-fg-subtle">
                      {loc === "en" ? "House entity" : "하원 기관"}
                    </span>
                  ) : null}
                </span>
                <span className="font-mono tabular-nums">
                  {c.amount ? moneyUnit(kit, c.amount, loc) : "—"}
                  <span className="ml-2 text-xs text-fg-subtle">{c.filings}</span>
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm">
            <a href={kit.lobbyingRegister.sourceUrl} className="underline underline-offset-4" target="_blank" rel="noreferrer">
              {kit.lobbyingRegister.sourceUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")}
            </a>
          </p>
        </section>
      ) : null}

      {kit.awardsRegister?.grants.length ? (
        <section className="mt-10">
          <h2 className="font-display text-2xl font-semibold">{loc === "en" ? "Public awards" : "공공 교부금"}</h2>
          <p className="mt-2 max-w-2xl text-sm text-fg-muted">
            {loc === "en"
              ? "Grant recipients as USASpending filed them. Not mashed into campaign cash. We do not attach a recipient to a member."
              : "USASpending에 올라온 교부금 수령자입니다. 선거자금과 합치지 않습니다. 의원에게 붙이지 않습니다."}
          </p>
          <ul className="mt-4 divide-y divide-border border-y border-border">
            {kit.awardsRegister.grants.slice(0, 20).map((r) => (
              <li key={r.name} className="flex flex-wrap items-baseline justify-between gap-3 py-3 text-sm">
                <span className="break-words">{r.name}</span>
                <span className="font-mono tabular-nums">{awardAmount(r.amount, kit.currency.en)}</span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {kit.awardsRegister?.infrastructure?.length ? (
        <section className="mt-10">
          <h2 className="font-display text-2xl font-semibold">
            {loc === "en" ? "Infrastructure lobbyist-awardees" : "기반시설 로비·수주자"}
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-fg-muted">
            {loc === "en"
              ? "DOT contract primes whose 2026 LDA client matches as filed — engineering and construction firms, not only the aviation primes. State DOTs are government recipients; they sit in the next list. Bechtel, Fluor, and Kiewit lobbied on infrastructure this window with no DOT prime under those names — that stays a hole. Transportation writes the rule. We do not attach a member."
              : "2026 LDA 고객 이름이 맞는 DOT 계약 원청입니다. 항공 대기업만이 아닙니다. 주 교통국은 다음 목록. Bechtel·Fluor·Kiewit는 이 창에서 기반시설 로비를 했으나 그 이름으로 DOT 원청이 없습니다 — 구멍입니다. 교통위가 규칙을 씁니다. 의원에게 붙이지 않습니다."}
          </p>
          <ul className="mt-4 divide-y divide-border border-y border-border">
            {(kit.relatedRegister?.items ?? [])
              .filter((it) => it.theme === "infrastructure" && it.lda && it.awardAmount > 0)
              .sort((a, b) => b.awardAmount - a.awardAmount)
              .map((it) => (
                <li key={it.awardName} className="py-3 text-sm">
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <span className="min-w-0 max-w-full break-words font-medium">{it.awardName}</span>
                    <span className="font-mono tabular-nums">{awardAmount(it.awardAmount, kit.currency.en)}</span>
                  </div>
                  <p className="mt-1 font-mono text-[11px] text-fg-subtle">
                    LDA {awardAmount(it.lda!.amount, kit.currency.en)} / {it.lda!.filings}
                    {it.lda!.issues.length ? ` · ${it.lda!.issues.slice(0, 4).join(" · ")}` : ""}
                  </p>
                  {it.description ? (
                    <p className="mt-2 max-w-2xl text-sm text-fg-muted break-words">{it.description}</p>
                  ) : null}
                </li>
              ))}
          </ul>
        </section>
      ) : null}

      {kit.awardsRegister?.infrastructure?.length ? (
        <section className="mt-10">
          <h2 className="font-display text-2xl font-semibold">
            {loc === "en" ? "Infrastructure awards" : "기반시설 수주"}
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-fg-muted">
            {loc === "en"
              ? "DOT grants and contracts as USASpending filed them. State DOTs are government recipients, not lobbyists. LDA prints only where the client name matches. Transportation writes the rule. We do not attach a member."
              : "DOT 교부금·계약입니다. 주 교통국은 정부 수령자이지 로비스트가 아닙니다. LDA는 고객 이름이 맞을 때만. 교통위가 규칙을 씁니다. 의원에게 붙이지 않습니다."}
          </p>
          <ul className="mt-4 divide-y divide-border border-y border-border">
            {kit.awardsRegister.infrastructure
              .slice()
              .sort((a, b) => b.amount - a.amount)
              .slice(0, 20)
              .map((r) => (
                <li key={r.name} className="py-3 text-sm">
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <span className="min-w-0 max-w-full break-words">{r.name}</span>
                    <span className="font-mono tabular-nums">{awardAmount(r.amount, kit.currency.en)}</span>
                  </div>
                  <p className="mt-1 font-mono text-[11px] text-fg-subtle">
                    {r.theme}
                    {r.government ? (loc === "en" ? " · government" : " · 정부") : ""}
                    {r.agency ? ` · ${r.agency}` : ""}
                  </p>
                </li>
              ))}
          </ul>
        </section>
      ) : null}

      {kit.awardsRegister?.retailCrime?.length ? (
        <section className="mt-10">
          <h2 className="font-display text-2xl font-semibold">
            {loc === "en" ? "Organized retail crime grants" : "조직 유통절도 교부금"}
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-fg-muted">
            {loc === "en"
              ? "DOJ grants whose filed description names organized retail crime or retail theft. Recipients are police, DAs, and state patrols as USASpending named them. We do not attach Walmart, Target, or the NRF to these awards. Judiciary oversees DOJ. Co-occurrence is not a quid."
              : "원부 설명에 조직 유통절도가 있는 DOJ 교부금입니다. 수령자는 경찰·검찰·주 경찰입니다. 월마트·타깃·NRF를 이 교부금에 붙이지 않습니다. 법사위가 DOJ를 소관합니다. 공생은 대가가 아닙니다."}
          </p>
          <ul className="mt-4 divide-y divide-border border-y border-border">
            {kit.awardsRegister.retailCrime.map((r) => (
              <li key={r.name} className="py-3 text-sm">
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <span className="min-w-0 max-w-full break-words font-medium">{r.name}</span>
                  <span className="font-mono tabular-nums">{awardAmount(r.amount, kit.currency.en)}</span>
                </div>
                {r.description ? (
                  <p className="mt-2 max-w-2xl text-sm text-fg-muted break-words">{r.description}</p>
                ) : null}
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {kit.relatedRegister?.items.some((it) => it.theme === "retail-lobby") ? (
        <section className="mt-10">
          <h2 className="font-display text-2xl font-semibold">
            {loc === "en" ? "Retail LDA — no ORC award" : "유통 LDA — ORC 수주 없음"}
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-fg-muted">
            {loc === "en"
              ? "These companies file LDA — several name the Combating Organized Retail Crime Act (H.R.2853/S.1404) as a specific issue. They are not the USASpending recipient on the organized-retail-crime grants above. A commercial–police partnership is not inferred. Separate pipes."
              : "이들 회사는 LDA를 신고합니다. 일부는 조직 유통절도 방지법(H.R.2853/S.1404)을 특정 이슈로 적습니다. 위 ORC 교부금의 USASpending 수령자는 아닙니다. 민관 파트너십을 추정하지 않습니다. 파이프는 별도입니다."}
          </p>
          <ul className="mt-4 divide-y divide-border border-y border-border">
            {kit.relatedRegister.items
              .filter((it) => it.theme === "retail-lobby" && it.lda)
              .map((it) => (
                <li key={it.awardName} className="py-3 text-sm">
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <span>
                      <span className="break-words font-medium">{it.lda!.client}</span>
                      {it.lda!.issues.length ? (
                        <span className="ml-2 text-xs text-fg-muted">{it.lda!.issues.slice(0, 4).join(" · ")}</span>
                      ) : null}
                    </span>
                    <span className="font-mono tabular-nums">{awardAmount(it.lda!.amount, kit.currency.en)}</span>
                  </div>
                  {it.description ? (
                    <p className="mt-2 max-w-2xl text-sm text-fg-muted break-words">{it.description}</p>
                  ) : null}
                </li>
              ))}
          </ul>
        </section>
      ) : null}

      {kit.relatedRegister?.items.length ? (
        <section className="mt-10">
          <h2 className="font-display text-2xl font-semibold">{loc === "en" ? "After the award" : "수주 다음"}</h2>
          <p className="mt-2 max-w-2xl text-sm text-fg-muted">
            {loc === "en"
              ? "LDA 2026 filings whose client name matches a USASpending awardee. Amounts are the filings. A foundation or employee club is a different EIN — we do not attach it. Co-occurrence is not a quid. We do not attach a recipient to a member."
              : "USASpending 수주자와 고객 이름이 맞는 2026 LDA입니다. 금액은 신고입니다. 재단·사우회는 다른 EIN — 붙이지 않습니다. 공생은 대가가 아닙니다. 의원에게 붙이지 않습니다."}
          </p>
          <ul className="mt-4 divide-y divide-border border-y border-border">
            {kit.relatedRegister.items
              .filter((it) => it.lda && !it.theme)
              .sort((a, b) => (b.lda?.amount ?? 0) - (a.lda?.amount ?? 0))
              .map((it) => (
                <li key={it.awardName} className="py-3 text-sm">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="break-words font-medium">{it.awardName}</span>
                    <span className="font-mono tabular-nums">{awardAmount(it.lda!.amount, kit.currency.en)}</span>
                  </div>
                  <p className="mt-1 font-mono text-[11px] tracking-wide text-fg-subtle">
                    {it.lda!.client}
                    {` · ${it.lda!.filings} filings`}
                    {it.form990 ? ` · 990 ${it.form990.ein}` : loc === "en" ? " · no 990 under this name" : " · 이 이름 990 없음"}
                  </p>
                  {it.lda!.issues.length ? (
                    <p className="mt-1 text-xs text-fg-muted">{it.lda!.issues.slice(0, 6).join(" · ")}</p>
                  ) : null}
                </li>
              ))}
          </ul>
          <p className="mt-3 font-mono text-xs text-fg-subtle">
            {loc === "en"
              ? `${kit.relatedRegister.items.filter((it) => it.lda).length} matched · ${kit.relatedRegister.items.filter((it) => !it.lda).length} awardees still an LDA hole · 0 exact 990s`
              : `일치 ${kit.relatedRegister.items.filter((it) => it.lda).length} · LDA 구멍 ${kit.relatedRegister.items.filter((it) => !it.lda).length} · 990 정확 일치 0`}
          </p>
          <p className="mt-2 text-sm">
            <a href={kit.relatedRegister.sourceUrl} className="underline underline-offset-4" target="_blank" rel="noreferrer">
              {kit.relatedRegister.sourceUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")}
            </a>
          </p>
        </section>
      ) : null}

      {loaded ? (
        <section className="mt-10">
          <h2 className="font-display text-2xl font-semibold">
            {loc === "en" ? "Financial support" : "후원"}
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-fg-muted">
            {loc === "en"
              ? "Mix is a category share. PAC and connected-organization names print as the FEC filed them. Lobbying on a member row is an LD-203 honoree filing — not proof that a client lobbied that office."
              : "구성은 항목 비중입니다. PAC·연결 단체는 FEC가 붙인 이름입니다. 의원 칸의 로비는 LD-203 명예 신고입니다. 그 고객이 그 사무실을 로비했다는 뜻이 아닙니다."}
          </p>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[40rem] text-left text-sm">
              <thead>
                <tr className="border-b border-border font-mono text-[11px] tracking-wide text-fg-subtle">
                  <th className="py-2 pr-3 font-normal">{loc === "en" ? "Member" : "의원"}</th>
                  <th className="py-2 pr-3 font-normal">{loc === "en" ? "Intake" : "수입"}</th>
                  <th className="py-2 pr-3 font-normal">{loc === "en" ? "Base" : "기반"}</th>
                  <th className="py-2 pr-3 font-normal">{loc === "en" ? "Lobbying" : "로비"}</th>
                  <th className="py-2 font-normal">{loc === "en" ? "Method" : "방법"}</th>
                </tr>
              </thead>
              <tbody>
                {withMoney.slice(0, 80).map((m) => {
                  const mix = fundraisingMix(m);
                  const top = topFundraisingLabel(m);
                  const method: MoneyStatus = moneyMethod(m);
                  const lobby = m.money?.lobbyingBreak?.length
                    ? moneyUnit(kit, m.money.lobbyingBreak.reduce((s, r) => s + r.amount, 0), loc)
                    : loc === "en"
                      ? "hole"
                      : "구멍";
                  return (
                    <tr key={m.slug} className="border-b border-border">
                      <td className="py-3 pr-3">
                        <Link to="/desk/$id/members/$slug" params={{ id: kit.id, slug: m.slug }} className="hover:underline">
                          {memberName(m, loc)}
                        </Link>
                        <span className="ml-2 text-fg-muted">{m.partyAbbr}</span>
                      </td>
                      <td className="py-3 pr-3 font-mono tabular-nums">{moneyUnit(kit, m.money!.intake, loc)}</td>
                      <td className="py-3 pr-3">
                        {top ? t(top, loc) : "—"}
                        {mix[0] ? (
                          <span className="ml-2 font-mono text-xs text-fg-subtle tabular-nums">
                            {Math.round(mix[0].share * 100)}%
                          </span>
                        ) : null}
                      </td>
                      <td className="py-3 pr-3 font-mono text-fg-muted">{lobby}</td>
                      <td className="py-3 font-mono text-xs tracking-wide text-fg-subtle">{channelStatusLabel(method, loc)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {withMoney.length > 80 ? (
            <p className="mt-3 text-xs text-fg-subtle">
              {loc === "en" ? `Showing 80 of ${withMoney.length}.` : `${withMoney.length}명 중 80명.`}
            </p>
          ) : null}
          {namedRollup.length ? (
            <div className="mt-10">
              <h3 className="font-display text-xl font-semibold">
                {loc === "en" ? "Named PACs & connected orgs" : "PAC·연결 단체"}
              </h3>
              <p className="mt-2 max-w-2xl text-sm text-fg-muted">
                {loc === "en"
                  ? "Committee-to-candidate receipts as FEC PAS2 filed them. A connected organization prints only where the FEC named it. Street addresses are not stored. This is not mashed into an influence score."
                  : "FEC PAS2 위원회→후보 영수증입니다. 연결 단체는 FEC가 붙인 것만. 도로명 주소는 안 실음. 영향력 점수로 합치지 않습니다."}
              </p>
              <ul className="mt-4 divide-y divide-border border-y border-border">
                {namedRollup.map((row) => (
                  <li key={row.name} className="flex flex-wrap items-baseline justify-between gap-3 py-3 text-sm">
                    <span className="min-w-0 max-w-full break-words">{row.name}</span>
                    <span className="font-mono tabular-nums text-fg-muted">
                      {moneyUnit(kit, row.amount, loc)}
                      <span className="ml-2 text-xs text-fg-subtle">{row.n}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </section>
      ) : (
        <section className="mt-10">
          <h2 className="font-display text-2xl font-semibold">
            {loc === "en" ? "No member money on this desk" : "이 책상에 의원 후원이 없습니다"}
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-fg-muted">
            {loc === "en"
              ? "The pipes above are the method. Totals wait for a harvest. We do not reconstruct a donor list from a hash."
              : "위 파이프가 방법입니다. 합계는 수확을 기다립니다. 해시로 기부자 명단을 재구성하지 않습니다."}
          </p>
        </section>
      )}
    </main>
  );
}
