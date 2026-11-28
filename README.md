# HoloVillage: Our Cozy Days Crop Profit-per-Day Calculator

Static page. Pick a fertilizer and crop type to see every crop ranked by coins earned per plot per day. Click a column header to sort.

## Data

Parsed from `../source_steamah.html` (steamah.com, "HoloVillage: Our Cozy Days Complete Crop Guide", guide dated 2026-05-07, fetched 2026-11-28) via `../parse.py` into `../parsed.json`, then embedded in `data.js`.

31 crops covered by the source: 15 normal, 15 golden, 1 special (Root Bomb). All parsed, no anomalies. The source itself publishes a second set of tables giving net coins-per-day after fertilizer cost for No Fertilizer, Grow-Grow (150 coins) and Grow-Grow+ (700 coins); `parse.py` recomputes those same three values from price, yield, days and fertilizer cost and cross-checks every row against the source's own numbers (all match, floor-rounded). All-Purpose fertilizer's coin cost is never stated on the source page, so its value is gross sale value per plot per day only, with fertilizer cost not included &mdash; this is disclosed on the page itself.

Golden crop growth times equal their normal counterpart's, except Botakichi Golden Wheat, which the source notes takes one extra day at every fertilizer tier; this is verified by a test in `test.js`. Probabilistic yield-boost items mentioned on the source page are not modeled.

## Files

- `index.html` — the page
- `data.js` — the 31 crops' price/yield/days/coins-per-day data (also usable from Node via `module.exports`)
- `test.js` — known-answer tests, run with `node test.js`

## Caveat

Single source, game version unstated. Gross value before fertilizer cost where that cost is not listed by the source (All-Purpose fertilizer). Verify in-game.
