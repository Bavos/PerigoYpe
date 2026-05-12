import React from 'react';
import {useCurrentFrame} from 'remotion';

export const SourceFooter: React.FC<{source: string}> = ({source}) => {
  const frame = useCurrentFrame();
  const opacity = Math.min(1, Math.max(0, frame / 20));

  return (
    <div className="source-footer" style={{opacity: opacity * 0.92}}>
      <span>{source}</span>
      <span>SEM ÁUDIO • 30s</span>
    </div>
  );
};
