import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {tickerItems} from '../data/content';
import {colors} from '../utils/colors';

export const NewsTicker: React.FC = () => {
  const frame = useCurrentFrame();
  const x = interpolate(frame % 300, [0, 300], [0, -860], {extrapolateRight: 'clamp'});
  const line = [...tickerItems, ...tickerItems, ...tickerItems].join('   •   ');

  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 128,
        height: 54,
        zIndex: 32,
        overflow: 'hidden',
        borderTop: `1px solid ${colors.border}`,
        borderBottom: `1px solid ${colors.border}`,
        background: 'rgba(7,17,31,0.54)',
        backdropFilter: 'blur(16px)',
      }}
    >
      <div
        className="font-title"
        style={{
          transform: `translateX(${x}px)`,
          whiteSpace: 'nowrap',
          color: 'rgba(245,247,250,0.76)',
          fontSize: 23,
          lineHeight: '54px',
          letterSpacing: '0.16em',
        }}
      >
        {line}
      </div>
    </div>
  );
};
