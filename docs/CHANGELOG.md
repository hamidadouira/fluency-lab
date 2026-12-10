# Changelog

## 2.0.0-rc.2 — release candidate for the final iPhone acceptance (NOT validated as final)
No new content, no new feature, no redesign. Decisions of ChatGPT applied:
- **Facts patch R5 (`R5_FIXED_FACTS_PATCH.json`)** integrated: HR01 (follow-up) and HR04 (answer, shadowing) now use the dynamic field `{{available_from}}` instead of "February 2027" in plain text. Ids and progression unchanged; the default value still comes from the config (`personal_defaults`), your personal field overrides it. The "Facts written inside content" report no longer lists them.
- **Interview Ready:** the 80% threshold is replaced by **100% of the mock's questions answered**. Other criteria unchanged: two different mocks on two different days; at least one technical or mixed mock; 4/5 minimum on every applicable dimension; at least two follow-ups answered aloud without assistance; no unresolved material factual error.
- **Mock classification validated:** A recruiter; B, C, D technical; E mixed. **Hiding the solution of "Attempt before solution" challenges before the first attempt: validated.**
- **Linguistic feedback after a full simulation:** confirmed and now covered by a test: in the simulation debrief every recorded answer has the "Transcript and feedback" card (transcript, imported assistant corrections, natural version, comparison).
- Docs: Interview Ready criteria, iPhone checklist section F (HR01/HR04 now follow "Available from"), backlog B6 (version).
- Cache `flab-shell-v2.0.0-rc.2`. Microphone code, state format, R1–R4 contents unchanged.

## 2.0.0-rc.1 — release candidate, NOT validated as final (iPhone acceptance pending)
Content R5 closes the pedagogical scope: 102 professional questions, 30 General English lessons, 18 challenges, 116 patterns, 30 days, 5 mocks, 3 session formats. No pedagogical text was written or changed here: `content.json`, `general_english.json`, `language_patterns.json` of R5 are byte-identical to R3 / R4 / R1.

**Programme (`programme.json`, version 2.0-programme-r5)**
- 30 structured days drive the daily session. Each day's General English lesson, career question, technical question and challenge are the ones of the programme (previously the engine took the first item of each domain). Today shows "day N of 30", the theme and the three objectives.
- Each block shows the day's exercise instruction ("Shadow and paraphrase", "60–90 second answer", "Explain with an example", "Attempt before solution") and the recommended assistance level. A question you have not read yet still starts with its model (model-first rule): the level applies once you have read it. For a challenge whose exercise is "Attempt before solution" the solution stays held back until your attempt.
- Quick / Standard / Intensive are time budgets (10 / 30 / 60 min), not timers; a session can be paused and resumed; a short session counts; no catch-up debt. Recall takes the due reviews (cap 12, due first) plus the day's reviews.
- Follow-ups block now covers the day's General, career and technical items.
- **Debrief = correction loop**: replay your last attempt, transcript and imported assistant corrections (card opens), or "compare with the model" and "mark feedback as pending" if no assistant is available, record again without reading, reusable phrases; plus a summary of the session's self-ratings.
- A session finished on day N moves to day N+1. At the end of day 30 the app shows **Programme complete** and a targeted consolidation (your weakest programme items); there is no day 31, sessions then target the remaining gaps.

**Mock interviews and Interview Ready (PROGRAMME.md)**
- Five mocks A–E; schedule day 7 A, 14 B, 21 D, 27 C, 29 E shown in Today and Simulator.
- "Short on time?" replaces today's session by a mock. A mock started from the Simulator never moves the day; only the explicit replacement does, and only when the simulation is saved.
- Rubric 1–5 on six dimensions (labels from PROGRAMME.md), technical accuracy N/A for recruiter-only questions (left out, never zero), checkbox "unresolved material factual error", follow-ups answered aloud are counted.
- **Interview Ready** (self-assessment, not a certified level): two distinct mocks on different days, one technical or mixed; every applicable dimension 4+; no unresolved factual error; 2+ follow-ups answered per mock; at least 80% of questions answered; the latest result of each mock is judged. Earlier 1–3 simulations stay in history and do not count. Criteria are in config `interview_ready` and shown to the person.

