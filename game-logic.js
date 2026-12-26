// Pure, testable rules for Sealed Theme (OpenGame Fest #1 PRACTICE game).
// No DOM, no timers, no network: the same file runs in the browser and in Node tests.
(function (root, factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.GameLogic = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const KINDS = ['seal', 'star', 'spoiler'];

  function clamp(v, lo, hi) { return Math.min(hi, Math.max(lo, v)); }

  // Deterministic RNG (mulberry32) so tests and replays are reproducible.
  function createRng(seed) {
    let a = (seed >>> 0) || 1;
    return function next() {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // Difficulty ramps over a 75-second run: faster falls, denser spawns, more spoilers.
  function difficultyAt(elapsedSec) {
    const t = clamp(elapsedSec / 75, 0, 1);
    return {
      fallSpeed: 170 + 260 * t,          // px/sec at 800px-tall field, scaled by caller
      spawnEveryMs: 820 - 430 * t,       // 820ms -> 390ms
      spoilerChance: 0.14 + 0.16 * t,    // 14% -> 30%
      starChance: 0.10,
    };
  }

  function spawnKind(r, elapsedSec) {
    const d = difficultyAt(elapsedSec);
    if (r < d.spoilerChance) return 'spoiler';
    if (r < d.spoilerChance + d.starChance) return 'star';
    return 'seal';
  }

  // Combo multiplier: every 5-catch streak raises it, capped at x5.
  function multiplierFor(streak) { return clamp(1 + Math.floor(streak / 5), 1, 5); }

  function scoreFor(kind, streak) {
    if (kind === 'spoiler') return 0;
    const base = kind === 'star' ? 50 : 20;
    return base * multiplierFor(streak);
  }

  function collides(item, catcher) {
    const dx = item.x - catcher.x;
    const dy = item.y - catcher.y;
    const rr = item.r + catcher.r;
    return dx * dx + dy * dy <= rr * rr;
  }

  function gradeFor(score) {
    if (score >= 3300) return { grade: 'S', label: 'Theme Whisperer' };
    if (score >= 2400) return { grade: 'A', label: 'Seal Keeper' };
    if (score >= 1500) return { grade: 'B', label: 'Lantern Hand' };
    if (score >= 750) return { grade: 'C', label: 'Night Watch' };
    return { grade: 'D', label: 'Still Sealed' };
  }

  // One reducer step for a catch/miss event; keeps index.html honest and testable.
  function applyEvent(state, event) {
    const s = { ...state };
    if (event === 'catch-seal' || event === 'catch-star') {
      const kind = event === 'catch-star' ? 'star' : 'seal';
      s.score += scoreFor(kind, s.streak);
      s.streak += 1;
      s.bestStreak = Math.max(s.bestStreak, s.streak);
      s.caught += 1;
    } else if (event === 'catch-spoiler') {
      s.lives -= 1; s.streak = 0; s.spoiled += 1;
    } else if (event === 'miss-seal') {
      s.streak = 0; s.missed += 1;
    } else if (event === 'miss-spoiler' || event === 'miss-star') {
      // Dodging a spoiler (or letting a star pass) is correct play: no penalty.
    } else {
      throw new Error('unknown event: ' + event);
    }
    s.over = s.lives <= 0;
    return s;
  }

  function initialState() {
    return { score: 0, streak: 0, bestStreak: 0, lives: 3, caught: 0, missed: 0, spoiled: 0, over: false };
  }

  return { KINDS, clamp, createRng, difficultyAt, spawnKind, multiplierFor, scoreFor, collides, gradeFor, applyEvent, initialState };
});
