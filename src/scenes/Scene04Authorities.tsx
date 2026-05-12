import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {AnimatedBackground} from '../components/AnimatedBackground';
import {InfoCard} from '../components/InfoCard';
import {SceneTitle} from '../components/SceneTitle';
import {SourceFooter} from '../components/SourceFooter';
import {scenes} from '../data/content';
import {cameraZoom, cardEntrance, fadeInOut, softSlide} from '../utils/animations';
import {colors} from '../utils/colors';

export const Scene04Authorities: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{opacity: fadeInOut(frame), backgroundColor: colors.background}}>
      <div style={{transform: `scale(${cameraZoom(frame, 1, 1.045)})`, width: '100%', height: '100%'}}>
        <AnimatedBackground variant="institutional" />
        <div style={{position: 'absolute', left: 86, right: 86, top: 355, bottom: 360, borderRadius: 48, border: `1px solid ${colors.border}`, background: 'linear-gradient(180deg, rgba(255,255,255,0.075), rgba(255,255,255,0.025))'}} />
        <main className="scene-content">
          <SceneTitle eyebrow={scenes.authorities.eyebrow} title={scenes.authorities.title} style={softSlide(frame, 2)} />
          <InfoCard tone="default" style={{...cardEntrance(frame, 30), marginTop: 60}}>
            {scenes.authorities.text}
          </InfoCard>
          <p style={{...softSlide(frame, 60), color: colors.muted, fontSize: 32, lineHeight: 1.28, marginTop: 36, maxWidth: 820}}>
            {scenes.authorities.note}
          </p>
        </main>
        <SourceFooter source={scenes.authorities.source} />
      </div>
    </AbsoluteFill>
  );
};
