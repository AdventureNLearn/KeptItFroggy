import { createServerFn } from "@tanstack/react-start";
import { getDesk } from "./atlas";
import { awardAmount } from "./awards";
import { BOT_NAME, FROG_SYSTEM, scrubFrogNames, weaveFrogpost } from "./frog";
import {
  kitCommittees,
  moneyChannelsFor,
  moneyMethodsFor,
  namedDonorsOf,
  regulatoryCommittees,
  regulatoryTies,
} from "./influence";
import { kitFor } from "./kits";
import { packBrief } from "./pack";
import type { CountryKit } from "./types";

export type ChatTurn = { role: "user" | "assistant"; content: string };

function usd(n: number) {
  return awardAmount(n);
}

function matchMembers(kit: CountryKit, prompt: string, limit = 8) {
  const tokens = prompt
    .toLowerCase()
    .split(/[^a-z0-9가-힣]+/i)
    .filter((t) => t.length >= 3);
  if (!tokens.length) return [];
  const hits = kit.members.filter((m) => {
    if (m.former) return false;
    const hay = `${m.nameEn} ${m.nameNative} ${m.slug} ${m.partyAbbr}`.toLowerCase();
    return tokens.some((t) => hay.includes(t));
  });
  return hits.slice(0, limit);
}

function summarizeAwards(kit: CountryKit): string {
  const a = kit.awardsRegister;
  if (!a) return "Awards register: hole.";
  const lines: string[] = [
    `Awards FY ${a.fy} source ${a.sourceUrl} incomplete=${a.incomplete}`,
    `Note: ${a.note.en}`,
  ];
  const pack = (
    label: string,
    rows: { name: string; amount: number; agency?: string; theme?: string; description?: string; government?: boolean }[] | undefined,
    n: number,
  ) => {
    if (!rows?.length) {
      lines.push(`${label}: hole.`);
      return;
    }
    lines.push(`${label} (${rows.length}):`);
    for (const r of rows.slice(0, n)) {
      const bits = [r.name, usd(r.amount)];
      if (r.agency) bits.push(r.agency);
      if (r.theme) bits.push(`theme=${r.theme}`);
      if (r.government) bits.push("government-recipient");
      if (r.description) bits.push(r.description.slice(0, 180));
      lines.push(`- ${bits.join(" · ")}`);
    }
  };
  pack("Contractors", a.contractors, 8);
  pack("Grants", a.grants, 6);
  pack("Infrastructure", a.infrastructure, 12);
  pack("Retail-crime grants", a.retailCrime, 8);
  return lines.join("\n");
}

function summarizeRelated(kit: CountryKit): string {
  const r = kit.relatedRegister;
  if (!r) return "After-the-award (LDA/990): hole.";
  const lines: string[] = [`Related ${r.year} source ${r.sourceUrl} incomplete=${r.incomplete}`, `Note: ${r.note.en}`];
  const items = r.items.slice(0, 24);
  for (const it of items) {
    const lda = it.lda
      ? `LDA ${it.lda.client} ${usd(it.lda.amount)} / ${it.lda.filings} filings` +
        (it.lda.issues?.length ? ` issues=${it.lda.issues.slice(0, 6).join(",")}` : "")
      : "LDA hole";
    const form = it.form990 ? `990 ${it.form990.name} EIN ${it.form990.ein}` : "990 exact-name hole";
    lines.push(
      `- ${it.awardName} ${usd(it.awardAmount)}${it.agency ? ` · ${it.agency}` : ""}${it.theme ? ` · ${it.theme}` : ""} | ${lda} | ${form}`,
    );
    if (it.description) lines.push(`  ${it.description.slice(0, 200)}`);
  }
  if (r.items.length > items.length) lines.push(`… ${r.items.length - items.length} more related rows not inlined.`);
  return lines.join("\n");
}

function summarizeLobby(kit: CountryKit): string {
  const L = kit.lobbyingRegister;
  if (!L) return "Lobby register: hole.";
  const lines = [`LDA ${L.year} source ${L.sourceUrl} incomplete=${L.incomplete}`, `Note: ${L.note.en}`];
  for (const c of L.clients.slice(0, 16)) {
    lines.push(`- ${c.name} ${usd(c.amount)} · ${c.filings} filings${c.issues?.length ? ` · ${c.issues.slice(0, 5).join(",")}` : ""}`);
  }
  return lines.join("\n");
}

