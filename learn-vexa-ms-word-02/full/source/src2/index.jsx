import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {Main, FPS, TOTAL} from './Main';
const Root = () => (
  <Composition id="Full" component={Main} durationInFrames={Math.ceil(TOTAL * FPS)} fps={FPS} width={1920} height={1080} />
);
registerRoot(Root);
