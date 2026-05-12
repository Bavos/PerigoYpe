import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {colors} from '../utils/colors';
import {GridOverlay} from './GridOverlay';

export const AnimatedBackground: React.FC<{
  variant?: 'default' | 'lab' | 'cards' | 'institutional' | 'consumer' | 'closing';
}> = ({variant = 'default'}) => {
  const frame = useCurrentFrame();
  const slow = interpolate(frame, [0, 150], [0, 1], {extrapolateRight: 'extend'});
  const accent = variant === 'closing' || variant === 'cards' ? colors.highlight : colors.alert;

  return (
    <div style={{position: 'absolute', inset: 0, overflow: 'hidden'}}>
      <div className="scene-shell" />
      <GridOverlay opacity={variant === 'institutional' ? 0.22 : 0.36} />
      <div
        style={{
          position: 'absolute',
          width: 760,
          height: 760,
          borderRadius: '50%',
          left: -190 + slow * 34,
          top: 80 + slow * 24,
          background: `radial-gradient(circle, ${accent}30 0%, transparent 66%)`,
          filter: 'blur(22px)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          width: 620,
          height: 620,
          right: -170 - slow * 28,
          bottom: 210 - slow * 18,
          background: 'radial-gradient(circle, rgba(90,132,180,0.24) 0%, transparent 68%)',
          filter: 'blur(28px)',
        }}
      />
      {Array.from({length: 22}).map((_, index) => {
        const x = (index * 173) % 1080;
        const y = (index * 251) % 1920;
        const float = Math.sin(frame / 28 + index) * 18;
        return (
          <div
            key={index}
            style={{
              position: 'absolute',
              left: x,
              top: y + float,
              width: 3 + (index % 4),
              height: 3 + (index % 4),
              borderRadius: '50%',
              background: index % 5 === 0 ? colors.highlight : 'rgba(245,247,250,0.32)',
              opacity: 0.32,
              boxShadow: '0 0 18px rgba(245,247,250,0.18)',
            }}
          />
        );
      })}
      <div className="noise-layer" />
      <div className="vignette-layer" />
    </div>
  );
};
