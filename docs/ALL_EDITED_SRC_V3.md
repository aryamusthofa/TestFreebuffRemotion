# Semua Hasil Edit Kode `src/` (`buffy-promo-v3`)

Dokumen ini berisi seluruh file `src/` yang sudah diperbarui untuk timeline **62 detik (1.860 frame @ 30fps)**, perbaikan 3 bug layout, dan detail 3D protagonis bercaping + meja kos.

---

## 1. `src/scene.ts`

```ts
// @ts-nocheck
// Scene 3D Three.js v3: meja kos detail (lampu, cangkir, laptop tertutup/catatan),
// protagonis bercaping khas + kacamata + pegang HP, teman ekspresif, dan maskot Buffy.
import * as THREE from 'three';
import tl from './timeline.json';

const S = tl.shots;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ease = (t) => t * t * (3 - 2 * t);
const lerp = (a, b, t) => a + (b - a) * t;
const lv = (a, b, t) => a.map((v, i) => lerp(v, b[i], t));

export function createScene(canvas, w, h) {
  const BG = 0x0e1118;
  const LIME = 0xb6ff3c;
  const WARM = 0xffd699;

  const rnd = (() => {
    let s = 4201;
    return () => {
      s |= 0;
      s = (s + 0x6d2b79f5) | 0;
      let t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  })();

  const renderer = new THREE.WebGLRenderer({canvas, antialias: true, preserveDrawingBuffer: true});
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.setPixelRatio(1);
  renderer.setSize(w, h, false);

  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(44, w / h, 0.3, 220);
  scene.background = new THREE.Color(BG);
  scene.fog = new THREE.Fog(BG, 28, 110);

  const hemi = new THREE.HemisphereLight(0xaec8ff, 0x0b0d13, 0.48);
  const key = new THREE.DirectionalLight(WARM, 0.78);
  key.position.set(-5, 9, 7);
  const deskLampLight = new THREE.PointLight(WARM, 1.05, 11);
  deskLampLight.position.set(-1.35, 1.85, -0.35);
  const buffyGlow = new THREE.PointLight(LIME, 0.55, 7);
  buffyGlow.position.set(1.2, 1.6, 0.8);
  scene.add(hemi, key, deskLampLight, buffyGlow);

  const M = (o) => new THREE.MeshLambertMaterial(o);
  const geos = [];
  const mats = [];
  const track = (g, m) => {
    if (g) geos.push(g);
    if (m) mats.push(m);
  };

  // Floor (natural matte slate, no neon grid)
  const floorGeo = new THREE.PlaneGeometry(60, 60).rotateX(-Math.PI / 2);
  const floorMat = M({color: 0x141923});
  track(floorGeo, floorMat);
  scene.add(new THREE.Mesh(floorGeo, floorMat));

  // Desk + Kos Props (lamp, mug, notebook)
  const deskGroup = new THREE.Group();
  const topGeo = new THREE.BoxGeometry(3.4, 0.14, 1.5);
  const deskMat = M({color: 0x222938});
  track(topGeo, deskMat);
  const topMesh = new THREE.Mesh(topGeo, deskMat);
  topMesh.position.set(0, 0.9, 0);
  deskGroup.add(topMesh);

  const legGeo = new THREE.BoxGeometry(0.12, 0.9, 0.12);
  track(legGeo, null);
  for (const [lx, lz] of [[-1.5, -0.6], [1.5, -0.6], [-1.5, 0.6], [1.5, 0.6]]) {
    const leg = new THREE.Mesh(legGeo, deskMat);
    leg.position.set(lx, 0.45, lz);
    deskGroup.add(leg);
  }

  // Desk lamp
  const lampStandGeo = new THREE.CylinderGeometry(0.03, 0.05, 0.55, 10);
  const lampMat = M({color: 0x323b4e});
  const shadeGeo = new THREE.ConeGeometry(0.20, 0.22, 14, 1, true);
  const shadeMat = M({color: 0x2b3344, emissive: 0x553b18, side: THREE.DoubleSide});
  track(lampStandGeo, lampMat);
  track(shadeGeo, shadeMat);
  const lampStand = new THREE.Mesh(lampStandGeo, lampMat);
  lampStand.position.set(-1.38, 1.24, -0.45);
  const lampShade = new THREE.Mesh(shadeGeo, shadeMat);
  lampShade.position.set(-1.32, 1.52, -0.38);
  lampShade.rotation.z = -0.35;
  deskGroup.add(lampStand, lampShade);

  // Coffee mug + notebook
  const mugGeo = new THREE.CylinderGeometry(0.08, 0.075, 0.16, 12);
  const mugMat = M({color: 0xd9e2ec});
  track(mugGeo, mugMat);
  const mug = new THREE.Mesh(mugGeo, mugMat);
  mug.position.set(-0.95, 1.05, 0.28);
  const noteGeo = new THREE.BoxGeometry(0.45, 0.03, 0.32);
  const noteMat = M({color: 0x2f3b52});
  track(noteGeo, noteMat);
  const notebook = new THREE.Mesh(noteGeo, noteMat);
  notebook.position.set(0.35, 0.985, 0.30);
  notebook.rotation.y = 0.18;
  deskGroup.add(mug, notebook);
  scene.add(deskGroup);

  function makeChar(shirtColor, headColor) {
    const g = new THREE.Group();
    const bGeo = new THREE.BoxGeometry(0.56, 0.68, 0.34);
    const bMat = M({color: shirtColor});
    const hGeo = new THREE.BoxGeometry(0.46, 0.46, 0.46);
    const hMat = M({color: headColor});
    const armGeo = new THREE.BoxGeometry(0.16, 0.50, 0.16);
    track(bGeo, bMat);
    track(hGeo, hMat);
    track(armGeo, null);
    const body = new THREE.Mesh(bGeo, bMat);
    body.position.y = 0.84;
    const head = new THREE.Mesh(hGeo, hMat);
    head.position.y = 1.48;
    const armL = new THREE.Mesh(armGeo, bMat);
    armL.position.set(-0.37, 0.88, 0.06);
    const armR = new THREE.Mesh(armGeo, bMat);
    armR.position.set(0.37, 0.88, 0.06);
    g.add(body, head, armL, armR);
    return {group: g, head, body, armL, armR};
  }

  // Protagonist (teal almamater, glasses, signature conical caping ARYA, holding smartphone)
  const protag = makeChar(0x13888b, 0xf2c59d);
  protag.group.position.set(-0.65, 0.32, -0.45);
  protag.armR.rotation.x = -0.85;
  protag.armR.rotation.z = 0.25;
  protag.armL.rotation.x = -0.55;

  const glassGeo = new THREE.BoxGeometry(0.38, 0.11, 0.04);
  const glassMat = M({color: 0x111622});
  track(glassGeo, glassMat);
  const glasses = new THREE.Mesh(glassGeo, glassMat);
  glasses.position.set(0, 1.50, 0.235);
  protag.group.add(glasses);

  const capGeo = new THREE.ConeGeometry(0.46, 0.25, 20);
  const capMat = M({color: 0xd9c29c, emissive: 0x1e2410});
  const bandGeo = new THREE.TorusGeometry(0.31, 0.028, 8, 20);
  const bandMat = M({color: 0x1d8f4e, emissive: 0x103018});
  track(capGeo, capMat);
  track(bandGeo, bandMat);
  const caping = new THREE.Mesh(capGeo, capMat);
  caping.position.set(0, 1.80, 0);
  const capBand = new THREE.Mesh(bandGeo, bandMat);
  capBand.rotation.x = Math.PI / 2;
  capBand.position.set(0, 1.72, 0);
  protag.group.add(caping, capBand);

  const phoneGeo = new THREE.BoxGeometry(0.17, 0.30, 0.03);
  const phoneMat = M({color: 0x10141d, emissive: 0x2e6b34});
  track(phoneGeo, phoneMat);
  const phone = new THREE.Mesh(phoneGeo, phoneMat);
  phone.position.set(-0.30, 1.24, 0.06);
  phone.rotation.x = -0.35;
  scene.add(protag.group, phone);

  const friend = makeChar(0x4c5d7a, 0xe8b88a);
  friend.group.position.set(0.95, 0.32, -0.15);
  friend.group.rotation.y = -0.45;
  scene.add(friend.group);

  const buffyGeo = new THREE.BoxGeometry(0.55, 0.55, 0.55);
  const buffyMat = M({color: LIME, emissive: 0x3b5910});
  track(buffyGeo, buffyMat);
  const buffy = new THREE.Mesh(buffyGeo, buffyMat);
  buffy.position.set(1.1, 1.26, 0.25);
  scene.add(buffy);

  const blkGeo = new THREE.BoxGeometry(1, 1, 1);
  const blkMat = M({color: 0x192130});
  track(blkGeo, blkMat);
  for (let i = 0; i < 42; i++) {
    const m = new THREE.Mesh(blkGeo, blkMat);
    const angle = (i / 42) * Math.PI * 2;
    const rad = 7 + rnd() * 14;
    const bh = 2 + rnd() * 10;
    m.position.set(Math.cos(angle) * rad, bh / 2, Math.sin(angle) * rad - 4);
    m.scale.set(1.4 + rnd() * 1.4, bh, 1.4 + rnd() * 1.4);
    scene.add(m);
  }

  function renderFrame(frame) {
    const t = frame / 30;
    protag.head.rotation.x = -0.08 + Math.sin(t * 2.2) * 0.03;

    if (frame < S[2]) {
      friend.head.position.y = 1.48 + Math.abs(Math.sin(t * 9)) * 0.07;
      friend.head.rotation.z = Math.sin(t * 9) * 0.12;
      friend.head.rotation.x = 0;
      friend.group.rotation.y = -0.45;
    } else if (frame >= S[3] && frame < S[4]) {
      friend.head.position.y = 1.48;
      friend.head.rotation.z = 0;
      friend.head.rotation.x = 0;
      friend.group.rotation.y = -0.25;
    } else if (frame >= S[5]) {
      friend.group.position.x = lerp(0.95, 0.35, ease(clamp((frame - S[5]) / 45)));
      friend.group.rotation.y = -0.75;
      friend.head.rotation.x = Math.sin(t * 7) * 0.12;
      friend.armL.rotation.x = -0.65;
    }

    const buffyScale = frame < S[2] ? 0.01 : ease(clamp((frame - S[2]) / 20));
    buffy.scale.setScalar(buffyScale);
    buffy.position.y = 1.26 + Math.sin(t * 2.5) * 0.05;
    buffy.rotation.y = t * 0.6;

    let pos = [0.1, 2.2, 4.6];
    let look = [0.1, 1.35, -0.2];

    if (frame < S[1]) {
      const p = ease(frame / S[1]);
      pos = lv([0.35, 1.75, 4.1], [0.15, 1.95, 3.5], p);
      look = [0.1, 1.45, -0.2];
    } else if (frame < S[2]) {
      const p = ease((frame - S[1]) / (S[2] - S[1]));
      pos = lv([0.15, 1.95, 3.5], [1.3, 2.0, 3.9], p);
      look = lv([0.1, 1.45, -0.2], [0.4, 1.4, -0.2], p);
    } else if (frame < S[3]) {
      const p = ease((frame - S[2]) / (S[3] - S[2]));
      pos = lv([1.3, 2.0, 3.9], [-0.25, 1.55, 2.3], p);
      look = [-0.25, 1.25, 0.0];
    } else if (frame < S[4]) {
      const p = ease((frame - S[3]) / (S[4] - S[3]));
      pos = lv([-0.25, 1.55, 2.3], [-1.8, 3.2, 6.2], p);
      look = [0.2, 1.5, -0.3];
    } else if (frame < S[5]) {
      const p = ease((frame - S[4]) / (S[5] - S[4]));
      pos = lv([1.6, 1.85, 2.5], [1.15, 1.65, 2.05], p);
      look = [1.05, 1.3, 0.25];
    } else {
      const p = ease((frame - S[5]) / (S[6] - S[5]));
      pos = lv([0.8, 2.1, 3.6], [0.0, 3.6, 7.2], p);
      look = [0.0, 1.4, 0.0];
    }

    cam.position.set(pos[0], pos[1], pos[2]);
    cam.lookAt(look[0], look[1], look[2]);
    renderer.render(scene, cam);
  }

  function dispose() {
    for (const g of geos) g.dispose();
    for (const m of mats) m.dispose();
    renderer.dispose();
  }

  return {renderFrame, dispose};
}
```

