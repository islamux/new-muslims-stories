# TODO — Batch 5 (six new Muslims)

Started 2026-12-13 on branch `feat/content-batch5-stories` from `main` (`1eb8ee5`, 105 story pairs).
Process: `docs/workflow-add-new-muslims.md`. Prior batch records: `todo.md`, `todo-batch-3.md`, `todo-batch-4.md`.

## Step 0 — State check

- [x] `docs/existing-muslims.md` read: 105 existing (104 `*-story` pairs + `joram-van-klaveren` pair)
- [x] EN/AR pair count equal, no orphans (`104` = `104`)
- [x] No open PRs; no other in-flight content branch
- [x] Branch `feat/content-batch5-stories` created from `main` before any edit

## Step 1 — Candidate shortlist + 4-surface duplicate check (owner approved all 6)

| Candidate | Birth / Alt Names | Country | Previous religion | Verdict |
| --- | --- | --- | --- | --- |
| Abdullah Quilliam | William Henry Quilliam; Haroon Mustapha Leon | United Kingdom | Christianity | ACCEPTED |
| Lady Evelyn Cobbold | Evelyn Murray; Zainab Cobbold | United Kingdom | Christianity | ACCEPTED |
| Umar Mita | Ryoichi Mita | Japan | Buddhism | ACCEPTED |
| Zaid Shakir | Ricky Mitchell | United States | Christianity (Baptist) | ACCEPTED |
| Aminah Assilmi | Janice Huff | United States | Christianity (Southern Baptist) | ACCEPTED |
| Danny Blum | — | Germany | Christianity | ACCEPTED |

Dedupe notes (all four surfaces: index, aliases/birth names, `rg` full-text of `src/stories/`, prior `todo*.md`):

- `shakir-story` is an unrelated French student, not Zaid Shakir, who appears only as a passing mention in `hamza-yusuf-story`.
- `alexander-russell-webb-story` is a different 19th-century convert (American diplomat), not Quilliam.
- Existing Japan stories (`asia-story`, `kaim-story`, `kamal-okuda-story`) and Germany stories (`kristiane-backer-story`, `murad-hofmann-story`) are different people.
- `marmaduke-pickthall-story` already exists; Pickthall appears in the Cobbold story only as a friend.

Dropped at screening:

- [x] Dawud Wharnsby → DROPPED (later public Unitarian Universalist affiliation makes the conversion narrative ambiguous)

## Stories (3 pilots + 3 remaining)

Pilots (approved by owner on 2026-12-13, including the two hard passages below):

- [x] `abdullah-quilliam-story` (.md + -ar.md) + public-domain image
- [x] `umar-mita-story` (.md + -ar.md) — NO IMAGE
- [x] `aminah-assilmi-story` (.md + -ar.md) — NO IMAGE

Remaining wave:

- [x] `evelyn-cobbold-story` (.md + -ar.md) + public-domain image
- [x] `zaid-shakir-story` (.md + -ar.md) + public-domain portrait used as `profilePhoto` only
- [x] `danny-blum-story` (.md + -ar.md) + CC BY-SA 3.0 image with credit line

Hard passages kept on owner approval: Quilliam's 1908 divorce scandal; Assilmi's custody ruling.

## Images

All four source files were checked against the SHA-1 recorded on their Commons file pages before conversion.

- [x] `public/images/stories/abdullah-quilliam.webp` — Commons `File:William Henry Quilliam.jpg`, 1889, public domain, 400×475
- [x] `public/images/stories/evelyn-cobbold.webp` — Commons *Tatler* (Dec 1914) portrait, public domain, 367×530. The file page carries only the US tag; the photographer is unnamed and the print dates from 1914.
- [x] `public/images/stories/zaid-shakir.webp` — Commons `File:Imam Zaid Shakir.jpg`, released into the public domain by its uploader (own work, 2009), 333×500. Too small for the 768px story hero, so it is set as `profilePhoto` only, with no `image`.
- [x] `public/images/stories/danny-blum.webp` — Commons `File:Danny Blum 2014.jpg`, Jarlhelm, CC BY-SA 3.0, 836×1152. Credit line at the end of the EN and AR stories; the converted copy is shared under the same licence.
- [x] `umar-mita` and `aminah-assilmi` omit `image`/`profilePhoto` (no free-licence portrait found)
- Not used: Commons `File:Imam Zaid Shakir in Oakland, 2011-04-09.jpg` (CC BY-SA 3.0, 1352×1924, but a microphone stand crosses the face) and the Festival of Faiths group photo (CC BY 2.0, no caption places him in the frame).

