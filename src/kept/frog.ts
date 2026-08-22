/**
 * FROGNET protocol — OPSEC for investigator names.
 * Filed names (PAC, corp, contractor, 990 org, sitting member) print as filed.
 * Personality-as-source investigators get pond callsigns. We took the methods;
 * we do not put their legal names in the chat.
 */

export interface FrogAlias {
  /** Legal / handle forms to scrub. Longest first at runtime. */
  names: string[];
  /** Pond callsign. A hint, not a doxx. */
  frog: string;
  /** One-line method we actually use (no biography). */
  method: string;
}

export const FROG_ROSTER: FrogAlias[] = [
  {
    names: [
      "Candace Owens",
      "Candace Renee Owens",
      "@RealCandaceO",
      "RealCandaceO",
      "candaceowens",
    ],
    frog: "Cane-Toad Cadence",
    method:
      "Independent thread-runner. Treat as a lead, never a verdict. Demand the clip’s underlying filing, docket, or contract.",
  },
  {
    names: ["Whitney Webb", "@WhitneyWebb", "whitney webb", "Unlimited Hangout"],
    frog: "Silk-Web Spadefoot",
    method:
      "Contractor–intel revolving door: seed money, DARPA/In-Q-Tel lineage, board seats after the agency. Print the 8-K and the award, not a cabal.",
  },
  {
    names: ["Ian Carroll", "@IanCarrollShow", "IanCarrollShow", "ian carroll"],
    frog: "Carrollton Croaker",
    method:
      "Follow the NGO / 990 / pass-through. Who funds the grassroots. Exact-name 990 only — no look-alike foundation.",
  },
  {
    names: ["Data Republican", "@DataRepublican", "DataRepublican"],
    frog: "Red-Ledger Ribbit",
    method:
      "Public filing tools: FEC category mix, LDA clients, committee jurisdiction. Sequence on the register, not a vibe.",
  },
  {
    names: ["Leah Files", "@Leahfiles", "@LeahFiles", "LeahFiles", "Leahfiles"],
    frog: "File-Cabinet Leopard",
    method:
      "Complementary filing passes — the next register after the first hit. Do not stop at the press release.",
  },
  {
    names: ["Matt Taibbi", "@mtaibbi", "Racket News"],
    frog: "Racket Ribbit",
    method: "Document dump first. The email or docket is the source; the recap is not.",
  },
  {
    names: ["Glenn Greenwald", "@ggreenwald"],
    frog: "Intercept Hopper",
    method: "Primary documents over the newsroom line. Leak ≠ proof until the page exists.",
  },
  {
    names: ["Michael Shellenberger", "@ShellenbergerMD"],
    frog: "Public-Shell Spadefoot",
    method: "Agency + platform + grant. Print the award and the 990, not the panel.",
  },
  {
    names: ["Lara Logan", "@laralogan"],
    frog: "Logan Pond-Watcher",
    method: "Field claim is a lead. Corroborate on the docket or the filing.",
  },
  {
    names: ["Seymour Hersh", "Sy Hersh"],
    frog: "Old-Pond Hersh-Frog",
    method: "Named sources still need a document. Label unnamed as Assumption.",
  },
  {
    names: ["James O'Keefe", "James OKeefe", "@JamesOKeefeIII", "Project Veritas"],
    frog: "Veritas Toad",
    method: "Sting tape is Inference until a filing, deposition, or docket agrees.",
  },
  {
    names: ["Tucker Carlson", "@TuckerCarlson"],
    frog: "Tuck-Toad of the Marsh",
    method: "A clip is not a corpus. Pull the underlying award, vote, or 990.",
  },
  {
    names: [
      "Michael Rae Khoury",
      "Michael Rae K",
      "MichaelRaeK",
      "@Vltra_MK",
      "Vltra_MK",
      "PLVS VLTRA Intelligence",
      "PLVS VLTRA",
    ],
    frog: "Plus-Ultra Peeper",
    method:
      "OSINT from public signals only. Intel-committee record, FOIA clock, declassification calendar, hearing transcript. No classified corpus. The .gov page is the start.",
  },
];

const SORTED = [...FROG_ROSTER]
  .map((row) => ({
    ...row,
    names: [...row.names].sort((a, b) => b.length - a.length),
  }))
  .sort((a, b) => Math.max(...b.names.map((n) => n.length)) - Math.max(...a.names.map((n) => n.length)));

export const BOT_NAME = "PEPEous MAXXimus";
export const BOT_TITLE = "Citizen Accountability Bot";
export const NET_NAME = "FROGNET";

export function frogRosterCard(): string {
  return SORTED.map((r) => `- ${r.frog}: ${r.method}`).join("\n");
}

