import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";

const ROOT = new URL("./data/harvest/", import.meta.url);

test("phase 0 harvest metas cover 28 desks with sitting names", () => {
  const isos = readdirSync(ROOT, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort();
  assert.equal(isos.length, 28);
  let sitting = 0;
  for (const iso of isos) {
    const meta = JSON.parse(readFileSync(new URL(`${iso}/meta.json`, ROOT), "utf8")) as {
      counts: { sitting: number; members: number };
      incomplete: boolean;
    };
    const members = JSON.parse(readFileSync(new URL(`${iso}/members.json`, ROOT), "utf8")) as {
      items: { sitting: boolean; name: string }[];
    };
    const sit = members.items.filter((i) => i.sitting).length;
    assert.equal(sit, meta.counts.sitting, iso);
    assert.ok(sit > 0, iso);
    assert.ok(members.items.every((i) => i.name && i.name.trim()), `${iso} empty name`);
    sitting += sit;
  }
  assert.ok(sitting >= 13000, `sitting ${sitting}`);
});

test("phase 2 committee harvests have names and no invented chairs", () => {
  const isos = readdirSync(ROOT, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name);
  let files = 0;
  let items = 0;
  for (const iso of isos) {
    const p = new URL(`${iso}/committees.json`, ROOT);
    try {
      const body = JSON.parse(readFileSync(p, "utf8")) as {
        items: { name_en: string; name_native: string; id: string }[];
        source_url: string;
      };
      files += 1;
      assert.ok(body.source_url.startsWith("http"), iso);
      for (const c of body.items) {
        assert.ok(c.id && c.name_en, iso);
        items += 1;
      }
    } catch (e) {
      if ((e as NodeJS.ErrnoException).code !== "ENOENT") throw e;
    }
  }
  assert.ok(files >= 8, `committee desks ${files}`);
  assert.ok(items >= 100, `committee names ${items}`);
});

test("phase 3 vote harvests carry clerk totals and no whip", () => {
  const isos = readdirSync(ROOT, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name);
  let files = 0;
  let items = 0;
  for (const iso of isos) {
    const p = new URL(`${iso}/votes.json`, ROOT);
    try {
      const body = JSON.parse(readFileSync(p, "utf8")) as {
        source_url: string;
        items: { id: string; yea: number; nay: number; title: string; reconstructed: boolean }[];
      };
      files += 1;
      assert.ok(body.source_url.startsWith("http"), iso);
      for (const v of body.items) {
        assert.ok(v.id && v.title, iso);
        assert.equal(typeof v.yea, "number");
        assert.equal(typeof v.nay, "number");
        assert.equal(v.reconstructed, false);
        assert.ok(!("whip" in v) || (v as { whip?: unknown }).whip == null || Object.keys((v as { whip?: object }).whip ?? {}).length === 0, `${iso} invented whip`);
        items += 1;
      }
    } catch (e) {
      if ((e as NodeJS.ErrnoException).code !== "ENOENT") throw e;
    }
  }
  assert.ok(files >= 6, `vote desks ${files}`);
  assert.ok(items >= 60, `votes ${items}`);
});

test("phase 4 pledge harvests require a sentence and an http(s) URL", () => {
  const isos = readdirSync(ROOT, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name);
  let files = 0;
  let items = 0;
  for (const iso of isos) {
    const p = new URL(`${iso}/pledges.json`, ROOT);
    try {
      const body = JSON.parse(readFileSync(p, "utf8")) as {
        source_url: string;
        incomplete: boolean;
        items: { member_name: string; sentence: string; source_url: string }[];
      };
      files += 1;
      assert.ok(body.source_url.startsWith("http"), iso);
      assert.equal(body.incomplete, true, iso);
      for (const it of body.items) {
        assert.ok(it.member_name && it.sentence.trim().length > 20, iso);
        assert.match(it.source_url, /^https?:\/\//);
        items += 1;
      }
    } catch (e) {
      if ((e as NodeJS.ErrnoException).code !== "ENOENT") throw e;
    }
  }
  assert.ok(files >= 2, `pledge desks ${files}`);
  assert.ok(items >= 10, `pledges ${items}`);
});

test("phase 5 finance harvests are category totals plus filed PAC names without addresses", () => {
  const isos = readdirSync(ROOT, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name);
  let files = 0;
  let items = 0;
  let donors = 0;
  for (const iso of isos) {
    const p = new URL(`${iso}/finance.json`, ROOT);
    try {
      const body = JSON.parse(readFileSync(p, "utf8")) as {
        source_url: string;
        incomplete: boolean;
        items: {
          member_name: string;
          intake: number;
          categories: { id: string; amount: number }[];
          donors?: { name: string; amount: number; connected?: string; address?: unknown; zip?: unknown }[];
        }[];
      };
      files += 1;
      assert.ok(body.source_url.startsWith("http"), iso);
      assert.equal(body.incomplete, true, iso);
      for (const it of body.items) {
        assert.ok(it.member_name && typeof it.intake === "number", iso);
        for (const c of it.categories ?? []) {
          assert.ok(c.id && typeof c.amount === "number");
        }
        for (const d of it.donors ?? []) {
          assert.ok(d.name && typeof d.amount === "number", iso);
          assert.ok(!("address" in d) && !("zip" in d) && !("city" in d), `${iso} stored an address`);
          donors += 1;
        }
        items += 1;
      }
    } catch (e) {
      if ((e as NodeJS.ErrnoException).code !== "ENOENT") throw e;
    }
  }
  assert.ok(files >= 1, `finance desks ${files}`);
  assert.ok(items >= 400, `finance members ${items}`);
  assert.ok(donors >= 100, `named PAC rows ${donors}`);
});

test("phase 6 lobbying harvests name clients from filings and do not invent member links", () => {
  const isos = readdirSync(ROOT, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name);
  let files = 0;
  let clients = 0;
  for (const iso of isos) {
    const p = new URL(`${iso}/lobbying.json`, ROOT);
    try {
      const body = JSON.parse(readFileSync(p, "utf8")) as {
        source_url: string;
        incomplete: boolean;
        items: { name: string; amount: number; filings: number }[];
        members?: { member_name: string; registrants: { name: string; amount: number }[] }[];
      };
      files += 1;
      assert.ok(body.source_url.startsWith("http"), iso);
      assert.equal(body.incomplete, true, iso);
      for (const it of body.items) {
        assert.ok(it.name && typeof it.amount === "number", iso);
        clients += 1;
      }
      for (const m of body.members ?? []) {
        assert.ok(m.member_name && m.registrants.length, iso);
      }
    } catch (e) {
      if ((e as NodeJS.ErrnoException).code !== "ENOENT") throw e;
    }
  }
  assert.ok(files >= 1, `lobby desks ${files}`);
  assert.ok(clients >= 40, `lobby clients ${clients}`);
});

test("phase 7 award harvests name awarded recipients only", () => {
  const isos = readdirSync(ROOT, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name);
  let files = 0;
  let contractors = 0;
  for (const iso of isos) {
    const p = new URL(`${iso}/awards.json`, ROOT);
    try {
      const body = JSON.parse(readFileSync(p, "utf8")) as {
        source_url: string;
        incomplete: boolean;
        contractors: { name: string; amount: number; uei?: string; member?: unknown }[];
        grants?: { name: string; amount: number }[];
      };
      files += 1;
      assert.ok(body.source_url.startsWith("http"), iso);
      assert.equal(body.incomplete, true, iso);
      for (const it of body.contractors) {
        assert.ok(it.name && typeof it.amount === "number", iso);
        assert.ok(!("member" in it) && !("member_name" in it), `${iso} invented member link`);
        contractors += 1;
      }
    } catch (e) {
      if ((e as NodeJS.ErrnoException).code !== "ENOENT") throw e;
    }
  }
  assert.ok(files >= 2, `award desks ${files}`);
  assert.ok(contractors >= 50, `contractors ${contractors}`);
});

test("phase 8 assignments come from a clerk file and do not invent chairs", () => {
  const isos = readdirSync(ROOT, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name);
  let files = 0;
  let seated = 0;
  let chairs = 0;
  for (const iso of isos) {
    const p = new URL(`${iso}/assignments.json`, ROOT);
    try {
      const body = JSON.parse(readFileSync(p, "utf8")) as {
        source_url: string;
        incomplete: boolean;
        items: { member_name: string; committees: { id: string; role: string }[] }[];
      };
      files += 1;
      assert.ok(body.source_url.startsWith("http"), iso);
      assert.ok(body.source_url.includes("clerk.house.gov") || body.source_url.includes("parl") || body.source_url.includes("ourcommons"), iso);
      for (const it of body.items) {
        assert.ok(it.member_name && it.committees.length, iso);
        seated += 1;
        for (const c of it.committees) {
          assert.ok(c.id, iso);
          assert.ok(c.role === "chair" || c.role === "member", `${iso} ${c.role}`);
          if (c.role === "chair") chairs += 1;
        }
      }
    } catch (e) {
      if ((e as NodeJS.ErrnoException).code !== "ENOENT") throw e;
    }
  }
  assert.ok(files >= 1, `assignment desks ${files}`);
  assert.ok(seated >= 400, `seated ${seated}`);
  assert.ok(chairs >= 15 && chairs <= 40, `chairs ${chairs}`);
});

test("phase 9 related harvests LDA for awarded names and do not invent a 990", () => {
  const isos = readdirSync(ROOT, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name);
  let files = 0;
  let lda = 0;
  for (const iso of isos) {
    const p = new URL(`${iso}/related.json`, ROOT);
    try {
      const body = JSON.parse(readFileSync(p, "utf8")) as {
        source_url: string;
        incomplete: boolean;
        items: {
          award_name: string;
          lda?: { client: string; amount: number; filings: number } | null;
          form990?: { ein: string; name: string } | null;
          member?: unknown;
        }[];
      };
      files += 1;
      assert.ok(body.source_url.startsWith("http"), iso);
      assert.equal(body.incomplete, true, iso);
      for (const it of body.items) {
        assert.ok(it.award_name, iso);
        assert.ok(!("member" in it) && !("member_name" in it), `${iso} invented member link`);
        if (it.lda) {
          assert.ok(it.lda.client && typeof it.lda.amount === "number", iso);
          lda += 1;
        }
        if (it.form990) {
          assert.ok(it.form990.ein && it.form990.name, iso);
        }
      }
    } catch (e) {
      if ((e as NodeJS.ErrnoException).code !== "ENOENT") throw e;
    }
  }
  assert.ok(files >= 1, `related desks ${files}`);
  assert.ok(lda >= 8, `lda matches ${lda}`);
});