**Backlog B1–B4:** carried from alpha.5 (full backup incl. batches, personal fields, linguistic correction, simulations → Interview Ready) and adapted to R5 as above. `Question Ready` (single question) vs `Interview Ready` (complete interview) remain separate.

**Unchanged:** microphone code (1.6.5), ids, recordings, notes, favourites, progression; state format additive (`v2.pc` = programme completed). Cache `flab-shell-v2.0.0-rc.1`.

**Fix:** a bug in my own first rc.1 build — duplicate identifier `v2Day` — was caught by the suite before delivery (not present in any delivered version).


## 2.0.0-alpha.5 — intermediate version, NOT a final release (baseline alpha.4 validated)
**Speaking feedback (P1/B3)**
- New card "Transcript and feedback (optional)" under every recording (My Career, Technical, Daily English, session follow-ups). Record, then optionally: type/paste/dictate the transcript; try experimental auto-transcription (off by default, never required, never blocks or delays the recording); copy a prompt for your own assistant; paste its JSON answer; see errors split into grammar / vocabulary and style suggestions, the natural version of your answer, then practise that version sentence by sentence and record a new attempt; compare attempts (transcript measures and what the assistant flagged per attempt, and audio first/last).
- The app never produces a correction by itself. Pronunciation/fluency are not judged; nothing is scored.
- Stored per attempt in your data (included in the backup). The prompt asks for a grammar/vocabulary category; the import parser keeps it (validation only; the v1.6.x screens are unaffected).

**Backlog**
- B1: the backup now contains the imported content batches and the version of every loaded batch; restore reports differences; older backups still import and keep the device's batches; invalid batches inside a backup are skipped and reported.
- B2: personal-field defaults moved out of the code into the content config (`personal_defaults`); a personal field overrides, an emptied field stays empty, "Use the content default" restores. Content that writes a fact as plain text is detected and listed (Content and data; `FIXED_FACTS_REPORT.md`), never edited.
- B4: single-question top status renamed **Question Ready**; **Interview Ready** is now a separate judgement from the last full simulations (complete, follow-ups asked, six criteria rated, average), shown with its criteria in Simulator and summarised in Today. Thresholds are provisional and replaceable by config (`interview_ready`). Simulations now record follow-ups asked and questions answered.

**Fix**
- The General lesson chosen for a session was not kept when the state was reloaded (alpha.4); fixed.

**Unchanged:** microphone code (1.6.5), the pedagogical content R1–R4, state format (additive: `v2.fb`), service-worker logic (cache `flab-shell-v2.0.0-alpha.5`). Docs: backlog, known limitations and iPhone checklist rewritten for alpha.5 and R1–R4.

## 2.0.0-alpha.4 (content R4) — intermediate version, NOT a final release
- **R4 integrated:** 30 General English lessons GEN01–GEN30 (`general_english.json`, new schema). R3 content (102 questions, 18 challenges) and R1 patterns (116) are byte-identical to the previous delivery and unchanged.
- **Adapter:** the new `lessons` schema is converted on load into ordinary questions of the `english` domain, so the lessons use the same engine as the professional ones (model first, four assistance levels, shadowing, key points, follow-ups, vocabulary recall, practice steps, self-assessment, review schedule, recording and first/last comparison). The adapter also applies to a General English file imported later (Content and data); an invalid lesson is skipped and reported. `legacy_day` is kept as provenance only.
- **Today › Daily English** now opens the 30 new lessons (plus the 4 EN items). Lessons are labelled "Illustrative example · not a personal fact".
- **Archive:** the previous 30 General days (with their listening, pronunciation and comprehension exercises) and the previous Professional days are reachable from Today › More, unchanged. Their recordings, notes, favourites, history and progress are untouched. No mastery is transferred to the new lessons.
- Session engine: the "general" block now shows a General lesson (GEN lessons first, then by progress) instead of a redirect.
- My Vocabulary › Words: says how many more words are reachable by search when the list exceeds 200.
- Opening an archive screen now closes any open question first.
- No change to the microphone code, the state/backup format or the service-worker logic (cache `flab-shell-v2.0.0-alpha.4`). No pedagogical text was modified or generated.