---

## 2. `src/Words.tsx`

```tsx
import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import words from './words.json';
import {COLORS} from './config';
import {FONT} from './fonts';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

type W = {t: string; f0: number; f1: number; size: number; x: number; y: number; c: string; maxW?: number};

const Slam: React.FC<{w: W}> = ({w}) => {
  const f = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  if (f < w.f0 || f > w.f1) return null;
  const sp = spring({frame: f - w.f0, fps, config: {damping: 8, stiffness: 180, mass: 0.7}});
  const out = interpolate(f, [w.f1 - 10, w.f1], [0, 1], clamp);
  const scale = interpolate(sp, [0, 1], [2.35, 1]) * (1 - out * 0.25);
  const rot = interpolate(sp, [0, 1], [-6, 0]);
  const tx = interpolate(sp, [0, 1], [-260, 0]);
  const base = w.size * height;
  const maxWidthPx = width * (w.maxW ?? 0.90);
  const fit = Math.min(base + 20, maxWidthPx / (w.t.length * 0.60));
  const size = Math.min(fit, base);
  return (
    <div
      style={{
        position: 'absolute',
        left: w.x * width,
        top: w.y * height,
        transform: `translateX(${tx}px) rotate(${rot}deg) scale(${scale})`,
        transformOrigin: '0 50%',
        opacity: 1 - out,
        fontFamily: FONT,
        fontWeight: 900,
        fontSize: size,
        color: w.c,
        letterSpacing: size * 0.02,
        whiteSpace: 'nowrap',
        WebkitTextStroke: `${size * 0.085}px ${COLORS.charcoal}`,
        paintOrder: 'stroke fill',
        textShadow: '0 12px 34px rgba(0,0,0,.55)',
      } as React.CSSProperties}
    >
      {w.t}
    </div>
  );
};

export const Words: React.FC = () => {
  const raw: any = words;
  const list: W[] = (Array.isArray(raw) ? raw : raw.words || []).slice().sort((a: W, b: W) => a.f0 - b.f0);
  return (
    <AbsoluteFill>
      {list.map((w) => (
        <Slam key={w.t + w.f0} w={w} />
      ))}
    </AbsoluteFill>
  );
};
```

