import React, { useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

export default function Hero({ onNavigate }) {
  const [isMobile, setIsMobile] = useState(false);
  const [introStep, setIntroStep] = useState('canvas'); // 'canvas', 'painting', 'logo', 'done'
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [windowSize, setWindowSize] = useState({ width: 1200, height: 800 });
  const [showScrollCue, setShowScrollCue] = useState(true);

  // Spring values for buttery smooth 3D parallax offsets (60fps) - Desktop Only
  const springConfig = { damping: 45, stiffness: 180, mass: 1.0 };
  const parallaxX = useSpring(useMotionValue(0), springConfig);
  const parallaxY = useSpring(useMotionValue(0), springConfig);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 800);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);

    // Sequence Timeline (Total ~4.5s)
    // 0s to 0.4s: Blank paper texture sits still
    // 0.4s to 1.8s: Brush paints diagonal stroke across the canvas
    const paintTimer = setTimeout(() => {
      setIntroStep('painting');
    }, 400);

    // 1.8s to 3.2s: Watercolor bleeding and gold leaf pigments fade in
    const logoTimer = setTimeout(() => {
      setIntroStep('logo');
    }, 1800);

    // 3.2s to 4.5s: Title reveals, gold dust settles, scroll indicator fades in
    const doneTimer = setTimeout(() => {
      setIntroStep('done');
    }, 3200);

    const handleResize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    };

    const handleScroll = () => {
      setShowScrollCue(window.scrollY < 80);
    };

    const handleMouseMove = (e) => {
      if (window.innerWidth < 800) return; // Skip parallax on mobile
      const x = (e.clientX - window.innerWidth / 2) / (window.innerWidth / 2);
      const y = (e.clientY - window.innerHeight / 2) / (window.innerHeight / 2);
      setMousePos({ x, y });
      parallaxX.set(x);
      parallaxY.set(y);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);

    return () => {
      clearTimeout(paintTimer);
      clearTimeout(logoTimer);
      clearTimeout(doneTimer);
      window.removeEventListener('resize', checkMobile);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [parallaxX, parallaxY]);

  // Staggered parallax depth multipliers - Desktop Only
  const tCanvasX = useSpring(useMotionValue(0), springConfig);
  const tCanvasY = useSpring(useMotionValue(0), springConfig);
  const tBgX = useSpring(useMotionValue(0), springConfig);
  const tBgY = useSpring(useMotionValue(0), springConfig);
  const tMgX = useSpring(useMotionValue(0), springConfig);
  const tMgY = useSpring(useMotionValue(0), springConfig);
  const tFgX = useSpring(useMotionValue(0), springConfig);
  const tFgY = useSpring(useMotionValue(0), springConfig);

  useEffect(() => {
    if (isMobile) return;
    tCanvasX.set(mousePos.x * -2);
    tCanvasY.set(mousePos.y * -2);
    tBgX.set(mousePos.x * -5);
    tBgY.set(mousePos.y * -5);
    tMgX.set(mousePos.x * 4);
    tMgY.set(mousePos.y * 4);
    tFgX.set(mousePos.x * 10);
    tFgY.set(mousePos.y * 10);
  }, [mousePos, isMobile, tCanvasX, tCanvasY, tBgX, tBgY, tMgX, tMgY, tFgX, tFgY]);

  // Brush sweep keyframes
  const brushVariants = {
    initial: {
      left: '-15%',
      top: '20%',
      rotate: 48,
      opacity: 0,
      scale: 1.2
    },
    paint: {
      left: ['-5%', '35%', '70%', '115%'],
      top: ['25%', '38%', '50%', '75%'],
      rotate: [48, 54, 38, 15],
      opacity: [1, 1, 1, 0],
      scale: [1.1, 1.15, 1.05, 0.75],
      transition: {
        duration: 1.4,
        ease: [0.25, 0.46, 0.45, 0.94],
        delay: 0.4
      }
    }
  };

  const sweepStrokeVariants = {
    initial: { pathLength: 0 },
    paint: {
      pathLength: 1,
      transition: {
        duration: 1.25,
        ease: [0.25, 0.46, 0.45, 0.94],
        delay: 0.45
      }
    }
  };

  const hasAssembled = introStep === 'logo' || introStep === 'done';

  return (
    <section
      id="home"
      style={{
        position: 'relative',
        height: '100vh',
        width: '100vw',
        padding: 0,
        margin: 0,
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: `radial-gradient(ellipse at 20% 50%, rgba(217, 43, 161, 0.06) 0%, transparent 60%),
                     radial-gradient(ellipse at 80% 50%, rgba(25, 200, 210, 0.06) 0%, transparent 60%),
                     radial-gradient(ellipse at 50% 20%, rgba(249, 217, 73, 0.05) 0%, transparent 50%),
                     var(--bg-canvas)`,
        maxWidth: '100%'
      }}
    >
      {/* ========================================================= */}
      {/* LAYER 0: Canvas Base (Linen texture background)           */}
      {/* ========================================================= */}
      <motion.div
        style={{
          position: 'absolute',
          width: '105%',
          height: '105%',
          backgroundColor: 'var(--color-white)',
          x: isMobile ? 0 : tCanvasX,
          y: isMobile ? 0 : tCanvasY,
          zIndex: 1,
          backgroundImage: `linear-gradient(135deg, rgba(255, 253, 248, 0.1) 0%, transparent 100%), url('/assets/backgrounds/bg_wildflowers_clean.jpg'), url("data:image/svg+xml,%3Csvg viewBox='0 0 250 250' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='canvasNoise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.99' numOctaves='5' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23canvasNoise)'/%3E%3C/svg%3E")`,
          backgroundSize: 'cover, cover, 300px 300px',
          backgroundPosition: 'center, center, left top',
          backgroundRepeat: 'no-repeat, no-repeat, repeat',
          opacity: 0.98
        }}
        animate={{ scale: [1, 1.005, 1] }}
        transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* ========================================================= */}
      {/* LAYER 3: Main Sweeping Paint Stroke (Vector render)       */}
      {/* ========================================================= */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          zIndex: 4,
          pointerEvents: 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        <svg
          viewBox="0 0 1200 800"
          preserveAspectRatio="none"
          style={{ width: '100%', height: '100%', overflow: 'visible' }}
        >
          <defs>
            <filter id="brushTurbulence" x="-10%" y="-10%" width="120%" height="120%">
              <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="4" result="noise" />
              <feDisplacementMap in="SourceGraphic" in2="noise" scale="35" xChannelSelector="R" yChannelSelector="G" />
            </filter>
            <linearGradient id="brushGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFD3E0" />
              <stop offset="35%" stopColor="#FFB3C6" />
              <stop offset="70%" stopColor="#FB6F92" />
              <stop offset="100%" stopColor="#FF85A1" />
            </linearGradient>
          </defs>

          <motion.path
            d="M -100 220 Q 420 360 820 420 T 1300 640"
            fill="none"
            stroke="url(#brushGrad)"
            strokeWidth="140"
            strokeLinecap="round"
            filter="url(#brushTurbulence)"
            opacity="0.96"
            variants={sweepStrokeVariants}
            initial="initial"
            animate="paint"
          />
        </svg>
      </div>

      {/* ========================================================= */}

      {/* ========================================================= */}
      {/* LAYER 5: Paintbrush Sweep Object (Intro overlay)          */}
      {/* ========================================================= */}
      <AnimatePresence>
        {introStep === 'canvas' || introStep === 'painting' ? (
          <motion.div
            variants={brushVariants}
            initial="initial"
            animate="paint"
            style={{
              position: 'absolute',
              width: '160px',
              height: '160px',
              zIndex: 10,
              pointerEvents: 'none',
              transformOrigin: 'bottom left',
              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cpath d='M10,80 L20,70 L25,75 Z' fill='%235C4033'/%3E%3Cpath d='M20,70 L60,30 L65,35 L25,75 Z' fill='%23D2B48C'/%3E%3Cpath d='M60,30 L75,15 C80,10 90,20 85,25 L70,40 Z' fill='%238C1C20'/%3E%3Cpath d='M75,15 C78,12 83,12 85,15 C87,17 87,22 84,25 L80,21 Z' fill='%23C5A059'/%3E%3C/svg%3E")`,
              backgroundSize: 'contain',
              backgroundRepeat: 'no-repeat'
            }}
          />
        ) : null}
      </AnimatePresence>

      {/* ========================================================= */}
      {/* LAYER 6: Minimalist Typography & Title Reveal              */}
      {/* ========================================================= */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '0 24px',
          zIndex: 6,
          textAlign: 'center',
          background: 'linear-gradient(180deg, rgba(255, 253, 248, 0.05) 0%, rgba(255, 234, 210, 0.18) 40%, rgba(234, 248, 255, 0.18) 70%, rgba(255, 253, 248, 0.08) 100%)',
          backdropFilter: 'none'
        }}
      >
        {/* Large soft terracotta-into-ochre watercolour wash blob behind text */}
        <motion.div
          style={{
            position: 'absolute',
            width: 'clamp(300px, 50vw, 700px)',
            height: 'clamp(300px, 50vh, 700px)',
            zIndex: -1,
            pointerEvents: 'none',
            top: '12%',
            left: '20%',
          }}
          animate={{
            scale: [1, 1.15, 0.95, 1.08, 1],
            x: [0, 20, -15, 15, 0],
            y: [0, -10, 20, -15, 0],
            opacity: [0.20, 0.32, 0.18, 0.28, 0.20]
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <svg viewBox="0 0 200 200" style={{ width: '100%', height: '100%', overflow: 'visible' }}>
            <defs>
              <linearGradient id="heroBlobGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="var(--color-crimson)" />
                <stop offset="35%" stopColor="var(--color-magenta)" />
                <stop offset="65%" stopColor="var(--color-turquoise)" />
                <stop offset="100%" stopColor="var(--color-lemon)" />
              </linearGradient>
              <filter id="heroBlobBlur">
                <feGaussianBlur stdDeviation="24" />
              </filter>
            </defs>
            <path
              d="M38.1,-53C51.5,-46.6,65.8,-38.7,72,-26.4C78.3,-14.2,76.5,2.4,70.9,17.2C65.3,32,55.9,45,43.5,53.4C31.1,61.8,15.6,65.7,0.3,65.2C-15,64.7,-29.9,59.9,-42.6,51.5C-55.2,43.1,-65.5,31.2,-70.6,17C-75.7,2.8,-75.7,-13.7,-69.6,-26.5C-63.5,-39.3,-51.4,-48.5,-38.5,-55.1C-25.6,-61.6,-12.8,-65.7,0.2,-66C13.2,-66.3,26.4,-62.7,38.1,-53Z"
              transform="translate(100, 100)"
              fill="url(#heroBlobGrad)"
              filter="url(#heroBlobBlur)"
            />
          </svg>
        </motion.div>

        <motion.div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textShadow: '0 2px 10px rgba(252, 250, 246, 0.95)'
          }}
          initial={{ opacity: 0, y: 15 }}
          animate={{
            opacity: hasAssembled ? 1 : 0,
            y: hasAssembled ? 0 : 15
          }}
          transition={{ duration: 1.0, ease: 'easeOut' }}
        >
          {/* Circular branding emblem logo */}
          <div
            style={{
              width: 'clamp(180px, 30vw, 250px)',
              height: 'clamp(180px, 30vw, 250px)',
              borderRadius: '50%',
              overflow: 'hidden',
              boxShadow: 'var(--shadow-canvas)',
              marginBottom: '20px',
              backgroundColor: 'var(--color-white)',
              marginTop: isMobile ? '40px' : '95px',
              border: '3px solid var(--color-black)',
              flexShrink: 0
            }}
          >
            <img
              src="/assets/logo.jpg"
              alt="Richa's Art Club Emblem"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
              }}
            />
          </div>

          {/* Logo Title */}
          <h1
            style={{
              fontSize: 'clamp(2.4rem, 6vw, 4.2rem)',
              fontFamily: 'var(--font-serif)',
              fontWeight: 700,
              color: '#0A0A0A',
              lineHeight: 1.05,
              marginBottom: '12px',
              textShadow: '0 2px 12px rgba(255, 255, 255, 0.95), 0 1px 3px rgba(255, 255, 255, 0.9)'
            }}
          >
            Richa's Art Club
          </h1>

          {/* Sub-descriptor line (Max 2 lines) */}
          <p
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: 'clamp(0.72rem, 3.5vw, 0.9rem)',
              color: '#111111',
              fontWeight: 800,
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              maxWidth: '560px',
              lineHeight: 1.5,
              marginBottom: '36px',
              textShadow: '0 1px 8px rgba(255, 255, 255, 0.95), 0 1px 3px rgba(255, 255, 255, 0.9)'
            }}
          >
            Original Paintings • Creative Workshops • Custom Artwork
          </p>

          {/* CTA Buttons Row */}
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '16px' }}>
            <button
              onClick={() => onNavigate && onNavigate('my-work')}
              className="btn-primary"
              style={{
                height: '52px',
                padding: '0 32px',
                fontSize: '0.78rem',
                letterSpacing: '0.18em'
              }}
            >
              Explore Portfolio
            </button>
            <button
              onClick={() => onNavigate && onNavigate('workshops')}
              className="btn-secondary"
              style={{
                height: '52px',
                padding: '0 32px',
                fontSize: '0.78rem',
                letterSpacing: '0.18em',
                borderColor: 'var(--color-crimson)',
                color: 'var(--color-crimson)'
              }}
            >
              Book a Workshop
            </button>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <AnimatePresence>
          {introStep === 'done' && showScrollCue && !isMobile && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
              style={{
                position: 'absolute',
                bottom: '30px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '6px',
                color: 'var(--text-muted)',
                fontSize: '0.65rem',
                textTransform: 'uppercase',
                letterSpacing: '0.12em',
                fontWeight: 700
              }}
            >
              <span>Scroll to Explore</span>
              <motion.div
                animate={{ y: [0, 5, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              >
                <ChevronDown size={14} />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
