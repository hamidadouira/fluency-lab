# Backup, migration and restore — 2.0.0-rc.2

## Before updating (always)
1. Open the installed app (current version). Today (or Progress) › **Export backup**. Save the file to Files/iCloud. It contains your progress, notes, favourites, personal fields, recordings and the imported content batches with their versions.
2. Note one favourite, one note and one old recording to recognise afterwards.

## Migration (automatic, additive)
- rc.1 keeps the data format; it only adds `v2.pc` (programme completed) and, for simulations, the fields `sc`, `tna`, `err`, `fr`. Nothing is reset or deleted. Existing question ids, recordings, notes, favourites, progression and the programme day are untouched.
- Simulations saved before rc.1 use the 1–3 scale: they stay in the history and do not count for Interview Ready.
- A personal field that equals the former default is replaced by "use the content default" (same text), never lost.
- Opening the new version shows "Before you start" once if you had data: confirm you have a backup.

## Restore
1. Open the app › Today › Content and data (or Progress) › **Import backup**, choose the file.
2. Check the report: batches restored, versions, differences, saved items whose content is not loaded.
3. Verify the checks of `IPHONE_CHECKLIST.md` section B and R (programme day, mock history, recordings).
- A backup from alpha.1–4 imports and keeps the batches already on the device. A backup from alpha.5 imports normally.
- Restoring replaces current progress by the backup's content: export a fresh backup first if unsure.

## If something looks wrong
Do not clear the website data of the app (it deletes the recordings). Re-open the app, then restore the backup. Keep the backup file until the acceptance is done.

## rc.1 → rc.2
No data change. The facts patch only changes content texts; your personal field "Available from" now drives HR01 and HR04. Ids and progression are unchanged.
