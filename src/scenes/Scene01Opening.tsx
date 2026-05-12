import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {NewsTicker} from '../components/NewsTicker';
import {SceneTitle} from '../components/SceneTitle';
import {SourceFooter} from '../components/SourceFooter';
import {AnimatedBackground} from '../components/AnimatedBackground';
import {scenes} from '../data/content';
import {cameraZoom, fadeInOut, softSlide} from '../utils/animations';
import {colors} from '../utils/colors';

export const Scene01Opening: React.FC = () => {
  const frame = useCurrentFrame();
  const micro = Math.sin(frame * 2.7) * (frame < 32 ? 3 : 0);
  const opacity = fadeInOut(frame);

  return (
    <AbsoluteFill style={{opacity, backgroundColor: colors.background}}>
      <div style={{transform: `scale(${cameraZoom(frame, 1, 1.06)})`, width: '100%', height: '100%'}}>
        <AnimatedBackground />
        <div
          style={{
            position: 'absolute',
            inset: '260px 74px auto',
            height: 360,
            borderRadius: 44,
            border: '1px solid rgba(198,40,40,0.24)',
            background: 'linear-gradient(135deg, rgba(198,40,40,0.16), rgba(255,255,255,0.035))',
            transform: `translateX(${micro}px)`,
            filter: 'blur(0.2px)',
          }}
        />
        <main className="scene-content" style={{justifyContent: 'center'}}>
          <SceneTitle {...scenes.opening} style={softSlide(frame, 4)} />
          <p
            style={{
              ...softSlide(frame, 25),
              margin: '36px 0 0',
              color: colors.muted,
              fontSize: 33,
              lineHeight: 1.28,
              maxWidth: 790,
            }}
          >
            {scenes.opening.note}
          </p>
          <div
            style={{
              ...softSlide(frame, 42),
              width: interpolate(frame, [42, 86], [120, 780], {extrapolateRight: 'clamp'}),
              height: 3,
              marginTop: 54,
              background: `linear-gradient(90deg, ${colors.alert}, transparent)`,
              boxShadow: '0 0 26px rgba(198,40,40,0.54)',
            }}
          />
        </main>
        <NewsTicker />
        <SourceFooter source={scenes.opening.source} />
      </div>
    </AbsoluteFill>
  );
};