---

## 3. `src/Captions.tsx`

```tsx
import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import tl from './timeline.json';
import {SHOW_CAPTIONS} from './config';

export const Captions: React.FC = () => {
  const f = useCurrentFrame();
  const {width, height} = useVideoConfig();
  if (!SHOW_CAPTIONS) return null;
  const T: any = tl;
  const v = (T.vo || []).find((x: any) => x.text && f >= x.f && f <= (x.f1 ?? x.f + 90));
  if (!v) return null;
  const end = v.f1 ?? v.f + 90;
  const o = interpolate(f, [v.f, v.f + 6, end - 6, end], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', paddingBottom: height * 0.20, opacity: o, pointerEvents: 'none'}}>
      <div
        style={{
          maxWidth: width * 0.84,
          textAlign: 'center',
          color: '#FFFFFF',
          fontFamily: 'Arial, sans-serif',
          fontWeight: 900,
          fontSize: 40,
          lineHeight: 1.25,
          textShadow: '-3px -3px 0 #080B14, 3px -3px 0 #080B14, -3px 3px 0 #080B14, 3px 3px 0 #080B14, 0 4px 12px rgba(0,0,0,0.85)',
        }}
      >
        {v.text}
      </div>
    </AbsoluteFill>
  );
};
```

---

## 4. `src/config.ts` & `src/creator.ts`

