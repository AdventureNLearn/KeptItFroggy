import assert from "node:assert/strict";
import { test } from "node:test";
import type { CountryKit, RosterMember } from "./types.ts";
import {
  channelStatusLabel,
  filingDesksFor,
  fundraisingMix,
  kitCommittees,
  methodCreditsFor,
  moneyChannelsFor,
  moneyMethodsFor,
  moneySourcesFor,
  regulatoryCommittees,
  regulatoryTies,
} from "./influence.ts";

function emptyKit(over: Partial<CountryKit>): CountryKit {
  return {
    id: "xx",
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
    issues: [{ id: "prosecution", name: { native: "검찰", en: "Prosecution" } }],
    votes: [],
    committees: [],
    members: [],
    platformPledges: {},
    ...over,
  };
}

test("Korea money pipes: reconstructed financial, banned lobbying", () => {
  const ch = moneyChannelsFor(emptyKit({ id: "kr" }));
  assert.equal(ch.find((c) => c.id === "financial")?.status, "reconstructed");
  assert.equal(ch.find((c) => c.id === "lobbying")?.status, "banned");
});

test("Korea regulatory committees are tagged from public standing list", () => {
  const kit = emptyKit({
    id: "kr",
    committees: [
      { id: "judiciary", kind: "standing", name: { native: "법사", en: "Judiciary" }, seats: 17, blurb: { native: "", en: "" }, chairSlug: "x", chairParty: "dp" },
      { id: "steering", kind: "standing", name: { native: "운영", en: "Steering" }, seats: 18, blurb: { native: "", en: "" }, chairSlug: "y", chairParty: "dp" },
      { id: "finance", kind: "standing", name: { native: "기재", en: "Finance" }, seats: 24, blurb: { native: "", en: "" }, chairSlug: "z", chairParty: "dp" },
    ],
  });
  const reg = regulatoryCommittees(kit);
  assert.ok(reg.some((c) => c.id === "judiciary"));
  assert.ok(reg.some((c) => c.id === "finance"));
  assert.ok(!reg.some((c) => c.id === "steering"));
  const judiciary = kitCommittees(kit).find((c) => c.id === "judiciary")!;
  assert.ok(judiciary.issueIds?.includes("prosecution"));
});

test("US money pipes stay holes and cite FEC / LDA / USASpending", () => {
  const kit = emptyKit({ id: "us" });
  const ch = moneyChannelsFor(kit);
  assert.equal(ch.find((c) => c.id === "financial")?.status, "hole");
  assert.equal(ch.find((c) => c.id === "lobbying")?.status, "hole");
  const urls = moneySourcesFor(kit).map((s) => s.url);
  assert.ok(urls.some((u) => u.includes("fec.gov")));
  assert.ok(urls.some((u) => u.includes("lda.senate.gov")));
  assert.ok(urls.some((u) => u.includes("usaspending.gov")));
  assert.ok(urls.some((u) => u.includes("propublica.org/nonprofits")));
  assert.ok(urls.some((u) => u.includes("pacer.uscourts.gov")));
  assert.ok(urls.some((u) => u.includes("sam.gov")));
  const methods = moneyMethodsFor(kit);
  assert.ok(methods.some((m) => m.id === "private-inurement"));
  assert.ok(methods.some((m) => m.id === "pacer-receipts"));
  assert.ok(methods.some((m) => m.id === "990-after-award"));
  assert.ok(methods.some((m) => m.id === "intel-contractor"));
  assert.ok(methods.some((m) => m.id === "follow-the-top"));
  assert.ok(methods.some((m) => m.id === "shell-insulation"));
  assert.equal(ch.find((c) => c.id === "related")?.status, "hole");
  assert.equal(ch.find((c) => c.id === "contractors")?.status, "sourced");
  assert.ok(filingDesksFor(kit).some((s) => s.id === "fec"));
  assert.equal(methodCreditsFor(kit).length, 0);
  assert.ok(!JSON.stringify(moneySourcesFor(kit)).toLowerCase().includes("leah"));
  assert.ok(!JSON.stringify(methods).toLowerCase().includes("whitney"));
  const judiciary = kitCommittees(
    emptyKit({
      id: "us",
      committees: [
        { id: "judiciary", kind: "standing", name: { native: "Judiciary", en: "Judiciary" }, seats: 44, blurb: { native: "", en: "" }, chairSlug: "jordan-jim", chairParty: "r" },
      ],
    }),
  ).find((c) => c.id === "judiciary")!;
  assert.equal(judiciary.regulatory, true);
});

