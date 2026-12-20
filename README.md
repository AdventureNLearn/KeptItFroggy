# KeptItFroggy

Civic-accountability atlas of **28 legislatures**. Sitting names, public filings, awards, lobbying, committees. A hole stays a hole.

Radio net: **FROGNET** (operators also call it GOYNET — a pond-radio joke, not an ethnic movement). The Citizen Accountability Bot is **PEPEous MAXXimus**. Investigator legal names stay off the pad. Pond callsigns only. Filed entities — PACs, contractors, 990 orgs, lobby clients — print as filed.

## Honesty

- Score a member against their **own sourced pledges**, never the national ticket.
- Do not invent sitting names, whip marks, donors, lobby clients, or awards.
- Do not pad claimed seats. 338 of 343 stays 338.
- Co-occurrence is not a quid. PAC + award + overseeing seat may print together. Do not multiply them into an influence score.
- Separate pipes: campaign cash ≠ lobbying ≠ grants ≠ contracts ≠ 990.
- Methods are sequences on public registers. We took methods. We do not take credit for anyone’s research.

## Desks

Phase 0 (sitting roster) is done on all 28. Later phases fill only from filings.

| Focus | Furthest along |
| --- | --- |
| US | finance, LDA, USASpending awards, after-award 990/LDA |
| CA | committees, some votes, thin pledges, some awards |
| BR / GB / FR / ES / DE | some committees or votes |
| Most of the world | roster + parties. That is the work. |

Roster-only (names done, next file is usually committees or floor votes): IT, ES, PL, UA, NZ, ID, PH, EG, KE, GH.

## Run

```bash
npm install
cp .env.example .env   # optional XAI_API_KEY for Ask the pond
npm run dev            # http://127.0.0.1:8080
npm test
```

TanStack Start + Vite. Harvest JSON lives at `src/kept/data/harvest/{iso}/*.json`.

## Help complete a pack

1. Pick an iso from `/pipeline`.
2. Fetch a **primary** register (clerk, electoral commission, lobby commissioner, spending portal). Never a blog.
3. Write `harvest/{iso}/{committees|votes|pledges|finance|lobbying|awards}.json`.
4. Put an `http(s)` `source_url` and an ISO `retrieved` date on the file.
5. `incomplete: true` if the crawl is partial. A partial file beats a fake complete one.
6. Personal pledges score only with an `http(s)` URL. Chamber totals may be reconstructed and must be labelled. Member-level votes wait for a clerk or Hansard.

Ask the in-app frog: *How do I help complete the data packages?*

## Streams

Pick up to eight desks, then the tracking themes: pipes, shared names, regulatory ties, infrastructure, retail-crime awards, intel/FOIA. Shared names are folded-stem co-occurrence — not the same legal entity, not a score.

Intel / FOIA gates (public only): committee of jurisdiction, [FOIA.gov](https://www.foia.gov/) clock, [NARA declass](https://www.archives.gov/declassification) calendar, [GovInfo hearings](https://www.govinfo.gov/app/collection/CHRG). No clearance. No invented attendance.

## License

[MITNC-1.0](LICENSE-MITNC) (LicenseRef-MITNC-1.0) for eligible original software. Historical MIT terms: [LICENSE](LICENSE). Harvest rows are public records, names as filed.

MITNC-1.0 applies solely to eligible original application software and technical tooling to the extent AdventureNLearn holds relicensing rights. Creative IP, characters, artwork, branding, lore, media, legislative and spending records, harvest data, sourced pledges, evidence, research methods, contributor-owned material and imported materials are excluded and retain their existing rights and permissions. Previously granted MIT rights, upstream licenses, dependencies and third-party notices remain unaffected. Confidential material is excluded. Existing evidence provenance, scoring, privacy and OPSEC safeguards remain unchanged. This licensing change does not authorize disclosure or deployment.
