'use client';

import { useEffect, useRef, useState } from 'react';

interface TrailPoint {
  x: number;
  y: number;
  timestamp: number;
}

export function useMouseTrail(enabled: boolean = true) {
  const [trail, setTrail] = useState<TrailPoint[]>([]);
  const mousePosition = useRef({ x: 0, y: 0 });
  const frameRef = useRef<number>(0);
  const lastUpdateTime = useRef(0);

  useEffect(() => {
    if (!enabled || 'ontouchstart' in window) return;

    const updateMousePosition = (e: MouseEvent) => {
      mousePosition.current = { x: e.clientX, y: e.clientY };
    };

    const updateTrail = () => {
      const now = Date.now();
      const timeSinceLastUpdate = now - lastUpdateTime.current;

      // Throttle updates to 60fps
      if (timeSinceLastUpdate < 16) {
        frameRef.current = requestAnimationFrame(updateTrail);
        return;
      }

      lastUpdateTime.current = now;

      setTrail((prevTrail) => {
        const newPoint: TrailPoint = {
          x: mousePosition.current.x,
          y: mousePosition.current.y,
          timestamp: now,
        };

        // Keep only recent trail points (last 500ms)
        const recentTrail = prevTrail.filter(
          (point) => now - point.timestamp < 500
        );

        // Add new point only if mouse has moved
        const lastPoint = recentTrail[recentTrail.length - 1];
        if (
          !lastPoint ||
          Math.abs(lastPoint.x - newPoint.x) > 1 ||
          Math.abs(lastPoint.y - newPoint.y) > 1
        ) {
          return [...recentTrail, newPoint].slice(-20); // Keep max 20 points
        }

        return recentTrail;
      });

      frameRef.current = requestAnimationFrame(updateTrail);
    };

    window.addEventListener('mousemove', updateMousePosition);
    frameRef.current = requestAnimationFrame(updateTrail);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current);
      }
    };
  }, [enabled]);

  return trail;
}