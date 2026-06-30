import React, { useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

export default function Hero() {
  const [isMobile, setIsMobile] = useState(false);
  const [introStep, setIntroStep] = useState('canvas'); // 'canvas', 'painting', 'logo', 'done'
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [windowSize, setWindowSize] = useState({ width: 1200, height: 800 });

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

    return () => {
      clearTimeout(paintTimer);
      clearTimeout(logoTimer);
      clearTimeout(doneTimer);
      window.removeEventListener('resize', checkMobile);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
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
        backgroundColor: '#EAE6DB',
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
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 250 250' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='canvasNoise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.99' numOctaves='5' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23canvasNoise)'/%3E%3C/svg%3E")`,
          backgroundSize: '300px 300px',
          opacity: 0.98
        }}
        animate={{ scale: [1, 1.005, 1] }}
        transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* ========================================================= */}
      {/* LAYER 1: Background Paint (Deep washes)                   */}
      {/* ========================================================= */}
      <motion.div
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          x: isMobile ? 0 : tBgX,
          y: isMobile ? 0 : tBgY,
          zIndex: 2,
          opacity: introStep === 'canvas' ? 0 : 1,
          transition: 'opacity 1.5s ease-in-out',
          pointerEvents: 'none'
        }}
      >
        {/* Ultramarine blue wash */}
        <div
          style={{
            position: 'absolute',
            top: '5%',
            left: '-10%',
            width: '65vw',
            height: '60vh',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(15, 44, 89, 0.45) 0%, rgba(26, 35, 126, 0.15) 60%, transparent 80%)',
            filter: 'blur(80px)',
            mixBlendMode: 'multiply'
          }}
        />

        {/* Cobalt Indigo Wash */}
        <div
          style={{
            position: 'absolute',
            bottom: '2%',
            right: '-12%',
            width: '60vw',
            height: '55vh',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(74, 20, 140, 0.35) 0%, rgba(26, 35, 126, 0.1) 50%, transparent 75%)',
            filter: 'blur(90px)',
            mixBlendMode: 'multiply'
          }}
        />
      </motion.div>

      {/* ========================================================= */}
      {/* LAYER 2: Middleground Paint (Vibrant pigments)            */}
      {/* ========================================================= */}
      <motion.div
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          x: isMobile ? 0 : tMgX,
          y: isMobile ? 0 : tMgY,
          zIndex: 3,
          opacity: introStep === 'canvas' ? 0 : 1,
          transition: 'opacity 1.8s ease-in-out',
          pointerEvents: 'none'
        }}
      >
        {/* Turquoise / Teal Wash */}
        <div
          style={{
            position: 'absolute',
            top: '25%',
            right: '15%',
            width: '45vw',
            height: '45vh',
            background: 'radial-gradient(circle, rgba(0, 121, 107, 0.38) 0%, rgba(0, 172, 193, 0.15) 55%, transparent 75%)',
            filter: 'blur(70px)',
            mixBlendMode: 'color-burn'
          }}
        />

        {/* Crimson pigment Wash */}
        <div
          style={{
            position: 'absolute',
            bottom: '15%',
            left: '8%',
            width: '48vw',
            height: '45vh',
            background: 'radial-gradient(circle, rgba(140, 28, 32, 0.32) 0%, rgba(194, 24, 91, 0.1) 50%, transparent 80%)',
            filter: 'blur(75px)',
            mixBlendMode: 'multiply'
          }}
        />
      </motion.div>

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
              <stop offset="0%" stopColor="var(--color-ultramarine)" />
              <stop offset="25%" stopColor="var(--color-magenta)" />
              <stop offset="50%" stopColor="var(--color-orange)" />
              <stop offset="75%" stopColor="var(--color-gold)" />
              <stop offset="100%" stopColor="var(--color-yellow)" />
            </linearGradient>
          </defs>

          <motion.path
            d="M -100 220 Q 420 360 820 420 T 1300 640"
            fill="none"
            stroke="url(#brushGrad)"
            strokeWidth="110"
            strokeLinecap="round"
            filter="url(#brushTurbulence)"
            opacity="0.88"
            variants={sweepStrokeVariants}
            initial="initial"
            animate="paint"
          />
        </svg>
      </div>

      {/* ========================================================= */}
      {/* LAYER 4: Foreground Gold Dust Accents                     */}
      {/* ========================================================= */}
      <motion.div
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          x: isMobile ? 0 : tFgX,
          y: isMobile ? 0 : tFgY,
          zIndex: 5,
          opacity: hasAssembled ? 1 : 0,
          transition: 'opacity 2s ease-out',
          pointerEvents: 'none'
        }}
      >
        {/* Floating Gold Leaf Splats */}
        <div
          style={{
            position: 'absolute',
            top: '32%',
            left: '38%',
            width: '180px',
            height: '120px',
            background: 'radial-gradient(circle at 35% 25%, #FCF3CF 0%, #C5A059 45%, #9A7D0A 90%)',
            clipPath: 'polygon(12% 18%, 48% 8%, 88% 22%, 95% 48%, 68% 85%, 28% 90%, 8% 58%)',
            opacity: 0.55,
            filter: 'drop-shadow(0px 8px 16px rgba(12, 12, 12, 0.12))'
          }}
        />

        <div
          style={{
            position: 'absolute',
            bottom: '38%',
            right: '34%',
            width: '90px',
            height: '80px',
            background: 'radial-gradient(circle at 30% 20%, #FCF3CF 0%, #C5A059 45%, #8C6A24 95%)',
            clipPath: 'polygon(15% 0%, 80% 12%, 95% 60%, 40% 95%, 0% 50%)',
            opacity: 0.5,
            filter: 'drop-shadow(0px 4px 8px rgba(12, 12, 12, 0.1))'
          }}
        />
      </motion.div>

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
          backgroundColor: 'rgba(252, 250, 246, 0.15)',
          backdropFilter: 'none'
        }}
      >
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
              fontSize: 'clamp(2.4rem, 8vw, 6rem)',
              fontFamily: 'var(--font-serif)',
              fontWeight: 400,
              color: 'var(--color-black)',
              lineHeight: 1.05,
              marginBottom: '12px'
            }}
          >
            Richa's Art Club
          </h1>

          {/* Sub-descriptor line (Max 2 lines) */}
          <p
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: 'clamp(0.72rem, 3.5vw, 0.9rem)',
              color: 'var(--text-muted)',
              fontWeight: 600,
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              maxWidth: '560px',
              lineHeight: 1.5
            }}
          >
            Original Paintings • Creative Workshops • Custom Artwork
          </p>
        </motion.div>

        {/* Scroll Indicator */}
        <AnimatePresence>
          {introStep === 'done' && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
              style={{
                position: 'absolute',
                bottom: '36px',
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
