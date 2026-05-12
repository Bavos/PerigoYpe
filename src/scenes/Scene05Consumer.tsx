import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {AnimatedBackground} from '../components/AnimatedBackground';
import {InfoCard} from '../components/InfoCard';
import {SceneTitle} from '../components/SceneTitle';
import {SourceFooter} from '../components/SourceFooter';
import {scenes} from '../data/content';
import {cameraZoom, cardEntrance, fadeInOut, softSlideX} from '../utils/animations';
import {colors} from '../utils/colors';

export const Scene05Consumer: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{opacity: fadeInOut(frame), backgroundColor: colors.background}}>
      <div style={{transform: `scale(${cameraZoom(frame, 1, 1.05)})`, width: '100%', height: '100%'}}>
        <AnimatedBackground variant="consumer" />
        <main className="scene-content" style={{justifyContent: 'flex-start', paddingTop: 238}}>
          <SceneTitle eyebrow={scenes.consumer.eyebrow} title={scenes.consumer.title} style={softSlideX(frame, 2)} />
          <div style={{display: 'grid', gap: 22, marginTop: 58}}>
            {scenes.consumer.steps.map((step, index) => (
              <InfoCard key={step} index={`${index + 1}`.padStart(2, '0')} tone={index === 1 ? 'alert' : 'default'} style={cardEntrance(frame, 30 + index * 10)}>
                <div style={{display: 'flex', alignItems: 'center', gap: 22}}>
                  <span
                    style={{
                      width: 46,
                      height: 46,
                      borderRadius: 16,
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: colors.highlight,
                      border: `1px solid ${colors.border}`,
                      background: 'rgba(255,255,255,0.07)',
                      fontSize: 24,
                    }}
                  >
                    ✓
                  </span>
                  <span>{step}</span>
                </div>
              </InfoCard>
            ))}
          </div>
        </main>
        <SourceFooter source={scenes.consumer.source} />
      </div>
    </AbsoluteFill>
  );
};
