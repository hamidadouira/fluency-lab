# Fixed facts report — 2.0.0-rc.2

**Status: resolved.** The R5 facts patch (HR01 follow-up; HR04 answer and shadowing) replaces "February 2027" by `{{available_from}}`. The bundled content contains no known fixed professional fact. The scanner remains active for imported batches.

---
History (alpha.5):

# Facts written inside content texts (for ChatGPT) — alpha.5, content R1–R4

The app resolves `{{available_from}}`, `{{mission_end}}`, `{{years}}`, `{{rate_daily}}`, `{{salary_gross}}`, `{{notice_period}}` and `{{onsite_flex}}` from the person's personal fields. The passages below state the same kind of fact as plain text, so they do **not** follow the fields. They were **not** edited. Please supply corrected texts (or confirm they are intentional); an updated batch replaces the item by id without any code change.

| Item | Field of the item | Text found | Suggested field |
|---|---|---|---|
| HR01 | follow-up 1 | "February 2027" | `{{available_from}}` |
| HR04 | answer | "February 2027" | `{{available_from}}` |
| HR04 | shadowing | "February 2027" | `{{available_from}}` |

Scan covers answers, shadowing text, follow-up answers and practice steps of all 132 questions and 18 challenges (R3 professional content + R4 General English). Patterns searched: month + year, "end of / until / from / since + month", "over N years", amounts in euros, notice period. Not detected by the scanner: facts expressed in other wording. The GEN01–GEN30 lessons contain none.
