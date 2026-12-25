# Beskriv kändisen – multiplayer beta

Experimental separate version. The stable single-phone v37 site and main branch are unchanged.

## Local testing
Run `node backend/local.mjs`, open http://localhost:8789/ in multiple browser profiles. The local adapter keeps state in memory and is not for deployment.
`node backend/test.mjs` runs game/API tests; `python backend/browser-test.py` runs an isolated three-session Chromium test if Playwright and /tmp/chromium are available.

## Backend
The dedicated Supabase project has the bk-session Edge Function and schema deployed. The database tables use RLS; browser roles have no direct table access. The function uses a revision-checked atomic write; only one concurrent buzz wins. It returns per-device state and never sends the active celebrity or full deck to guessing devices. The six-digit code is a lobby locator, not a secret token: each device receives a separate random capability token. No account is needed.
Sessions expire after 12 hours and expired data is cleared every 15 minutes. Create and join requests are rate limited. Realtime broadcasts contain revision notices only; clients fetch sanitized state on notification, with fallback polling and reconnection. Service-role credentials stay on the server; web/config.js contains only the public publishable key.

## Deployment
Publish the contents of web/ at a separate GitHub Pages project, e.g. https://eltonkabir.github.io/bk-beta/. Do not publish under /bk/ because the existing service worker intercepts navigations in that scope. The single-phone option links to the existing stable site. No production service worker changes are required.

## Scope and known gaps
- Server arbitration, joins, automatic lead rotation, basic team allocation, wrong/right, pass, pause/undo, time-expiry award, stealing, scores and reconnect are implemented.
- Hosted API and realtime broadcast tested; physical phone latency, Safari and reconnect behaviour need testing.
- Not full feature parity: custom settings/name bank UI, final theft settlement, host migration, detailed statistics, wake lock/audio, full accessibility/device tests and existing GDS integration need follow-up.
- Team membership, player tokens, state and names live in the session server, not in the existing game.