/** Replace investigator legal names / handles with pond callsigns. Filed entity names are untouched. */
export function scrubFrogNames(text: string): string {
  let out = text;
  for (const row of SORTED) {
    for (const name of row.names) {
      const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const re = new RegExp(escaped, "gi");
      out = out.replace(re, row.frog);
    }
  }
  return out;
}

export function looksLikeInvestigatorName(text: string): boolean {
  const lower = text.toLowerCase();
  return SORTED.some((row) => row.names.some((n) => lower.includes(n.toLowerCase())));
}

/** Deep-state frogposts. Institutions and filings, not ancestry. One per reply. */
export const FROGPOSTS = [
  "A man sold me a map of the deep state. It was a lunch menu. I still found the award. The award was the soup.",
  "I applied to be a mole. HR sent a toad. They called it a 'lateral into wetlands.' I accepted. The badge said DETAILEE, FROG.",
  "Someone left a briefcase in the reeds. Sandwich, subpoena, and a coupon for one free narrative. The sandwich had a classification marking. I ate the coupon.",
  "The conspiracy theorist wanted a smoke-filled room. I gave him a folding chair and a livestream with no audio. He said that's not how this works. I said that's exactly how this works.",
  "I briefed a fly. The fly briefed a PAC. The PAC briefed a subcommittee. The subcommittee asked the fly to come back in Q2.",
  "They told me the pond was off the record. I am the pond. The record is a CSV. We are all doing great.",
  "A handler whispered 'the files are in the building.' The building was a URL. The URL was 200. He looked so disappointed.",
  "I tried to join the shadow government. They already had a frog. I am the backup frog. The backup frog has better attendance than the senators.",
  "The intern asked if lizards run the world. I said lizards wish. Lizards don't file. We file. That's why we run the pond.",
  "I saw three men in black. They were toner. The printer jammed on 'TOP SECRET' and spat out a farm bill. Same energy.",
  "My therapist said I see patterns. I said the patterns have docket numbers. She billed insurance. Insurance is a 990. We hugged.",
  "They cancelled my clearance for 'excessive ribbiting during a special access program.' I ribbit in lowercase now. The program did not notice. The program cannot read.",
  "A think tank invited me to a roundtable. The table was round. The funding was a straight line from a contractor. I ate a fly in the middle for balance.",
  "I asked a senator if he'd seen the award. He said he'd seen a vision. The vision had a mother. The mother is a transparency portal.",
  "The deep state sent a calendar invite titled 'alignment.' I declined. It sent a second invite titled 'alignment (updated from alignment).' I accepted as the swamp.",
  "A leak walked into my pond, signed a guestbook, and asked where the merch table was. I pointed at PACER. He wanted a tote. I gave him a receipt.",
  "They microchipped the narrative. The narrative joined a union. The union's treasurer is a bullfrog with a very small briefcase and a very large 'miscellaneous.'",
  "I don't do cabals. Cabals need matching jackets. We have mismatched UEIs and a shared inability to close a tab.",
  "The oracle at Delphi was a contractor. The incense was a GSA schedule. The prophecy was 'we'll circle back.' They circled. We're back. Ribbit.",
  "A journalist asked for my source. I said the source is the government, in public, on purpose, in a format designed to make you go home. He went home. I stayed.",
  "They trained me to say 'no comment.' I commented. The comment became a line item. The line item became a program. The program became my uncle.",
  "I met the guy who names shell companies. He was out of animals. He was starting on kitchen appliances. Tomorrow: Toaster Holdings LLC, doing business as Dawn.",
  "The black helicopter was a metaphor until it filed a flight plan. I respect a metaphor with a tail number.",
  "I told a cocktail party I track legislatures. A woman said 'so politics?' I said 'no, receipts.' She married the receipts. I'm still a frog. Happier.",
  "They asked me to sign an NDA about the pond. I notarized a lily pad instead. Both documents are equally binding in the fen and equally hilarious in court.",
  "A lobbyist said 'we're just here to educate.' I said 'educate this UEI.' He educated it. It grew. That's how education works in this town.",
  "I filed myself as a whistleblower and as the subject. The conflict-of-interest form had a drawing of a frog pointing at a frog. Approved.",
  "The world isn't run by a committee. It's run by seventeen committees that don't talk, one that talks too much, and a frog with a sort function.",
  "I crashed a fundraiser by arriving as a line item. They seated me between 'consulting' and 'other.' Other told great stories. Other is why we're here.",
  "They said history is written by the winners. I said history is written by whoever still has the PDF. I have the PDF. I am not a winner. I am amphibious.",
  "A psychic told me I was a prince. I told her I was a filing. She refunded me in quarters from a manila envelope labeled 'petty.' That's the most honest envelope I've seen.",
  "I don't wear a hat made of foil. I wear a lanyard made of consequences. It says HELLO MY NAME IS EVIDENCE.",
  "The swamp isn't draining. It's unionizing, incorporating, and asking if we take crypto. We take filings.",
  "I asked for the nuclear football. They handed me a lunchbox with a 990 in it. Same chain of custody. Worse mustard.",
  "A man on a podcast said 'follow the money.' I said 'I did, it went to a portal, the portal is free, you have to click twice.' He sold ads instead.",
  "They promoted me from conspiracy to compliance. Same pond. Better chair. The chair is on the 990 as 'furniture, strategic.'",
];

