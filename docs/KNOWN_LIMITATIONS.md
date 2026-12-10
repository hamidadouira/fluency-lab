# Known limitations (2.0.0-rc.2) — release candidate for the iPhone acceptance, not a final release

Content loaded: R1 (116 sentence patterns), R3 cumulative (102 professional questions, 18 practical challenges; includes R1/R2), R4 (30 General English lessons GEN01–GEN30). R5 (programme.json) is integrated; content scope is closed.

**Validation**
1. **Nothing has been validated on a real iPhone.** All results are simulated (Node + jsdom + mocked microphone). The microphone, permission prompts, screen lock, installed-app mode, offline install and a real update from an installed older version are untested on a device.
2. Release gates still open: pedagogical validation by ChatGPT and iPhone acceptance. The version is not declared final.

**Content (as delivered by ChatGPT, not modified)**
3. The programme is ChatGPT's `programme.json` (R5). The mock schedule (days 7/14/21/27/29) and the 1–5 rubric come from PROGRAMME.md and are encoded in config `mock_schedule` / `rubric_labels`. Mock types (A recruiter; B, C, D technical; E mixed), the 100% answered rule and the hidden solution of "Attempt before solution" challenges were confirmed by ChatGPT.
4. Fixed facts inside content: none known in the bundled content after the R5 facts patch (HR01 and HR04 corrected). The scanner only finds the wordings it knows.
5. CT05's follow-up is a coaching note, not a script. Some R2 key points exceed the length limits stated by ChatGPT (ChatGPT's own note). CODE04 is case-sensitive and does not normalise Unicode (its explanation says so).
6. The new General lessons have no phonetic annotation and no comprehension quiz (as stated by ChatGPT). The old 30 General days (with listening, pronunciation, comprehension exercises) and the old Professional days are kept in an archive (Today › More) as they were, with their earlier wording (including "over seven years" written in plain text). Their progress is not carried over to the new lessons. The old → new mapping is only a proposal (`MAPPING_PROPOSED.json`), not applied.
7. Practical challenges: CODE01–CODE05, SQL01–SQL04 were executed on sample data in a sandbox (SQLite for SQL; Java compiled and run); PWCODE01 (TypeScript/Playwright) could not be run without a target app. Scenario challenges (CASE01–CASE08) have no code. Not run on iPhone.

**Speaking feedback**
8. The app never corrects anything by itself. Corrections, error classification (grammar / vocabulary) and the natural version exist only if you paste the answer of your own assistant; the quality is that of that assistant, and a hasty answer can classify wrongly. Pronunciation and fluency cannot be judged from text; no score is produced.
9. Automatic transcription is experimental, off by default, and probably unavailable in an iOS home-screen app; it cannot transcribe an existing recording. Manual entry or iPhone dictation always works. Not tested on a real iPhone.
10. Feedback and transcripts are kept per attempt (the 12 most recent attempts of a question). Older ones are dropped when a 13th is added; recordings are not.
11. The new feedback card is not offered during a simulation (interview conditions). The old archived days keep their own v1.6.x feedback screen.

**Progress and readiness**
12. "Question Ready" (one question) is not "Interview Ready" (complete interview). Interview Ready follows the PROGRAMME.md rule (see CHANGELOG); it is a self-assessment, not a certified level. Simulations from alpha.5 and earlier (1–3 scale) are kept in the history but do not count.
13. All ratings are your own; there is no automatic scoring.

**Data and backup**
14. The backup file now includes imported batches and versions. A backup contains recordings as text and can be large; very large batches plus many recordings may be slow on an old iPhone (not measured on a device). A backup from alpha.1–4 does not contain batches; the batches already on the device are kept.
15. When the same content id exists in an imported batch and in the bundled content, the later (imported) one wins, by design. Removing the imported batch brings the bundled text back.
16. "Reformulation" and "autonomous expression" are the practice steps supplied in each lesson, plus "Practise this version" for your own corrected answer; there is no separate dedicated screen.
17. The synthetic voice is the device's speech synthesis; quality and availability depend on iOS.

**rc.1 additions**
18. Programme days are chosen by day number, not by calendar date. A day counts when a session is finished (even a Quick one) or when you replace it by a mock; the app never schedules catch-up and never adds a day 31.
19. A mock replaces a day only through "Short on time?"; if you simply run a scheduled mock from the Simulator, the day stays where it is.
20. Session blocks show the day's exercise and recommended level; they do not enforce them (you can change the assistance level yourself; the model-first rule for new questions always applies).
21. The correction loop uses what you give it (transcript, your assistant's feedback); nothing is generated or scored by the app. "Feedback pending" is only a marker.
22. HR01 and HR04 were patched by ChatGPT (R5 facts patch) and now follow the "Available from" field. The scanner of fixed facts still only finds the wordings it knows.
23. Not measured on a device: performance of a 30-day programme with many recordings; service-worker update from an installed older version.