function summarizeTies(kit: CountryKit): string {
  let ties: ReturnType<typeof regulatoryTies> = [];
  try {
    ties = regulatoryTies(kit);
  } catch {
    return "Regulatory ties: failed to roll up (hole).";
  }
  if (!ties.length) return "Regulatory ties: none loaded (hole or no co-occurrence).";
  const orc = ties.filter((t) => t.theme === "retail-crime");
  const infraL = ties.filter((t) => t.theme === "infrastructure" && t.ldaAmount > 0);
  const rest = ties.filter((t) => t.theme !== "retail-crime" && !(t.theme === "infrastructure" && t.ldaAmount > 0));
  const ordered = [...orc, ...infraL, ...rest].slice(0, 18);
  const lines = [`Regulatory ties ${ties.length} (co-occurrence, not a quid):`];
  for (const t of ordered) {
    const seats = t.committees.map((c) => c.name.en).join("; ") || "no overseeing seat printed";
    const mem = t.members
      .slice(0, 4)
      .map((m) => `${m.nameEn}${m.chair ? " (chair)" : ""} PAC ${m.pacName} ${usd(m.pacAmount)}`)
      .join("; ");
    lines.push(
      `- ${t.entity}${t.awardName && t.awardName !== t.entity ? ` / ${t.awardName}` : ""} award ${usd(t.awardAmount)} LDA ${usd(t.ldaAmount)} theme=${t.theme ?? "—"} agency=${t.agency ?? "—"} seats=${seats}${mem ? ` members=${mem}` : ""}`,
    );
  }
  return lines.join("\n");
}

function summarizeMembers(kit: CountryKit, prompt: string): string {
  const hits = matchMembers(kit, prompt);
  if (!hits.length) {
    const sample = kit.members.filter((m) => !m.former).slice(0, 12);
    return `No name match in the prompt. Sitting roster ${kit.members.filter((m) => !m.former).length}. Sample: ${sample
      .map((m) => `${m.nameEn} (${m.partyAbbr})`)
      .join("; ")}`;
  }
  const lines = [`Matched sitting members (${hits.length}):`];
  for (const m of hits) {
    const seats = (m.committees ?? []).join(",");
    const mix = (m.money?.intakeBreak ?? [])
      .slice(0, 5)
      .map((r) => `${r.label.en} ${usd(r.amount)}`)
      .join("; ");
    const donors = namedDonorsOf(m)
      .slice(0, 6)
      .map((d) => `${d.name}${d.connected ? ` (${d.connected})` : ""} ${usd(d.amount)} ${d.kind}`)
      .join("; ");
    const lobby = (m.money?.lobbyingBreak ?? [])
      .slice(0, 4)
      .map((r) => `${r.label.en} ${usd(r.amount)}`)
      .join("; ");
    lines.push(
      `- ${m.nameEn} / ${m.nameNative} ${m.partyAbbr} ${m.districtEn ?? m.districtNative} seats=[${seats}] intake=${m.money ? usd(m.money.intake) : "hole"} mix=${mix || "—"} donors=${donors || "—"} ld203=${lobby || "—"}`,
    );
  }
  return lines.join("\n");
}

export function deskCorpus(id: string | undefined, prompt: string): string {
  if (!id) return "No desk selected. Answer from methods + live search. Prefer US harvest when the question is federal money.";
  try {
    const desk = getDesk(id);
    const kit = kitFor(id);
    if (!desk || !kit) return `Desk ${id}: not in the atlas.`;
    const channels = moneyChannelsFor(kit)
      .map((c) => `${c.id}=${c.status}${c.sourceUrl ? ` ${c.sourceUrl}` : ""}`)
      .join("; ");
    const methods = moneyMethodsFor(kit)
      .map((m) => `${m.id} [${m.status}]: ${m.note.en}`)
      .join("\n");
    const comm = kitCommittees(kit)
      .slice(0, 24)
      .map((c) => `${c.id} ${c.name.en}${c.regulatory ? " REGULATORY" : ""} chair=${c.chairSlug || "hole"}`)
      .join("; ");
    const votes = kit.votes
      .slice(0, 10)
      .map((v) => `${v.date} ${v.title.en} ${v.result} ${v.yea}-${v.nay} reconstructed=${v.reconstructed}`)
      .join("\n");
    const pledges = kit.members
      .flatMap((m) => (m.pledges ?? []).filter((p) => p.scoring).map((p) => `${m.nameEn}: ${p.text.en} (${p.sourceUrl ?? "no url"})`))
      .slice(0, 12)
      .join("\n");
    const body = [
      `DESK ${desk.id} ${desk.name.en} — ${desk.legislature.en}. Kit ${desk.kit}. Seats ${desk.seats ?? "n/a"}. System ${desk.system}.`,
      `Session ${kit.session.en}. Sitting names ${kit.members.filter((m) => !m.former).length}.`,
      `Money channels: ${channels || "none"}`,
      `Committees: ${comm || "hole"}`,
      `Regulatory count: ${regulatoryCommittees(kit).length}`,
      summarizeMembers(kit, prompt),
      votes ? `Floor votes (chamber totals; whip may be a hole):\n${votes}` : "Votes: hole.",
      pledges ? `Sourced pledges:\n${pledges}` : "Pledges: hole or none scoring.",
      summarizeLobby(kit),
      summarizeAwards(kit),
      summarizeRelated(kit),
      summarizeTies(kit),
      `Methods:\n${methods}`,
    ].join("\n\n");
    return body.length > 16_000 ? `${body.slice(0, 16_000)}\n…corpus truncated.` : body;
  } catch {
    return `Desk ${id}: harvest snapshot failed. Answer from methods and live search. Do not invent names.`;
  }
}

