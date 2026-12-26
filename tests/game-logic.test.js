'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const L = require('../game-logic.js');

test('rng is deterministic and in [0,1)', () => {
  const a = L.createRng(42), b = L.createRng(42);
  for (let i = 0; i < 100; i++) { const v = a(); assert.equal(v, b()); assert.ok(v >= 0 && v < 1); }
});

test('difficulty ramps and clamps after 75s', () => {
  const d0 = L.difficultyAt(0), d1 = L.difficultyAt(75), d2 = L.difficultyAt(999);
  assert.ok(d1.fallSpeed > d0.fallSpeed);
  assert.ok(d1.spawnEveryMs < d0.spawnEveryMs);
  assert.ok(d1.spoilerChance > d0.spoilerChance);
  assert.deepEqual(d2, d1);
});

test('spawnKind respects chances at boundaries', () => {
  assert.equal(L.spawnKind(0, 0), 'spoiler');
  assert.equal(L.spawnKind(0.99, 0), 'seal');
  assert.equal(L.spawnKind(0.20, 0), 'star'); // 0.14 spoiler + 0.10 star band
});

test('multiplier steps every 5 streak, capped x5', () => {
  assert.equal(L.multiplierFor(0), 1);
  assert.equal(L.multiplierFor(5), 2);
  assert.equal(L.multiplierFor(20), 5);
  assert.equal(L.multiplierFor(500), 5);
  assert.equal(L.scoreFor('seal', 0), 20);
  assert.equal(L.scoreFor('star', 10), 150);
  assert.equal(L.scoreFor('spoiler', 10), 0);
});

test('collision is circle based', () => {
  assert.ok(L.collides({ x: 0, y: 0, r: 10 }, { x: 15, y: 0, r: 10 }));
  assert.ok(!L.collides({ x: 0, y: 0, r: 10 }, { x: 25, y: 0, r: 10 }));
});

test('applyEvent: scoring, spoiler life loss, miss resets streak, game over', () => {
  let s = L.initialState();
  s = L.applyEvent(s, 'catch-seal'); assert.equal(s.score, 20); assert.equal(s.streak, 1);
  s = L.applyEvent(s, 'miss-seal'); assert.equal(s.streak, 0); assert.equal(s.missed, 1);
  s = L.applyEvent(s, 'miss-spoiler'); assert.equal(s.lives, 3);
  s = L.applyEvent(s, 'catch-spoiler'); assert.equal(s.lives, 2); assert.equal(s.over, false);
  s = L.applyEvent(s, 'catch-spoiler'); s = L.applyEvent(s, 'catch-spoiler');
  assert.equal(s.lives, 0); assert.equal(s.over, true);
  assert.throws(() => L.applyEvent(s, 'nope'));
});

test('grades are ordered', () => {
  assert.equal(L.gradeFor(0).grade, 'D');
  assert.equal(L.gradeFor(3400).grade, 'S');
  assert.ok(L.gradeFor(1600).grade === 'B');
});

test('a perfect-ish simulated run scores in a sane band (honest simulation)', () => {
  // Simulate 75s: spawn on schedule, catch 85% of seals/stars, dodge all spoilers.
  const rng = L.createRng(7);
  let s = L.initialState(), t = 0, spawns = 0;
  while (t < 75) {
    const d = L.difficultyAt(t);
    t += d.spawnEveryMs / 1000; spawns++;
    const kind = L.spawnKind(rng(), t);
    if (kind === 'spoiler') s = L.applyEvent(s, 'miss-spoiler');
    else if (rng() < 0.85) s = L.applyEvent(s, kind === 'star' ? 'catch-star' : 'catch-seal');
    else s = L.applyEvent(s, kind === 'star' ? 'miss-star' : 'miss-seal');
  }
  console.log(`sim: spawns=${spawns} caught=${s.caught} score=${s.score} grade=${L.gradeFor(s.score).grade}`);
  assert.ok(spawns > 100 && spawns < 220);
  assert.ok(s.score > 800 && s.score < 6000, 'score band: ' + s.score);
});