```ts
// src/config.ts
export const SHOW_CAPTIONS = true;
export const BRAND_NAME = 'BUFFY';
export const LINK_LABEL = 'freebuff.com';
export const LINK_SUB = 'LINK REFERRAL DI BIO';

export const COLORS = {
  lime: '#B6FF3C',
  cyan: '#3CF2FF',
  charcoal: '#0E1118',
  cardBg: '#151A24',
  warmLamp: '#FFD699',
  danger: '#FF4D5A',
  white: '#FFFFFF',
  muted: '#9AA5B8',
};

export const QR = {f0: 1580, f1: 1860, width: 420, top: 380};

// src/creator.ts
export const HAS_CREATOR = true;
export const CREATOR = {f0: 650, f1: 970, x: 0.48, y: 0.16, w: 0.45};
```

---

## 5. `src/PhoneMockup.tsx`, `src/StatusBadges.tsx`, & `src/WarningCard.tsx`

- **`PhoneMockup.tsx`**: window `f0 = 335`, `f1 = 640`, label header `freebuff.com (Cloud Sandbox)`.
- **`StatusBadges.tsx`**:
  - `WAJIB LAPTOP? ✕` (`f0: 160, f1: 325, top: 0.24`)
  - `LANGGANAN MAHAL? ✕` (`f0: 235, f1: 325, top: 0.36`)
  - `CLOUD SANDBOX ✓` (`f0: 410, f1: 640, top: 0.56`)
  - `KONEK GITHUB + AGENTS.MD ✓` (`f0: 500, f1: 640, top: 0.635`)
- **`WarningCard.tsx`**: window `f0 = 980, f1 = 1570`, judul `KUOTA GRATIS HARIAN (ID) • RESET 00.00`, isi `Efficient: 5 jam / hari`, `Flash: 2 jam / hari | Fast: 1 jam / hari`, `Habis? Colok API key gratis (BYOK)`, dan penutup `JANGAN TARUH .ENV / KODE RAHASIA KANTOR`.
