import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import {videoConfig} from './data/content';
import {Scene01Opening} from './scenes/Scene01Opening';
import {Scene02Problem} from './scenes/Scene02Problem';
import {Scene03Products} from './scenes/Scene03Products';
import {Scene04Authorities} from './scenes/Scene04Authorities';
import {Scene05Consumer} from './scenes/Scene05Consumer';
import {Scene06CTA} from './scenes/Scene06CTA';
import {colors} from './utils/colors';

export const Main: React.FC = () => {
  const duration = videoConfig.sceneDuration;

  return (
    <AbsoluteFill style={{backgroundColor: colors.background}}>
      <Sequence from={0} durationInFrames={duration}>
        <Scene01Opening />
      </Sequence>
      <Sequence from={duration} durationInFrames={duration}>
        <Scene02Problem />
      </Sequence>
      <Sequence from={duration * 2} durationInFrames={duration}>
        <Scene03Products />
      </Sequence>
      <Sequence from={duration * 3} durationInFrames={duration}>
        <Scene04Authorities />
      </Sequence>
      <Sequence from={duration * 4} durationInFrames={duration}>
        <Scene05Consumer />
      </Sequence>
      <Sequence from={duration * 5} durationInFrames={duration}>
        <Scene06CTA />
      </Sequence>
    </AbsoluteFill>
  );
};
