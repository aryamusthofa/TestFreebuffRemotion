// Author: Arya Musthofa Roja (ARMUZZ), Indonesia — disesuaikan untuk promo Buffy (9:16).
import React from 'react';
import {Composition} from 'remotion';
import {Main} from './Main';
import tl from './timeline.json';
export const Root: React.FC = () => (
  <Composition id="Main" component={Main} durationInFrames={tl.duration} fps={tl.fps} width={1080} height={1920} />
);
