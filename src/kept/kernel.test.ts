import assert from "node:assert/strict";
import { test } from "node:test";
import {
  THRESHOLDS,
  classifyVote,
  isSourcedPledge,
  keptRate,
  mayShowRate,
  scoreKernelMember,
  tally,
  thresholdFor,
} from "./kernel.ts";

const pledge = {
  sentence: "I will vote for a border cap.",
  sourceUrl: "https://example.org/campaign/2024",
};

test("no sourced pledge → unscored, even if they voted", () => {
  assert.equal(classifyVote({ pledge: null, alignedWithPledge: true }), "unscored");
  assert.equal(classifyVote({ pledge: { sentence: "x" }, alignedWithPledge: true }), "unscored");
  assert.equal(
    classifyVote({ pledge: { sentence: "x", sourceUrl: "not-a-url" }, alignedWithPledge: true }),
    "unscored",
  );
});

test("sourced pledge + missed → missed, not broke", () => {
  assert.equal(classifyVote({ pledge, missed: true, alignedWithPledge: false }), "missed");
});

test("party ticket is not an input", () => {
  const r = scoreKernelMember({
    iso2: "us",
    votes: [
      { pledge, alignedWithPledge: true },
      { pledge, alignedWithPledge: false },
    ],
  });
  assert.equal(r.basis, "personal-pledge-only");
  assert.equal(r.counts.kept, 1);
  assert.equal(r.counts.broke, 1);
  assert.equal(r.rate, 0.5);
});

test("missed votes do not move the rate", () => {
  const r = scoreKernelMember({
    iso2: "ca",
    votes: [{ pledge, alignedWithPledge: true }, { pledge, missed: true }, { pledge, missed: true }],
  });
  assert.equal(r.rate, 1);
  assert.equal(r.counts.missed, 2);
});

test("unscored (no pledge) does not move the rate", () => {
  const r = scoreKernelMember({
    iso2: "kr",
    votes: [{ alignedWithPledge: false }, { pledge, alignedWithPledge: true }],
  });
  assert.equal(r.counts.unscored, 1);
  assert.equal(r.rate, 1);
});

test("US threshold 6 hides a 0-for-1", () => {
  assert.equal(thresholdFor("us"), 6);
  const r = scoreKernelMember({
    iso2: "us",
    votes: [{ pledge, alignedWithPledge: false }],
  });
  assert.equal(r.rate, 0);
  assert.equal(r.displayRate, null);
  assert.equal(r.incomplete, true);
});

test("Canada / Korea threshold 5", () => {
  assert.equal(THRESHOLDS.ca, 5);
  assert.equal(THRESHOLDS.kr, 5);
  const votes = Array.from({ length: 5 }, () => ({ pledge, alignedWithPledge: true }));
  const r = scoreKernelMember({ iso2: "ca", votes });
  assert.equal(r.displayRate, 1);
});

test("keptRate null when nothing pledged", () => {
  assert.equal(keptRate(tally(["missed", "unscored"])), null);
  assert.equal(mayShowRate({ kept: 0, broke: 0 }, 5), false);
});

test("isSourcedPledge requires sentence + http(s) URL", () => {
  assert.equal(isSourcedPledge(pledge), true);
  assert.equal(isSourcedPledge({ sentence: "x", sourceUrl: "ftp://x" }), false);
});
