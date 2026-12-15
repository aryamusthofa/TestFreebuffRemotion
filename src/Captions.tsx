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
