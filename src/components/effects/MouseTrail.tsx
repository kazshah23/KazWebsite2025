'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useMouseTrail } from '@/hooks/useMouseTrail';

export default function MouseTrail() {
  const [isEnabled, setIsEnabled] = useState(false);
  const trail = useMouseTrail(isEnabled);

  useEffect(() => {
    // Only enable on desktop devices
    const checkDevice = () => {
      const hasTouch = 'ontouchstart' in window;
      const isSmallScreen = window.innerWidth < 768;
      setIsEnabled(!hasTouch && !isSmallScreen);
    };

    checkDevice();
    window.addEventListener('resize', checkDevice);

    return () => window.removeEventListener('resize', checkDevice);
  }, []);

  if (!isEnabled) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      <AnimatePresence>
        {trail.map((point, index) => {
          const progress = index / Math.max(trail.length - 1, 1);
          const opacity = progress * 0.5;
          const scale = 0.5 + progress * 0.5;
          
          // Create gradient from primary to accent
          const hue = 250 + (180 - 250) * progress; // From indigo to cyan
          const saturation = 80;
          const lightness = 60;
          
          return (
            <motion.div
              key={`${point.timestamp}-${index}`}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ 
                opacity: opacity,
                scale: scale,
              }}
              exit={{ opacity: 0, scale: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute"
              style={{
                left: point.x,
                top: point.y,
                transform: 'translate(-50%, -50%)',
              }}
            >
              <div
                className="rounded-full"
                style={{
                  width: `${8 + progress * 8}px`,
                  height: `${8 + progress * 8}px`,
                  background: `radial-gradient(circle, hsl(${hue}, ${saturation}%, ${lightness}%), transparent)`,
                  boxShadow: `0 0 ${10 + progress * 10}px hsl(${hue}, ${saturation}%, ${lightness}%)`,
                  filter: 'blur(1px)',
                }}
              />
            </motion.div>
          );
        })}
      </AnimatePresence>

      {/* Glow effect at current mouse position */}
      {trail.length > 0 && (
        <motion.div
          className="absolute"
          style={{
            left: trail[trail.length - 1]?.x || 0,
            top: trail[trail.length - 1]?.y || 0,
            transform: 'translate(-50%, -50%)',
          }}
        >
          <motion.div
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.8, 0.4, 0.8],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="w-4 h-4 rounded-full"
            style={{
              background: 'radial-gradient(circle, rgba(99, 102, 241, 0.8), transparent)',
              boxShadow: '0 0 20px rgba(99, 102, 241, 0.6)',
            }}
          />
        </motion.div>
      )}
    </div>
  );
}