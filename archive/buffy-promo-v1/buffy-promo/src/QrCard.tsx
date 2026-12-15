// Kartu QR untuk CTA. Posisi tengah-atas supaya tidak tertutup UI TikTok.
// Muncul dari frame QR.f0; semua nilai turunan dari frame.
import React from 'react';
import {Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {QR, COLORS, LINK_LABEL, LINK_SUB} from './config';
import {FONT} from './fonts';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export const QrCard: React.FC = () => {
  const f = useCurrentFrame();
  const {fps, width} = useVideoConfig();
  if (f < QR.f0 || f > QR.f1) return null;
  const sp = spring({frame: f - QR.f0, fps, config: {damping: 12, stiffness: 140, mass: 0.9}});
  const out = interpolate(f, [QR.f1 - 12, QR.f1], [0, 1], clamp);
  const scale = interpolate(sp, [0, 1], [0.82, 1]) * (1 + 0.012 * Math.sin((f - QR.f0) / 9));
  const w = QR.width;
  return (
    <div
      style={{
        position: 'absolute',
        left: (width - w) / 2,
        top: QR.top,
        width: w,
        transform: `scale(${scale}) translateY(${interpolate(sp, [0, 1], [40, 0])}px)`,
        opacity: interpolate(sp, [0, 1], [0, 1]) * (1 - out),
        background: 'rgba(8,11,20,.92)',
        border: `6px solid ${COLORS.lime}`,
        borderRadius: 34,
        padding: 26,
        boxShadow: `0 0 60px rgba(182,255,60,.35)`,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 14,
      }}
    >
      <Img src={staticFile('qr.png')} style={{width: w - 92, height: w - 92, borderRadius: 12, background: '#F2FFE2'}} />
      <div style={{fontFamily: FONT, fontSize: 66, color: COLORS.white, letterSpacing: 1}}>{LINK_LABEL}</div>
      <div style={{fontFamily: FONT, fontSize: 32, color: COLORS.lime, letterSpacing: 3}}>{LINK_SUB}</div>
    </div>
  );
};
