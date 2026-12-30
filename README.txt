My Diet V9
Upload subs.js, index.html, sw.js, manifest.webmanifest, icon-192.png, icon-512.png and README.txt to the same GitHub Pages folder (the tests folder is optional).
Before updating: Settings > Export JSON. Do not clear browser storage. Data key stays mydiet-v1.
Fixed: food log crash, clear-workouts button, UTC dates, olive oil default, units, HTML injection, corrupted-data overwrite, silent loss of unsaved sets.
Added: carb/fat goals, edit food, repeat yesterday, delete one measurement, last/max weight per exercise, saved workout draft, weight chart, Arabic search, icons, network-first offline.
Limits: reminders work only while the app is running. Food values are unchanged and not verified.
Test: python3 tests/test.py  (needs Python + Playwright Chromium)
\nAdded in V9: a separate daily 'actual food' panel showing each meal as registered/not registered and listing the items saved for that meal.\n
V10 update: refresh the actual-meal tracker immediately after a planned meal is logged.

V9.2: Added per-item edit/delete controls in the actual-meal tracker and a guarded delete-all-items action per meal. The existing daily food log and storage key are preserved.
\nV10: Added visible per-item edit/delete controls in the actual daily meal tracker, full-meal delete, confirmation before deleting, and automatic totals refresh after changes. Existing storage key mydiet-v1 is preserved.\n