## 2.0.0-alpha.3 (content R3) — intermediate version, NOT a final release
- Content batch R3 (cumulative): 102 questions (40 new: TECH001–TECH030, PROG001–PROG010), 18 challenges (9 new: CODE03, CODE04, CODE05, SQL03, SQL04, CASE05–CASE08). R1 patterns (116) kept. The 62 questions and 9 challenges of R2 are byte-identical in R3; ids, recordings, notes, favourites and progress are untouched.
- All 40 new questions have `basis: knowledge` and are labelled "Knowledge · not a claim about your past". They have `key_points`, so Semi-guided works on every question.
- Technical › Questions: new filter **All / Programming & Live Coding** (ids starting with PROG). Technical now lists 67 questions; the existing sections (Career 31, Today 4) are unchanged.
- Practical challenges: the solution can be consulted after a personal attempt. Before an attempt, Independent level offers "Show the solution (counts as assisted)"; after a recorded or rated attempt the button reads "Show the solution (after my attempt)".
- Fix of an alpha.2 gap: at Simulation level there was no way to open the model at all. After an attempt a button now opens it (the model stays hidden while you answer; rate first to keep the attempt unassisted).
- No change to microphone, state format, backup format or service-worker logic (cache name bumped to `flab-shell-v2.0.0-alpha.3`). No pedagogical text was modified.

## 2.0.0-alpha.2 (content R2)
- Content batch R2 (cumulative): 62 questions (17 new), 9 challenges, `key_points` on every question, so Semi-guided is now real. R1 patterns kept. All R1 ids and texts verified identical; progress, favourites, notes and recordings are untouched (ids stable).
- New basis value `knowledge` recognised (5 items) and labelled as knowledge, not a claim about your past.
- Question without `key_points` (future batches): Semi-guided stays disabled with the explanation.
- No change to the microphone code, state format or service-worker logic (cache name bumped).

## 2.0.0-alpha.1 (technical base, NOT a final release)
Built on 1.6.6. Content = R1 batch only. Not to be published as final before: next content batches, pedagogical validation, iPhone acceptance.

**New**
- Five tabs: Today · My Career · Technical · Simulator · My Vocabulary. Daily English (the 30 existing days) and Progress are reached from Today; Practical Challenges sit inside Technical.
- Versioned content system: R1 batch bundled (45 questions, 9 challenges, 116 patterns) + import of new JSON batches, programme and section config without code changes. Imported batches persist on the device.
- Question card with four assistance levels (Guided, Semi-guided, Independent, Simulation). New questions always start with the model; recording unlocks after the model was read or heard. Semi-guided uses `key_points` and says "not available yet" when absent.
- Every item is labelled: your experience / experience and preference / knowledge (not a claim about your past).
- Self-assessment: 3 criteria for ordinary exercises (Content & structure, Fluency, Vocabulary), 6 for full simulations. Status (Discovered, Practised, Independent, Interview Ready) comes from self-rated, unassisted attempts, never from the number of recordings.
- Adaptive review at 1 / 3 / 7 / 14 days: "again" returns tomorrow; at most 12 items offered at once; late items wait without penalty.
- Session engine (Quick 10 / Standard 30 / Intensive 60) driven by a programme file; resumable; free practice until a structured programme is imported.
- Simulator: Mock A and Mock B, no help and no model until the debrief, follow-ups, six-criteria self-assessment, history.
- My Vocabulary: words with French, 116 illustrative sentence patterns (own-sentence practice), recall.
- Personal fields (years, availability, mission end, rate, salary, notice period, on-site) with safe placeholders.
- Pre-migration backup card for existing users.

**Unchanged on purpose**: all microphone/audio code from 1.6.5 (guardMic, micStart, micStop, audio session handling, visibility/pagehide hooks), service worker logic (only the cache name), existing data formats.

**Data**: additive only. New optional key `v2` in the saved state; `mv` stays 2 until the user confirms "I have a backup" (then 3). Old backups load; new backups carry the V2 data and V2 recordings (`ctx.q = "v:<id>"`). Old Professional English days are kept as an archive (Today › More).

**Fixed alongside**: recording library no longer shows "Day null" for interview recordings.
