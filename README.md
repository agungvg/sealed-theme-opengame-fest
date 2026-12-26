# Sealed Theme

**Catch the gold seals. Dodge the spoilers.** A free 75-second browser game — guest play,
no account, no download, playable in under 10 seconds.

![Share card](assets/share-card.png)

## Why this exists (read this first)

This is a **practice game** for [OpenGame Fest #1](https://opengame.io/fest/1)
($11,500 cash, entries 4–18 Jan 2027 PT, theme sealed until the open).
The official page invites a practice game now and states plainly:
*"A game made before the open cannot enter, but what you learn making it can."*

So this build is **not** the Fest entry and will not be submitted as one.
It proves the pipeline end-to-end — canvas loop, input (mouse / keyboard / touch),
difficulty ramp, streak scoring, share-card PNG, synth sound, tests, screenshots —
so that on theme day the only new work is the new game itself.
See [VERIFICATION.md](VERIFICATION.md) and [THEME-DAY-PLAYBOOK.md](THEME-DAY-PLAYBOOK.md).

## Play

Open `index.html` in any modern browser, or play the live GitHub Pages build (link in repo About).
Move with mouse, ←/→ (or A/D), or touch-drag. **Space** = dash, **P** = pause.
Gold seal = 20 pts, star = 50 pts, streaks multiply up to ×5.
Catch a spoiler and you lose one of 3 lives. Miss a seal and your streak resets.
At the end you get a grade (S–D) and a downloadable share-card PNG.

`?demo=1` runs a disclosed bot demo (for screenshots/showcase capture; footer labels it).

## Run / test

```bash
# play locally (any static server, or just open the file)
python3 -m http.server 8000   # then http://localhost:8000

# tests (pure logic, Node built-in runner, zero dependencies)
node --test tests/game-logic.test.js
```

## What's inside

| File | Purpose |
|---|---|
| `index.html` | The whole game shell: canvas rendering, input, HUD, share card |
| `game-logic.js` | Pure, testable rules (difficulty, scoring, collisions, grades) |
| `tests/game-logic.test.js` | 8 tests incl. an honest seeded full-run simulation |
| `assets/logo.png` | Glossy gold-coin logo (512×512 PNG) |
| `assets/share-card.png` | 1200×630 share card |
| `assets/screenshot-*.png` | Desktop + mobile screenshots |
| `VERIFICATION.md` | Fest rules evidence, odds, eligibility gaps |
| `THEME-DAY-PLAYBOOK.md` | Hour-by-hour plan for 4 Jan PT theme reveal |
| `PITCH.md` / `POC-REPORT.md` / `DEMO-SCRIPT.md` / `SUBMISSION-DRAFT.md` | Pitch, proof, video script, draft (not submitted) |

## Honest limits

- Practice build only; **not eligible** for Fest #1 and not submitted anywhere.
- Scores are local to your device (`localStorage` best). No leaderboard, no tracking, no ads,
  no crypto, no payments — by design, matching OpenGame's published game requirements.
- Sound is optional synth blips, muted by default.
- Built by Agung Premana (Lyso), GitHub [@agungvg](https://github.com/agungvg), Indonesia.
