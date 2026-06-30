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
      accent: 'var(--color-ultramarine)',
      color: '#0F2C59'
    },
    {
      id: 'shop',
      title: 'Buy Artwork',
      subtitle: 'Original Paintings',
      icon: ShoppingBag,
      accent: 'var(--color-teal)',
      color: '#00796B'
    },
    {
      id: 'custom-paintings',
      title: 'Custom Painting',
      subtitle: 'Commission Artwork',
      icon: Brush,
      accent: 'var(--color-orange)',
      color: '#E64A19'
    },
    {
      id: 'workshops',
      title: 'Workshops',
      subtitle: 'Upcoming Sessions',
      icon: GraduationCap,
      accent: 'var(--color-crimson)',
      color: '#8C1C20'
    },
    {
      id: 'tutorials',
      title: 'Tutorials',
      subtitle: 'Watch on YouTube',
      icon: Play,
      accent: 'var(--color-magenta)',
      color: '#C2185B'
    },
    {
      id: 'about',
      title: 'About Richa',
      subtitle: 'Meet the Artist',
      icon: User,
      accent: 'var(--color-gold-dark)',
      color: '#A47E3B'
    }
  ];

  return (
    <section id="explore-hub" style={{ paddingTop: '100px', paddingBottom: '120px' }}>
      {/* Editorial Title */}
      <div className="section-header" style={{ marginBottom: '60px' }}>
        <span className="section-subtitle">Exhibition Hub</span>
        <h2 className="section-title">Explore</h2>
      </div>

      {/* Grid Container */}
      <div className="explore-grid">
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
                backgroundColor: 'var(--color-white)',
                border: '2px solid var(--color-black)',
                borderRadius: '8px',
                textAlign: 'left',
                boxShadow: '0 4px 15px rgba(12, 12, 12, 0.04)',
                cursor: 'pointer',
                width: '100%',
                position: 'relative',
                overflow: 'hidden'
              }}
              className="explore-nav-card"
              whileTap={{ scale: 0.98 }}
            >
              {/* Left Side: Icon & Titles */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '20px', zIndex: 2 }}>
                <div
                  style={{
                    width: '56px',
                    height: '56px',
                    borderRadius: '12px',
                    backgroundColor: 'rgba(12, 12, 12, 0.03)',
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
                  backgroundColor: 'rgba(12, 12, 12, 0.02)',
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
                  width: '6px',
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