type GrokOk = { ok: true; text: string; citations: string[] };
type GrokErr = { ok: false; error: string };

function parseResponses(data: {
  output?: {
    type?: string;
    content?: { type?: string; text?: string; annotations?: { url?: string }[] }[];
    action?: { sources?: { url?: string }[] };
  }[];
}): GrokOk | GrokErr {
  const cites: string[] = [];
  const texts: string[] = [];
  for (const o of data.output ?? []) {
    if (o.type === "message") {
      for (const c of o.content ?? []) {
        if (c.type === "output_text" && c.text?.trim()) texts.push(c.text);
        for (const a of c.annotations ?? []) if (a.url) cites.push(a.url);
      }
    }
    if (o.type === "web_search_call") {
      for (const s of o.action?.sources ?? []) if (s.url) cites.push(s.url);
    }
  }
  const text = texts.at(-1)?.trim() ?? "";
  if (!text) return { ok: false, error: "empty-reply" };
  return { ok: true, text, citations: [...new Set(cites)].slice(0, 8) };
}

async function grokFetch(path: string, apiKey: string, body: unknown): Promise<{ status: number; json: Record<string, unknown> }> {
  const res = await fetch(`https://api.x.ai/v1/${path}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(55_000),
  });
  let json: Record<string, unknown> = {};
  try {
    json = (await res.json()) as Record<string, unknown>;
  } catch {
    json = {};
  }
  return { status: res.status, json };
}

async function callGrok(apiKey: string, sys: string, messages: ChatTurn[]): Promise<GrokOk | GrokErr> {
  const input = messages.map((m) => ({ role: m.role, content: m.content }));

  const withSearch = await grokFetch("responses", apiKey, {
    model: "grok-4.5",
    max_output_tokens: 900,
    temperature: 0.7,
    tools: [{ type: "web_search" }],
    instructions: sys,
    input,
  });
  if (withSearch.status >= 200 && withSearch.status < 300) {
    const parsed = parseResponses(withSearch.json as Parameters<typeof parseResponses>[0]);
    if (parsed.ok) return parsed;
  }

  const plain = await grokFetch("chat/completions", apiKey, {
    model: "grok-4.5",
    max_tokens: 900,
    temperature: 0.7,
    messages: [{ role: "system", content: sys }, ...input],
  });
  if (plain.status < 200 || plain.status >= 300) {
    return { ok: false, error: `xAI ${plain.status}` };
  }
  const choices = plain.json.choices as { message?: { content?: string } }[] | undefined;
  const text = choices?.[0]?.message?.content?.trim() ?? "";
  if (!text) return { ok: false, error: "empty-reply" };
  return { ok: true, text, citations: [] };
}

export const askKept = createServerFn({ method: "POST" })
  .validator((input: { id?: string; prompt: string; history?: ChatTurn[] }) => input)
  .handler(async ({ data }): Promise<GrokOk & { bot: string } | GrokErr> => {
    try {
      const apiKey = process.env.XAI_API_KEY;
      if (!apiKey) return { ok: false, error: "unavailable" };
      const prompt = data.prompt.trim().slice(0, 1200);
      if (!prompt) return { ok: false, error: "empty" };

      const corpus = deskCorpus(data.id, prompt);
      const history = (data.history ?? [])
        .filter((t) => t.content && !t.content.startsWith(`${BOT_NAME} on`) && !t.content.startsWith(`${BOT_NAME} cleared`))
        .slice(-8)
        .map((t) => ({
          role: t.role,
          content: (t.role === "assistant" ? scrubFrogNames(t.content) : t.content).slice(0, 1500),
        }));

      const packs = packBrief();
      const sys = `${FROG_SYSTEM}

${packs}

CORPUS SNAPSHOT (harvest — prefer this over memory; a hole in here is a hole):
${corpus}`.slice(0, 28_000);

      const result = await callGrok(apiKey, sys, [...history, { role: "user", content: prompt }]);
      if (!result.ok) return result;
      return {
        ok: true,
        text: weaveFrogpost(scrubFrogNames(result.text), { prompt, history }),
        citations: result.citations.map((c) => scrubFrogNames(c)),
        bot: BOT_NAME,
      };
    } catch (err) {
      const name = err instanceof Error ? err.name : "";
      if (name === "TimeoutError" || name === "AbortError") return { ok: false, error: "timeout" };
      return { ok: false, error: "throw" };
    }
  });

/** Desk one-shot — kept for the old widget path. */
export const askDesk = createServerFn({ method: "POST" })
  .validator((input: { id: string; prompt: string }) => input)
  .handler(async ({ data }) => askKept({ data: { id: data.id, prompt: data.prompt } }));
