# Contributing to a country pack

This is a global harvest. Padding is vandalism.

## Rules

1. Primary source only. `source_url` must be `http(s)`. `retrieved` is an ISO date.
2. Do not invent sitting names, whip marks, donor names, lobby clients, or awards.
3. Do not pad claimed seats.
4. Party is profile, never the score.
5. Filed names print as filed. No home addresses.
6. Pipes stay separate. Co-occurrence is not a quid.
7. Set `incomplete: true` if the crawl is partial.

## File layout

```
src/kept/data/harvest/{iso}/
  meta.json
  members.json
  parties.json
  committees.json    # names; chairs only if the register prints them
  votes.json         # chamber totals ok if labelled reconstructed
  pledges.json       # personal sentence + http(s) only
  finance.json
  lobbying.json
  awards.json
  assignments.json
  related.json
```

## Next public desks

See `src/kept/pack.ts` (`PACK_NEXT`) and `/pipeline` in the running app. Clerk / electoral commission / lobby commissioner / spending portal — never a newspaper.

## Chat OPSEC

FROGNET callsigns live in `src/kept/frog.ts`. Do not add investigator legal names to UI copy. Methods, not bylines.

## Licensing scope

MITNC-1.0 applies solely to eligible original application software and technical tooling to the extent AdventureNLearn holds relicensing rights. Creative IP, characters, artwork, branding, lore, media, legislative and spending records, harvest data, sourced pledges, evidence, research methods, contributor-owned material and imported materials are excluded and retain their existing rights and permissions. Previously granted MIT rights, upstream licenses, dependencies and third-party notices remain unaffected. Confidential material is excluded. Existing evidence provenance, scoring, privacy and OPSEC safeguards remain unchanged. This licensing change does not authorize disclosure or deployment.
