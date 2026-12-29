# BACKLINK

Paste a Solana CA. See which coins share an X or website, and which one the project names itself.

- `public/` the site. `public/app.js` is built from `src/main.js` with `npm i && npm run js`.
- `api/check.js` reads coin links (Jupiter, DEX Screener) and the project website.
- At launch: set `ca` and `x` in CONFIG at the top of `src/main.js`, then rebuild.
- Optional: env `JUP_KEY` (free Jupiter key) allows more checks per minute.
- Optional: env `X_BEARER` (X API) turns on bio checks.
