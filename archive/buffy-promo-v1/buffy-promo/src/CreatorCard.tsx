// Kartu foto pembuat video (shot 5). Muncul hanya jika public/creator.png ada.
// Flag HAS_CREATOR dibuat oleh scripts/crop_creator.py (src/creator.ts).
import React from 'react';
import {Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {COLORS} from './config';
import {FONT} from './fonts';
import {CREATOR, HAS_CREATOR} from './creator';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export const CreatorCard: React.FC = () => {
  const f = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  if (!HAS_CREATOR) return null;
  if (f < CREATOR.f0 || f > CREATOR.f1) return null;
  const sp = spring({frame: f - CREATOR.f0, fps, config: {damping: 14, stiffness: 120, mass: 0.9}});
  const out = interpolate(f, [CREATOR.f1 - 14, CREATOR.f1], [0, 1], clamp);
  const w = width * CREATOR.w;
  return (
    <div
      style={{
        position: 'absolute',
        left: width * CREATOR.x,
        top: height * CREATOR.y,
        width: w,
        transform: `translateY(${interpolate(sp, [0, 1], [70, 0])}px) scale(${interpolate(sp, [0, 1], [0.9, 1])}) rotate(${interpolate(sp, [0, 1], [3, 0])}deg)`,
        opacity: interpolate(sp, [0, 1], [0, 1]) * (1 - out),
        border: `7px solid ${COLORS.lime}`,
        borderRadius: 28,
        overflow: 'hidden',
        boxShadow: '0 24px 70px rgba(0,0,0,.65), 0 0 60px rgba(182,255,60,.25)',
        background: '#0B1020',
      }}
    >
      <Img src={staticFile('creator.png')} style={{width: '100%', display: 'block'}} />
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          padding: '12px 16px',
          fontFamily: FONT,
          fontSize: 30,
          letterSpacing: 2,
          color: COLORS.white,
          background: 'linear-gradient(to top, rgba(8,11,20,.92), rgba(8,11,20,0))',
          textAlign: 'center',
        }}
      >
        GUE, PEMBUATNYA
      </div>
    </div>
  );
};
