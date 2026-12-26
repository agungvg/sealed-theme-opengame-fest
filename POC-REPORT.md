# PoC Report — Sealed Theme practice build

Date: 2026-12-26 · Builder: Agung Premana (Lyso), GitHub @agungvg

## Claim
A complete, polished, guest-playable browser game can be shipped as a static build
(`index.html` + `game-logic.js`, zero dependencies) that satisfies OpenGame's published
game requirements (no install, no login, free, no ads/crypto/tracking, first frame offline),
with testable pure logic — ready to reuse the general-purpose shell for a NEW theme game
when Fest #1 opens 4 Jan 2027 PT.

## Evidence (actually run)
- Unit/simulation tests: `node --test tests/game-logic.test.js` → **8/8 pass**.
  Includes a seeded honest simulation of a full 75s run (85% catch rate, spoilers dodged):
  130 spawns, 83 caught, score 3,010 — which exposed the S grade as too easy;
  thresholds were tightened (S ≥ 3,300) and tests re-run green.
- Headless Chromium screenshots (PNG, viewed): start screen, gameplay (`?demo=1` disclosed bot),
  mobile 390×844. Mobile header overflow found in screenshot-3 and fixed (sound button hidden,
  smaller pills/title); gameplay density in demo shot improved with prefill.
- Assets: glossy coin `assets/logo.png` (512×512), `assets/share-card.png` (1200×630),
  in-game share card generated client-side as PNG download.
- Rules verification: see VERIFICATION.md (official Fest page fetched 2026-12-26).

## Not proven / gaps
- Not submitted to OpenGame (practice game; pre-made entries are ineligible). No account created.
- Fest full rules, Indonesia eligibility list, fee, desktop/mobile rule, and hashtag
  publish only at the open — must re-verify 4 Jan PT before building the entry.
- No real-player metrics; demo bot is labeled in the footer and is not a score claim.
- Frame rate on low-end hardware not measured; build is lightweight canvas 2D, DPR capped at 2.
