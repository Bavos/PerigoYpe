import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {AnimatedBackground} from '../components/AnimatedBackground';
import {InfoCard} from '../components/InfoCard';
import {SceneTitle} from '../components/SceneTitle';
import {SourceFooter} from '../components/SourceFooter';
import {scenes} from '../data/content';
import {cameraZoom, cardEntrance, fadeInOut, pulse, softSlide} from '../utils/animations';
import {colors} from '../utils/colors';

export const Scene03Products: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{opacity: fadeInOut(frame), backgroundColor: colors.background}}>
      <div style={{transform: `scale(${cameraZoom(frame, 1, 1.052)})`, width: '100%', height: '100%'}}>
        <AnimatedBackground variant="cards" />
        <main className="scene-content" style={{justifyContent: 'flex-start', paddingTop: 245}}>
          <SceneTitle eyebrow={scenes.products.eyebrow} title={scenes.products.title} style={softSlide(frame, 2)} />
          <div style={{display: 'grid', gap: 24, marginTop: 64}}>
            {scenes.products.cards.map((product, index) => (
              <InfoCard key={product} index={`0${index + 1}`} tone="gold" style={cardEntrance(frame, 28 + index * 12)}>
                {product}
              </InfoCard>
            ))}
          </div>
          <div
            style={{
              ...cardEntrance(frame, 76),
              marginTop: 52,
              padding: '34px 38px',
              borderRadius: 32,
              border: `1px solid ${colors.border}`,
              background: 'rgba(214,168,79,0.09)',
              color: colors.text,
              fontSize: 39,
              fontWeight: 800,
              display: 'flex',
              alignItems: 'center',
              gap: 18,
              width: 'fit-content',
            }}
          >
            <span>{scenes.products.highlightPrefix}</span>
            <span
              className="font-title"
              style={{
                color: colors.highlight,
                fontSize: 82,
                lineHeight: 0.85,
                transform: `scale(${pulse(frame, 0.025)})`,
                textShadow: `0 0 30px ${colors.highlight}, 0 0 70px rgba(214,168,79,0.45)`,
              }}
            >
              {scenes.products.highlightedNumber}
            </span>
          </div>
        </main>
        <SourceFooter source={scenes.products.source} />
      </div>
    </AbsoluteFill>
  );
};
