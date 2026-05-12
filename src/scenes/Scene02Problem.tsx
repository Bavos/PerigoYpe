import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {AnimatedBackground} from '../components/AnimatedBackground';
import {InfoCard} from '../components/InfoCard';
import {SceneTitle} from '../components/SceneTitle';
import {SourceFooter} from '../components/SourceFooter';
import {scenes} from '../data/content';
import {cameraZoom, cardEntrance, fadeInOut, softSlide} from '../utils/animations';
import {colors} from '../utils/colors';

export const Scene02Problem: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{opacity: fadeInOut(frame), backgroundColor: colors.background}}>
      <div style={{transform: `scale(${cameraZoom(frame, 1, 1.048)})`, width: '100%', height: '100%'}}>
        <AnimatedBackground variant="lab" />
        <div style={{position: 'absolute', inset: '300px 88px 360px', border: `1px solid ${colors.border}`, borderRadius: 42, background: 'rgba(255,255,255,0.035)'}} />
        <div style={{position: 'absolute', left: 130, top: 770, width: 820, height: 2, background: `linear-gradient(90deg, transparent, ${colors.highlight}, transparent)`}} />
        <main className="scene-content">
          <SceneTitle eyebrow={scenes.problem.eyebrow} title={scenes.problem.title} style={softSlide(frame, 2)} />
          <InfoCard tone="default" style={{...cardEntrance(frame, 28), marginTop: 58}}>
            {scenes.problem.text}
          </InfoCard>
          <InfoCard tone="alert" style={{...cardEntrance(frame, 52), marginTop: 28}}>
            {scenes.problem.highlight}
          </InfoCard>
        </main>
        <SourceFooter source={scenes.problem.source} />
      </div>
    </AbsoluteFill>
  );
};
