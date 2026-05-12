import React from 'react';
import {Composition} from 'remotion';
import {Main} from './Main';
import './styles/global.css';

export const Root: React.FC = () => (
  <Composition id="Main" component={Main} durationInFrames={900} fps={30} width={1080} height={1920} />
);