test("fundraising mix is category share, not a named donor", () => {
  const m: RosterMember = {
    slug: "x",
    nameNative: "X",
    nameEn: "X",
    partyToken: "dp",
    partyAbbr: "DP",
    districtNative: "A",
    termLabel: "1",
    termCount: 1,
    former: false,
    money: {
      intake: 100,
      spend: 80,
      years: [],
      intakeBreak: [
        { label: { native: "개인 후원", en: "Individual" }, amount: 55 },
        { label: { native: "정당 이전", en: "Party transfer" }, amount: 45 },
      ],
      spendBreak: [],
      pipeline: [],
    },
  };
  const mix = fundraisingMix(m);
  assert.equal(mix[0]?.label.en, "Individual");
  assert.equal(mix[0]?.share, 0.55);
  assert.equal((m.money?.lobbyingBreak ?? []).length, 0);
});

test("channel labels stay English-first when loc is en", () => {
  assert.equal(channelStatusLabel("hole", "en"), "hole");
  assert.equal(channelStatusLabel("reconstructed", "en"), "reconstructed");
  assert.equal(channelStatusLabel("banned", "en"), "banned / none");
});

test("regulatory tie is the same name on an overseeing seat — not a score", () => {
  const member = (over: Partial<RosterMember>): RosterMember => ({
    slug: "x",
    nameNative: "X",
    nameEn: "X",
    partyToken: "r",
    partyAbbr: "R",
    districtNative: "A",
    termLabel: "1",
    termCount: 1,
    former: false,
    committees: ["armed-services"],
    money: {
      intake: 10,
      spend: 1,
      years: [],
      intakeBreak: [],
      spendBreak: [],
      pipeline: [],
      namedDonors: [{ name: "LOCKHEED MARTIN PAC", amount: 5000, kind: "pac", connected: "LOCKHEED MARTIN CORPORATION" }],
    },
    ...over,
  });
  const committee = {
    id: "armed-services",
    kind: "standing" as const,
    name: { native: "Armed Services", en: "Armed Services" },
    seats: 1,
    blurb: { native: "", en: "" },
    chairSlug: "",
    chairParty: "",
    regulatory: true,
  };
  const awards = {
    sourceUrl: "https://www.usaspending.gov/",
    fy: "FY2026",
    incomplete: true,
    note: { native: "", en: "" },
    contractors: [{ name: "LOCKHEED MARTIN CORPORATION", amount: 1e9, agency: "Department of Defense" }],
    grants: [],
  };
  const hit = regulatoryTies(
    emptyKit({
      id: "us",
      committees: [committee],
      members: [member({})],
      awardsRegister: awards,
    }),
  );
  assert.equal(hit.length, 1);
  assert.equal(hit[0]!.role, "authorizes");
  assert.ok(hit[0]!.committees.some((c) => c.id === "armed-services"));
  assert.equal(hit[0]!.members[0]!.slug, "x");
  const miss = regulatoryTies(
    emptyKit({
      id: "us",
      committees: [{ ...committee, id: "agriculture", name: { native: "Agriculture", en: "Agriculture" } }],
      members: [member({ committees: ["agriculture"] })],
      awardsRegister: awards,
    }),
  );
  assert.equal(miss.length, 0);
});

