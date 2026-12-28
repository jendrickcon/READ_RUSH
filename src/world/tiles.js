import * as THREE from 'three';
import { CHAPTERS } from './chapters.js';

function makeTex(w, h, draw, { rx = 1, ry = 1, repeatX = THREE.RepeatWrapping, repeatY = THREE.RepeatWrapping } = {}) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = repeatX;
  t.wrapT = repeatY;
  t.repeat.set(rx, ry);
  t.anisotropy = 4;
  return t;
}

function seededRand(seedStart) {
  let s = seedStart >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function buildTextures() {
  const rand = seededRand(2026);

  const asphalt = makeTex(512, 512, (ctx, w, h) => {
    ctx.fillStyle = '#9c9c9c';
    ctx.fillRect(0, 0, w, h);
    // Subtle wheel-track wear lanes for 3-lane arcade depth
    const tracks = [85, 256, 427];
    for (const tx of tracks) {
      const g = ctx.createLinearGradient(tx - 58, 0, tx + 58, 0);
      g.addColorStop(0, 'rgba(0,0,0,0)');
      g.addColorStop(0.5, 'rgba(255,255,255,0.09)');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.fillRect(tx - 58, 0, 116, h);
    }
    for (let i = 0; i < 14000; i++) {
      const v = 122 + Math.floor(rand() * 68);
      ctx.fillStyle = `rgb(${v},${v},${v})`;
      ctx.fillRect(rand() * w, rand() * h, 2, 2 + (rand() > 0.7 ? 1 : 0));
    }
  }, { rx: 1, ry: 4 });

  const concreteHighway = makeTex(512, 512, (ctx, w, h) => {
    ctx.fillStyle = '#a8a69e';
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 9000; i++) {
      const v = 138 + Math.floor(rand() * 54);
      ctx.fillStyle = `rgb(${v},${v - 2},${v - 6})`;
      ctx.fillRect(rand() * w, rand() * h, 2, 2);
    }
    // Provincial concrete slab expansion joints
    ctx.fillStyle = 'rgba(52, 48, 42, 0.34)';
    for (let y = 0; y < h; y += 128) ctx.fillRect(0, y, w, 3);
    ctx.fillStyle = 'rgba(255, 250, 238, 0.14)';
    for (let y = 3; y < h; y += 128) ctx.fillRect(0, y, w, 2);
    ctx.fillStyle = 'rgba(58, 54, 46, 0.22)';
    ctx.fillRect(w / 3, 0, 2, h);
    ctx.fillRect((w * 2) / 3, 0, 2, h);
  }, { rx: 1, ry: 2 });

  const yellowBlackCurb = makeTex(64, 256, (ctx, w, h) => {
    for (let y = 0; y < h; y += 64) {
      ctx.fillStyle = (y / 64) % 2 === 0 ? '#ffd21a' : '#1b1f27';
      ctx.fillRect(0, y, w, 64);
    }
  }, { rx: 1, ry: 8 });

  const coastalWater = makeTex(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 16) {
      ctx.fillStyle = y % 32 === 0 ? 'rgba(255, 205, 145, 0.28)' : 'rgba(12, 45, 76, 0.22)';
      for (let x = 0; x < w; x += 48) {
        const ox = (y % 32 === 0 ? 14 : 0) + x;
        ctx.fillRect(ox, y, 22, 4);
      }
    }
  }, { rx: 32, ry: 4 });

  const grassVerge = makeTex(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#538a3f';
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 900; i++) {
      ctx.fillStyle = rand() > 0.5 ? 'rgba(130, 186, 78, 0.36)' : 'rgba(42, 82, 34, 0.32)';
      ctx.fillRect(rand() * w, rand() * h, 4 + rand() * 8, 4 + rand() * 8);
    }
  }, { rx: 38, ry: 3 });

  const sawali = makeTex(128, 128, (ctx, w, h) => {
    ctx.fillStyle = '#c49a5d';
    ctx.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 16) {
      for (let x = 0; x < w; x += 16) {
        const alt = ((x + y) / 16) % 2 === 0;
        ctx.fillStyle = alt ? '#b38648' : '#d1a86d';
        ctx.fillRect(x, y, 16, 16);
        ctx.strokeStyle = 'rgba(72, 48, 22, 0.35)';
        ctx.lineWidth = 1;
        ctx.strokeRect(x + 0.5, y + 0.5, 15, 15);
      }
    }
  }, { rx: 2, ry: 1 });

  const nipa = makeTex(128, 128, (ctx, w, h) => {
    ctx.fillStyle = '#9c7840';
    ctx.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 12) {
      ctx.fillStyle = y % 24 === 0 ? '#876430' : '#ae894d';
      ctx.fillRect(0, y, w, 10);
      ctx.fillStyle = 'rgba(54, 36, 16, 0.38)';
      for (let x = 0; x < w; x += 8) ctx.fillRect(x, y, 2, 12);
    }
  }, { rx: 2, ry: 2 });

  const retainingStone = makeTex(256, 128, (ctx, w, h) => {
    ctx.fillStyle = '#656968';
    ctx.fillRect(0, 0, w, h);
    for (let row = 0; row < 4; row++) {
      const y = row * 32;
      const offset = row % 2 === 0 ? 0 : 28;
      for (let x = -32; x < w + 32; x += 56) {
        const shade = 104 + Math.floor(rand() * 44);
        ctx.fillStyle = `rgb(${shade},${shade + 2},${shade - 2})`;
        ctx.fillRect(x + offset + 2, y + 2, 52, 28);
      }
    }
  }, { rx: 6, ry: 1 });

  const shophouseFacades = [
    ['#c8c0b4', '#232b3a', '#ffd27a'],
    ['#b8c4ce', '#1e2736', '#ffc96e'],
    ['#ceb5a7', '#262535', '#96dcff'],
    ['#b7c7ba', '#202b36', '#ffe092'],
  ].map(([wall, darkWin, litWin]) =>
    makeTex(128, 256, (ctx, w, h) => {
      ctx.fillStyle = wall;
      ctx.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 52) {
        ctx.fillStyle = 'rgba(20, 24, 34, 0.22)';
        ctx.fillRect(0, y + 48, w, 4);
      }
      for (let y = 14; y < h - 18; y += 52) {
        for (let x = 10; x < w - 10; x += 28) {
          ctx.fillStyle = 'rgba(0,0,0,0.28)';
          ctx.fillRect(x - 2, y - 2, 22, 30);
          const lit = rand() < 0.52;
          ctx.fillStyle = lit ? litWin : darkWin;
          ctx.fillRect(x, y, 18, 26);
          ctx.fillStyle = 'rgba(20, 24, 34, 0.42)';
          ctx.fillRect(x, y + 12, 18, 2);
          ctx.fillRect(x + 8, y, 2, 26);
        }
      }
    })
  );

  // Authentic Manila ground-floor shopfronts (warm lit counter, shutter grille, glass window, snacks)
  const makeShopfrontTex = (warm = true) =>
    makeTex(256, 128, (ctx, w, h) => {
      // Dark interior shell gradient
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, warm ? '#523624' : '#243a4d');
      bg.addColorStop(0.5, warm ? '#38251a' : '#1b2b38');
      bg.addColorStop(1, '#1e1c20');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Left bay: rolled-up corrugated steel shutter partially open
      ctx.fillStyle = '#5c6472';
      ctx.fillRect(10, 8, 72, 112);
      for (let y = 14; y < 118; y += 8) {
        ctx.fillStyle = 'rgba(0,0,0,0.28)';
        ctx.fillRect(10, y, 72, 3);
      }

      // Right bay: open storefront window glowing warmly with counter & shelves
      const winG = ctx.createLinearGradient(0, 14, 0, 96);
      winG.addColorStop(0, warm ? '#ffde99' : '#c8ecff');
      winG.addColorStop(0.65, warm ? '#c78c47' : '#5f9bc0');
      winG.addColorStop(1, warm ? '#52341d' : '#233b4d');
      ctx.fillStyle = winG;
      ctx.fillRect(96, 14, 148, 82);

      // Hanging pendant light glow
      ctx.fillStyle = warm ? '#fff4cf' : '#eef9ff';
      ctx.fillRect(136, 14, 12, 8);
      ctx.fillRect(198, 14, 12, 8);

      // Sari-sari / bakery shelves & tiny snack/jar silhouettes
      const itemColors = ['#e04f3f', '#f2bc38', '#3ba370', '#3d7ed6', '#e87e3c'];
      for (let i = 0; i < 11; i++) {
        ctx.fillStyle = itemColors[i % itemColors.length];
        ctx.fillRect(104 + i * 12, 54 + (i % 2) * 3, 8, 14);
      }
      // Wooden counter front
      ctx.fillStyle = warm ? '#734a2d' : '#435869';
      ctx.fillRect(96, 70, 148, 26);
      ctx.fillStyle = 'rgba(255,255,255,0.16)';
      ctx.fillRect(96, 70, 148, 3);

      // Concrete masonry base kickplate & pillars
      ctx.fillStyle = '#383d4a';
      ctx.fillRect(0, 96, w, 32);
      ctx.fillStyle = '#4f5666';
      ctx.fillRect(0, 0, 10, h);
      ctx.fillRect(82, 0, 14, h);
      ctx.fillRect(244, 0, 12, h);

      // Subtle window security grille bars
      ctx.fillStyle = 'rgba(28, 30, 38, 0.34)';
      for (let gx = 114; gx < 240; gx += 26) ctx.fillRect(gx, 14, 2, 56);
    }, { repeatX: THREE.ClampToEdgeWrapping, repeatY: THREE.ClampToEdgeWrapping });

  const awnings = [
    ['#d63b30', '#fff4e0'],
    ['#1e5fa8', '#fff4e0'],
    ['#1f8a5b', '#ffe066'],
    ['#e8772e', '#fff6dc'],
  ].map(([a, b]) =>
    makeTex(128, 64, (ctx, w, h) => {
      for (let x = 0; x < w; x += 16) {
        ctx.fillStyle = (x / 16) % 2 === 0 ? a : b;
        ctx.fillRect(x, 0, 16, h);
      }
      // Corrugated shading strip at bottom lip
      ctx.fillStyle = 'rgba(0,0,0,0.22)';
      ctx.fillRect(0, h - 8, w, 8);
    })
  );

  const signboard = (text, bg, fg, border = '#ffffff') =>
    makeTex(256, 64, (ctx, w, h) => {
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = border;
      ctx.lineWidth = 4;
      ctx.strokeRect(4, 4, w - 8, h - 8);
      ctx.fillStyle = fg;
      ctx.font = 'bold 30px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(text, w / 2, h / 2 + 1);
    }, { repeatX: THREE.ClampToEdgeWrapping, repeatY: THREE.ClampToEdgeWrapping });

  const gantryBoard = (line1, line2, arrowLeft) =>
    makeTex(512, 160, (ctx, w, h) => {
      ctx.fillStyle = '#0d6b43';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#f5f7f5';
      ctx.lineWidth = 8;
      ctx.strokeRect(8, 8, w - 16, h - 16);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 48px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(line1, w / 2, 54);
      ctx.font = '600 32px system-ui, sans-serif';
      ctx.fillStyle = '#ffe169';
      ctx.fillText(line2, w / 2, 102);
      // Directional downward lane arrow
      const ax = arrowLeft ? w * 0.25 : w * 0.75;
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.moveTo(ax - 12, 118);
      ctx.lineTo(ax + 12, 118);
      ctx.lineTo(ax + 12, 134);
      ctx.lineTo(ax + 24, 134);
      ctx.lineTo(ax, 150);
      ctx.lineTo(ax - 24, 134);
      ctx.lineTo(ax - 12, 134);
      ctx.closePath();
      ctx.fill();
    }, { repeatX: THREE.ClampToEdgeWrapping, repeatY: THREE.ClampToEdgeWrapping });

  const kmStone = (km) =>
    makeTex(96, 128, (ctx, w, h) => {
      ctx.fillStyle = '#f0ede4';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#f0bf24';
      ctx.fillRect(0, 0, w, 30);
      ctx.fillStyle = '#1b1f23';
      ctx.font = 'bold 20px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('KM', w / 2, 62);
      ctx.font = 'bold 34px system-ui, sans-serif';
      ctx.fillText(String(km), w / 2, 98);
    }, { repeatX: THREE.ClampToEdgeWrapping, repeatY: THREE.ClampToEdgeWrapping });

  const warningSign = (line1, line2, diamond = false) =>
    makeTex(160, 160, (ctx, w, h) => {
      ctx.clearRect(0, 0, w, h);
      if (diamond) {
        ctx.fillStyle = '#f7c924';
        ctx.strokeStyle = '#1c1d1f';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(w / 2, 10);
        ctx.lineTo(w - 10, h / 2);
        ctx.lineTo(w / 2, h - 10);
        ctx.lineTo(10, h / 2);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      } else {
        ctx.fillStyle = '#f7c924';
        ctx.fillRect(10, 26, w - 20, h - 52);
        ctx.strokeStyle = '#1c1d1f';
        ctx.lineWidth = 6;
        ctx.strokeRect(14, 30, w - 28, h - 60);
      }
      ctx.fillStyle = '#181818';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = 'bold 24px system-ui, sans-serif';
      ctx.fillText(line1, w / 2, line2 ? h / 2 - 12 : h / 2);
      if (line2) ctx.fillText(line2, w / 2, h / 2 + 16);
    }, { repeatX: THREE.ClampToEdgeWrapping, repeatY: THREE.ClampToEdgeWrapping });

  const chevron = makeTex(128, 128, (ctx, w, h) => {
    ctx.fillStyle = '#1a1d21';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#ffd21a';
    ctx.lineWidth = 22;
    ctx.lineCap = 'square';
    ctx.beginPath();
    ctx.moveTo(30, 22);
    ctx.lineTo(94, 64);
    ctx.lineTo(30, 106);
    ctx.stroke();
  }, { repeatX: THREE.ClampToEdgeWrapping, repeatY: THREE.ClampToEdgeWrapping });

  const lampGlow = makeTex(128, 128, (ctx, w, h) => {
    const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    g.addColorStop(0, 'rgba(255, 224, 148, 0.92)');
    g.addColorStop(0.35, 'rgba(255, 190, 92, 0.36)');
    g.addColorStop(1, 'rgba(255, 165, 64, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  }, { repeatX: THREE.ClampToEdgeWrapping, repeatY: THREE.ClampToEdgeWrapping });

  return {
    asphalt,
    concreteHighway,
    yellowBlackCurb,
    coastalWater,
    grassVerge,
    sawali,
    nipa,
    retainingStone,
    shophouseFacades,
    shopfrontWarm: makeShopfrontTex(true),
    shopfrontCool: makeShopfrontTex(false),
    awnings,
    signs: [
      signboard('SARI-SARI', '#1f5e9e', '#ffe46b'),
      signboard('PANADERIA', '#b9362e', '#fff4dc'),
      signboard('KARINDERYA', '#1f7a53', '#ffe478'),
      signboard('HALO-HALO', '#d96c23', '#fff7e0'),
      signboard('TAPSILOG', '#2a3356', '#ffd24d'),
    ],
    gantries: [
      [gantryBoard('ESPAÑA', 'QUIAPO', true), gantryBoard('MANILA BAY', 'ROXAS BLVD', false)],
      [gantryBoard('MAKATI', 'BGC', true), gantryBoard('NORTH AVE', 'EDSA', false)],
    ],
    kmStones: [kmStone(12), kmStone(18), kmStone(24), kmStone(248)],
    warnSlow: warningSign('SLOW', 'DOWN', true),
    warnPed: warningSign('PED', 'XING', true),
    chevron,
    lampGlow,
  };
}

export function createWorldTiles({ scene, laneWidth, tileLen, numTiles }) {
  const TEX = buildTextures();
  const roadW = laneWidth * 3 + 0.7;

  // Curved smooth tapered palm frond BufferGeometry (zero stiff 90° plank elbow!)
  function createPalmFrondGeometry() {
    const segs = 7;
    const length = 3.25;
    const positions = [];
    const indices = [];
    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      const z = t * length;
      // Graceful upward arch then natural tropical droop
      const y = Math.sin(t * Math.PI * 0.92) * 0.92 - t * t * 0.72;
      // Tapered leaflet silhouette: narrow stem, lush wide mid, pointed tip
      const halfW = Math.sin(Math.pow(t, 0.72) * Math.PI) * 0.46 + (1 - t) * 0.04;
      const droopEdge = -halfW * 0.28;
      // Center rib (slight lift) + left/right blade edges for crisp low-poly V-fold shading
      positions.push(0, y + 0.05, z);
      positions.push(-halfW, y + droopEdge, z);
      positions.push(halfW, y + droopEdge, z);
      if (i < segs) {
        const b = i * 3;
        const n = b + 3;
        indices.push(b, b + 1, n, n, b + 1, n + 1);
        indices.push(b, n, b + 2, n, n + 2, b + 2);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return geo;
  }

  // Shared geometries
  const boxGeo = new THREE.BoxGeometry(1, 1, 1);
  const roadGeo = new THREE.PlaneGeometry(roadW, tileLen + 0.06).rotateX(-Math.PI / 2);
  const skirtGeo = new THREE.PlaneGeometry(520, tileLen + 0.14).rotateX(-Math.PI / 2);
  const cylGeo = new THREE.CylinderGeometry(0.5, 0.5, 1, 7);
  const trunkSegGeo = new THREE.CylinderGeometry(0.18, 0.25, 1.42, 7);
  const frondGeo = createPalmFrondGeometry();
  const cone4Geo = new THREE.ConeGeometry(1, 1, 4);
  const cone6Geo = new THREE.ConeGeometry(1, 1, 6);
  const canopyGeo = new THREE.IcosahedronGeometry(1, 0);
  const signPostGeo = new THREE.CylinderGeometry(0.055, 0.055, 2.3, 6);
  const chevPostGeo = new THREE.CylinderGeometry(0.045, 0.045, 1.45, 6);
  const signPlaneGeo = new THREE.PlaneGeometry(1.1, 1.1);
  const kmBodyGeo = new THREE.BoxGeometry(0.5, 0.72, 0.3);
  const poolGeo = new THREE.PlaneGeometry(6.2, 6.2).rotateX(-Math.PI / 2);

  // Shared materials
  const mat = {
    road: new THREE.MeshStandardMaterial({ map: TEX.asphalt, color: CHAPTERS[0].road.color, roughness: 0.78 }),
    skirtCoastal: new THREE.MeshStandardMaterial({ map: TEX.coastalWater, color: 0x255a7e, roughness: 0.28, metalness: 0.12 }),
    skirtProvince: new THREE.MeshStandardMaterial({ map: TEX.grassVerge, color: 0x8bb86e, roughness: 0.96 }),
    skirtManila: new THREE.MeshStandardMaterial({ color: 0x252836, roughness: 0.88 }),
    skirtMountain: new THREE.MeshStandardMaterial({ color: 0x3b6447, roughness: 0.95 }),
    dash: new THREE.MeshStandardMaterial({ color: 0xfff2d2, roughness: 0.65 }),
    edge: new THREE.MeshStandardMaterial({ color: 0xffcf6a, roughness: 0.65 }),
    zebra: new THREE.MeshStandardMaterial({ color: 0xe6e6e0, roughness: 0.7 }),
    curbLight: new THREE.MeshStandardMaterial({ color: 0xc8bca8, roughness: 0.9 }),
    curbYB: new THREE.MeshStandardMaterial({ map: TEX.yellowBlackCurb, roughness: 0.78 }),
    sidewalk: new THREE.MeshStandardMaterial({ color: 0x626570, roughness: 0.92 }),
    seawall: new THREE.MeshStandardMaterial({ color: 0xa69888, roughness: 0.95 }),
    seawallCap: new THREE.MeshStandardMaterial({ color: 0xc8baa8, roughness: 0.9 }),
    bollard: new THREE.MeshStandardMaterial({ color: 0xdfd5c2, roughness: 0.85 }),
    bollardBand: new THREE.MeshStandardMaterial({ color: 0xe89b38, roughness: 0.6 }),
    shoulderEarth: new THREE.MeshStandardMaterial({ color: 0x997a52, roughness: 0.96 }),
    woodFence: new THREE.MeshStandardMaterial({ color: 0x7d5737, roughness: 0.95 }),
    bamboo: new THREE.MeshStandardMaterial({ color: 0x9b7444, roughness: 0.92 }),
    sawali: new THREE.MeshStandardMaterial({ map: TEX.sawali, roughness: 0.94 }),
    nipa: new THREE.MeshStandardMaterial({ map: TEX.nipa, roughness: 0.98 }),
    palmTrunk: new THREE.MeshStandardMaterial({ color: 0x7e5b3f, roughness: 0.95 }),
    palmFrond: new THREE.MeshStandardMaterial({ color: 0x387c35, roughness: 0.82, side: THREE.DoubleSide, flatShading: true }),
    palmFrondWarm: new THREE.MeshStandardMaterial({ color: 0x52a13c, roughness: 0.82, side: THREE.DoubleSide, flatShading: true }),
    coconut: new THREE.MeshStandardMaterial({ color: 0x5c3c20, roughness: 0.9 }),
    acaciaTrunk: new THREE.MeshStandardMaterial({ color: 0x694c37, roughness: 0.96 }),
    acaciaLeaf: new THREE.MeshStandardMaterial({ color: 0x3e7535, roughness: 0.9, flatShading: true }),
    acaciaLeafLit: new THREE.MeshStandardMaterial({ color: 0x5d9941, roughness: 0.9, flatShading: true }),
    pineTrunk: new THREE.MeshStandardMaterial({ color: 0x63412d, roughness: 0.95 }),
    pineDark: new THREE.MeshStandardMaterial({ color: 0x1e4e3a, roughness: 0.92, flatShading: true }),
    pineMid: new THREE.MeshStandardMaterial({ color: 0x2f6d4a, roughness: 0.92, flatShading: true }),
    pineBright: new THREE.MeshStandardMaterial({ color: 0x3c7f53, roughness: 0.92, flatShading: true }),
    pole: new THREE.MeshStandardMaterial({ color: 0x424852, roughness: 0.6, metalness: 0.35 }),
    gantrySteel: new THREE.MeshStandardMaterial({ color: 0x6b737e, roughness: 0.55, metalness: 0.5 }),
    guardrail: new THREE.MeshStandardMaterial({ color: 0xb7c0c9, roughness: 0.48, metalness: 0.55 }),
    stoneWall: new THREE.MeshStandardMaterial({ map: TEX.retainingStone, roughness: 0.95 }),
    stoneCap: new THREE.MeshStandardMaterial({ color: 0x9aa09d, roughness: 0.88 }),
    lampBulb: new THREE.MeshBasicMaterial({ color: 0xffe4a0 }),
    lampPool: new THREE.MeshBasicMaterial({
      map: TEX.lampGlow,
      transparent: true,
      opacity: 0.28,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
    lampHalo: new THREE.SpriteMaterial({
      map: TEX.lampGlow,
      transparent: true,
      opacity: 0.56,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
    shopInterior: new THREE.MeshBasicMaterial({ map: TEX.shopfrontWarm }),
    shopInteriorCool: new THREE.MeshBasicMaterial({ map: TEX.shopfrontCool }),
    parapet: new THREE.MeshStandardMaterial({ color: 0x686e7d, roughness: 0.88 }),
    ledge: new THREE.MeshStandardMaterial({ color: 0x9aa0ad, roughness: 0.86 }),
    steelTank: new THREE.MeshStandardMaterial({ color: 0xaab4bd, roughness: 0.35, metalness: 0.65 }),
    shophouses: TEX.shophouseFacades.map((t) => new THREE.MeshStandardMaterial({ map: t, roughness: 0.85 })),
    awnings: TEX.awnings.map((t) => new THREE.MeshStandardMaterial({ map: t, roughness: 0.72 })),
    signBoards: TEX.signs.map((t) => new THREE.MeshBasicMaterial({ map: t })),
    gantryBoards: TEX.gantries.map(([l, r]) => [
      new THREE.MeshBasicMaterial({ map: l }),
      new THREE.MeshBasicMaterial({ map: r }),
    ]),
    cottageWall: [0xf0ece0, 0xe8dfd0, 0xdbe6df].map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.9 })),
    cottageRoof: [0xb9493a, 0x2c6b50, 0x2b5c9e, 0xd47d2a].map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.65, metalness: 0.2 })),
    stallBase: [0x1c6fa8, 0xd84639, 0xe8a728, 0x27875d].map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.82 })),
    kmStones: TEX.kmStones.map((t) => new THREE.MeshStandardMaterial({ map: t, roughness: 0.85 })),
    warnSlow: new THREE.MeshBasicMaterial({ map: TEX.warnSlow, transparent: true, alphaTest: 0.2, side: THREE.DoubleSide }),
    warnPed: new THREE.MeshBasicMaterial({ map: TEX.warnPed, transparent: true, alphaTest: 0.2, side: THREE.DoubleSide }),
    chevron: new THREE.MeshBasicMaterial({ map: TEX.chevron, side: THREE.DoubleSide }),
    darkFrame: new THREE.MeshStandardMaterial({ color: 0x2a2420, roughness: 0.9 }),
  };

  function addBox(parent, material, sx, sy, sz, x, y, z, shadow = false) {
    const m = new THREE.Mesh(boxGeo, material);
    m.scale.set(sx, sy, sz);
    m.position.set(x, y, z);
    if (shadow) {
      m.castShadow = true;
      m.receiveShadow = true;
    }
    parent.add(m);
    return m;
  }

  function makePalmTree(leanSide, heightScale = 1, seed = 1) {
    const g = new THREE.Group();
    let x = 0;
    let y = 0;
    const segs = 5;
    for (let i = 0; i < segs; i++) {
      const seg = new THREE.Mesh(trunkSegGeo, mat.palmTrunk);
      const tilt = leanSide * (0.08 + i * 0.065);
      const sc = (1 - i * 0.085) * heightScale;
      seg.scale.set(sc, heightScale, sc);
      seg.position.set(x, y + 0.62 * heightScale, 0);
      seg.rotation.z = -tilt;
      seg.castShadow = false;
      g.add(seg);
      x += Math.sin(tilt) * 1.18 * heightScale;
      y += Math.cos(tilt) * 1.18 * heightScale;
    }
    // Crown coconuts
    const crown = new THREE.Group();
    crown.position.set(x, y + 0.1 * heightScale, 0);
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2 + seed;
      const nut = new THREE.Mesh(canopyGeo, mat.coconut);
      nut.scale.setScalar(0.19 * heightScale);
      nut.position.set(Math.cos(a) * 0.28 * heightScale, -0.18 * heightScale, Math.sin(a) * 0.28 * heightScale);
      crown.add(nut);
    }
    // 9 lush arched drooping curved palm fronds (2 layered rings for rich tropical crown)
    const outerFronds = 6;
    for (let i = 0; i < outerFronds; i++) {
      const yaw = (i / outerFronds) * Math.PI * 2 + seed * 0.7;
      const blade = new THREE.Mesh(frondGeo, i % 2 === 0 ? mat.palmFrond : mat.palmFrondWarm);
      blade.scale.set(heightScale * 1.15, heightScale * 0.95, heightScale * 1.05);
      blade.rotation.set(0.14, yaw, 0);
      crown.add(blade);
    }
    const innerFronds = 4;
    for (let i = 0; i < innerFronds; i++) {
      const yaw = (i / innerFronds) * Math.PI * 2 + seed * 0.7 + 0.5;
      const blade = new THREE.Mesh(frondGeo, mat.palmFrondWarm);
      blade.scale.set(heightScale * 0.92, heightScale * 1.12, heightScale * 0.82);
      blade.rotation.set(-0.42, yaw, 0);
      crown.add(blade);
    }
    g.add(crown);
    return g;
  }

  function makeAcaciaTree(scale = 1) {
    const g = new THREE.Group();
    const trunk = new THREE.Mesh(cylGeo, mat.acaciaTrunk);
    trunk.scale.set(0.65 * scale, 2.8 * scale, 0.65 * scale);
    trunk.position.y = 1.4 * scale;
    g.add(trunk);
    // Two angled supporting limbs
    for (const s of [-1, 1]) {
      const b = addBox(g, mat.acaciaTrunk, 0.24 * scale, 1.5 * scale, 0.24 * scale, s * 0.62 * scale, 2.9 * scale, 0);
      b.rotation.z = -s * 0.68;
    }
    // Layered broad umbrella canopy pads (iconic narra/acacia silhouette)
    const pads = [
      [0, 3.85, 0, 2.45, 0.85, 2.2, mat.acaciaLeafLit],
      [-1.15, 3.45, 0.45, 1.5, 0.72, 1.4, mat.acaciaLeaf],
      [1.2, 3.55, -0.35, 1.55, 0.72, 1.5, mat.acaciaLeaf],
      [0.1, 4.35, 0.2, 1.45, 0.58, 1.35, mat.acaciaLeafLit],
    ];
    for (const [px, py, pz, sx, sy, sz, m] of pads) {
      const c = new THREE.Mesh(canopyGeo, m);
      c.position.set(px * scale, py * scale, pz * scale);
      c.scale.set(sx * scale, sy * scale, sz * scale);
      g.add(c);
    }
    return g;
  }

  function makeBenguetPine(scale = 1, bright = false) {
    const g = new THREE.Group();
    const trunk = new THREE.Mesh(cylGeo, mat.pineTrunk);
    trunk.scale.set(0.45 * scale, 2.4 * scale, 0.45 * scale);
    trunk.position.y = 1.2 * scale;
    g.add(trunk);
    const tiers = [
      [2.35, 1.95, 2.5, mat.pineDark],
      [3.65, 1.56, 2.15, bright ? mat.pineBright : mat.pineMid],
      [4.75, 1.18, 1.9, mat.pineDark],
      [5.72, 0.76, 1.65, bright ? mat.pineBright : mat.pineMid],
    ];
    tiers.forEach(([y, r, h, m], idx) => {
      const c = new THREE.Mesh(cone6Geo, m);
      c.scale.set(r * scale, h * scale, r * scale);
      c.position.y = y * scale;
      c.rotation.y = idx * 0.42;
      g.add(c);
    });
    return g;
  }

  function makeBahayKubo() {
    const g = new THREE.Group();
    // Bamboo corner stilts
    for (const sx of [-1.85, 1.85]) {
      for (const sz of [-1.55, 1.55]) addBox(g, mat.bamboo, 0.2, 1.25, 0.2, sx, 0.625, sz);
    }
    // Raised floor platform & woven sawali cabin
    addBox(g, mat.bamboo, 4.3, 0.22, 3.8, 0, 1.26, 0);
    addBox(g, mat.sawali, 3.9, 2.15, 3.25, 0, 2.42, -0.08);
    // Propped slatted window shutters facing road/player
    addBox(g, mat.darkFrame, 0.1, 0.85, 1.05, -1.96, 2.45, 0.25);
    addBox(g, mat.darkFrame, 0.1, 0.85, 1.05, 1.96, 2.45, 0.25);
    const shutL = addBox(g, mat.bamboo, 0.08, 0.85, 1.05, -2.26, 2.74, 0.25);
    shutL.rotation.z = -0.95;
    const shutR = addBox(g, mat.bamboo, 0.08, 0.85, 1.05, 2.26, 2.74, 0.25);
    shutR.rotation.z = 0.95;
    // Front bamboo ladder
    for (const lx of [-0.34, 0.34]) {
      const rail = addBox(g, mat.bamboo, 0.09, 1.55, 0.09, lx, 0.68, 1.98);
      rail.rotation.x = -0.35;
    }
    // Overhanging pitched nipa thatched hip roof
    const roof = new THREE.Mesh(cone4Geo, mat.nipa);
    roof.rotation.y = Math.PI / 4;
    roof.scale.set(4.15, 2.4, 3.65);
    roof.position.y = 4.65;
    g.add(roof);
    return g;
  }

  function makeSariSariStall(colorIdx = 0) {
    const g = new THREE.Group();
    const baseMat = mat.stallBase[colorIdx % mat.stallBase.length];
    const awnMat = mat.awnings[colorIdx % mat.awnings.length];
    const signMat = mat.signBoards[colorIdx % mat.signBoards.length];
    // Kiosk shell facing toward the road
    addBox(g, baseMat, 2.8, 1.05, 3.2, 0, 0.525, 0);
    addBox(g, baseMat, 2.8, 1.75, 0.35, 0, 1.92, -1.42);
    addBox(g, baseMat, 2.8, 1.75, 0.35, 0, 1.92, 1.42);
    addBox(g, baseMat, 0.4, 1.75, 3.2, 1.2, 1.92, 0);
    // Warm lit interior counter depth
    addBox(g, mat.shopInterior, 0.16, 1.22, 2.48, 0.85, 1.75, 0);
    addBox(g, mat.bamboo, 0.6, 0.12, 2.85, -1.2, 1.08, 0);
    // Side trim stripes so 3/4 approach views never look like a blank flat wall
    addBox(g, mat.bamboo, 2.86, 0.14, 3.26, 0, 1.06, 0);
    addBox(g, mat.darkFrame, 1.25, 0.72, 0.08, -0.35, 1.98, 1.6);
    addBox(g, mat.darkFrame, 1.25, 0.72, 0.08, -0.35, 1.98, -1.6);
    // Slanted pitched roof overhanging cleanly over front counter
    const awn = addBox(g, awnMat, 1.85, 0.08, 3.6, -1.45, 2.52, 0);
    awn.rotation.z = 0.34;
    // Slight pitched roof lip so side angles look finished
    const roofCap = addBox(g, mat.parapet, 3.2, 0.32, 3.55, -0.05, 2.98, 0);
    roofCap.rotation.z = 0.06;
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(2.75, 0.66), signMat);
    sign.position.set(-1.68, 2.96, 0);
    sign.rotation.y = -Math.PI / 2;
    g.add(sign);
    return g;
  }

  function makeManilaShophouse(side, slotIdx, facadeIdx, floors) {
    const g = new THREE.Group();
    const w = 6.2;
    const d = 8.4;
    const groundH = 3.25;
    const upperH = floors * 3.15;
    const totalH = groundH + upperH;

    // Ground floor masonry + textured Manila shopfront facing road (-side)
    addBox(g, mat.shophouses[facadeIdx % mat.shophouses.length], w, groundH, d, 0, groundH / 2, 0, true);
    const faceX = -side * (w / 2 + 0.04);
    const interior = slotIdx % 3 === 0 ? mat.shopInteriorCool : mat.shopInterior;
    const sf = new THREE.Mesh(new THREE.PlaneGeometry(d - 0.9, 2.55), interior);
    sf.position.set(faceX, 1.32, 0);
    sf.rotation.y = side > 0 ? -Math.PI / 2 : Math.PI / 2;
    g.add(sf);
    // Colorful striped storefront awning tilted visibly downward
    const awnMat = mat.awnings[(facadeIdx + slotIdx) % mat.awnings.length];
    const awn = addBox(g, awnMat, 1.85, 0.09, d - 0.5, faceX - side * 0.72, 2.52, 0);
    awn.rotation.z = side * -0.44;
    // Fascia signboard facing road
    const signBoard = new THREE.Mesh(
      new THREE.PlaneGeometry(5.2, 0.9),
      mat.signBoards[(facadeIdx + slotIdx) % mat.signBoards.length]
    );
    signBoard.position.set(faceX - side * 0.14, 3.36, 0);
    signBoard.rotation.y = side > 0 ? -Math.PI / 2 : Math.PI / 2;
    g.add(signBoard);
    // Projecting vertical blade sign facing oncoming player for authentic Manila avenue legibility
    if (slotIdx % 2 === 0) {
      const blade = new THREE.Mesh(
        new THREE.PlaneGeometry(1.5, 0.44),
        mat.signBoards[(facadeIdx + slotIdx + 1) % mat.signBoards.length]
      );
      blade.position.set(faceX - side * 1.05, 4.35, d / 2 - 0.6);
      g.add(blade);
    }

    // Upper concrete stories with recessed window bands
    const upperBody = addBox(
      g,
      mat.shophouses[(facadeIdx + 1) % mat.shophouses.length],
      w, upperH, d, 0, groundH + upperH / 2, 0, true
    );
    upperBody.userData.isUpper = true;

    // Slim concrete balcony ledges with subtle top railing lip (not thick black bars!)
    for (let f = 1; f < floors; f++) {
      const ly = groundH + f * 3.15;
      addBox(g, mat.ledge, 0.48, 0.14, d - 0.5, faceX - side * 0.2, ly, 0);
      addBox(g, mat.parapet, 0.06, 0.36, d - 0.5, faceX - side * 0.42, ly + 0.24, 0);
    }

    // Rooftop parapet cap + cylindrical stainless water tank + AC box
    addBox(g, mat.parapet, w + 0.35, 0.45, d + 0.35, 0, totalH + 0.22, 0);
    if ((facadeIdx + slotIdx) % 2 === 0) {
      const tank = new THREE.Mesh(cylGeo, mat.steelTank);
      tank.scale.set(1.2, 1.55, 1.2);
      tank.position.set(-side * 1.4, totalH + 1.22, (slotIdx % 2 ? -1 : 1) * 1.8);
      g.add(tank);
    }
    addBox(g, mat.parapet, 1.8, 1.1, 2.2, side * 1.2, totalH + 0.95, -1.2);

    return g;
  }

  function makeMountainCottage(side, roofIdx, wallIdx) {
    const g = new THREE.Group();
    // Terraced stone foundation plinth hugging the mountain slope
    addBox(g, mat.stoneWall, 5.2, 1.5, 4.8, 0, 0.75, 0);
    // Whitewashed hillside cottage walls
    addBox(g, mat.cottageWall[wallIdx % mat.cottageWall.length], 4.2, 2.4, 3.8, 0, 2.7, 0);
    // Warm lit cabin window facing road
    addBox(g, mat.shopInterior, 0.14, 0.85, 1.2, -side * 2.12, 2.85, 0.4);
    addBox(g, mat.darkFrame, 0.12, 1.2, 0.85, -side * 2.12, 2.1, -0.85);
    // Pitched colorful GI corrugated roof
    const roof = new THREE.Mesh(cone4Geo, mat.cottageRoof[roofIdx % mat.cottageRoof.length]);
    roof.rotation.y = Math.PI / 4;
    roof.scale.set(4.1, 1.95, 3.7);
    roof.position.y = 4.82;
    g.add(roof);
    return g;
  }

  function makeStreetLamp(side, withHalos) {
    const g = new THREE.Group();
    // Ground plinth & pole
    addBox(g, mat.parapet, 0.34, 0.42, 0.34, 0, 0.21, 0);
    addBox(g, mat.pole, 0.16, 5.75, 0.16, 0, 3.08, 0);
    const arm = addBox(g, mat.pole, 1.55, 0.12, 0.14, -side * 0.72, 5.88, 0);
    arm.rotation.z = side * 0.12;
    addBox(g, mat.pole, 0.62, 0.18, 0.32, -side * 1.48, 5.95, 0);
    addBox(g, mat.lampBulb, 0.48, 0.08, 0.22, -side * 1.48, 5.84, 0);
    // Subtle ground light pool
    const pool = new THREE.Mesh(poolGeo, mat.lampPool);
    pool.position.set(-side * 1.65, 0.025, 0);
    g.add(pool);
    // Additive soft halo sprite (toggled in High mode)
    const halo = new THREE.Sprite(mat.lampHalo);
    halo.position.set(-side * 1.48, 5.82, 0);
    halo.scale.setScalar(2.8);
    halo.visible = withHalos;
    halo.userData.isLampHalo = true;
    g.add(halo);
    return g;
  }

  function makeOverheadGantry(pairIdx = 0) {
    const g = new THREE.Group();
    const legX = laneWidth * 1.5 + 2.65;
    // Steel support pillar legs well outside sidewalks
    for (const side of [-1, 1]) {
      addBox(g, mat.parapet, 0.55, 0.65, 0.55, side * legX, 0.325, 0);
      addBox(g, mat.gantrySteel, 0.32, 7.6, 0.32, side * legX, 3.8, 0);
    }
    // High horizontal steel truss well above jump peak (4.24m) and camera (4.0m)
    addBox(g, mat.gantrySteel, legX * 2 + 0.4, 0.22, 0.26, 0, 7.45, 0);
    addBox(g, mat.gantrySteel, legX * 2 + 0.4, 0.22, 0.26, 0, 6.05, 0);
    for (let x = -legX + 1.4; x < legX; x += 2.2) {
      const brace = addBox(g, mat.gantrySteel, 0.1, 1.45, 0.14, x, 6.75, 0);
      brace.rotation.z = 0.42;
    }
    // Two DPWH green directional boards (bottom edge y = 5.8m)
    const [leftBoardMat, rightBoardMat] = mat.gantryBoards[pairIdx % mat.gantryBoards.length];
    for (const [bx, bMat] of [[-2.35, leftBoardMat], [2.35, rightBoardMat]]) {
      addBox(g, mat.gantrySteel, 4.15, 1.56, 0.14, bx, 6.62, 0.12);
      const face = new THREE.Mesh(new THREE.PlaneGeometry(4.0, 1.42), bMat);
      face.position.set(bx, 6.62, 0.21);
      g.add(face);
    }
    return g;
  }

  function makeKmMarker(kmIdx = 0) {
    const g = new THREE.Group();
    const stone = new THREE.Mesh(kmBodyGeo, mat.kmStones[kmIdx % mat.kmStones.length]);
    stone.position.y = 0.31;
    g.add(stone);
    return g;
  }

  function makeRoadSign(isPed = false) {
    const g = new THREE.Group();
    const post = new THREE.Mesh(signPostGeo, mat.pole);
    post.position.y = 1.15;
    g.add(post);
    const board = new THREE.Mesh(signPlaneGeo, isPed ? mat.warnPed : mat.warnSlow);
    board.position.set(0, 2.35, 0.06);
    g.add(board);
    return g;
  }

  const lampHalos = [];
  const tiles = [];
  let activeChapterIndex = 0;
  let highQuality = false;

  function makeTile(tileIndex) {
    const g = new THREE.Group();

    // Full-width grounded terrain skirt (prevents empty background gaps on ultrawide & portrait)
    const skirt = new THREE.Mesh(skirtGeo, mat.skirtCoastal);
    skirt.position.y = -0.18;
    skirt.receiveShadow = true;
    g.add(skirt);

    // Main 3-lane carriageway
    const road = new THREE.Mesh(roadGeo, mat.road);
    road.position.y = 0;
    road.receiveShadow = true;
    g.add(road);

    // Crisp dashed lane dividers + solid outer edge lines
    const markings = new THREE.Group();
    for (let z = -tileLen / 2 + 2.5; z < tileLen / 2 - 1; z += 6.2) {
      for (const x of [-laneWidth / 2, laneWidth / 2]) {
        addBox(markings, mat.dash, 0.12, 0.018, 2.6, x, 0.012, z);
      }
    }
    for (const side of [-1, 1]) {
      addBox(markings, mat.edge, 0.14, 0.018, tileLen, side * (laneWidth * 1.5 + 0.14), 0.012, 0);
    }
    g.add(markings);

    // 4 dedicated chapter streetscape groups toggled cleanly on recycle / chapter change
    const ch0 = new THREE.Group(); // Coastal Sunset
    const ch1 = new THREE.Group(); // Province Road
    const ch2 = new THREE.Group(); // Manila After Dark
    const ch3 = new THREE.Group(); // Mountain Barangay
    const chapterGroups = [ch0, ch1, ch2, ch3];
    for (const cg of chapterGroups) {
      cg.visible = false;
      g.add(cg);
    }

    // ---- Ch 01: Coastal Sunset (seawall, bollards, leaning coconut palms, boulevard lamps) ----
    for (const side of [-1, 1]) {
      // Coastal concrete promenade strip + curb + seawall parapet
      addBox(ch0, mat.curbLight, 0.42, 0.24, tileLen, side * (roadW / 2 + 0.21), 0.12, 0);
      addBox(ch0, mat.seawall, 2.35, 0.16, tileLen, side * (roadW / 2 + 1.58), 0.08, 0);
      const wallX = side * (roadW / 2 + 2.58);
      addBox(ch0, mat.seawall, 0.48, 0.9, tileLen, wallX, 0.45, 0);
      addBox(ch0, mat.seawallCap, 0.62, 0.16, tileLen, wallX, 0.94, 0);

      for (let z = -tileLen / 2 + 5; z < tileLen / 2; z += 10) {
        // Painted promenade bollards
        addBox(ch0, mat.bollard, 0.24, 0.72, 0.24, side * (roadW / 2 + 0.56), 0.36, z);
        addBox(ch0, mat.bollardBand, 0.26, 0.14, 0.26, side * (roadW / 2 + 0.56), 0.56, z);
      }
      for (let k = 0; k < 2; k++) {
        const z = -tileLen / 2 + 8 + k * 20;
        const palm = makePalmTree(side * (k % 2 === 0 ? -0.9 : 0.68), 0.95 + (k % 2) * 0.22, tileIndex * 2 + k + side);
        palm.position.set(side * (roadW / 2 + 1.85), 0.14, z);
        ch0.add(palm);

        // Stagger boulevard streetlamps cleanly between palms so poles never bisect palm crowns
        const lamp = makeStreetLamp(side, highQuality);
        lamp.position.set(side * (roadW / 2 + 0.72), 0.14, z - 10);
        lamp.scale.setScalar(0.86);
        ch0.add(lamp);
        lamp.traverse((o) => { if (o.userData.isLampHalo) lampHalos.push(o); });
      }
    }
    const ch0Sign = makeRoadSign(tileIndex % 2 === 0);
    ch0Sign.position.set((tileIndex % 2 === 0 ? 1 : -1) * (roadW / 2 + 0.95), 0.14, -10);
    ch0.add(ch0Sign);
    const ch0Km = makeKmMarker(1);
    ch0Km.position.set(roadW / 2 + 0.95, 0.14, 12);
    ch0.add(ch0Km);

    // ---- Ch 02: Province Road (earth shoulders, fences, bahay kubo, sari-sari stalls, acacia) ----
    // Raised grass/earth verge beyond gravel shoulder in Ch 02
    for (const side of [-1, 1]) {
      addBox(ch1, mat.shoulderEarth, 1.85, 0.06, tileLen, side * (roadW / 2 + 0.92), -0.02, 0);
      // Rustic wooden/bamboo roadside fence
      addBox(ch1, mat.woodFence, 0.1, 0.1, tileLen, side * (roadW / 2 + 2.15), 0.62, 0);
      addBox(ch1, mat.woodFence, 0.1, 0.1, tileLen, side * (roadW / 2 + 2.15), 0.32, 0);
      for (let z = -tileLen / 2 + 4; z < tileLen / 2; z += 8) {
        addBox(ch1, mat.woodFence, 0.14, 0.9, 0.14, side * (roadW / 2 + 2.15), 0.45, z, true);
      }
    }
    // Alternating bahay kubo, sari-sari stall, acacia & coconut palm framing both flanks
    for (const side of [-1, 1]) {
      const kubo = makeBahayKubo();
      kubo.position.set(side * 9.8, 0, side > 0 ? -9 : 11);
      kubo.rotation.y = side > 0 ? -Math.PI / 2 : Math.PI / 2;
      ch1.add(kubo);

      const stall = makeSariSariStall((tileIndex + (side > 0 ? 1 : 0)) % 4);
      stall.position.set(side * 8.1, 0, side > 0 ? 10 : -11);
      // Angle the counter, striped awning, and signboard cleanly toward the oncoming runner (+Z)
      stall.rotation.y = side > 0 ? 0.68 : Math.PI - 0.68;
      ch1.add(stall);

      const tree = makeAcaciaTree(0.95 + (tileIndex % 2) * 0.18);
      tree.position.set(side * 8.4, 0, side > 0 ? 1 : -1);
      ch1.add(tree);

      const palm = makePalmTree(side * 0.8, 0.88, tileIndex + side);
      palm.position.set(side * 12.2, 0, side > 0 ? -16 : 16);
      ch1.add(palm);
    }
    const ch1Km = makeKmMarker(tileIndex % 2 === 0 ? 0 : 2);
    ch1Km.position.set(-(roadW / 2 + 1.15), 0, -2);
    ch1.add(ch1Km);

    // ---- Ch 03: Manila After Dark (yellow-black curbs, shophouses, lamps, crosswalk, gantry) ----
    for (const side of [-1, 1]) {
      addBox(ch2, mat.curbYB, 0.36, 0.24, tileLen, side * (roadW / 2 + 0.18), 0.12, 0);
      addBox(ch2, mat.sidewalk, 2.75, 0.2, tileLen, side * (roadW / 2 + 1.72), 0.1, 0);
      // 4 dense multi-part Manila shophouses per side
      for (let slot = 0; slot < 4; slot++) {
        const z = -tileLen / 2 + 5 + slot * 10;
        const floors = 2 + ((tileIndex + slot + (side > 0 ? 1 : 0)) % 4);
        const shop = makeManilaShophouse(side, slot, tileIndex + slot + (side > 0 ? 2 : 0), floors);
        shop.position.set(side * (roadW / 2 + 6.1), 0.12, z);
        ch2.add(shop);
      }
      for (let z = -tileLen / 2 + 10; z < tileLen / 2; z += 20) {
        const lamp = makeStreetLamp(side, highQuality);
        lamp.position.set(side * (roadW / 2 + 1.05), 0.18, z);
        ch2.add(lamp);
        lamp.traverse((o) => { if (o.userData.isLampHalo) lampHalos.push(o); });
      }
    }
    // Pedestrian zebra crosswalk accent on alternating tiles
    if (tileIndex % 2 === 0) {
      for (let x = -roadW / 2 + 0.55; x < roadW / 2 - 0.35; x += 0.92) {
        addBox(ch2, mat.zebra, 0.48, 0.019, 3.2, x, 0.013, 0);
      }
    }
    // Overhead green Philippine highway directional gantry (bottom edge >= 5.8m)
    const gantry = makeOverheadGantry(tileIndex % 2);
    gantry.visible = tileIndex % 3 === 0;
    ch2.add(gantry);

    // ---- Ch 04: Mountain Barangay (W-beam guardrails, chevrons, stone walls, pines, cottages) ----
    for (const side of [-1, 1]) {
      addBox(ch3, mat.curbLight, 0.34, 0.16, tileLen, side * (roadW / 2 + 0.17), 0.08, 0);
      // Galvanized W-beam guardrail + steel posts
      const railX = side * (roadW / 2 + 0.65);
      addBox(ch3, mat.guardrail, 0.14, 0.28, tileLen, railX, 0.56, 0);
      for (let z = -tileLen / 2 + 4; z < tileLen / 2; z += 6.5) {
        addBox(ch3, mat.pole, 0.12, 0.72, 0.12, railX + side * 0.08, 0.36, z);
      }
      // Yellow/black curve chevron marker signs mounted on grounded steel posts
      for (const z of [-12, 8]) {
        const post = new THREE.Mesh(chevPostGeo, mat.pole);
        post.position.set(railX + side * 0.36, 0.725, z - 0.03);
        ch3.add(post);
        const chev = new THREE.Mesh(new THREE.PlaneGeometry(0.68, 0.68), mat.chevron);
        chev.position.set(railX + side * 0.36, 1.38, z);
        if (side < 0) chev.scale.x = -1;
        ch3.add(chev);
      }
      // Stone retaining wall terrace with concrete coping cap flanking the mountain road
      addBox(ch3, mat.stoneWall, 1.8, 1.25, tileLen, side * (roadW / 2 + 2.45), 0.62, 0);
      addBox(ch3, mat.stoneCap, 2.02, 0.16, tileLen + 0.06, side * (roadW / 2 + 2.45), 1.3, 0);
      // Terraced green slope bench behind the stone retaining wall so pines & cottages sit firmly grounded
      addBox(ch3, mat.skirtMountain, 11.5, 0.9, tileLen + 0.08, side * (roadW / 2 + 8.9), 0.35, 0);
      addBox(ch3, mat.skirtProvince, 9.5, 1.35, tileLen + 0.08, side * (roadW / 2 + 16.5), 0.72, 0);

      // Benguet pine trees rising along the terraced slopes
      for (let k = 0; k < 4; k++) {
        const z = -tileLen / 2 + 4.5 + k * 9.5;
        const pine = makeBenguetPine(0.95 + ((k + tileIndex) % 3) * 0.24, (k + tileIndex) % 2 === 0);
        pine.position.set(side * (roadW / 2 + 4.4 + (k % 2) * 2.2), 0.78 + (k % 2) * 0.12, z);
        ch3.add(pine);
      }
      // Hillside mountain barangay cottage with bright GI roof
      const cottage = makeMountainCottage(side, tileIndex + (side > 0 ? 1 : 0), tileIndex + (side > 0 ? 2 : 0));
      cottage.position.set(side * 10.6, 0.75, side > 0 ? -4 : 10);
      ch3.add(cottage);
    }
    const ch3Km = makeKmMarker(3);
    ch3Km.position.set(roadW / 2 + 2.15, 1.38, -15);
    ch3.add(ch3Km);

    g.userData = {
      tileIndex,
      skirt,
      chapterGroups,
      gantry,
      ch1Stalls: [],
    };
    scene.add(g);
    return g;
  }

  for (let i = 0; i < numTiles; i++) tiles.push(makeTile(i));

  function applyChapter(chapterIndex) {
    activeChapterIndex = ((chapterIndex % CHAPTERS.length) + CHAPTERS.length) % CHAPTERS.length;
    const ch = CHAPTERS[activeChapterIndex];

    // Swap road surface texture & tint cleanly per chapter
    mat.road.map = ch.road.surface === 'concrete' ? TEX.concreteHighway : TEX.asphalt;
    mat.road.color.setHex(ch.road.color);
    mat.road.roughness = highQuality ? ch.road.highRoughness : ch.road.roughness;
    mat.road.needsUpdate = true;
    mat.dash.color.setHex(ch.road.dashColor);
    mat.edge.color.setHex(ch.road.edgeColor);

    const skirtMat = [mat.skirtCoastal, mat.skirtProvince, mat.skirtManila, mat.skirtMountain][activeChapterIndex];
    for (const t of tiles) {
      t.userData.skirt.material = skirtMat;
      t.userData.chapterGroups.forEach((cg, idx) => {
        cg.visible = idx === activeChapterIndex;
      });
    }
    // Brighter lamp halos & pools on Manila After Dark / Coastal Sunset
    mat.lampPool.opacity = activeChapterIndex === 2 ? (highQuality ? 0.36 : 0.26) : 0.12;
  }

  function setQuality(high) {
    highQuality = !!high;
    const ch = CHAPTERS[activeChapterIndex];
    mat.road.roughness = highQuality ? ch.road.highRoughness : ch.road.roughness;
    mat.lampPool.opacity = activeChapterIndex === 2 ? (highQuality ? 0.36 : 0.26) : 0.12;
    for (const halo of lampHalos) halo.visible = highQuality;
  }

  let recycleSeq = 0;
  function randomizeTile(tile) {
    recycleSeq++;
    if (tile.userData.gantry) {
      tile.userData.gantry.visible = recycleSeq % 3 === 0;
    }
  }

  function reset() {
    recycleSeq = 0;
    tiles.forEach((t, i) => {
      t.position.set(0, 0, tileLen - i * tileLen);
      if (t.userData.gantry) t.userData.gantry.visible = i > 0 && i % 3 === 1;
    });
  }

  function update(dt, playerZ) {
    // Gentle animated water shimmer on Coastal Sunset without texture swaps
    if (activeChapterIndex === 0) {
      TEX.coastalWater.offset.y = -(playerZ * 0.015) % 1;
    }
    for (const t of tiles) {
      if (t.position.z - tileLen / 2 > playerZ + 12) {
        t.position.z -= numTiles * tileLen;
        randomizeTile(t);
      }
    }
  }

  applyChapter(0);
  reset();

  return {
    tiles,
    applyChapter,
    setQuality,
    randomizeTile,
    reset,
    update,
  };
}
