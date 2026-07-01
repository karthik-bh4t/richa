import React, { useState, useEffect } from 'react';
import { Home, Palette, ShoppingBag, Calendar, Menu, X, Globe, Mail, MessageSquare, GraduationCap } from 'lucide-react';
import { Instagram } from './Icons';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar({ settings, currentView, onNavigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const desktopNavItems = [
    { label: 'Home', view: 'home' },
    { label: 'My Work', view: 'my-work' },
    { label: 'Workshops', view: 'workshops' },
    { label: 'Tutorials', view: 'tutorials' },
    { label: 'Shop', view: 'shop' },
    { label: 'Custom Paintings', view: 'custom-paintings' },
    { label: 'About', view: 'about' },
    { label: 'Contact', view: 'contact' },
  ];

  const mobilePrimaryItems = [
    { label: 'Home', view: 'home', icon: Home },
    { label: 'My Work', view: 'my-work', icon: Palette },
    { label: 'Workshop', view: 'workshops', icon: GraduationCap },
    { label: 'Contact', view: 'contact', icon: MessageSquare },
  ];

  const mobileSecondaryItems = [
    { label: 'Shop', view: 'shop' },
    { label: 'Tutorials', view: 'tutorials' },
    { label: 'Custom Paintings', view: 'custom-paintings' },
    { label: 'About', view: 'about' },
  ];

  const handleNavClick = (e, view) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(view);
    // Scroll window to top on page transition for seamless navigation
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  return (
    <>
      {/* ========================================================= */}
      {/* 1. DESKTOP HEADER NAVIGATION (Fixed Top)                 */}
      {/* ========================================================= */}
      <header
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: scrolled ? '80px' : '96px',
          zIndex: 1000,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 60px',
          background: scrolled
            ? 'rgba(255, 253, 248, 0.94)'
            : 'linear-gradient(180deg, rgba(255, 253, 248, 0.72), rgba(255, 253, 248, 0))',
          backdropFilter: 'blur(15px)',
          WebkitBackdropFilter: 'blur(15px)',
          borderBottom: scrolled ? '1px solid rgba(12, 12, 12, 0.08)' : '1px solid transparent',
          transition: 'background-color 0.4s ease, backdrop-filter 0.4s ease, border-bottom 0.4s ease, height 0.4s ease',
        }}
        className="desktop-header"
      >
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, 'home')}
          style={{
            fontFamily: "var(--font-serif)",
            fontSize: '1.25rem',
            fontWeight: 500,
            letterSpacing: '0.06em',
            color: 'var(--color-black)',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
          }}
        >
          <img
            src="/assets/logo.jpg"
            alt="Richa's Art Club Logo"
            style={{
              width: '44px',
              height: '44px',
              borderRadius: '50%',
              objectFit: 'cover',
              flexShrink: 0,
              border: '2px solid var(--color-black)'
            }}
          />
          <span style={{ fontSize: '1.3rem', fontWeight: 700, letterSpacing: '0.03em' }}>RICHA'S ART CLUB</span>
        </a>

        {/* Desktop Menu Link Set */}
        <nav
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '24px',
          }}
          className="desktop-nav-links"
        >
          {desktopNavItems.map((item) => {
            const isActive = currentView === item.view;
            return (
              <a
                key={item.view}
                href={`#${item.view}`}
                onClick={(e) => handleNavClick(e, item.view)}
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.72rem',
                  fontWeight: isActive ? 700 : 500,
                  textTransform: 'uppercase',
                  letterSpacing: '0.18em',
                  color: isActive ? 'var(--color-crimson)' : 'var(--color-black)',
                  position: 'relative',
                  padding: '6px 0',
                }}
                className={`nav-link-desktop ${isActive ? 'active' : ''}`}
              >
                {item.label}
              </a>
            );
          })}
          
          {settings?.instagramUrl && (
            <a
              href={settings.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram Profile"
              style={{ color: 'var(--color-black)', marginLeft: '8px' }}
            >
              <Instagram size={18} />
            </a>
          )}
        </nav>
      </header>

      {/* ========================================================= */}
      {/* 2. MOBILE BOTTOM NAVIGATION BAR (Sticky Bottom)          */}
      {/* ========================================================= */}
      <nav
        style={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          width: '100%',
          height: '70px',
          backgroundColor: 'rgba(252, 250, 246, 0.96)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderTop: '1px solid var(--border-color)',
          display: 'none',
          alignItems: 'center',
          justifyContent: 'space-around',
          zIndex: 1000,
          padding: '0 12px',
          boxShadow: '0 -4px 20px rgba(12, 12, 12, 0.05)',
        }}
        className="mobile-sticky-bottom"
      >
        {mobilePrimaryItems.map((item) => {
          const isActive = currentView === item.view;
          const Icon = item.icon;
          return (
            <a
              key={item.view}
              href={`#${item.view}`}
              onClick={(e) => handleNavClick(e, item.view)}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '4px',
                color: isActive ? 'var(--color-gold-dark)' : 'var(--color-black)',
                flexGrow: 1,
                height: '100%',
                textDecoration: 'none',
              }}
            >
              <Icon size={20} strokeWidth={isActive ? 2.5 : 2} />
              <span
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.62rem',
                  fontWeight: isActive ? 700 : 500,
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                }}
              >
                {item.label}
              </span>
            </a>
          );
        })}

        {/* Toggle button for extra pages drawer */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '4px',
            color: mobileMenuOpen ? 'var(--color-gold-dark)' : 'var(--color-black)',
            flexGrow: 1,
            height: '100%',
          }}
        >
          {mobileMenuOpen ? <X size={20} strokeWidth={2.5} /> : <Menu size={20} strokeWidth={2} />}
          <span
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '0.62rem',
              fontWeight: mobileMenuOpen ? 700 : 500,
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
            }}
          >
            More
          </span>
        </button>
      </nav>

      {/* ========================================================= */}
      {/* 3. MOBILE MENU SLIDE-UP DRAWER SHEET                    */}
      {/* ========================================================= */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop Blur overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100vw',
                height: '100vh',
                backgroundColor: 'rgba(12, 12, 12, 0.4)',
                backdropFilter: 'blur(4px)',
                WebkitBackdropFilter: 'blur(4px)',
                zIndex: 998,
              }}
            />

            {/* Bottom Sheet Drawer */}
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              style={{
                position: 'fixed',
                bottom: '70px',
                left: 0,
                width: '100%',
                backgroundColor: 'var(--color-white)',
                zIndex: 999,
                borderTopLeftRadius: '24px',
                borderTopRightRadius: '24px',
                padding: '36px 30px 48px 30px',
                boxShadow: '0 -10px 40px rgba(12, 12, 12, 0.15)',
                display: 'flex',
                flexDirection: 'column',
                gap: '24px',
              }}
            >
              {/* Decorative handle bar */}
              <div
                style={{
                  width: '40px',
                  height: '4px',
                  backgroundColor: 'var(--border-color-dark)',
                  borderRadius: '2px',
                  margin: '-12px auto 8px auto',
                  opacity: 0.5,
                }}
              />

              <h4
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.25rem',
                  color: 'var(--text-muted)',
                  borderBottom: '1px solid var(--border-color)',
                  paddingBottom: '12px',
                  textAlign: 'left',
                }}
              >
                Studio Navigation
              </h4>

              {/* Grid links list */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '16px',
                  textAlign: 'left',
                }}
              >
                {mobileSecondaryItems.map((item) => {
                  const isActive = currentView === item.view;
                  return (
                    <a
                      key={item.view}
                      href={`#${item.view}`}
                      onClick={(e) => handleNavClick(e, item.view)}
                      style={{
                        padding: '12px 16px',
                        backgroundColor: isActive ? 'var(--bg-beige)' : 'rgba(12,12,12,0.02)',
                        border: '1px solid var(--border-color)',
                        borderRadius: '8px',
                        fontFamily: 'var(--font-sans)',
                        fontSize: '0.82rem',
                        fontWeight: 600,
                        textTransform: 'uppercase',
                        letterSpacing: '0.12em',
                        color: isActive ? 'var(--color-gold-dark)' : 'var(--color-black)',
                        display: 'flex',
                        alignItems: 'center',
                      }}
                    >
                      {item.label}
                    </a>
                  );
                })}
              </div>

              {/* Social Channels in Drawer */}
              <div
                style={{
                  borderTop: '1px solid var(--border-color)',
                  paddingTop: '20px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 500 }}>
                  Richa's Art Club Studio
                </span>
                <div style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
                  {settings?.instagramUrl && (
                    <a
                      href={settings.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: 'var(--color-black)' }}
                    >
                      <Instagram size={20} />
                    </a>
                  )}
                  {settings?.email && (
                    <a
                      href={`mailto:${settings.email}`}
                      style={{ color: 'var(--color-black)' }}
                    >
                      <Mail size={18} />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Global CSS Overrides for Responsive Headers */}
      <style>{`
        @media (max-width: 800px) {
          .desktop-header {
            padding: 0 16px !important;
            height: 72px !important;
            background-color: rgba(255, 253, 248, 0.96) !important;
            backdrop-filter: blur(15px) !important;
            -webkit-backdrop-filter: blur(15px) !important;
            border-bottom: 1px solid rgba(12, 12, 12, 0.08) !important;
            display: flex !important;
          }
          .desktop-header a, .desktop-header span {
            color: var(--color-black) !important;
          }
          .desktop-nav-links {
            display: none !important;
          }
          .desktop-header a[aria-label="Instagram Profile"] {
            display: none !important;
          }
          .mobile-sticky-bottom {
            display: flex !important;
          }
        }
        
        .nav-link-desktop::after {
          content: '';
          position: absolute;
          width: 0;
          height: 2px;
          bottom: 0;
          left: 0;
          background-color: var(--color-gold);
          transition: width 0.35s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .nav-link-desktop:hover::after, .nav-link-desktop.active::after {
          width: 100%;
        }
      `}</style>
    </>
  );
}
