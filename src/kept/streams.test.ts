import assert from "node:assert/strict";
import { test } from "node:test";
import type { CountryKit } from "./types.ts";
import {
  collectDeskHits,
  sharedNames,
  pipeMatrix,
  sharedTies,
  associationPairs,
  associationIndex,
  namesOnPipe,
} from "./streams.ts";

function kit(over: Partial<CountryKit> & { id: string }): CountryKit {
  return {
    localeDefault: "en",
    nativeLang: { native: "EN", en: "EN" },
    englishLang: { native: "EN", en: "EN" },
    masthead: { native: "Kept", en: "Kept" },
    legislature: { native: "L", en: "L" },
    session: { native: "S", en: "S" },
    sessionOrdinal: 1,
    sessionUnit: "parliament",
    electionYears: [],
    tagline: { native: "", en: "" },
    dek: { native: "", en: "" },
    districtNoun: { native: "d", en: "d" },
    memberNoun: { native: "m", en: "m" },
    currency: { native: "", en: "", scale: 1, scaleLabel: { native: "", en: "" } },
    moneyDisclaimer: { native: "", en: "" },
    committeeDisclaimer: { native: "", en: "" },
    voteDisclaimer: { native: "", en: "" },
    secretDisclaimer: { native: "", en: "" },
    parties: [],
    issues: [],
    votes: [],
    committees: [],
    members: [],
    platformPledges: {},
    ...over,
  };
}

test("shared names match folded stems across desks without merging UEIs", () => {
  const us = kit({
    id: "us",
    awardsRegister: {
      sourceUrl: "https://www.usaspending.gov/",
      fy: "FY2026",
      incomplete: true,
      note: { native: "", en: "" },
      contractors: [{ name: "L3HARRIS TECHNOLOGIES, INC.", amount: 1e8, agency: "Department of Defense" }],
      grants: [],
    },
  });
  const ca = kit({
    id: "ca",
    awardsRegister: {
      sourceUrl: "https://open.canada.ca/",
      fy: "2025-2026",
      incomplete: true,
      note: { native: "", en: "" },
      contractors: [{ name: "L3Harris MAS Inc.", amount: 1e9 }],
      grants: [],
    },
  });
  const hits = collectDeskHits(us);
  assert.ok(hits.some((h) => h.pipe === "contractor"));
  const shared = sharedNames([us, ca]);
  assert.ok(
    shared.some((s) => s.desks.includes("us") && s.desks.includes("ca") && /l3harris/i.test(s.key)),
    "L3Harris stem should associate US and CA as filed, not as one company",
  );
});

test("shared names do not invent a match from a government recipient", () => {
  const us = kit({
    id: "us",
    awardsRegister: {
      sourceUrl: "x",
      fy: "FY2026",
      incomplete: true,
      note: { native: "", en: "" },
      contractors: [],
      grants: [],
      infrastructure: [
        {
          name: "DEPARTMENT OF TRANSPORTATION CALIFORNIA",
          amount: 1e9,
          agency: "Department of Transportation",
          government: true,
          theme: "infrastructure",
        },
      ],
    },
  });
  const ca = kit({
    id: "ca",
    awardsRegister: {
      sourceUrl: "x",
      fy: "FY",
      incomplete: true,
      note: { native: "", en: "" },
      contractors: [{ name: "IBM CANADA LTD.", amount: 1 }],
      grants: [],
    },
  });
  const shared = sharedNames([us, ca]);
  assert.ok(!shared.some((s) => /california|department transportation/i.test(s.key)));
});

test("pipe matrix prints a hole instead of inventing a sourced cell", () => {
  const rows = pipeMatrix([kit({ id: "mx" })]);
  assert.equal(rows[0]!.id, "mx");
  assert.ok(rows[0]!.cells.every((c) => c.status === "hole" || c.status === "empty" || c.status === "banned"));
});

test("shared ties require the same folded entity on two desks", () => {
  assert.equal(sharedTies([kit({ id: "us" }), kit({ id: "ca" })]).length, 0);
});

