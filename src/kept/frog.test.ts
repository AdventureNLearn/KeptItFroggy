import assert from "node:assert/strict";
import { test } from "node:test";
import {
  BOT_NAME,
  FROGPOSTS,
  FROG_ROSTER,
  looksLikeInvestigatorName,
  scrubFrogNames,
  stripReportChrome,
  weaveFrogpost,
} from "./frog.ts";

test("scrub replaces investigator legal names with pond callsigns", () => {
  const raw =
    "Candace Owens and Whitney Webb plus Data Republican and Ian Carroll and Leah Files ran threads.";
  const out = scrubFrogNames(raw);
  assert.equal(out.includes("Candace"), false);
  assert.equal(out.includes("Whitney"), false);
  assert.equal(out.includes("Ian Carroll"), false);
  assert.equal(out.includes("Leah Files"), false);
  assert.equal(out.includes("Data Republican"), false);
  assert.match(out, /Cane-Toad Cadence/);
  assert.match(out, /Silk-Web Spadefoot/);
  assert.match(out, /Carrollton Croaker/);
  assert.match(out, /File-Cabinet Leopard/);
  assert.match(out, /Red-Ledger Ribbit/);
});

test("scrub replaces handles without touching filed contractor names", () => {
  const raw = "@RealCandaceO cited LOCKHEED MARTIN CORPORATION and AECOM on USASpending.";
  const out = scrubFrogNames(raw);
  assert.equal(out.includes("@RealCandaceO"), false);
  assert.match(out, /Cane-Toad Cadence/);
  assert.match(out, /LOCKHEED MARTIN CORPORATION/);
  assert.match(out, /AECOM/);
});

test("Plus-Ultra Peeper scrubs Michael Rae K without eating a contractor", () => {
  const raw = "Michael Rae Khoury (@Vltra_MK) flagged LOCKHEED MARTIN CORPORATION.";
  const out = scrubFrogNames(raw);
  assert.equal(out.includes("Khoury"), false);
  assert.equal(out.includes("Vltra_MK"), false);
  assert.match(out, /Plus-Ultra Peeper/);
  assert.match(out, /LOCKHEED MARTIN CORPORATION/);
});

test("roster has a method line for every frog and no empty names", () => {
  assert.ok(FROG_ROSTER.length >= 5);
  for (const row of FROG_ROSTER) {
    assert.ok(row.frog.length > 3);
    assert.ok(row.method.length > 20);
    assert.ok(row.names.length >= 1);
  }
  assert.equal(BOT_NAME, "PEPEous MAXXimus");
});

test("looksLikeInvestigatorName catches a legal name before scrub", () => {
  assert.equal(looksLikeInvestigatorName("ask Whitney Webb about In-Q-Tel"), true);
  assert.equal(looksLikeInvestigatorName("Lockheed Martin award"), false);
});

test("stripReportChrome kills ### headings and leaves the numbers", () => {
  const raw = `### Awards\nLOCKHEED MARTIN CORPORATION · $12.47B\n\n## LDA\n$1.1M / 34 filings\n\n---\n`;
  const out = stripReportChrome(raw);
  assert.equal(out.includes("###"), false);
  assert.equal(out.includes("##"), false);
  assert.match(out, /LOCKHEED MARTIN CORPORATION/);
  assert.match(out, /\$12\.47B/);
});

test("weaveFrogpost stamps one pond joke and never a heading", () => {
  const out = weaveFrogpost("### Awards\n\nLockheed is $12.47B on USASpending.\n\nLDA is $1.1M.");
  assert.equal(out.includes("###"), false);
  assert.ok(FROGPOSTS.some((j) => out.includes(j)));
  assert.match(out, /Lockheed is \$12\.47B/);
});

test("same context reuses the same frogpost", () => {
  const j = FROGPOSTS[3]!;
  const history = [
    { role: "user", content: "Lockheed award and LDA" },
    { role: "assistant", content: `Lockheed is $12B.\n\n${j}` },
  ];
  const out = weaveFrogpost("Lockheed still $12B.", {
    prompt: "Lockheed award and LDA!!!",
    history,
  });
  assert.ok(out.includes(j));
});

test("new context will not reuse a spent frogpost", () => {
  const j = FROGPOSTS[0]!;
  const history = [
    { role: "user", content: "Lockheed Martin award" },
    { role: "assistant", content: `numbers\n\n${j}` },
  ];
  for (let i = 0; i < 25; i++) {
    const out = weaveFrogpost("Alsip got an ORC grant.", {
      prompt: "organized retail crime grants Alsip",
      history,
    });
    assert.equal(out.includes(j.slice(0, 40)), false, "spent joke leaked into new context");
  }
});
