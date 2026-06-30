import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function PageTransition({ trigger, nextView, onCoverComplete, onRevealComplete }) {
  // Triggers when page navigation is requested
  const [phase, setPhase] = useState('idle'); // 'idle', 'covering', 'covered', 'revealing'

  useEffect(() => {
    if (trigger && nextView) {
      setPhase('covering');
    }
  }, [trigger, nextView]);

  const colors = [
    'var(--color-ultramarine)', // Deep Ultramarine
    'var(--color-crimson)',     // Crimson
    'var(--color-gold)',        // Gold leaf
    'var(--color-white)'        // Gesso white (canvas)
  ];

  // Timing constants (ms)
  // Each panel takes 0.6s to cross the screen, staggered by 0.08s
  const panelDuration = 0.65;
  const staggerDelay = 0.08;

  const containerVariants = {
    hidden: { pointerEvents: 'none' },
    visible: { pointerEvents: 'auto' }
  };

  const panelVariants = {
    initial: { x: '-100%' },
    cover: (i) => ({
      x: '0%',
      transition: {
        duration: panelDuration,
        ease: [0.16, 1, 0.3, 1], // cubic-bezier custom ease
        delay: i * staggerDelay
      }
    }),
    reveal: (i) => ({
      x: '100%',
      transition: {
        duration: panelDuration,
        ease: [0.16, 1, 0.3, 1],
        delay: i * staggerDelay
      }
    })
  };

  const handleAnimationComplete = (i) => {
    // Only target the last panel (Gesso canvas panel, index 3)
    if (i === colors.length - 1) {
      if (phase === 'covering') {
        setPhase('covered');
        onCoverComplete(); // Swaps page view in parent
        // Immediately start revealing the new page
        setTimeout(() => {
          setPhase('revealing');
        }, 50);
      } else if (phase === 'revealing') {
        setPhase('idle');
        onRevealComplete(); // Resets transition triggers
      }
    }
  };

  if (phase === 'idle') return null;

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 99999,
        pointerEvents: phase === 'idle' ? 'none' : 'auto',
        overflow: 'hidden'
      }}
    >
      {colors.map((color, i) => (
        <motion.div
          key={i}
          custom={i}
          variants={panelVariants}
          initial="initial"
          animate={phase === 'covering' || phase === 'covered' ? 'cover' : 'reveal'}
          onAnimationComplete={() => handleAnimationComplete(i)}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: color,
            zIndex: 100 - i,
            // Subtle canvas paper texture noise overlay on the cover panels
            backgroundImage: i === 3 ? `url("data:image/svg+xml,%3Csvg viewBox='0 0 250 250' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")` : 'none',
            backgroundSize: '250px 250px',
            opacity: i === 3 ? 1 : 0.95
          }}
        />
      ))}
    </div>
  );
}
