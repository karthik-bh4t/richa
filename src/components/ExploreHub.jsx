import React from 'react';
import { Palette, ShoppingBag, Brush, GraduationCap, Play, User, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ExploreHub({ onNavigate }) {
  const cards = [
    {
      id: 'my-work',
      title: 'My Work',
      subtitle: 'Explore Portfolio',
      icon: Palette,
      accent: 'var(--color-teal)',
      color: '#3A6E70',
      wash: 'linear-gradient(135deg, rgba(58, 110, 112, 0.35), rgba(0, 167, 157, 0.15), rgba(247, 241, 227, 0.10))'
    },
    {
      id: 'classes',
      title: 'Classes',
      subtitle: 'Online & Offline Courses',
      icon: GraduationCap,
      accent: 'var(--color-ochre)',
      color: '#D9A441',
      wash: 'linear-gradient(135deg, rgba(217, 164, 65, 0.35), rgba(249, 115, 22, 0.12), rgba(247, 241, 227, 0.10))'
    },
    {
      id: 'custom-paintings',
      title: 'Custom Painting',
      subtitle: 'Commission Artwork',
      icon: Brush,
      accent: 'var(--color-terracotta)',
      color: '#C2622D',
      wash: 'linear-gradient(135deg, rgba(194, 98, 45, 0.35), rgba(217, 164, 65, 0.12), rgba(247, 241, 227, 0.10))'
    },
    {
      id: 'workshops',
      title: 'Workshops',
      subtitle: 'Upcoming Sessions',
      icon: GraduationCap,
      accent: 'var(--color-crimson)',
      color: '#D3315B',
      wash: 'linear-gradient(135deg, rgba(211, 49, 91, 0.35), rgba(217, 43, 161, 0.12), rgba(247, 241, 227, 0.10))'
    },
    {
      id: 'tutorials',
      title: 'Tutorials',
      subtitle: 'Watch on YouTube',
      icon: Play,
      accent: 'var(--color-ultramarine)',
      color: '#2446A6',
      wash: 'linear-gradient(135deg, rgba(36, 70, 166, 0.35), rgba(25, 200, 210, 0.12), rgba(247, 241, 227, 0.10))'
    },
    {
      id: 'about',
      title: 'About Richa',
      subtitle: 'Meet the Artist',
      icon: User,
      accent: 'var(--color-coral)',
      color: '#FF6B6B',
      wash: 'linear-gradient(135deg, rgba(255, 107, 107, 0.35), rgba(217, 43, 161, 0.10), rgba(247, 241, 227, 0.10))'
    }
  ];

  return (
    <section
      id="explore-hub"
      style={{
        paddingTop: '100px',
        paddingBottom: '120px',
        position: 'relative',
        backgroundColor: '#3A6E70',
        maxWidth: '100%',
        width: '100vw',
        marginLeft: 'calc(-50vw + 50%)',
        marginRight: 'calc(-50vw + 50%)',
        paddingLeft: 'max(40px, calc((100vw - 1200px)/2))',
        paddingRight: 'max(40px, calc((100vw - 1200px)/2))',
      }}
    >
      {/* Editorial Title */}
      <div className="section-header" style={{ marginBottom: '60px' }}>
        <span className="section-subtitle" style={{ color: '#D9A441', fontWeight: 700 }}>Exhibition Hub</span>
        <h2 className="section-title" style={{ color: '#FFFDF8', fontStyle: 'normal' }}>Explore</h2>
      </div>

      {/* Grid Container */}
      <div className="explore-grid" style={{ position: 'relative', zIndex: 1 }}>
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <motion.button
              key={card.id}
              onClick={() => {
                onNavigate(card.id);
                window.scrollTo({ top: 0, behavior: 'instant' });
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '32px',
                background: 'linear-gradient(145deg, rgba(255, 253, 248, 0.98), rgba(255, 240, 230, 0.92))',
                border: `2px solid ${card.color}`,
                borderRadius: '16px',
                textAlign: 'left',
                boxShadow: '0 4px 15px rgba(12, 12, 12, 0.04)',
                cursor: 'pointer',
                width: '100%',
                position: 'relative',
                overflow: 'hidden'
              }}
              className="explore-nav-card"
              initial="initial"
              whileHover="hover"
              whileTap={{ scale: 0.98 }}
            >
              {/* Paint bleed effect on hover */}
              <motion.div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  background: card.wash,
                  zIndex: 1,
                  transformOrigin: 'left center',
                }}
                variants={{
                  initial: { scaleX: 0, opacity: 0 },
                  hover: { scaleX: 1, opacity: 1 }
                }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              />

              {/* Left Side: Icon & Titles */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '20px', zIndex: 2 }}>
                <div
                  style={{
                    width: '56px',
                    height: '56px',
                    borderRadius: '12px',
                    backgroundColor: 'rgba(255, 255, 255, 0.85)',
                    border: `1px solid ${card.color}`,
                    color: card.color,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'var(--transition-quick)'
                  }}
                  className="card-icon-container"
                >
                  <Icon size={24} />
                </div>

                <div>
                  <h3
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '1.25rem',
                      fontWeight: 800,
                      color: 'var(--color-black)',
                      lineHeight: 1.2
                    }}
                  >
                    {card.title}
                  </h3>
                  <span
                    style={{
                      fontSize: '0.82rem',
                      color: 'var(--text-muted)',
                      fontWeight: 500,
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                      marginTop: '4px',
                      display: 'block'
                    }}
                  >
                    {card.subtitle}
                  </span>
                </div>
              </div>

              {/* Right Side: Arrow Link */}
              <div
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(255, 255, 255, 0.85)',
                  color: 'var(--color-black)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'var(--transition-quick)',
                  zIndex: 2
                }}
                className="card-arrow-container"
              >
                <ArrowRight size={18} />
              </div>

              {/* Slide overlay decoration */}
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '8px',
                  height: '100%',
                  backgroundColor: card.color,
                  zIndex: 3
                }}
              />
            </motion.button>
          );
        })}
      </div>

      {/* Spacing & Layout CSS */}
      <style>{`
        .explore-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 32px;
          width: 100%;
        }

        .explore-nav-card {
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), 
                      box-shadow 0.4s cubic-bezier(0.16, 1, 0.3, 1), 
                      border-color 0.4s cubic-bezier(0.16, 1, 0.3, 1) !important;
        }

        .explore-nav-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 16px 40px rgba(12, 12, 12, 0.1) !important;
          border-color: var(--color-gold) !important;
        }

        .explore-nav-card:hover .card-icon-container {
          background-color: var(--color-black) !important;
          color: var(--color-white) !important;
          border-color: var(--color-black) !important;
        }

        .explore-nav-card:hover .card-arrow-container {
          background-color: var(--color-black) !important;
          color: var(--color-white) !important;
          transform: translateX(4px);
        }

        @media (max-width: 800px) {
          .explore-grid {
            grid-template-columns: 1fr !important;
            gap: 24px !important;
          }
          .explore-nav-card {
            padding: 24px !important;
          }
          .explore-nav-card:hover {
            transform: none !important;
            box-shadow: 0 4px 15px rgba(12, 12, 12, 0.04) !important;
            border-color: var(--color-black) !important;
          }
          .explore-nav-card:hover .card-arrow-container {
            transform: none !important;
            background-color: rgba(12, 12, 12, 0.02) !important;
            color: var(--color-black) !important;
          }
        }
      `}</style>
    </section>
  );
}
