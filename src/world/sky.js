import * as THREE from 'three';
import { CHAPTERS } from './chapters.js';

function makeRadialTexture(stops, size = 128) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  for (const [offset, color] of stops) g.addColorStop(offset, color);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeCrescentMoonTexture(size = 128) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const ctx = c.getContext('2d');
  const r = size * 0.38;
  ctx.fillStyle = '#fff9de';
  ctx.beginPath();
  ctx.arc(size / 2, size / 2, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalCompositeOperation = 'destination-out';
  ctx.beginPath();
  ctx.arc(size / 2 - r * 0.36, size / 2 - r * 0.14, r * 0.82, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalCompositeOperation = 'source-over';
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeRidgeTexture(topHex, midHex, hazeHex, pattern) {
  const w = 512;
  const h = 256;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, topHex);
  g.addColorStop(0.58, midHex);
  g.addColorStop(1, hazeHex);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  if (pattern === 'terraces') {
    ctx.strokeStyle = 'rgba(218, 240, 206, 0.24)';
    ctx.lineWidth = 3;
    for (let y = 38; y < h - 36; y += 22) {
      ctx.beginPath();
      for (let x = 0; x <= w; x += 24) {
        const wy = y + Math.sin((x / w) * Math.PI * 4 + y * 0.08) * 6;
        if (x === 0) ctx.moveTo(x, wy);
        else ctx.lineTo(x, wy);
      }
      ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(24, 48, 38, 0.22)';
    ctx.lineWidth = 2;
    for (let y = 42; y < h - 32; y += 22) {
      ctx.beginPath();
      for (let x = 0; x <= w; x += 24) {
        const wy = y + Math.sin((x / w) * Math.PI * 4 + y * 0.08) * 6;
        if (x === 0) ctx.moveTo(x, wy);
        else ctx.lineTo(x, wy);
      }
      ctx.stroke();
    }
  } else if (pattern === 'coastal') {
    // Subtle sunlit ridge highlight near crest
    ctx.fillStyle = 'rgba(255, 196, 130, 0.16)';
    ctx.fillRect(0, 0, w, 26);
  } else if (pattern === 'volcano') {
    // Subtle green ridge folds
    ctx.fillStyle = 'rgba(255, 250, 220, 0.08)';
    for (let x = 0; x < w; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + 28, h);
      ctx.lineTo(x + 50, h);
      ctx.closePath();
      ctx.fill();
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

function makeSkylineTexture(baseHex, hazeHex, litPalette, seedOffset = 0) {
  const w = 1024;
  const h = 384;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, w, h);

  // Deterministic pseudo-random helper so skyline stays crisp across reloads
  let seed = 1337 + seedOffset * 97;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  let x = 0;
  while (x < w) {
    const bw = 24 + Math.floor(rand() * 44);
    const bh = 86 + Math.floor(rand() * 235);
    const topY = h - bh;

    const grad = ctx.createLinearGradient(0, topY, 0, h);
    grad.addColorStop(0, baseHex);
    grad.addColorStop(0.76, baseHex);
    grad.addColorStop(1, hazeHex);
    ctx.fillStyle = grad;
    ctx.fillRect(x, topY, bw - 3, bh);

    // Roof crown variations (setbacks / spires)
    if (rand() > 0.55) {
      const cw = Math.max(10, Math.floor(bw * 0.52));
      ctx.fillStyle = baseHex;
      ctx.fillRect(x + Math.floor((bw - 3 - cw) / 2), topY - 18, cw, 18);
    }
    if (rand() > 0.72) {
      ctx.fillStyle = baseHex;
      const sx = x + Math.floor((bw - 3) / 2);
      ctx.fillRect(sx - 1, topY - 46, 2, 46);
      ctx.fillStyle = '#ff6d59';
      ctx.fillRect(sx - 2, topY - 48, 4, 4);
    }

    // Lit high-rise window grid fading near horizon smog
    const cols = Math.max(2, Math.floor((bw - 10) / 8));
    const rows = Math.max(3, Math.floor((bh - 30) / 11));
    for (let r = 0; r < rows; r++) {
      const wy = topY + 10 + r * 11;
      if (wy > h - 42) break;
      for (let col = 0; col < cols; col++) {
        if (rand() > 0.62) continue;
        const wx = x + 4 + col * 8;
        ctx.fillStyle = litPalette[Math.floor(rand() * litPalette.length)];
        ctx.globalAlpha = 0.45 + rand() * 0.48;
        ctx.fillRect(wx, wy, 4, 5);
      }
    }
    ctx.globalAlpha = 1;
    x += bw;
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

function makeMountainBand({ radius, arcStart, arcLen, heightMin, heightMax, segments, peaks, material, yBase = -1 }) {
  const geo = new THREE.BufferGeometry();
  const positions = [];
  const uvs = [];
  const indices = [];

  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const angle = arcStart + t * arcLen;
    const x = Math.sin(angle) * radius;
    const z = -Math.cos(angle) * radius;

    let h = heightMin;
    for (const [center, width, amp] of peaks) {
      const d = (t - center) / width;
      h += Math.exp(-d * d * 2.2) * amp;
    }
    h = Math.min(heightMax, h + Math.sin(t * Math.PI * 11) * (heightMax - heightMin) * 0.08);

    // Bottom vertex, then crest vertex
    positions.push(x, yBase, z);
    uvs.push(t * 2, 1);
    positions.push(x, yBase + h, z);
    uvs.push(t * 2, 0);

    if (i < segments) {
      const b0 = i * 2;
      const t0 = b0 + 1;
      const b1 = b0 + 2;
      const t1 = b0 + 3;
      indices.push(b0, b1, t0, t0, b1, t1);
    }
  }

  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  const mesh = new THREE.Mesh(geo, material);
  mesh.frustumCulled = false;
  return mesh;
}

function makeHorizonSkirtRing(radius, height, colorHex) {
  // Subtle lower haze band hugging only the base of the horizon so the sky/sun stay completely unobstructed
  const geo = new THREE.CylinderGeometry(radius, radius, height, 48, 1, true, 0, Math.PI * 2);
  const c = document.createElement('canvas');
  c.width = 8;
  c.height = 128;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 128);
  g.addColorStop(0, 'rgba(255,255,255,0)');
  g.addColorStop(0.65, 'rgba(255,255,255,0)');
  g.addColorStop(0.86, 'rgba(255,255,255,0.42)');
  g.addColorStop(1, 'rgba(255,255,255,0.88)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 8, 128);
  const alphaTex = new THREE.CanvasTexture(c);
  const mat = new THREE.MeshBasicMaterial({
    color: colorHex,
    alphaMap: alphaTex,
    transparent: true,
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
    toneMapped: false,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.y = height * 0.25 - 6.5;
  mesh.frustumCulled = false;
  return mesh;
}

function buildCloudCluster(geo, mat, scaleX, scaleY, scaleZ, puffs = 4) {
  const g = new THREE.Group();
  const offsets = [
    [0, 0, 0, 1.0, 0.72, 0.85],
    [-0.95, -0.14, 0.08, 0.72, 0.56, 0.7],
    [0.98, -0.1, -0.05, 0.76, 0.58, 0.74],
    [0.34, 0.34, 0.05, 0.62, 0.56, 0.64],
    [-0.42, 0.28, -0.1, 0.55, 0.5, 0.55],
  ];
  for (let i = 0; i < Math.min(puffs, offsets.length); i++) {
    const [ox, oy, oz, sx, sy, sz] = offsets[i];
    const m = new THREE.Mesh(geo, mat);
    m.position.set(ox * scaleX * 0.5, oy * scaleY, oz * scaleZ);
    m.scale.set(sx * scaleX * 0.52, sy * scaleY, sz * scaleZ * 0.55);
    g.add(m);
  }
  return g;
}

export function createWorldSky({ scene, sun, hemiLight }) {
  const skyGroup = new THREE.Group();
  skyGroup.name = 'world-sky';
  scene.add(skyGroup);

  const first = CHAPTERS[0];
  scene.fog = new THREE.Fog(first.fog.color, first.fog.near, first.fog.far);
  scene.background = new THREE.Color(first.fog.color);

  // 1. Gradient sky dome (zero seams, smooth 4-stop vertical palette + sun glow)
  const skyUniforms = {
    uTop: { value: new THREE.Color(first.sky.top) },
    uUpperMid: { value: new THREE.Color(first.sky.upperMid) },
    uLowerMid: { value: new THREE.Color(first.sky.lowerMid) },
    uHorizon: { value: new THREE.Color(first.sky.horizon) },
    uSunDir: { value: new THREE.Vector3(...first.celestial.dir).normalize() },
    uSunGlow: { value: new THREE.Color(first.sky.sunGlow) },
    uSunGlowStrength: { value: first.sky.sunGlowStrength },
  };

  const skyDome = new THREE.Mesh(
    new THREE.SphereGeometry(275, 32, 20),
    new THREE.ShaderMaterial({
      uniforms: skyUniforms,
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      toneMapped: false,
      vertexShader: /* glsl */ `
        varying vec3 vWorldDir;
        void main() {
          vWorldDir = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 uTop;
        uniform vec3 uUpperMid;
        uniform vec3 uLowerMid;
        uniform vec3 uHorizon;
        uniform vec3 uSunDir;
        uniform vec3 uSunGlow;
        uniform float uSunGlowStrength;
        varying vec3 vWorldDir;
        void main() {
          float h = clamp(vWorldDir.y, 0.0, 1.0);
          vec3 col = mix(uHorizon, uLowerMid, smoothstep(0.0, 0.19, h));
          col = mix(col, uUpperMid, smoothstep(0.16, 0.46, h));
          col = mix(col, uTop, smoothstep(0.42, 0.9, h));
          float sunDot = max(dot(normalize(vWorldDir), normalize(uSunDir)), 0.0);
          float glowWide = pow(sunDot, 5.0) * 0.42 * uSunGlowStrength;
          float glowTight = pow(sunDot, 36.0) * 0.72 * uSunGlowStrength;
          col += uSunGlow * (glowWide + glowTight) * (1.0 - smoothstep(0.55, 0.98, h) * 0.35);
          // Slight below-horizon match so steep tilts never show a harsh line
          if (vWorldDir.y < 0.0) {
            col = mix(uHorizon, uHorizon * 0.85, clamp(-vWorldDir.y * 4.0, 0.0, 1.0));
          }
          gl_FragColor = vec4(col, 1.0);
          #include <colorspace_fragment>
        }
      `,
    })
  );
  skyDome.renderOrder = -10;
  skyDome.frustumCulled = false;
  skyGroup.add(skyDome);

  // 2. Subtle starfield for Manila After Dark
  const starCount = 190;
  const starPositions = new Float32Array(starCount * 3);
  let seed = 4201;
  const srand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  for (let i = 0; i < starCount; i++) {
    const theta = srand() * Math.PI * 2;
    const elev = 0.16 + srand() * 0.74;
    const r = 248;
    starPositions[i * 3] = Math.cos(theta) * Math.cos(elev) * r;
    starPositions[i * 3 + 1] = Math.sin(elev) * r;
    starPositions[i * 3 + 2] = Math.sin(theta) * Math.cos(elev) * r;
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
  const starMat = new THREE.PointsMaterial({
    color: 0xf4f6ff,
    size: 2.2,
    sizeAttenuation: false,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    fog: false,
    toneMapped: false,
  });
  const stars = new THREE.Points(starGeo, starMat);
  stars.renderOrder = -9;
  stars.frustumCulled = false;
  skyGroup.add(stars);

  // 3. Celestial body (sun disc / crescent moon + soft radial halo)
  const haloTex = makeRadialTexture([
    [0, 'rgba(255,255,255,0.92)'],
    [0.24, 'rgba(255,244,205,0.52)'],
    [0.6, 'rgba(255,215,150,0.14)'],
    [1, 'rgba(255,190,110,0)'],
  ]);
  const sunDiscTex = makeRadialTexture([
    [0, 'rgba(255,255,245,1)'],
    [0.72, 'rgba(255,242,196,1)'],
    [0.9, 'rgba(255,220,150,0.6)'],
    [1, 'rgba(255,210,120,0)'],
  ]);
  const moonTex = makeCrescentMoonTexture();

  const haloMat = new THREE.SpriteMaterial({
    map: haloTex,
    color: first.celestial.haloColor,
    transparent: true,
    opacity: 0.78,
    depthWrite: false,
    fog: false,
    blending: THREE.AdditiveBlending,
    toneMapped: false,
  });
  const sunHalo = new THREE.Sprite(haloMat);
  sunHalo.renderOrder = -8;
  sunHalo.frustumCulled = false;

  const discMat = new THREE.SpriteMaterial({
    map: sunDiscTex,
    color: first.celestial.color,
    transparent: true,
    opacity: 1,
    depthWrite: false,
    fog: false,
    toneMapped: false,
  });
  const celestialDisc = new THREE.Sprite(discMat);
  celestialDisc.renderOrder = -7;
  celestialDisc.frustumCulled = false;
  skyGroup.add(sunHalo, celestialDisc);

  // 4. Stylized low-poly cloud rings
  const cloudGeo = new THREE.IcosahedronGeometry(1, 1);
  const cloudMat = new THREE.MeshStandardMaterial({
    color: first.clouds.lit,
    emissive: first.clouds.shadow,
    emissiveIntensity: 0.28,
    roughness: 1,
    metalness: 0,
    transparent: true,
    opacity: first.clouds.opacity,
    fog: false,
    flatShading: true,
  });
  const highClouds = new THREE.Group();
  const cloudConfigs = [
    [-0.78, 46, 178, 22, 6.2, 7.2, 4, 0.009],
    [-0.44, 34, 186, 26, 6.8, 8.0, 5, 0.007],
    [-0.12, 54, 176, 19, 5.4, 6.4, 4, 0.011],
    [0.24, 39, 192, 29, 7.2, 8.6, 5, 0.006],
    [0.56, 48, 174, 21, 5.8, 7.0, 4, 0.008],
    [0.86, 33, 188, 24, 6.2, 7.4, 4, 0.007],
    [-1.12, 38, 182, 20, 5.5, 6.2, 3, 0.008],
    [1.15, 42, 180, 22, 5.6, 6.8, 3, 0.009],
  ];
  const driftingClouds = [];
  for (const [angle, y, r, sx, sy, sz, puffs, drift] of cloudConfigs) {
    const c = buildCloudCluster(cloudGeo, cloudMat, sx, sy, sz, puffs);
    c.userData = { angle, y, r, drift };
    c.position.set(Math.sin(angle) * r, y, -Math.cos(angle) * r);
    c.lookAt(0, y, 0);
    highClouds.add(c);
    driftingClouds.push(c);
  }
  skyGroup.add(highClouds);

  // Lower valley mist bank (featured in Ch 04 Mountain Barangay & High quality)
  const mistCloudMat = new THREE.MeshBasicMaterial({
    color: first.clouds.lit,
    transparent: true,
    opacity: first.clouds.mistOpacity,
    depthWrite: false,
    fog: false,
  });
  const mistClouds = new THREE.Group();
  const mistConfigs = [
    [-0.68, 9, 156, 34, 4.4, 7.0, 4],
    [-0.28, 12, 166, 38, 4.8, 7.6, 5],
    [0.14, 10, 158, 32, 4.2, 6.8, 4],
    [0.52, 13, 168, 36, 4.6, 7.4, 5],
    [0.88, 8, 152, 28, 3.8, 6.2, 3],
  ];
  for (const [angle, y, r, sx, sy, sz, puffs] of mistConfigs) {
    const c = buildCloudCluster(cloudGeo, mistCloudMat, sx, sy, sz, puffs);
    c.userData = { angle, y, r, drift: 0.004 };
    c.position.set(Math.sin(angle) * r, y, -Math.cos(angle) * r);
    c.lookAt(0, y, 0);
    mistClouds.add(c);
    driftingClouds.push(c);
  }
  skyGroup.add(mistClouds);

  // 5. Distant horizon silhouettes (fog: false with atmospheric vertical fade into chapter haze)
  const hazeSkirt = makeHorizonSkirtRing(212, 24, first.fog.color);
  skyGroup.add(hazeSkirt);

  const horizonGroups = CHAPTERS.map(() => {
    const g = new THREE.Group();
    g.visible = false;
    skyGroup.add(g);
    return g;
  });

  // Ch 01: Coastal headland / island ridge across the bay
  {
    const g = horizonGroups[0];
    const farMat = new THREE.MeshBasicMaterial({
      map: makeRidgeTexture('#433763', '#6b476a', '#f2a16b', 'coastal'),
      side: THREE.DoubleSide,
      fog: false,
      toneMapped: false,
    });
    const nearMat = new THREE.MeshBasicMaterial({
      map: makeRidgeTexture('#352f52', '#523d5b', '#e2946a', 'coastal'),
      side: THREE.DoubleSide,
      fog: false,
      toneMapped: false,
    });
    g.add(makeMountainBand({
      radius: 204, arcStart: -1.42, arcLen: 2.84,
      heightMin: 4.5, heightMax: 28, segments: 56,
      peaks: [[0.14, 0.1, 18], [0.32, 0.09, 10], [0.76, 0.11, 22], [0.9, 0.07, 13]],
      material: farMat,
    }));
    g.add(makeMountainBand({
      radius: 192, arcStart: -1.35, arcLen: 2.7,
      heightMin: 2.2, heightMax: 16, segments: 48,
      peaks: [[0.08, 0.08, 12], [0.22, 0.06, 7], [0.84, 0.09, 14]],
      material: nearMat,
    }));
  }

  // Ch 02: Rolling provincial mountains + conical volcanic peak
  {
    const g = horizonGroups[1];
    const farMat = new THREE.MeshBasicMaterial({
      map: makeRidgeTexture('#5c899e', '#82aaad', '#e3ead4', 'volcano'),
      side: THREE.DoubleSide,
      fog: false,
      toneMapped: false,
    });
    const midMat = new THREE.MeshBasicMaterial({
      map: makeRidgeTexture('#3c724f', '#5c915d', '#cfe0c4', 'volcano'),
      side: THREE.DoubleSide,
      fog: false,
      toneMapped: false,
    });
    g.add(makeMountainBand({
      radius: 206, arcStart: -1.45, arcLen: 2.9,
      heightMin: 9, heightMax: 48, segments: 64,
      peaks: [[0.16, 0.12, 24], [0.38, 0.09, 16], [0.64, 0.072, 39], [0.86, 0.12, 21]],
      material: farMat,
    }));
    g.add(makeMountainBand({
      radius: 190, arcStart: -1.38, arcLen: 2.76,
      heightMin: 5, heightMax: 24, segments: 56,
      peaks: [[0.12, 0.09, 17], [0.3, 0.1, 13], [0.74, 0.09, 15], [0.92, 0.09, 12]],
      material: midMat,
    }));
  }

  // Ch 03: Illuminated Metro Manila skyline towers
  {
    const g = horizonGroups[2];
    const backSkylineTex = makeSkylineTexture('#22243d', '#543547', ['#ffd57a', '#ffad5e', '#9ec8ff'], 1);
    const frontSkylineTex = makeSkylineTexture('#14172b', '#382a40', ['#ffe08a', '#ffc366', '#6fe0ff', '#fff5d4'], 2);
    const backMat = new THREE.MeshBasicMaterial({
      map: backSkylineTex,
      transparent: true,
      alphaTest: 0.05,
      side: THREE.BackSide,
      fog: false,
      toneMapped: false,
    });
    const frontMat = new THREE.MeshBasicMaterial({
      map: frontSkylineTex,
      transparent: true,
      alphaTest: 0.05,
      side: THREE.BackSide,
      fog: false,
      toneMapped: false,
    });
    const backCyl = new THREE.Mesh(
      new THREE.CylinderGeometry(200, 200, 62, 48, 1, true, Math.PI * 0.56, Math.PI * 0.88),
      backMat
    );
    backCyl.position.y = 26;
    backCyl.frustumCulled = false;

    const frontCyl = new THREE.Mesh(
      new THREE.CylinderGeometry(186, 186, 48, 48, 1, true, Math.PI * 0.52, Math.PI * 0.96),
      frontMat
    );
    frontCyl.position.y = 19;
    frontCyl.frustumCulled = false;
    g.add(backCyl, frontCyl);
  }

  // Ch 04: Layered Cordillera mountain ridges with stylized rice-terrace contours
  {
    const g = horizonGroups[3];
    const farMat = new THREE.MeshBasicMaterial({
      map: makeRidgeTexture('#5e8099', '#8ca9b8', '#dbe4e6', 'terraces'),
      side: THREE.DoubleSide,
      fog: false,
      toneMapped: false,
    });
    const midMat = new THREE.MeshBasicMaterial({
      map: makeRidgeTexture('#315d4e', '#4f7d60', '#c7d8d6', 'terraces'),
      side: THREE.DoubleSide,
      fog: false,
      toneMapped: false,
    });
    g.add(makeMountainBand({
      radius: 205, arcStart: -1.46, arcLen: 2.92,
      heightMin: 16, heightMax: 56, segments: 64,
      peaks: [[0.14, 0.11, 34], [0.35, 0.12, 27], [0.58, 0.1, 20], [0.81, 0.11, 38], [0.95, 0.08, 22]],
      material: farMat,
    }));
    g.add(makeMountainBand({
      radius: 186, arcStart: -1.4, arcLen: 2.8,
      heightMin: 9, heightMax: 34, segments: 56,
      peaks: [[0.1, 0.1, 22], [0.28, 0.08, 17], [0.7, 0.09, 20], [0.88, 0.11, 25]],
      material: midMat,
    }));
  }

  // Smooth chapter interpolation state
  let activeIndex = 0;
  let highQuality = false;
  let cloudClock = 0;
  const targetDir = new THREE.Vector3(...first.celestial.dir).normalize();
  const sunOffset = new THREE.Vector3(...first.lighting.sunOffset);
  const tmpColor = new THREE.Color();

  function setChapterImmediate(index) {
    activeIndex = ((index % CHAPTERS.length) + CHAPTERS.length) % CHAPTERS.length;
    const ch = CHAPTERS[activeIndex];
    skyUniforms.uTop.value.setHex(ch.sky.top);
    skyUniforms.uUpperMid.value.setHex(ch.sky.upperMid);
    skyUniforms.uLowerMid.value.setHex(ch.sky.lowerMid);
    skyUniforms.uHorizon.value.setHex(ch.sky.horizon);
    skyUniforms.uSunGlow.value.setHex(ch.sky.sunGlow);
    skyUniforms.uSunGlowStrength.value = ch.sky.sunGlowStrength;
    targetDir.set(...ch.celestial.dir).normalize();
    skyUniforms.uSunDir.value.copy(targetDir);

    scene.fog.color.setHex(ch.fog.color);
    scene.fog.near = ch.fog.near;
    scene.fog.far = ch.fog.far;
    scene.background.setHex(ch.fog.color);
    hazeSkirt.material.color.setHex(ch.fog.color);

    hemiLight.color.setHex(ch.lighting.hemiSky);
    hemiLight.groundColor.setHex(ch.lighting.hemiGround);
    hemiLight.intensity = ch.lighting.hemiIntensity;
    sun.color.setHex(ch.lighting.sunColor);
    sun.intensity = ch.lighting.sunIntensity;
    sunOffset.set(...ch.lighting.sunOffset);

    cloudMat.color.setHex(ch.clouds.lit);
    cloudMat.emissive.setHex(ch.clouds.shadow);
    cloudMat.opacity = ch.clouds.opacity;
    mistCloudMat.color.setHex(ch.clouds.lit);
    mistCloudMat.opacity = ch.clouds.mistOpacity;
    mistClouds.visible = highQuality || ch.id === 'mountain-barangay';

    discMat.map = ch.celestial.kind === 'moon' ? moonTex : sunDiscTex;
    discMat.color.setHex(ch.celestial.color);
    haloMat.color.setHex(ch.celestial.haloColor);
    haloMat.opacity = ch.celestial.kind === 'moon' ? (highQuality ? 0.52 : 0.36) : (highQuality ? 0.9 : 0.72);
    starMat.opacity = ch.celestial.starOpacity * (highQuality ? 1.0 : 0.85);
    stars.visible = ch.celestial.starOpacity > 0.01;
    discMat.needsUpdate = true;

    celestialDisc.position.copy(targetDir).multiplyScalar(238);
    celestialDisc.scale.setScalar(ch.celestial.size);
    sunHalo.position.copy(targetDir).multiplyScalar(242);
    sunHalo.scale.setScalar(ch.celestial.haloSize * (highQuality ? 1.15 : 1.0));

    horizonGroups.forEach((g, i) => {
      g.visible = i === activeIndex;
    });
  }

  function setChapter(index, instant = false) {
    const norm = ((index % CHAPTERS.length) + CHAPTERS.length) % CHAPTERS.length;
    if (instant) {
      setChapterImmediate(norm);
      return;
    }
    if (norm === activeIndex) return;
    activeIndex = norm;
    const ch = CHAPTERS[activeIndex];
    discMat.map = ch.celestial.kind === 'moon' ? moonTex : sunDiscTex;
    discMat.needsUpdate = true;
    mistClouds.visible = highQuality || ch.id === 'mountain-barangay';
    stars.visible = ch.celestial.starOpacity > 0.01;
    horizonGroups.forEach((g, i) => {
      g.visible = i === activeIndex;
    });
  }

  function setQuality(high) {
    highQuality = !!high;
    const ch = CHAPTERS[activeIndex];
    mistClouds.visible = highQuality || ch.id === 'mountain-barangay';
    haloMat.opacity = ch.celestial.kind === 'moon' ? (highQuality ? 0.52 : 0.36) : (highQuality ? 0.9 : 0.72);
    sunHalo.scale.setScalar(ch.celestial.haloSize * (highQuality ? 1.15 : 1.0));
    starMat.size = highQuality ? 2.6 : 2.1;
  }

  function update(dt, playerX, playerZ, reducedMotion = false) {
    const ch = CHAPTERS[activeIndex];
    const k = 1 - Math.exp(-3.0 * Math.max(dt, 0));

    skyUniforms.uTop.value.lerp(tmpColor.setHex(ch.sky.top), k);
    skyUniforms.uUpperMid.value.lerp(tmpColor.setHex(ch.sky.upperMid), k);
    skyUniforms.uLowerMid.value.lerp(tmpColor.setHex(ch.sky.lowerMid), k);
    skyUniforms.uHorizon.value.lerp(tmpColor.setHex(ch.sky.horizon), k);
    skyUniforms.uSunGlow.value.lerp(tmpColor.setHex(ch.sky.sunGlow), k);
    skyUniforms.uSunGlowStrength.value += (ch.sky.sunGlowStrength - skyUniforms.uSunGlowStrength.value) * k;

    targetDir.set(...ch.celestial.dir).normalize();
    skyUniforms.uSunDir.value.lerp(targetDir, k).normalize();

    scene.fog.color.lerp(tmpColor.setHex(ch.fog.color), k);
    scene.fog.near += (ch.fog.near - scene.fog.near) * k;
    scene.fog.far += (ch.fog.far - scene.fog.far) * k;
    scene.background.copy(scene.fog.color);
    hazeSkirt.material.color.copy(scene.fog.color);

    hemiLight.color.lerp(tmpColor.setHex(ch.lighting.hemiSky), k);
    hemiLight.groundColor.lerp(tmpColor.setHex(ch.lighting.hemiGround), k);
    hemiLight.intensity += (ch.lighting.hemiIntensity - hemiLight.intensity) * k;
    sun.color.lerp(tmpColor.setHex(ch.lighting.sunColor), k);
    sun.intensity += (ch.lighting.sunIntensity - sun.intensity) * k;

    cloudMat.color.lerp(tmpColor.setHex(ch.clouds.lit), k);
    cloudMat.emissive.lerp(tmpColor.setHex(ch.clouds.shadow), k);
    cloudMat.opacity += (ch.clouds.opacity - cloudMat.opacity) * k;
    mistCloudMat.color.lerp(tmpColor.setHex(ch.clouds.lit), k);
    mistCloudMat.opacity += (ch.clouds.mistOpacity - mistCloudMat.opacity) * k;

    discMat.color.lerp(tmpColor.setHex(ch.celestial.color), k);
    haloMat.color.lerp(tmpColor.setHex(ch.celestial.haloColor), k);
    starMat.opacity += (ch.celestial.starOpacity * (highQuality ? 1.0 : 0.85) - starMat.opacity) * k;

    celestialDisc.position.copy(skyUniforms.uSunDir.value).multiplyScalar(238);
    celestialDisc.scale.setScalar(ch.celestial.size);
    sunHalo.position.copy(skyUniforms.uSunDir.value).multiplyScalar(242);

    // Anchor sky dome & horizon cleanly to the player so it never approaches or clips
    skyGroup.position.set(playerX * 0.12, 0, playerZ);
    sunOffset.lerp(
      tmpOffset.set(ch.lighting.sunOffset[0], ch.lighting.sunOffset[1], ch.lighting.sunOffset[2]),
      k
    );
    sun.position.set(playerX + sunOffset.x, sunOffset.y, playerZ + sunOffset.z);
    sun.target.position.set(playerX, 0, playerZ - 14);

    if (!reducedMotion) {
      cloudClock += dt;
      for (const c of driftingClouds) {
        const a = c.userData.angle + Math.sin(cloudClock * c.userData.drift * 8 + c.userData.r) * 0.045;
        c.position.x = Math.sin(a) * c.userData.r;
        c.position.z = -Math.cos(a) * c.userData.r;
      }
    }
  }

  const tmpOffset = new THREE.Vector3();
  setChapterImmediate(0);

  return {
    group: skyGroup,
    setChapter,
    setQuality,
    update,
  };
}
