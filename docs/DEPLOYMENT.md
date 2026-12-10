# Deployment procedure — 2.0.0-rc.2 (GitHub Pages)

Site: https://hamidadouira.github.io/fluency-lab/ (free hosting only; no API key, no server).

1. Export a backup from the installed app (see BACKUP_MIGRATION_RESTORE.md).
2. In the repository `fluency-lab`, create a branch `rc2` (keep `main` as the rollback point).
3. Unzip `fluency-lab-2.0.0-rc.2.zip`; its content is the repository root. Copy, keeping the folder layout: `index.html`, `sw.js`, `manifest.json`, `icons/` (4 PNG), `audio/sources.json`. The `content/` folder and `docs/` are for reference; the content is already embedded in `index.html`. Do not rename files: `sw.js` caches exactly these paths and fails to install if one is missing.
4. Commit and merge into `main`; wait for the Pages build (1–2 min).
5. Check in a desktop browser: `…/fluency-lab/sw.js` shows cache `flab-shell-v2.0.0-rc.2`; `…/icons/icon-192.png` and `…/audio/sources.json` answer 200.
6. On the iPhone: open the site in Safari **online**, wait a few seconds, close and reopen the installed app (a second launch activates the new service worker). The version number in the app must read 2.0.0-rc.2.
7. Run `IPHONE_CHECKLIST.md`. Rollback: restore the previous commit on `main`; your data stays on the phone (the format is additive).
8. Integrity: `SHA256SUMS.txt` lists the hashes of this delivery.
