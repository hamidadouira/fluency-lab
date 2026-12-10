# Real-device acceptance checklist — 2.0.0-rc.2 (to be done on your iPhone; the simulated tests do not replace it)
Test in Safari first, then as the installed home-screen app. Tick each line; note the iOS version and the date.

**A. Before updating**
- [ ] Today (or Progress) › Export backup. Keep the file (it now also contains imported content batches).
- [ ] Note one favourite, one note and one old recording you can recognise afterwards.

**B. Update, data and offline**
- [ ] Open the new version: version shows 2.0.0-rc.2; the "Before you start" card appears if you had data; "I have a backup, continue".
- [ ] Old favourites, notes, recordings (Progress › Recording library) and completed days are still there.
- [ ] Today › More › Archive: previous General English opens the old 30 days (listening, pronunciation, comprehension exercises); Archive: previous Professional English opens the old professional days.
- [ ] Airplane mode, close and reopen: five tabs, My Career (31), Technical (67 + 18 challenges), Daily English (30 lessons) open.

**C. Microphone (must behave exactly as in 1.6.5)**
- [ ] First permission prompt on a new question: allow → recording starts. Refuse → clear message; re-enable in Settings → works.
- [ ] Record, stop, replay; record again; "Hear first and last".
- [ ] Listen to the model voice, then record immediately: no silence or stuck audio. Record while the voice speaks: the voice stops.
- [ ] Lock the screen / switch app during a recording: the recording is saved, the microphone is released (orange dot gone).
- [ ] Change tab during a recording: a confirmation appears; accept → saved; refuse → keeps recording.
- [ ] Phone call or Siri during a session, then return: app usable.
- [ ] Ten fast tab changes: no stuck "Waiting for microphone".
- [ ] Recording works with the transcript box empty and with auto-transcription switched on (see D).

**D. Speaking feedback (new)**
- [ ] On GEN01: read the model, record an answer. Open "Transcript and feedback (optional)".
- [ ] Dictate with the iPhone keyboard microphone, or type, a transcript: it is kept after closing and reopening the app.
- [ ] Switch on "Try auto-transcription (experimental)": record. Either the text appears or a message says it is unavailable; in both cases the recording is saved and the microphone is released. Switch it off again.
- [ ] Copy AI prompt: paste it in your assistant (ChatGPT, Claude…), copy its JSON answer, paste in the app, Import feedback: errors show as grammar / vocabulary, style suggestions apart, a natural version appears.
- [ ] Paste a non-JSON text: a clear message, nothing lost. "Keep as notes" keeps the text.
- [ ] Practise this version: sentence by sentence with the voice; record a new attempt; it appears as attempt 2.
- [ ] Compare my attempts: both attempts listed with their transcript measures; "Hear first and last" plays both.
- [ ] The app never shows a correction before you import one.

**E. New sections**
- [ ] My Career CAREER01: model first; Record locked until "I have read the model"; levels unlock afterwards; Semi-guided shows key points.
- [ ] Technical: filter Programming & Live Coding shows 10 questions; Practical Challenges lists 18; open CODE05: Simulation level hides the solution until you recorded an attempt, then offers "Show the solution (after my attempt)".
- [ ] Daily English: 30 lessons labelled "Illustrative example · not a personal fact".
- [ ] Rate an attempt (3 criteria): the status changes only after unassisted attempts; the top single-question status reads "Question Ready".
- [ ] Today › Quick 10: complete the blocks (the English block shows a General lesson); interrupt, close the app, resume.
- [ ] Simulator › Mock A: no model during questions; "Ask a follow-up" works; models only at the debrief; save with six ratings.
- [ ] Simulator: the "Interview readiness" card explains its criteria and says "Not Interview Ready yet" after one simulation.
- [ ] My Vocabulary: search a word (the list says how many more words exist), listen; patterns marked illustrative.

**F. Personal fields and content batches**
- [ ] Today › More › Content and data: change "Available from"; open HR04 / a question using it: the text follows. "Use the content default" restores it.
- [ ] "Facts written inside content" no longer lists HR01 or HR04.
- [ ] HR01 (follow-up "When are you available?") and HR04 (answer and shadowing text) show your "Available from" value; change the field to another month: both texts follow; "Use the content default" restores February 2027.
- [ ] Import a small test batch: it appears in the right section and survives closing the app.
- [ ] Export a backup; (on a second device or after removing the test batch) import it: the batch, its version and your progress return; any difference is listed under "After the last restore".

**G. Display**
- [ ] Bottom bar fits five tabs (no cut label); safe area correct. No horizontal scroll; code blocks scroll sideways only inside the block.

**R. rc.1 — programme, debrief, mocks (new)**
- [ ] Today shows "Programme 2.0-programme-r5 · day 1 of 30", the theme, three objectives and the day's four items.
- [ ] Standard 30: each block shows "Today's exercise" and the recommended level; on an item you have not read, the model comes first, then the level applies.
- [ ] Challenge with "Attempt before solution": the solution button stays hidden until you have made an attempt.
- [ ] Pause in the middle of a session, close the app, reopen: Today offers "Resume … block N".
- [ ] Debrief block after recording one answer: replay, transcript/feedback card, "Compare with the model", "Mark feedback as pending", "Record again" (microphone works as in section C).
- [ ] Finish a session: Today moves to day 2. A Quick 10 session also counts.
- [ ] Simulator: five mocks with their scheduled day; rubric 1–5 shown; run Mock A (7 questions, no model until the debrief), rate, N/A on technical accuracy, save: the day does not change.
- [ ] "Short on time?" › Mock B: after saving, the day advances once and the log shows a mock.
- [ ] Interview readiness card lists the criteria and the result per mock; two good mocks on two different days incl. a technical or mixed one, every question answered (100%), 4/5 on each applicable dimension, 2+ follow-ups answered aloud → "Interview Ready".
- [ ] In a mock debrief, open a recorded answer: the "Transcript and feedback" card is there (type a transcript, paste your assistant's feedback).
- [ ] Set the day to 30 (finish sessions or restore a test backup): after finishing, "Programme complete" and "Targeted practice"; no day 31.
- [ ] Backup › restore on the same phone: programme day, completion, mock history, recordings and notes are intact (see BACKUP_MIGRATION_RESTORE.md).
- [ ] Real update: with the previous version installed, open the new version online once, close, reopen offline: new version number, data intact.
