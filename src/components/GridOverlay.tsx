import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';

export const GridOverlay: React.FC<{opacity?: number}> = ({opacity = 0.34}) => {
  const frame = useCurrentFrame();
  const drift = interpolate(frame, [0, 150], [0, 36], {extrapolateRight: 'extend'});

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        opacity,
        transform: `translate3d(${-drift}px, ${drift * 0.45}px, 0)`,
        backgroundImage:
          'linear-gradient(rgba(143,163,184,0.17) 1px, transparent 1px), linear-gradient(90deg, rgba(143,163,184,0.15) 1px, transparent 1px)',
        backgroundSize: '92px 92px',
        maskImage: 'radial-gradient(circle at center, black 0%, transparent 76%)',
      }}
    />
  );
};
