// Pure Philippine chapter definitions shared by the 3D sky, road tiles, and tests.
// Zero Three.js or DOM imports so Node regression tests can validate this module directly.

export const CHAPTER_INTERVAL = 250;

export const CHAPTERS = Object.freeze([
  {
    id: 'coastal-sunset',
    name: '01 · Coastal Sunset',
    theme: 'coastal',
    sky: {
      top: 0x1a2858,
      upperMid: 0x6b3b71,
      lowerMid: 0xe66b52,
      horizon: 0xffbc6b,
      sunGlow: 0xffaa52,
      sunGlowStrength: 0.62,
    },
    celestial: {
      kind: 'sun',
      color: 0xfff1c4,
      haloColor: 0xff9a44,
      dir: [0.22, 0.145, -0.96],
      size: 20,
      haloSize: 78,
      starOpacity: 0,
    },
    clouds: {
      lit: 0xffd7b0,
      shadow: 0x8f5670,
      opacity: 0.92,
      mistOpacity: 0.25,
    },
    horizon: {
      farColor: 0x453b66,
      midColor: 0x634565,
      hazeColor: 0xf4a56c,
    },
    fog: {
      color: 0xe59668,
      near: 72,
      far: 205,
    },
    lighting: {
      hemiSky: 0xffcaa2,
      hemiGround: 0x4c4157,
      hemiIntensity: 1.5,
      sunColor: 0xffcfa0,
      sunIntensity: 2.15,
      sunOffset: [16, 15, -18],
    },
    road: {
      surface: 'asphalt',
      color: 0x4a4652,
      roughness: 0.78,
      highRoughness: 0.66,
      dashColor: 0xfff2d2,
      edgeColor: 0xffcf6a,
    },
    skirt: {
      color: 0x255a7e,
      secondary: 0x1e4a6a,
      roughness: 0.28,
    },
  },
  {
    id: 'province-road',
    name: '02 · Province Road',
    theme: 'province',
    sky: {
      top: 0x2675cc,
      upperMid: 0x5aaae8,
      lowerMid: 0xb6e0f5,
      horizon: 0xf2e7ca,
      sunGlow: 0xffeeb5,
      sunGlowStrength: 0.34,
    },
    celestial: {
      kind: 'sun',
      color: 0xfffbe0,
      haloColor: 0xffe099,
      dir: [-0.34, 0.34, -0.88],
      size: 16,
      haloSize: 58,
      starOpacity: 0,
    },
    clouds: {
      lit: 0xffffff,
      shadow: 0xcfe0ef,
      opacity: 0.96,
      mistOpacity: 0.18,
    },
    horizon: {
      farColor: 0x6c96a2,
      midColor: 0x4f845e,
      hazeColor: 0xdce6ce,
    },
    fog: {
      color: 0xd6e3cb,
      near: 76,
      far: 215,
    },
    lighting: {
      hemiSky: 0xdef1ff,
      hemiGround: 0x5e7042,
      hemiIntensity: 1.65,
      sunColor: 0xfff4d8,
      sunIntensity: 2.35,
      sunOffset: [-14, 24, 10],
    },
    road: {
      surface: 'concrete',
      color: 0x61605b,
      roughness: 0.88,
      highRoughness: 0.8,
      dashColor: 0xf6f1e4,
      edgeColor: 0xf5cc58,
    },
    skirt: {
      color: 0x4f843c,
      secondary: 0x437432,
      roughness: 0.95,
    },
  },
  {
    id: 'manila-night',
    name: '03 · Manila After Dark',
    theme: 'manila',
    sky: {
      top: 0x090e21,
      upperMid: 0x161f3d,
      lowerMid: 0x2e2547,
      horizon: 0x663a47,
      sunGlow: 0x7289d6,
      sunGlowStrength: 0.2,
    },
    celestial: {
      kind: 'moon',
      color: 0xf5f0d8,
      haloColor: 0x8ea4e8,
      dir: [0.32, 0.36, -0.88],
      size: 16,
      haloSize: 48,
      starOpacity: 0.9,
    },
    clouds: {
      lit: 0x3b4062,
      shadow: 0x1b1e34,
      opacity: 0.72,
      mistOpacity: 0.24,
    },
    horizon: {
      farColor: 0x1f2238,
      midColor: 0x181b2e,
      hazeColor: 0x4e3343,
    },
    fog: {
      color: 0x2d283f,
      near: 66,
      far: 195,
    },
    lighting: {
      hemiSky: 0x687eb8,
      hemiGround: 0x473329,
      hemiIntensity: 1.15,
      sunColor: 0xaac0ff,
      sunIntensity: 1.05,
      sunOffset: [12, 22, 8],
    },
    road: {
      surface: 'asphalt',
      color: 0x4b5466,
      roughness: 0.44,
      highRoughness: 0.36,
      dashColor: 0xf7f3e8,
      edgeColor: 0xffd236,
    },
    skirt: {
      color: 0x252836,
      secondary: 0x1e212d,
      roughness: 0.85,
    },
  },
  {
    id: 'mountain-barangay',
    name: '04 · Mountain Barangay',
    theme: 'mountain',
    sky: {
      top: 0x2d71ad,
      upperMid: 0x69a7d6,
      lowerMid: 0xb7dce8,
      horizon: 0xe6ece7,
      sunGlow: 0xfff8dc,
      sunGlowStrength: 0.3,
    },
    celestial: {
      kind: 'sun',
      color: 0xfffdf0,
      haloColor: 0xe8f3ff,
      dir: [0.3, 0.3, -0.9],
      size: 15,
      haloSize: 54,
      starOpacity: 0,
    },
    clouds: {
      lit: 0xf7fbff,
      shadow: 0xc8d9e5,
      opacity: 0.9,
      mistOpacity: 0.56,
    },
    horizon: {
      farColor: 0x6d8ca0,
      midColor: 0x426a58,
      hazeColor: 0xd4e0e2,
    },
    fog: {
      color: 0xcfdce0,
      near: 64,
      far: 192,
    },
    lighting: {
      hemiSky: 0xd9eeff,
      hemiGround: 0x4c5f4e,
      hemiIntensity: 1.6,
      sunColor: 0xfff7e6,
      sunIntensity: 2.05,
      sunOffset: [15, 22, 12],
    },
    road: {
      surface: 'asphalt',
      color: 0x4d545b,
      roughness: 0.74,
      highRoughness: 0.64,
      dashColor: 0xffd23f,
      edgeColor: 0xf5f5f0,
    },
    skirt: {
      color: 0x3f6949,
      secondary: 0x355a3e,
      roughness: 0.94,
    },
  },
]);

export function chapterIndexForScore(score = 0) {
  const safe = Number.isFinite(score) ? Math.max(0, Math.floor(score)) : 0;
  return Math.floor(safe / CHAPTER_INTERVAL) % CHAPTERS.length;
}

export function chapterForScore(score = 0) {
  return CHAPTERS[chapterIndexForScore(score)];
}