## Sources (per story)

- **Abdullah Quilliam** — Wikipedia; British Library *Untold lives* (8 Aug 2023); Victorian Web introduction (citing Gilham and Geaves); Abdullah Quilliam Society "About" page and its translation of his 1928 Cairo lecture "Half a Century of Islam in England" (the ferry to Tangier, the café conversation, his reading, the newspaper dispute, the hostility). Converted 1887, aged 31. Died 23 April 1932.
- **Umar Mita** — Arab News "Umar Mita: Japanese translator of Qur'an" (27 Apr 2012); English, Arabic and Japanese Wikipedia. No primary source reached. Arab News gives his age at conversion as 49 and says he died in 1976; the death year contradicts all three Wikipedias (29 May 1983), so `age` is omitted. Earlier translations by non-Muslims: 1920, 1937, 1950, 1957. His text completed 1968; first edition 10 June 1972; revised edition 1982.
- **Aminah Assilmi** — her first-person account (Muftisays); SoundVision "Who was Aminah Assilmi?"; IslamiCity / *Fountain Magazine* obituary (7 Mar 2010); Wikipedia. Accepted Islam 21 May 1977. `age` omitted (only the birth year is known). Single-source items: the custody ruling and the change to Colorado law (Fountain/IslamiCity); the 1993 "rape as a war crime" campaign (SoundVision).
- **Lady Evelyn Cobbold** — her introduction to *Pilgrimage to Mecca* (1934, reprinted in *The Islamic Review*, Jan 1935); William Facey, "From Mayfair to Makkah" (*Saudi Aramco World*, 2008); Woking Muslim Mission pages (obituary, burial); Arab British Centre; *The National*. `date` and `age` omitted: she wrote that she could not name the moment, the BBC and Facey say the date is unknown, and letters of 1914–15 already call her "Lady Zainab". Which Pope she met is not documented. Her denomination of upbringing is not documented. Her death is given as 25 or 26 January 1963, so the story says January 1963.
- **Zaid Shakir** — PBS *Bill Moyers Journal* (2007 profile and transcript); *East Bay Express* (2009); Zaytuna College biography; Berkeleyside (23 Aug 2010); Wikipedia. Converted 1977 while in the US Air Force. `age` omitted (birth month from Wikipedia only). Not used: "co-founded the Zaytuna Institute in 1996" — the sources opened credit Hamza Yusuf with the 1996 institute and Shakir with joining it in 2003. Note that `hamza-yusuf-story` follows Wikipedia's wording on this point.
- **Danny Blum** — *Nürnberger Zeitung* / nordbayern.de (8 Jan 2015); *BILD* (26 Jan 2015, and the 8 Jan 2017 interview); Eintracht Frankfurt official site; DFB data center; Wikipedia. Converted from Christianity in summer 2014, a few weeks before his 1. FC Nürnberg contract and his knee injury. No source gives a Muslim name. Quotations translated from German. Not used: "Sunni Islam" (German Wikipedia; absent from the article it cites) and a 2016 *BILD* brief giving the year as 2015. Career details after 2021 are left out as too changeable.

## Docs / Verify / Ship

- [x] Owner reviewed and approved the three pilots for style and tone (2026-12-13)
- [x] `node scripts/regenerate-doc-indexes.mjs`; `_Total Muslims: 111_`, additions only
- [x] Slug-pairing check: 110 EN + 110 AR `-story` files (+ joram pair = 111 stories)
- [x] `node scripts/audit-ar-stories.mjs` — none of the six new `-ar.md` files flagged; the report file was left as committed
- [x] `pnpm exec tsc --noEmit`
- [x] `pnpm format:check`
- [x] `pnpm lint`
- [x] `pnpm test`
- [x] `pnpm build`
- [ ] Commit on `feat/content-batch5-stories`, `--no-ff` merge into `main`
- [ ] Final item: run the finish-work flow — gates in order, owner confirmation BEFORE merge; check off only when shipped
