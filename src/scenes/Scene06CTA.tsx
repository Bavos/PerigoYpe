import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {AnimatedBackground} from '../components/AnimatedBackground';
import {NewsTicker} from '../components/NewsTicker';
import {SceneTitle} from '../components/SceneTitle';
import {SourceFooter} from '../components/SourceFooter';
import {scenes} from '../data/content';
import {cameraZoom, fadeInOut, softSlide} from '../utils/animations';
import {colors} from '../utils/colors';

export const Scene06CTA: React.FC = () => {
  const frame = useCurrentFrame();
  const micro = Math.sin(frame * 2.4) * (frame > 106 ? 2 : 0);
  const fadeToBlack = interpolate(frame, [130, 150], [0, 0.72], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{opacity: fadeInOut(frame), backgroundColor: colors.background}}>
      <div style={{transform: `scale(${cameraZoom(frame, 1, 1.058)}) translateX(${micro}px)`, width: '100%', height: '100%'}}>
        <AnimatedBackground variant="closing" />
        <main className="scene-content" style={{textAlign: 'left'}}>
          <SceneTitle eyebrow={scenes.cta.eyebrow} title={scenes.cta.title} subtitle={scenes.cta.subtitle} style={softSlide(frame, 4)} />
          <p style={{...softSlide(frame, 44), marginTop: 66, color: colors.highlight, fontSize: 32, fontWeight: 800, letterSpacing: '0.08em', textTransform: 'uppercase'}}>
            {scenes.cta.note}
          </p>
        </main>
        <NewsTicker />
        <SourceFooter source={scenes.cta.source} />
      </div>
      <div style={{position: 'absolute', inset: 0, background: `rgba(0,0,0,${fadeToBlack})`, zIndex: 50}} />
    </AbsoluteFill>
  );
};
