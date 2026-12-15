// Teks layar: dibaca dari src/words.json (dihasilkan scripts/make_words.py dari story.json).
// Semua animasi = fungsi murni dari frame. Tidak ada CSS transition / Date.now.
import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import words from './words.json';
import {COLORS} from './config';
import {FONT} from './fonts';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

type W = {t: string; f0: number; f1: number; size: number; x: number; y: number; c: string};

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
  // auto-fit: teks panjang dikecilkan agar tidak keluar layar
  const fit = Math.min(base + 20, (width * 0.90) / (w.t.length * 0.60));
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
        WebkitTextStroke: `${size * 0.085}px ${COLORS.navy}`,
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
