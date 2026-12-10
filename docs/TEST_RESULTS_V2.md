# Test results — 2.0.0-rc.2

## What this is
**All results are SIMULATED**: Node 22 + jsdom + fake IndexedDB + mocked microphone and speech synthesis; headless Chrome screenshots at 390×844. **They do not replace the acceptance on my iPhone** (`IPHONE_CHECKLIST.md`). Nothing was run on a real device: microphone permissions, screen lock/background, installed home-screen mode, offline install and a real update from an installed older version are untested on a phone.

## Result
**660 tests passed, 0 failed** (rc.1: 655).

Changes in the suite for rc.2: tests relying on the plain-text "February 2027" of HR04 now check the dynamic field `{available_from}` in HR01 (follow-up) and HR04 (answer, shadowing), that the personal field changes both texts, that ids are kept, and that the scanner still detects a hard-coded date in an imported batch; Interview Ready tests now require 100% of the questions answered (case 6 of 7 refused); new test: the linguistic feedback card is present in the debrief of a complete simulation.

| Group | Passed | Failed |
|---|---|---|
| T01 curriculum / content | 3 | 0 |
| T02 annotations | 3 | 0 |
| T03/T05 failed + interrupted writes (BUG-03) | 4 | 0 |
| T04 concurrency | 1 | 0 |
| T06-T09 microphone (mock MediaRecorder) | 6 | 0 |
| T09 comparison accuracy (BUG-01) | 4 | 0 |
| T11 blind shadowing (BUG-02) | 4 | 0 |
| T12 pause/resume (BUG-06) | 3 | 0 |
| T13 metrics (BUG-07) | 2 | 0 |
| T14 spaced repetition | 6 | 0 |
| T15 backup migration | 5 | 0 |
| T16 recording library + reopen | 4 | 0 |
| T17 feedback | 2 | 0 |
| T18 authentic audio schema | 2 | 0 |
| T19-T21 service worker (simulated in Node vm, not a browser) | 7 | 0 |
| regression of 1.2 behaviors | 4 | 0 |
| N01/N02 navigation to day 30, end of programme | 7 | 0 |
| N03 backup / restore of days 8–30 (real export serializer, Node Blob + | 8 | 0 |
| N04 recordings attached to new days (mic mock) | 3 | 0 |
| N05 spaced repetition over several weeks (controlled clock) | 5 | 0 |
| N06 authentic source selection | 9 | 0 |
| N07 fallback when the authentic source is unavailable | 6 | 0 |
| N08 segment synchronization (fake clock on a fake audio element) | 11 | 0 |
| N09 original → my recording with authentic audio; simultaneous recordi | 4 | 0 |
| N10 backup compatibility: files produced by the REAL Phase 1.2 and Pha | 12 | 0 |
| N11 curriculum consistency and automatic content validation of the 30  | 10 | 0 |
| N12 the day count is dynamic: extending the curriculum to 90 days need | 8 | 0 |
| N13 sources.json validation (extended schema) | 5 | 0 |
| N14 service worker: authentic audio offline (simulated caches; real of | 7 | 0 |
| N15 tools/check_sources.js (author tool) | 4 | 0 |
| Y01 YouTube link parsing | 6 | 0 |
| Y02 transcript and timestamp parser (never invents a timestamp) | 8 | 0 |
| Y03 storage, validation, backup | 9 | 0 |
| Y04 embedded player lifecycle (mock YouTube API) | 9 | 0 |
| Y05 shadowing engine on the video (levels, segment end, loop, speed, s | 8 | 0 |
| Y06 A/B loop markers when there are no timestamps | 5 | 0 |
| Y07 embedding blocked, offline, fallbacks | 7 | 0 |
| Y08 recording and comparison with the original | 6 | 0 |
| Y09 the five steps, Quick Session, day 30, rest of the app | 9 | 0 |
| Y10 constraints: no key, no download, service worker | 5 | 0 |
| P01 content: 30 days, facts, no invented claims | 12 | 0 |
| P02 three session lengths (10 / 20 / 40 min) | 8 | 0 |
| P03 mode switch keeps General English data; same topic for every lengt | 4 | 0 |
| P04 any length completes the day; no penalty | 6 | 0 |
| P05 assistance levels (see C03 for the full set) | 3 | 0 |
| P06 interview questions and mock interview bank | 10 | 0 |
| P07 recording in the new steps | 3 | 0 |
| P08 feedback step in Professional mode | 6 | 0 |
| P09 backup, restore, old backups | 2 | 0 |
| P10 reuse of shadowing, YouTube link, existing steps | 6 | 0 |
| P11 iPhone / PWA / offline constraints (static) | 4 | 0 |
| C01 every question has a complete coaching entry (coverage audit) | 4 | 0 |
| C02 reference answer is available without recording, offline, and is n | 9 | 0 |
| C03 three assistance levels: recommended by day, never locked | 11 | 0 |
| C04 per-question attempts: record, replay, second attempt, compare | 7 | 0 |
| C05 feedback import: tolerant parsing, strict validation, graceful err | 10 | 0 |
| C06 feedback workflow: transcript, prompt, import, Reference vs Improv | 18 | 0 |
| C07 live transcription: experimental, off by default, never blocks rec | 7 | 0 |
| C08 migration and data preservation | 4 | 0 |
| C09 General Speaking Lab and Professional steps use the same card | 11 | 0 |
| C10 honesty guards on the content | 8 | 0 |
| C11 no regression in the existing features (spot checks) | 6 | 0 |
| C12 content reliability: no unconfirmed personal claim in Professional | 2 | 0 |
| C13 microphone lifecycle (SIMULATED: mocked getUserMedia/MediaRecorder | 10 | 0 |
| C14 microphone hardening (SIMULATED: mocked getUserMedia/MediaRecorder | 17 | 0 |
| C15 update keeps user data (SIMULATED: v1.5.0 page then this build on  | 10 | 0 |
| V01 content integrity | 11 | 0 |
| V02 professional facts guard (active content and code) | 7 | 0 |
| V03 sections, labels, navigation | 10 | 0 |
| V04 levels, model first, recording hooks | 9 | 0 |
| V05 recording uses the existing microphone code; data goes to the same | 5 | 0 |
| V06 self-assessment and mastery from unassisted attempts | 7 | 0 |
| V07 reviews: adaptive and capped | 5 | 0 |
| V08 content batches: import without code change, validation, persisten | 9 | 0 |
| V09 daily session engine | 8 | 0 |
| V10 simulator | 9 | 0 |
| V11 vocabulary | 5 | 0 |
| V12 migration and data preservation (existing data, recordings, favour | 4 | 0 |
| V13 backup round trip keeps V2 data and V2 recordings | 2 | 0 |
| V14 validation of V2 state and old backups | 2 | 0 |
| V15 audio lifecycle with the new navigation (SIMULATED) | 8 | 0 |
| V16 offline shell and content | 2 | 0 |
| V17 R1 -> R2 update keeps progression; semi-guided fallback | 6 | 0 |
| V18 R3 integration (SIMULATED) | 19 | 0 |
| V19 R4 General English (SIMULATED) | 25 | 0 |
| V20 transcript, manual entry, imported feedback, corrected version, at | 16 | 0 |
| V21 optional automatic transcription never blocks the recording (SIMUL | 5 | 0 |
| V20b session focus survives a restart (fix of an alpha.4 gap) | 1 | 0 |
| V22 B1 backup carries content batches and versions (SIMULATED) | 9 | 0 |
| V23 B2 personal fields and fixed facts in content (SIMULATED) | 12 | 0 |
| V24 B4 interview readiness vs single-question mastery (SIMULATED) | 22 | 0 |
| V25 R5 programme: days, objectives, levels, mocks, completion (SIMULAT | 13 | 0 |

## Non-regression
R1–R4 contents and ids intact; R5 content files byte-identical to R3/R4/R1; microphone tests C13, C14, V15 green (microphone code unchanged); recordings, notes, favourites, progression and backup/restore preserved; programme, session, mock, completion and readiness tests (V25, V24).

## Not tested
All of `IPHONE_CHECKLIST.md` on a real iPhone; performance with many recordings on an older phone; real service-worker update from an installed version.
