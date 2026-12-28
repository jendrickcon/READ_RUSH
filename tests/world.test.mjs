import assert from 'node:assert/strict';
import { test } from 'node:test';
import { CHAPTERS, CHAPTER_INTERVAL, chapterForScore, chapterIndexForScore } from '../src/world/chapters.js';

const isHex24 = (value) => Number.isInteger(value) && value >= 0 && value <= 0xffffff;

test('defines all 4 Philippine chapters with exact HUD titles', () => {
  assert.equal(CHAPTER_INTERVAL, 250);
  assert.deepEqual(
    CHAPTERS.map((c) => c.name),
    [
      '01 · Coastal Sunset',
      '02 · Province Road',
      '03 · Manila After Dark',
      '04 · Mountain Barangay',
    ]
  );
  assert.equal(new Set(CHAPTERS.map((c) => c.id)).size, 4);
});

test('cycles deterministically across the 250-point chapter boundaries', () => {
  assert.equal(chapterIndexForScore(0), 0);
  assert.equal(chapterIndexForScore(249), 0);
  assert.equal(chapterIndexForScore(250), 1);
  assert.equal(chapterIndexForScore(500), 2);
  assert.equal(chapterIndexForScore(750), 3);
  assert.equal(chapterIndexForScore(1000), 0);
  assert.equal(chapterIndexForScore(-10), 0);
  assert.equal(chapterIndexForScore(Number.NaN), 0);
  assert.equal(chapterForScore(500).id, 'manila-night');
});

test('provides valid hex colors, lighting, road, and fog ranges for every chapter', () => {
  for (const ch of CHAPTERS) {
    assert.ok(isHex24(ch.sky.top) && isHex24(ch.sky.upperMid) && isHex24(ch.sky.lowerMid) && isHex24(ch.sky.horizon));
    assert.ok(isHex24(ch.sky.sunGlow));
    assert.ok(isHex24(ch.celestial.color) && isHex24(ch.celestial.haloColor));
    assert.ok(ch.celestial.kind === 'sun' || ch.celestial.kind === 'moon');
    assert.ok(ch.celestial.dir.length === 3 && ch.celestial.dir[2] < 0);
    assert.ok(isHex24(ch.clouds.lit) && isHex24(ch.clouds.shadow));
    assert.ok(isHex24(ch.horizon.farColor) && isHex24(ch.horizon.midColor) && isHex24(ch.horizon.hazeColor));
    assert.ok(isHex24(ch.fog.color));
    assert.ok(ch.fog.near > 20 && ch.fog.far > ch.fog.near && ch.fog.far <= 240);
    assert.ok(isHex24(ch.lighting.hemiSky) && isHex24(ch.lighting.hemiGround));
    assert.ok(ch.lighting.hemiIntensity > 0 && ch.lighting.sunIntensity > 0);
    assert.ok(isHex24(ch.lighting.sunColor));
    assert.ok(isHex24(ch.road.color) && isHex24(ch.road.dashColor) && isHex24(ch.road.edgeColor));
    assert.ok(ch.road.roughness >= 0.25 && ch.road.roughness <= 1);
    assert.ok(ch.road.highRoughness >= 0.25 && ch.road.highRoughness <= 1);
    assert.ok(isHex24(ch.skirt.color) && isHex24(ch.skirt.secondary));
  }
});
