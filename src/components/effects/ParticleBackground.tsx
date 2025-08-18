'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  opacity: number;
  opacityDirection: number;
  twinklePhase: number;
  starType: 'small' | 'medium' | 'large';
  brightness: number;
}

export default function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const particlesRef = useRef<Particle[]>([]);
  const animationFrameRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();

    // Initialize particles - drastically reduced for performance
    const isMobile = window.innerWidth < 768;
    const particleCount = isMobile ? 50 : 200;
    const particles: Particle[] = [];
    
    for (let i = 0; i < particleCount; i++) {
      const starTypeRand = Math.random();
      const speed = Math.random() * 0.3 + 0.1; // Slower, more gentle movement
      const angle = Math.random() * Math.PI * 2;
      
      // Determine star type and properties
      let starType: 'small' | 'medium' | 'large';
      let radius: number;
      let brightness: number;
      
      if (starTypeRand < 0.75) {
        starType = 'small';
        radius = Math.random() * 0.4 + 0.3;
        brightness = Math.random() * 0.3 + 0.5;
      } else if (starTypeRand < 0.95) {
        starType = 'medium';
        radius = Math.random() * 0.6 + 0.5;
        brightness = Math.random() * 0.3 + 0.7;
      } else {
        starType = 'large';
        radius = Math.random() * 0.8 + 0.7;
        brightness = Math.random() * 0.2 + 0.8;
      }
      
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        radius,
        color: Math.random() > 0.7 ? '#ffffff' : Math.random() > 0.5 ? '#f1f5f9' : Math.random() > 0.3 ? '#e2e8f0' : '#cbd5e1',
        opacity: brightness,
        opacityDirection: Math.random() > 0.5 ? 0.008 : -0.008,
        twinklePhase: Math.random() * Math.PI * 2,
        starType,
        brightness,
      });
    }
    particlesRef.current = particles;

    // Mouse move handler
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = {
        x: e.clientX,
        y: e.clientY,
      };
    };

    // Touch handler for mobile
    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        mouseRef.current = {
          x: e.touches[0].clientX,
          y: e.touches[0].clientY,
        };
      }
    };

    // Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Update and draw particles
      particlesRef.current.forEach((particle, i) => {
        // Update position with continuous movement
        particle.x += particle.vx;
        particle.y += particle.vy;

        // Wrap around screen edges instead of bouncing
        if (particle.x < -particle.radius) particle.x = canvas.width + particle.radius;
        if (particle.x > canvas.width + particle.radius) particle.x = -particle.radius;
        if (particle.y < -particle.radius) particle.y = canvas.height + particle.radius;
        if (particle.y > canvas.height + particle.radius) particle.y = -particle.radius;

        // Mouse interaction - disabled on mobile for performance
        if (!isMobile) {
          const dx = mouseRef.current.x - particle.x;
          const dy = mouseRef.current.y - particle.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          
          if (distance < 150) {
            const force = (150 - distance) / 150;
            // Create a swirl effect around mouse
            particle.vx += (dy / distance) * force * 0.05;
            particle.vy -= (dx / distance) * force * 0.05;
          }
        }

        // Maintain minimum speed to keep particles moving
        const currentSpeed = Math.sqrt(particle.vx * particle.vx + particle.vy * particle.vy);
        if (currentSpeed < 0.2) {
          const angle = Math.atan2(particle.vy, particle.vx);
          particle.vx = Math.cos(angle) * 0.2;
          particle.vy = Math.sin(angle) * 0.2;
        }
        
        // Apply very light friction to prevent excessive speeds
        particle.vx *= 0.995;
        particle.vy *= 0.995;
        
        // Update twinkling effect with sine wave - balanced
        particle.twinklePhase += 0.03;
        const twinkleIntensity = particle.starType === 'large' ? 0.2 : particle.starType === 'medium' ? 0.15 : 0.1;
        particle.opacity = particle.brightness + Math.sin(particle.twinklePhase) * twinkleIntensity;
        particle.opacity = Math.max(0.3, Math.min(0.95, particle.opacity));

        // Draw star-like particle - simplified on mobile
        const drawStar = () => {
          if (isMobile) {
            // Simple dots for mobile - much faster
            ctx.beginPath();
            ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 255, 255, ${particle.opacity})`;
            ctx.fill();
          } else {
            // Draw subtle cross/spike pattern for star effect
            if (particle.starType === 'large' || (particle.starType === 'medium' && Math.random() > 0.3)) {
              ctx.save();
              ctx.globalAlpha = particle.opacity * 0.5;
              ctx.strokeStyle = particle.color;
              ctx.lineWidth = particle.starType === 'large' ? 1 : 0.6;
              ctx.lineCap = 'round';
              
              // Draw subtle spikes
              const spikeLength = particle.radius * (particle.starType === 'large' ? 2.5 : 2);
              
              ctx.beginPath();
              // Vertical spike
              ctx.moveTo(particle.x, particle.y - spikeLength);
              ctx.lineTo(particle.x, particle.y + spikeLength);
              // Horizontal spike
              ctx.moveTo(particle.x - spikeLength, particle.y);
              ctx.lineTo(particle.x + spikeLength, particle.y);
              
              ctx.stroke();
              ctx.restore();
            }
            
            // Draw moderately glowing core
            const gradient = ctx.createRadialGradient(particle.x, particle.y, 0, particle.x, particle.y, particle.radius * 3);
            const alpha = Math.floor(particle.opacity * 220).toString(16).padStart(2, '0');
            gradient.addColorStop(0, particle.color + alpha);
            gradient.addColorStop(0.3, particle.color + Math.floor(particle.opacity * 150).toString(16).padStart(2, '0'));
            gradient.addColorStop(0.7, particle.color + Math.floor(particle.opacity * 60).toString(16).padStart(2, '0'));
            gradient.addColorStop(1, particle.color + '00');
            
            ctx.beginPath();
            ctx.arc(particle.x, particle.y, particle.radius * 3, 0, Math.PI * 2);
            ctx.fillStyle = gradient;
            ctx.fill();
            
            // Draw center point
            ctx.beginPath();
            ctx.arc(particle.x, particle.y, particle.radius * 0.6, 0, Math.PI * 2);
            const centerAlpha = Math.floor(particle.opacity * 240).toString(16).padStart(2, '0');
            ctx.fillStyle = particle.color + centerAlpha;
            ctx.fill();
          }
        };
        
        drawStar();

        // Draw connections - disabled on mobile for performance
        if (!isMobile) {
          particlesRef.current.slice(i + 1).forEach(otherParticle => {
            const dx = otherParticle.x - particle.x;
            const dy = otherParticle.y - particle.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            // Very subtle connections only between large stars
            if (distance < 30 && particle.starType === 'large' && otherParticle.starType === 'large' && Math.random() > 0.7) {
              ctx.beginPath();
              ctx.moveTo(particle.x, particle.y);
              ctx.lineTo(otherParticle.x, otherParticle.y);
              const connectionOpacity = 0.05 * (1 - distance / 30) * particle.opacity * otherParticle.opacity;
              ctx.strokeStyle = `rgba(203, 213, 225, ${connectionOpacity})`;
              ctx.lineWidth = 0.1;
              ctx.stroke();
            }
          });
        }
      });

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    // Event listeners
    window.addEventListener('resize', resizeCanvas);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleTouchMove);
    
    animate();

    // Cleanup
    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  return (
    <motion.canvas
      ref={canvasRef}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="absolute inset-0 z-0 pointer-events-none"
      style={{ background: 'transparent' }}
    />
  );
}