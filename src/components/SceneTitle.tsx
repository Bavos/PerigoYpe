import React from 'react';
import {colors} from '../utils/colors';

export const SceneTitle: React.FC<{
  eyebrow: string;
  title: string;
  subtitle?: string;
  style?: React.CSSProperties;
}> = ({eyebrow, title, subtitle, style}) => (
  <div style={style}>
    <div className="technical-label">{eyebrow}</div>
    <h1
      className="font-title"
      style={{
        margin: '34px 0 0',
        fontSize: title.length > 30 ? 73 : 86,
        lineHeight: 0.96,
        color: colors.text,
        textShadow: '0 18px 70px rgba(0,0,0,0.46)',
      }}
    >
      {title}
    </h1>
    {subtitle ? (
      <p
        style={{
          margin: '30px 0 0',
          color: colors.whiteSoft,
          fontSize: 40,
          lineHeight: 1.18,
          fontWeight: 600,
          maxWidth: 860,
        }}
      >
        {subtitle}
      </p>
    ) : null}
  </div>
);
