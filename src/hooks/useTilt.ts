import { useState, useCallback, MouseEvent } from 'react';
import { useAppReducedMotion } from '../utils/motion';

interface TiltState {
  rotateX: number;
  rotateY: number;
  spotlightX: number;
  spotlightY: number;
  isHovered: boolean;
}

const initialState: TiltState = {
  rotateX: 0,
  rotateY: 0,
  spotlightX: 50,
  spotlightY: 50,
  isHovered: false,
};

export function useTilt(maxTilt = 5) {
  const prefersReducedMotion = useAppReducedMotion();
  const [tilt, setTilt] = useState<TiltState>(initialState);

  const handleMouseMove = useCallback(
    (e: MouseEvent<HTMLElement>) => {
      if (prefersReducedMotion) return;
      const rect = e.currentTarget.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;

      const rotateY = (x - 0.5) * maxTilt * 2;
      const rotateX = (0.5 - y) * maxTilt * 2;

      setTilt({
        rotateX,
        rotateY,
        spotlightX: x * 100,
        spotlightY: y * 100,
        isHovered: true,
      });
    },
    [maxTilt, prefersReducedMotion]
  );

  const handleMouseLeave = useCallback(() => {
    setTilt(initialState);
  }, []);

  return {
    tilt,
    prefersReducedMotion,
    handlers: {
      onMouseMove: handleMouseMove,
      onMouseLeave: handleMouseLeave,
    },
  };
}