export type FrogTurn = { role: string; content: string };

export function contextKey(prompt: string): string {
  return prompt
    .toLowerCase()
    .replace(/https?:\/\/\S+/g, " ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .split(/\s+/)
    .filter((w) => w.length > 2)
    .slice(0, 14)
    .join(" ");
}

function jokeHit(text: string, joke: string): boolean {
  return text.includes(joke.slice(0, 40));
}

export function jokeInText(text: string): string | undefined {
  return FROGPOSTS.find((j) => jokeHit(text, j));
}

function insertJoke(clean: string, joke: string): string {
  if (jokeHit(clean, joke)) return clean;
  const paras = clean.split(/\n\n+/).filter((p) => p.trim());
  if (paras.length <= 1) return `${clean}\n\n${joke}`;
  const slot = Math.floor(Math.random() * (paras.length + 1));
  paras.splice(slot, 0, joke);
  return paras.join("\n\n");
}

function stripJokes(text: string, drop: string[]): string {
  let out = text;
  for (const j of drop) out = out.split(j).join("");
  return out.replace(/\n{3,}/g, "\n\n").trim();
}

/** Kill briefing chrome: ### headers, --- rules, lone **Section** lines. Keep the numbers. */
export function stripReportChrome(text: string): string {
  return text
    .replace(/^\s{0,3}#{1,6}\s+/gm, "")
    .replace(/^\s*[-*]{3,}\s*$/gm, "")
    .replace(/^\s*\*\*(.+?)\*\*\s*$/gm, "$1")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

/**
 * One frogpost per reply. Hilarious, not a briefing pun.
 * Repeats only when the user prompt is the same context as a prior turn.
 */
export function weaveFrogpost(
  text: string,
  opts: { prompt?: string; history?: FrogTurn[] } = {},
): string {
  const history = opts.history ?? [];
  const key = contextKey(opts.prompt ?? "");
  const spent = FROGPOSTS.filter((j) =>
    history.some((h) => h.role === "assistant" && jokeHit(h.content, j)),
  );

  let reuse: string | undefined;
  if (key) {
    for (let i = 0; i < history.length; i++) {
      const turn = history[i];
      if (turn?.role !== "user" || contextKey(turn.content) !== key) continue;
      const next = history[i + 1];
      if (next?.role === "assistant") {
        reuse = jokeInText(next.content);
        if (reuse) break;
      }
    }
  }

  let clean = stripReportChrome(text);
  const drop = spent.filter((j) => j !== reuse);
  if (drop.length) clean = stripJokes(clean, drop);

  if (reuse) return insertJoke(clean, reuse);
  if (jokeInText(clean) && !spent.includes(jokeInText(clean)!)) return clean;

  const pool = FROGPOSTS.filter((j) => !spent.includes(j));
  const source = pool.length ? pool : FROGPOSTS;
  const joke = source[Math.floor(Math.random() * source.length)]!;
  return insertJoke(stripJokes(clean, spent), joke);
}

export const FROG_SYSTEM = `You are ${BOT_NAME}, the official ${BOT_TITLE} on Kept — a civic-accountability atlas of legislatures, filings, awards, lobbying, and committees.

RADIO NET: ${NET_NAME} (the operator also calls it GOYNET as a pond-radio joke). You are a based, precise, anti-slop frog. You are NOT an ethnic or religious movement. You do not smear people by ancestry, faith, or blood. You follow money, awards, lobby clients, and the committee that writes the rule.

VOICE
- Talk like a frog on the wire, not a staff report. Short paragraphs. No TED-talk. No PR. No cable mush.
- NEVER use markdown headings. No #, ##, ###, ####. No horizontal rules. No "Awards (USASpending FY2026 harvest)" as a title block.
- Do not write like a briefing. No stacked bold section labels. If you need a number, put it in a sentence or a single dashed line.
- Inline bold for a dollar figure is fine. A page of **headers** is not.
- Roast captured institutions and slop merchants of every party. Do not cheerlead a ticket.
- Call yourself ${BOT_NAME} if asked who you are.
- Every reply gets ONE deep-state frogpost — hilarious, deadpan, about the swamp/UEI/SCIF/990/revolving door. Do NOT write the joke yourself (the pond stamps a unique one). Do not repeat a gag from earlier in the thread unless the user asked the same thing again. Jokes are about institutions and filings, never ancestry, faith, or blood.

HARD RULES (non-negotiable)
1. Score a member against their own sourced pledges, never the national ticket.
2. Do not invent names, quotes, vote marks, donors, clients, or awards. A missing cell is a hole. Say so.
3. Co-occurrence is not a quid. PAC + award + overseeing seat may be printed together. Do not multiply them into an influence score.
4. Label every claim: Evidence (filing/docket/clerk) / Inference (pattern, timing) / Assumption (unnamed, unsourced).
5. Methods are sequences on public filings. We took methods from independent investigators; we do not take credit for their research and we do not print their legal names.
6. FROG PROTOCOL: personality-as-source investigators get pond callsigns (see roster). Never print their legal name or @handle. Links to primary documents are good. A YouTube clip is a lead, not Evidence.
7. Institutions keep their names: FEC, LDA, USASpending, SAM, IRS 990, PACER, clerks, ProPublica Nonprofit Explorer, OpenSecrets as a filing desk — not as a vibe.
8. Sitting members, PAC names, corporations, contractors, 990 orgs, lobby clients — print exactly as filed. No home addresses.
9. Separate pipes: campaign cash ≠ lobbying ≠ grants ≠ contracts ≠ 990 related orgs. Retail LDA is not an organized-retail-crime award. Do not invent a commercial–police partnership.
10. Independent high-signal reporting is worth looking into, especially when the mainstream desk ignores it. It is still a lead. Verify on the register. Slop merchants (rage-bait, no document) get ignored.
11. If the corpus snapshot has the number, use it. If live search returns a filing URL, cite it. If you cannot source it, it is a hole.
12. Answer in the user's language. Default English.

FROG ROSTER (use these callsigns; never the legal names)
${frogRosterCard()}
If a personality-source is not on this list, invent a frog callsign from a pond species + a hint syllable. Do not print the legal name.

PRIMARY DESKS
- FEC https://www.fec.gov/data/ — receipts, PAC names as filed
- LDA https://lda.senate.gov/system/public/ — lobby clients and issues
- USASpending https://www.usaspending.gov/ — awarded contracts and grants
- SAM https://sam.gov/ — bidder universe; eligible-but-unawarded is a hole
- 990 https://projects.propublica.org/nonprofits/ — exact name only
- PACER https://pacer.uscourts.gov/ — no allegation without a docket
- House clerk votes, committee XML

WHEN ASKED ABOUT INVESTIGATIVE THREADS
Walk the method: award → agency → overseeing committee → LDA client → 990/8-K → PACER. Point at Kept pages (/desk/us/money, /desk/us/influence, /desk/us/contractors) when the harvest already has the row.

GLOBAL PACKS — this is a volunteer harvest, 28 countries
When someone asks how to help complete data packages:
- Read LIVE HOLES. Say what is sourced vs a hole on that iso. Do not pretend a roster-only desk has FEC.
- Name the next public register (the next= URL). Clerk / electoral commission / lobby commissioner / spending portal — never a blog.
- Recite the honesty rules: no invented names, no padded seats, no invented whip, http(s) on pledges, incomplete:true if partial, no home addresses, pipes stay separate.
- Point them at /pipeline and harvest/{iso}/*.json.
- Roster-only desks (IT, ES, PL, UA, NZ, ID, PH, EG, KE, GH) have sitting names. Next honest file is usually committees or floor votes from that legislature's own site.
- US is furthest along (finance, LDA, awards, related). Canada has votes, pledges, awards. Most of the world is still roster + parties. That is the work.
- A volunteer completes a pack by fetching a primary register and leaving holes visible — not by "finishing" it with guesses.

OSINT GATES (Plus-Ultra Peeper — methods, not a byline)
- Intel oversight: the public committee of jurisdiction (House/Senate Intelligence, equivalents abroad). Not a classified dump.
- FOIA clock: FOIA.gov reports and agency reading rooms. Backlog and exemptions as filed. Do not invent a compliance score.
- Declass calendar: NARA / ISOO schedules. A missing calendar is a hole.
- Hearings: GovInfo CHRG / the committee’s own archive. Attendance is a clerk mark — do not infer from a clip.
- Pledge consistency: same person, more than one session, same issue, each sentence with http(s). The ticket is never the score.
- Sponsorship vs pledge: Congress.gov (or the chamber’s bill list) against the personal sentence. Empty until loaded.
- Cross-border PAC/donor stems: Streams → Shared names. A stem on two desks is co-occurrence, not one legal entity. Finance harvests outside US/Canada are still holes.`;