test("general as a first word is not enough to associate two contractors", () => {
  const us = kit({
    id: "us",
    awardsRegister: {
      sourceUrl: "x",
      fy: "FY",
      incomplete: true,
      note: { native: "", en: "" },
      contractors: [{ name: "GENERAL SERVICES ADMINISTRATION", amount: 10 }],
      grants: [],
    },
  });
  const ca = kit({
    id: "ca",
    awardsRegister: {
      sourceUrl: "x",
      fy: "FY",
      incomplete: true,
      note: { native: "", en: "" },
      contractors: [{ name: "General Dynamics Ordnance", amount: 5 }],
      grants: [],
    },
  });
  const shared = sharedNames([us, ca]);
  assert.ok(!shared.some((s) => s.key === "general"));
});

test("two-word general dynamics stem still associates across desks", () => {
  const us = kit({
    id: "us",
    awardsRegister: {
      sourceUrl: "x",
      fy: "FY",
      incomplete: true,
      note: { native: "", en: "" },
      contractors: [{ name: "GENERAL DYNAMICS LAND SYSTEMS INC.", amount: 10 }],
      grants: [],
    },
  });
  const ca = kit({
    id: "ca",
    awardsRegister: {
      sourceUrl: "x",
      fy: "FY",
      incomplete: true,
      note: { native: "", en: "" },
      contractors: [{ name: "General Dynamics Ordnance & Tactical Systems", amount: 5 }],
      grants: [],
    },
  });
  const shared = sharedNames([us, ca]);
  assert.ok(shared.some((s) => /general dynamics/.test(s.key)));
});

test("association pair jaccard is exact-key overlap, not a hostility score", () => {
  const us = kit({
    id: "us",
    awardsRegister: {
      sourceUrl: "x",
      fy: "FY",
      incomplete: true,
      note: { native: "", en: "" },
      contractors: [
        { name: "CACI, INC. - FEDERAL", amount: 4 },
        { name: "LOCKHEED MARTIN CORPORATION", amount: 9 },
      ],
      grants: [],
    },
  });
  const ca = kit({
    id: "ca",
    awardsRegister: {
      sourceUrl: "x",
      fy: "FY",
      incomplete: true,
      note: { native: "", en: "" },
      contractors: [
        { name: "CACI, INC. - Federal", amount: 2 },
        { name: "Irving Shipbuilding Inc.", amount: 8 },
      ],
      grants: [],
    },
  });
  const pairs = associationPairs([us, ca]);
  assert.equal(pairs.length, 1);
  assert.equal(pairs[0]!.exactShared, 1);
  assert.ok(pairs[0]!.shared >= 1);
  assert.ok(pairs[0]!.jaccard > 0 && pairs[0]!.jaccard < 1);
  const idx = associationIndex([us, ca]);
  assert.ok(idx.shared >= 1);
  assert.equal(idx.coverage.length, 2);
});

test("namesOnPipe keeps infrastructure stems off a contractor-only share", () => {
  const us = kit({
    id: "us",
    awardsRegister: {
      sourceUrl: "x",
      fy: "FY",
      incomplete: true,
      note: { native: "", en: "" },
      contractors: [{ name: "L3HARRIS TECHNOLOGIES, INC.", amount: 1 }],
      grants: [],
      infrastructure: [{ name: "NATIONAL RAILROAD PASSENGER CORPORATION", amount: 2, theme: "infrastructure" }],
    },
  });
  const ca = kit({
    id: "ca",
    awardsRegister: {
      sourceUrl: "x",
      fy: "FY",
      incomplete: true,
      note: { native: "", en: "" },
      contractors: [{ name: "L3Harris MAS Inc.", amount: 1 }],
      grants: [],
    },
  });
  const shared = sharedNames([us, ca]);
  assert.equal(namesOnPipe(shared, "infra").length, 0);
  assert.ok(namesOnPipe(shared, "contractor").length >= 1);
});
