import assert from 'node:assert/strict';
import { test } from 'node:test';
import { damageHP, healHP } from '../src/boss-arena.js';

test('damage subtracts health and cannot reduce it below zero', () => {
  assert.equal(damageHP(100, 25), 75);
  assert.equal(damageHP(15, 22), 0);
  assert.equal(damageHP(0, 15), 0);
});

test('negative damage cannot accidentally heal the player', () => {
  assert.equal(damageHP(60, -20), 60);
});

test('healing restores health up to the maximum', () => {
  assert.equal(healHP(35, 20), 55);
  assert.equal(healHP(90, 20), 100);
  assert.equal(healHP(100, 20), 100);
});

test('negative healing cannot accidentally damage the player', () => {
  assert.equal(healHP(60, -20), 60);
});