test("infrastructure lobbyist-awardee seeds a tie without inventing a PAC member", () => {
  const transportation = {
    id: "transportation-and-infrastructure",
    kind: "standing" as const,
    name: { native: "Transportation", en: "Transportation" },
    seats: 1,
    blurb: { native: "", en: "" },
    chairSlug: "",
    chairParty: "",
    regulatory: true,
  };
  const ties = regulatoryTies(
    emptyKit({
      id: "us",
      committees: [transportation],
      awardsRegister: {
        sourceUrl: "https://www.usaspending.gov/",
        fy: "FY2026",
        incomplete: true,
        note: { native: "", en: "" },
        contractors: [],
        grants: [],
        infrastructure: [
          {
            name: "AECOM TECHNICAL SERVICES, INC.",
            amount: 15_708_128,
            agency: "Department of Transportation",
            theme: "infrastructure",
            government: false,
          },
          {
            name: "DEPARTMENT OF TRANSPORTATION CALIFORNIA",
            amount: 5_373_241_511,
            agency: "Department of Transportation",
            theme: "infrastructure",
            government: true,
          },
        ],
      },
      relatedRegister: {
        sourceUrl: "https://lda.senate.gov/system/public/",
        year: 2026,
        incomplete: true,
        note: { native: "", en: "" },
        items: [
          {
            awardName: "AECOM TECHNICAL SERVICES, INC.",
            awardAmount: 15_708_128,
            agency: "Department of Transportation",
            lda: {
              client: "AECOM",
              amount: 1_045_500,
              filings: 15,
              registrants: [{ name: "AECOM", amount: 490_000 }],
              issues: ["Transportation"],
            },
            affiliated: [],
            theme: "infrastructure",
          },
        ],
      },
    }),
  );
  const aecom = ties.find((t) => t.entity.includes("AECOM"));
  assert.ok(aecom, "AECOM DOT prime should seed");
  assert.equal(aecom!.theme, "infrastructure");
  assert.ok(aecom!.ldaAmount > 0);
  assert.equal(aecom!.members.length, 0);
  assert.ok(!ties.some((t) => t.entity.includes("CALIFORNIA")), "state DOT is government — not a lobbyist-awardee seed");
});

test("ORC grant is law enforcement as filed — retailer LDA is not attached", () => {
  const judiciary = {
    id: "judiciary",
    kind: "standing" as const,
    name: { native: "Judiciary", en: "Judiciary" },
    seats: 1,
    blurb: { native: "", en: "" },
    chairSlug: "",
    chairParty: "",
    regulatory: true,
  };
  const ties = regulatoryTies(
    emptyKit({
      id: "us",
      committees: [judiciary],
      awardsRegister: {
        sourceUrl: "https://www.usaspending.gov/",
        fy: "FY2026",
        incomplete: true,
        note: { native: "", en: "" },
        contractors: [],
        grants: [],
        retailCrime: [
          {
            name: "ALSIP VILLAGE OF",
            amount: 372_000,
            agency: "Department of Justice",
            theme: "retail-crime",
            description: "ORGANIZED RETAIL CRIME",
          },
        ],
      },
      relatedRegister: {
        sourceUrl: "https://lda.senate.gov/system/public/",
        year: 2026,
        incomplete: true,
        note: { native: "", en: "" },
        items: [
          {
            awardName: "WALMART INC.",
            awardAmount: 0,
            lda: {
              client: "WALMART INC.",
              amount: 1_300_000,
              filings: 23,
              registrants: [],
              issues: ["Law Enforcement/Crime/Criminal Justice"],
            },
            affiliated: [],
            theme: "retail-lobby",
            description: "LDA client. No ORC award.",
          },
        ],
      },
    }),
  );
  assert.ok(ties.some((t) => t.entity === "ALSIP VILLAGE OF"));
  assert.ok(!ties.some((t) => /walmart/i.test(t.entity)), "do not attach the retailer to the police grant");
});
