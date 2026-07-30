import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface Particle {
  x: number;
  y: number;
  id: number;
}

interface ClickRipple {
  x: number;
  y: number;
  id: number;
}

export const CustomCursor: React.FC = () => {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [trail, setTrail] = useState<Particle[]>([]);
  const [ripples, setRipples] = useState<ClickRipple[]>([]);
  const [isHovered, setIsHovered] = useState(false);
  const [isPointer, setIsPointer] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const particleIdRef = useRef(0);
  const rippleIdRef = useRef(0);

  useEffect(() => {
    // Only enable custom cursor on fine pointers (desktops/laptops with mouse)
    const mediaQuery = window.matchMedia('(pointer: fine)');
    if (!mediaQuery.matches) return;

    setIsPointer(true);
    document.body.classList.add('custom-cursor-active');

    const handleMouseMove = (e: MouseEvent) => {
      const x = e.clientX;
      const y = e.clientY;

      setMousePosition({ x, y });
      if (!isVisible) setIsVisible(true);

      // Add trailing particle
      particleIdRef.current += 1;
      const newParticle = { x, y, id: particleIdRef.current };
      setTrail((prev) => [newParticle, ...prev.slice(0, 6)]);

      const target = e.target as HTMLElement | null;
      if (target) {
        const isInteractive =
          target.closest('button, a, input, select, textarea, [role="button"], .clickable, .glass-panel-interactive, .magnetic-btn') !== null;
        setIsHovered(isInteractive);
      }
    };

    const handleClick = (e: MouseEvent) => {
      rippleIdRef.current += 1;
      const newRipple = { x: e.clientX, y: e.clientY, id: rippleIdRef.current };
      setRipples((prev) => [...prev.slice(-3), newRipple]);
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('click', handleClick);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('click', handleClick);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [isVisible]);

  if (!isPointer || !isVisible) return null;

  return (
    <>
      {/* Click Ripple Animations */}
      <AnimatePresence>
        {ripples.map((r) => (
          <motion.div
            key={r.id}
            initial={{ opacity: 0.8, scale: 0.2 }}
            animate={{ opacity: 0, scale: 2.2 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="fixed top-0 left-0 w-8 h-8 -ml-4 -mt-4 rounded-full border-2 border-purple-400 bg-purple-500/20 pointer-events-none z-[9999] shadow-[0_0_20px_rgba(168,85,247,0.8)]"
            style={{ left: r.x, top: r.y }}
            onAnimationComplete={() => {
              setRipples((prev) => prev.filter((item) => item.id !== r.id));
            }}
          />
        ))}
      </AnimatePresence>

      {/* Trailing Particle Tail */}
      {trail.map((p, index) => {
        const scale = (1 - index * 0.15) * (isHovered ? 1.3 : 1);
        const opacity = (1 - index * 0.15) * 0.5;
        return (
          <div
            key={p.id}
            className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full pointer-events-none z-[9997] bg-purple-400 shadow-[0_0_8px_rgba(168,85,247,0.8)]"
            style={{
              transform: `translate3d(${p.x - 3}px, ${p.y - 3}px, 0) scale(${Math.max(0.2, scale)})`,
              opacity: Math.max(0, opacity),
              transition: 'transform 0.05s ease-out, opacity 0.15s ease-out',
            }}
          />
        );
      })}

      {/* Main Cursor Core Dot - Reduced by 40% (6px dot) */}
      <motion.div
        className="fixed top-0 left-0 w-1.5 h-1.5 bg-purple-200 rounded-full pointer-events-none z-[9999] shadow-[0_0_12px_#a855f7]"
        animate={{
          x: mousePosition.x - 3,
          y: mousePosition.y - 3,
          scale: isHovered ? 2 : 1,
        }}
        transition={{ type: 'spring', stiffness: 1200, damping: 50, mass: 0.1 }}
      />

      {/* Soft Purple Glow Ring - Reduced by 40% */}
      <motion.div
        className="fixed top-0 left-0 w-5 h-5 rounded-full pointer-events-none z-[9998] border border-purple-500/60 bg-purple-600/10 shadow-[0_0_16px_rgba(168,85,247,0.4)]"
        animate={{
          x: mousePosition.x - 10,
          y: mousePosition.y - 10,
          scale: isHovered ? 1.8 : 1,
          borderColor: isHovered ? 'rgba(192, 132, 252, 0.9)' : 'rgba(168, 85, 247, 0.5)',
          backgroundColor: isHovered ? 'rgba(168, 85, 247, 0.3)' : 'rgba(147, 51, 234, 0.08)',
        }}
        transition={{ type: 'spring', stiffness: 450, damping: 28, mass: 0.12 }}
      />
    </>
  );
};
