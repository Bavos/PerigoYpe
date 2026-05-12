import {interpolate, spring, type SpringConfig} from 'remotion';

export const sceneFrames = 150;

export const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

export const fadeInOut = (frame: number, duration = sceneFrames, fade = 18) => {
  const intro = interpolate(frame, [0, fade], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const outro = interpolate(frame, [duration - fade, duration], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return Math.min(intro, outro);
};

export const cameraZoom = (frame: number, start = 1, end = 1.055) =>
  interpolate(frame, [0, sceneFrames], [start, end], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

export const softSlide = (frame: number, delay = 0, distance = 42) => {
  const progress = interpolate(frame - delay, [0, 24], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return {
    opacity: progress,
    transform: `translateY(${(1 - progress) * distance}px)`,
    filter: `blur(${(1 - progress) * 10}px)`,
  };
};

export const softSlideX = (frame: number, delay = 0, distance = 52) => {
  const progress = interpolate(frame - delay, [0, 26], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return {
    opacity: progress,
    transform: `translateX(${(1 - progress) * distance}px)`,
    filter: `blur(${(1 - progress) * 8}px)`,
  };
};

export const cardEntrance = (frame: number, delay = 0, config?: Partial<SpringConfig>) => {
  const progress = spring({
    frame: Math.max(0, frame - delay),
    fps: 30,
    config: {
      damping: 18,
      stiffness: 90,
      mass: 0.7,
      ...config,
    },
  });

  return {
    opacity: clamp(progress, 0, 1),
    transform: `translateY(${(1 - progress) * 44}px) scale(${0.96 + progress * 0.04})`,
    filter: `blur(${Math.max(0, (1 - progress) * 10)}px)`,
  };
};

export const pulse = (frame: number, intensity = 0.035) =>
  1 + Math.sin(frame / 8) * intensity;
