# Beskriv kändisen – multiplayer beta (separate from v37)
This is an experimental prototype, not a production release. The repository's main branch and deployed single-phone game are unchanged.
## Local testing
Run `node beta/backend/local.mjs`, open http://localhost:8789/ in multiple browser profiles. The local adapter keeps state in memory, and is not for deployment.
`node beta/backend/test.mjs` runs server-side tests; browser-test.py runs an isolated three-session Chromium test if Playwright and /tmp/chromium are available.
## Backend
Supabase Edge Function adapter and SQL schema are prepared, not deployed. Use a new dedicated project; keep service role credentials server-side. The database table is inaccessible to browser roles. The function uses a revision-checked atomic write; only one concurrent buzz wins. It returns per-device state and never sends the active celebrity or full deck to guessing devices. The six-digit code is a lobby locator, not a secret token: each device receives a separate random capability token.
Before any public release configure origin, public function access, per-IP/session rate limits, automatic expiry cleanup, cost limits and end-to-end testing against the real hosted backend. Add a configuration script setting window.BK_ENDPOINT to the deployed function endpoint before app.js. Never put privileged keys in the frontend.
## Scope and known gaps
- Server arbitration, joins, automatic lead rotation, basic team allocation, wrong/right, pass, pause/undo, time-expiry award, stealing, scores, reconnect tested locally.
- Currently 500ms polling, not push realtime; actual device-to-device latency remains untested. Add realtime notification transport before release if needed.
- Not full feature parity: custom settings/name bank UI, final theft settlement, host migration, detailed statistics, wake lock/audio, full accessibility/device tests and existing GDS integration need follow-up.
- Rooms expire logically after 12 hours; production cleanup must be scheduled.
- Team membership, player tokens, state and names live in the session server, not in the existing game.
