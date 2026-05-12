import React from 'react';
import {colors} from '../utils/colors';

export const InfoCard: React.FC<{
  children: React.ReactNode;
  index?: string;
  tone?: 'default' | 'alert' | 'gold';
  style?: React.CSSProperties;
}> = ({children, index, tone = 'default', style}) => {
  const toneColor = tone === 'alert' ? colors.alert : tone === 'gold' ? colors.highlight : colors.muted;

  return (
    <div
      style={{
        position: 'relative',
        padding: '34px 34px',
        minHeight: 128,
        borderRadius: 30,
        background: colors.card,
        border: `1px solid ${colors.border}`,
        boxShadow: `0 24px 80px rgba(0,0,0,0.24), inset 0 1px 0 rgba(255,255,255,0.08), 0 0 34px ${toneColor}20`,
        backdropFilter: 'blur(22px)',
        overflow: 'hidden',
        ...style,
      }}
    >
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          bottom: 0,
          width: 5,
          background: toneColor,
          boxShadow: `0 0 24px ${toneColor}`,
        }}
      />
      {index ? (
        <div
          className="font-title"
          style={{
            color: toneColor,
            fontSize: 25,
            fontWeight: 800,
            marginBottom: 12,
          }}
        >
          {index}
        </div>
      ) : null}
      <div style={{color: colors.text, fontSize: 34, lineHeight: 1.18, fontWeight: 700}}>{children}</div>
    </div>
  );
};
