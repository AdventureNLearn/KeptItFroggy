export function awardAmount(n: number, symbol = "$"): string {
  if (n >= 1e9) return `${symbol}${(n / 1e9).toFixed(2)}B`;
  if (n >= 1e6) return `${symbol}${(n / 1e6).toFixed(1)}M`;
  return `${symbol}${Math.round(n).toLocaleString("en-US")}`;
}

export type AwardLens = "defense" | "all";

export interface ContractorRow {
  name: string;
  amount: number;
  uei?: string;
  recipientId?: string;
  agency?: string;
  awardId?: string;
}

export interface ContractorSearch {
  ok: boolean;
  lens: AwardLens;
  q: string;
  fy: string;
  rows: ContractorRow[];
  hole?: string;
}

const FY = { start: "2025-10-01", end: "2026-09-30", label: "FY2026" };
const CONTRACT_TYPES = ["A", "B", "C", "D"];

function agencyFilter(lens: AwardLens) {
  if (lens === "all") return undefined;
  return [{ type: "awarding" as const, tier: "toptier" as const, name: "Department of Defense" }];
}

export async function searchContractors(input: { q?: string; lens?: AwardLens } = {}): Promise<ContractorSearch> {
  const q = (input.q ?? "").trim().slice(0, 80);
  const lens: AwardLens = input.lens === "all" ? "all" : "defense";
  try {
    if (q) {
      const filters: Record<string, unknown> = {
        award_type_codes: CONTRACT_TYPES,
        recipient_search_text: [q],
        time_period: [{ start_date: FY.start, end_date: FY.end }],
      };
      const agencies = agencyFilter(lens);
      if (agencies) filters.agencies = agencies;
      const res = await fetch("https://api.usaspending.gov/api/v2/search/spending_by_award/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          filters,
          fields: ["Award ID", "Recipient Name", "Award Amount", "Awarding Agency"],
          limit: 25,
          page: 1,
          sort: "Award Amount",
          order: "desc",
        }),
      });
      if (!res.ok) return { ok: false, lens, q, fy: FY.label, rows: [], hole: `USASpending ${res.status}` };
      const json = (await res.json()) as { results?: Array<Record<string, unknown>> };
      const rows: ContractorRow[] = (json.results ?? [])
        .map((r) => ({
          name: String(r["Recipient Name"] ?? ""),
          amount: Number(r["Award Amount"] ?? 0),
          agency: r["Awarding Agency"] ? String(r["Awarding Agency"]) : undefined,
          awardId: r["Award ID"] ? String(r["Award ID"]) : undefined,
        }))
        .filter((r) => r.name);
      return { ok: true, lens, q, fy: FY.label, rows };
    }

    const filters: Record<string, unknown> = {
      award_type_codes: CONTRACT_TYPES,
      time_period: [{ start_date: FY.start, end_date: FY.end }],
    };
    const agencies = agencyFilter(lens);
    if (agencies) filters.agencies = agencies;
    const res = await fetch("https://api.usaspending.gov/api/v2/search/spending_by_category/recipient/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ filters, limit: 20 }),
    });
    if (!res.ok) return { ok: false, lens, q, fy: FY.label, rows: [], hole: `USASpending ${res.status}` };
    const json = (await res.json()) as {
      results?: Array<{ name?: string; amount?: number; uei?: string; recipient_id?: string }>;
    };
    const rows: ContractorRow[] = (json.results ?? [])
      .map((r) => ({
        name: r.name ?? "",
        amount: r.amount ?? 0,
        uei: r.uei,
        recipientId: r.recipient_id,
        agency: lens === "defense" ? "Department of Defense" : undefined,
      }))
      .filter((r) => r.name);
    return { ok: true, lens, q, fy: FY.label, rows };
  } catch (err) {
    return { ok: false, lens, q, fy: FY.label, rows: [], hole: String(err).slice(0, 180) };
  }
}